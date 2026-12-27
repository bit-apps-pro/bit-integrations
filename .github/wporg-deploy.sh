#!/usr/bin/env bash
# Usage: wporg-deploy.sh <command>, one command per workflow step.
# Trunk, the tag and trunk readme.txt are separate commits: a single commit timed out
# (svn E175012) on large releases, and the Stable tag must move only after the tag exists.

set -euo pipefail

fail() {
	echo "::error::$*"
	exit 1
}

stable_tag_of() {
	sed -n '/^stable tag:/I{s/^[^:]*:[[:space:]]*//;s/[[:space:]]//g;p;q}' "$1"
}

plugin_version_of() {
	sed -n -E '/^[[:space:]]*\*?[[:space:]]*Version:/{s/.*Version:[[:space:]]*//;s/[[:space:]]//g;p;q}' "$1"
}

config_version_of() {
	sed -n "/const VERSION = '/{s/.*const VERSION = '\([^']*\)'.*/\1/p;q}" "$1"
}

legacy_version_of() {
	sed -n "/define('BTCBI_VERSION'/{s/.*'BTCBI_VERSION', '\([^']*\)'.*/\1/p;q}" "$1"
}

svn_commit() {
	printf '%s' "$SVN_PASSWORD" | svn commit --no-auth-cache --non-interactive \
		--username "$SVN_USERNAME" --password-from-stdin "$@"
}

svnmucc_commit() {
	printf '%s' "$SVN_PASSWORD" | svnmucc --no-auth-cache --non-interactive \
		--username "$SVN_USERNAME" --password-from-stdin "$@"
}

setup_svn() {
	if ! command -v svn > /dev/null || ! command -v svnmucc > /dev/null; then
		sudo apt-get update
		sudo apt-get install -y subversion
	fi
	mkdir -p ~/.subversion
	printf '[global]\nhttp-timeout = 3600\n' > ~/.subversion/servers
}

resolve_version() {
	local release_version stable_tag header_version config_version legacy_version
	stable_tag=$(stable_tag_of "$BUILD_DIR/readme.txt")
	header_version=$(plugin_version_of "$BUILD_DIR/bitwpfi.php")
	config_version=$(config_version_of "$BUILD_DIR/backend/Config.php")
	legacy_version=$(legacy_version_of "$BUILD_DIR/bitwpfi.php")

	if [[ "$GITHUB_EVENT_NAME" == "release" ]]; then
		release_version="${GITHUB_REF#refs/tags/}"
		release_version="${release_version#v}"
	else
		release_version="$stable_tag"
	fi

	[[ "$stable_tag" == "$release_version" ]] || fail "readme.txt Stable tag is '$stable_tag', expected '$release_version'"
	[[ "$header_version" == "$release_version" ]] || fail "bitwpfi.php Version is '$header_version', expected '$release_version'"
	[[ "$config_version" == "$release_version" ]] || fail "Config::VERSION is '$config_version', expected '$release_version'"
	[[ "$legacy_version" == "$release_version" ]] || fail "BTCBI_VERSION is '$legacy_version', expected '$release_version'"

	echo "VERSION=$release_version" >> "$GITHUB_ENV"
	echo "Deploying version $release_version (dry run: $TEST_ACTION)"
}

checkout() {
	svn checkout --depth immediates "$SVN_URL" "$SVN_DIR"
	cd "$SVN_DIR"
	svn update --set-depth infinity assets
	svn update --set-depth infinity trunk
	svn update --set-depth immediates tags
}

check_existing_tag() {
	local existing_tags
	existing_tags=$(svn ls "$SVN_URL/tags/")
	if ! grep -qxF "$VERSION/" <<< "$existing_tags"; then
		echo "TAG_EXISTS=false" >> "$GITHUB_ENV"
		return
	fi

	rm -rf "$RUNNER_TEMP/existing-tag"
	svn export -q "$SVN_URL/tags/$VERSION" "$RUNNER_TEMP/existing-tag"
	diff -rq "$BUILD_DIR" "$RUNNER_TEMP/existing-tag" \
		|| fail "tags/$VERSION already exists and differs from this build. Remove it from SVN by hand before deploying again."

	echo "tags/$VERSION already exists and matches the build."
	echo "TAG_EXISTS=true" >> "$GITHUB_ENV"
}

commit_trunk() {
	cd "$SVN_DIR"
	local trunk_version
	trunk_version=$(plugin_version_of trunk/bitwpfi.php)
	if [[ "$(printf '%s\n%s\n' "$trunk_version" "$VERSION" | sort -V | tail -1)" != "$VERSION" ]]; then
		fail "trunk holds $trunk_version, newer than $VERSION; not overwriting it."
	fi

	# readme.txt holds the Stable tag, so it reaches trunk only in commit_readme.
	rsync -rc "$BUILD_DIR/" trunk/ --delete --exclude=/readme.txt
	if [[ -d "$GITHUB_WORKSPACE/.wordpress-org/" ]]; then
		rsync -rc "$GITHUB_WORKSPACE/.wordpress-org/" assets/ --delete
	fi

	svn add . --force > /dev/null
	svn status | { grep '^\!' || true; } | sed 's/! *//' | xargs -r -I% svn rm %@ > /dev/null

	local ext
	for ext in png:image/png jpg:image/jpeg gif:image/gif svg:image/svg+xml; do
		find assets -maxdepth 1 -name "*.${ext%%:*}" -exec svn propset -q svn:mime-type "${ext#*:}" {} + || true
	done

	svn update
	echo "Changes: $(svn status | wc -l)"

	if [[ "$TEST_ACTION" == "true" ]]; then
		echo "Dry run: not committing."
		return
	fi
	if [[ -z "$(svn status)" ]]; then
		echo "Nothing to commit."
		return
	fi
	svn_commit -m "Update trunk files for version $VERSION from GitHub"
}

create_tag() {
	# svnmucc fails if the tag exists; svn copy would nest trunk/ inside it instead.
	svnmucc_commit -m "Tagging version $VERSION" \
		cp HEAD "$SVN_URL/trunk" "$SVN_URL/tags/$VERSION" \
		put "$BUILD_DIR/readme.txt" "$SVN_URL/tags/$VERSION/readme.txt"
}

verify_tag() {
	rm -rf "$RUNNER_TEMP/tag-export"
	svn export -q "$SVN_URL/tags/$VERSION" "$RUNNER_TEMP/tag-export"
	diff -rq "$BUILD_DIR" "$RUNNER_TEMP/tag-export"
}

commit_readme() {
	cd "$SVN_DIR"
	svn update trunk
	local trunk_version
	trunk_version=$(plugin_version_of trunk/bitwpfi.php)
	[[ "$trunk_version" == "$VERSION" ]] || fail "trunk holds $trunk_version, not $VERSION; not moving the Stable tag."

	cp "$BUILD_DIR/readme.txt" trunk/readme.txt
	if [[ -z "$(svn status trunk)" ]]; then
		echo "Trunk readme is already current."
		return
	fi
	svn_commit trunk -m "Update to version $VERSION from GitHub"
}

confirm_stable_tag() {
	local live_readme live_tag
	live_readme="$RUNNER_TEMP/live-readme.txt"
	svn cat "$SVN_URL/trunk/readme.txt" > "$live_readme"
	live_tag=$(stable_tag_of "$live_readme")
	[[ "$live_tag" == "$VERSION" ]] || fail "trunk readme Stable tag is '$live_tag', expected '$VERSION'"
	echo "Stable tag: $live_tag"
}

build_zip() {
	local zip_path="$GITHUB_WORKSPACE/$PLUGIN_SLUG.zip"
	cd "$(dirname "$BUILD_DIR")"
	zip -qr "$zip_path" "$(basename "$BUILD_DIR")"
	echo "zip-path=$zip_path" >> "$GITHUB_OUTPUT"
}

case "${1:-}" in
	setup-svn) setup_svn ;;
	resolve-version) resolve_version ;;
	checkout) checkout ;;
	check-existing-tag) check_existing_tag ;;
	commit-trunk) commit_trunk ;;
	create-tag) create_tag ;;
	verify-tag) verify_tag ;;
	commit-readme) commit_readme ;;
	confirm-stable-tag) confirm_stable_tag ;;
	build-zip) build_zip ;;
	*) fail "Unknown command '${1:-}'" ;;
esac
