<?php

namespace BitApps\Integrations\Actions\Telegram;

use BitApps\Integrations\Core\Util\Common;

final class MessageFormatter
{
    public const TEXT_LIMIT = 4096;

    public const CAPTION_LIMIT = 1024;

    private const FIELD_PATTERN = '/\${\w[^ ${}]*}/';

    private const HTML_TAG_PATTERN = '/<\/?(p|br|div|span|b|strong|i|em|u|ins|s|strike|del|a|ul|ol|li|h[1-6]|code|pre|blockquote|img|hr|table|thead|tbody|tr|td|th|tg-spoiler|tg-emoji|tg-time)\b[^>]*>/i';

    private const HTML_NAMED_ENTITIES = ['lt', 'gt', 'amp', 'quot'];

    private const ALLOWED_HTML = [
        'b'          => [],
        'strong'     => [],
        'i'          => [],
        'em'         => [],
        'u'          => [],
        'ins'        => [],
        's'          => [],
        'strike'     => [],
        'del'        => [],
        'tg-spoiler' => [],
        'a'          => ['href' => true],
        'tg-emoji'   => ['emoji-id' => true],
        'tg-time'    => ['unix' => true, 'format' => true],
        'code'       => ['class' => true],
        'pre'        => [],
        'blockquote' => ['expandable' => true],
    ];

    public static function html($body, $fieldValues)
    {
        $template = static::toTelegramHtml((string) $body);

        $message = static::substituteFields(
            $template,
            $fieldValues,
            fn ($value) => static::containsHtml($value)
                ? static::toTelegramHtml($value)
                : htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')
        );

        return trim($message);
    }

    public static function markdownV2($body, $fieldValues)
    {
        $body = (string) $body;
        $template = static::containsHtml($body) ? wp_strip_all_tags(static::htmlToMarkdown($body)) : $body;

        return trim(static::substituteFields($template, $fieldValues, [static::class, 'escapeMarkdownV2']));
    }

    public static function legacyMarkdown($body, $fieldValues)
    {
        return wp_strip_all_tags(static::htmlToMarkdown(Common::replaceFieldWithValue($body, $fieldValues)));
    }

    public static function escapeMarkdownV2($text)
    {
        return preg_replace('/([_*\[\]()~`>#+\-=|{}.!\\\\])/', '\\\\$1', (string) $text);
    }

    public static function toPlainText($text, $parseMode)
    {
        if ($parseMode === 'HTML') {
            return html_entity_decode(wp_strip_all_tags($text, false), ENT_QUOTES | ENT_HTML5, 'UTF-8');
        }

        if ($parseMode === 'MarkdownV2') {
            return preg_replace('/\\\\([\x01-\x7e])/', '$1', $text);
        }

        return $text;
    }

    public static function visibleLength($text, $parseMode)
    {
        return static::utf16Length(static::toPlainText((string) $text, $parseMode));
    }

    public static function split($text, $parseMode, $limit = self::TEXT_LIMIT)
    {
        $parts = [];
        $current = '';

        foreach (explode("\n", (string) $text) as $line) {
            $candidate = $current === '' ? $line : $current . "\n" . $line;

            if (static::visibleLength($candidate, $parseMode) <= $limit) {
                $current = $candidate;

                continue;
            }

            if ($current !== '') {
                $parts[] = ['text' => $current, 'parse_mode' => $parseMode];
                $current = '';
            }

            if (static::visibleLength($line, $parseMode) <= $limit) {
                $current = $line;

                continue;
            }

            foreach (static::splitPlainText(static::toPlainText($line, $parseMode), $limit) as $piece) {
                $parts[] = ['text' => $piece, 'parse_mode' => null];
            }
        }

        if (trim(static::toPlainText($current, $parseMode)) !== '') {
            $parts[] = ['text' => $current, 'parse_mode' => $parseMode];
        }

        return $parts;
    }

    public static function htmlToMarkdown($html)
    {
        $patterns = [
            '/<b>(.*?)<\/b>/s'                                                    => '*$1*',
            '/<strong>(.*?)<\/strong>/s'                                          => '*$1*',
            '/<i>(.*?)<\/i>/s'                                                    => '_$1_',
            '/<ul>(.*?)<\/ul>/s'                                                  => "\n $1\n",
            '/<ol>(.*?)<\/ol>/s'                                                  => "\n $1\n",
            '/<li>(.*?)<\/li>/s'                                                  => "• $1\n",
            '/<a title="(.*)" href="(.*?)" target="(.*)" rel="(.*)">(.*?)<\/a>/s' => '[$1]($2)',
            '/<a(.*)href="(.*?)"(.*)>(.*?)<\/a>/s'                                => '[$1]($2)',
            '/<img(.*)src="(.*?)"(.*)alt="(.*?)"(.*)>/s'                          => '$2',
            '/<code>(.*?)<\/code>/s'                                              => "```\n$1\n```",
            '/<pre>(.*?)<\/pre>/s'                                                => "```\n$1\n```",
            '/<h1>(.*?)<\/h1>/s'                                                  => "$1\n",
            '/<h2>(.*?)<\/h2>/s'                                                  => "$1\n",
            '/<h3>(.*?)<\/h3>/s'                                                  => "$1\n",
            '/<h4>(.*?)<\/h4>/s'                                                  => "$1\n",
            '/<h5>(.*?)<\/h5>/s'                                                  => "$1\n",
            '/<h6>(.*?)<\/h6>/s'                                                  => "$1\n",
            '/<p>(.*?)<\/p>/s'                                                    => "$1\n",
            '/<br>(.*?)<\/br>/s'                                                  => "\n",
            '/<del>(.*?)<\/del>/s'                                                => '~$1~',
            '/<s>(.*?)<\/s>/s'                                                    => '~$1~',
        ];

        $markdown = preg_replace(array_keys($patterns), array_values($patterns), $html);

        return str_replace(['**', '\*', '\_', '\|', '\~'], ['*', '*', '_', '|', '~'], $markdown);
    }

    private static function substituteFields($template, $fieldValues, callable $escape)
    {
        return preg_replace_callback(
            self::FIELD_PATTERN,
            fn ($match) => $escape((string) Common::replaceFieldWithValue($match[0], $fieldValues)),
            $template
        );
    }

    private static function containsHtml($text)
    {
        return (bool) preg_match(self::HTML_TAG_PATTERN, (string) $text);
    }

    private static function toTelegramHtml($html)
    {
        $patterns = [
            '/\r\n?/'                                   => "\n",
            '/<img\b[^>]*\bsrc="([^"]*)"[^>]*>/i'       => '$1',
            '/<br\s*\/?>/i'                             => "\n",
            '/<\/(p|div|h[1-6])>/i'                     => "\n",
            '/<h[1-6][^>]*>(.*?)(?=\n|$)/is'            => '<b>$1</b>',
            '/<li[^>]*>(.*?)<\/li>\s*/is'               => "• $1\n",
            '/<\/?(ul|ol)[^>]*>\s*/i'                   => "\n",
        ];
        $html = preg_replace(array_keys($patterns), array_values($patterns), $html);

        do {
            $previous = $html;
            $html = preg_replace_callback(
                '/<span\b([^>]*)>((?:(?!<span\b).)*?)<\/span>/is',
                fn ($match) => static::convertSpan($match[2], $match[1]),
                $html
            );
        } while ($html !== $previous);

        $html = wp_kses($html, self::ALLOWED_HTML);
        $html = preg_replace('/<code\s+class="(?!language-)[^"]*">/i', '<code>', $html);

        return preg_replace_callback('/&([a-z][a-z0-9]*);/i', [static::class, 'decodeNamedEntity'], $html);
    }

    private static function convertSpan($text, $attributes)
    {
        if (preg_match('/class="[^"]*\btg-spoiler\b/i', $attributes)) {
            return "<tg-spoiler>{$text}</tg-spoiler>";
        }

        if (stripos($attributes, 'line-through') !== false) {
            $text = "<s>{$text}</s>";
        }

        if (stripos($attributes, 'underline') !== false) {
            $text = "<u>{$text}</u>";
        }

        return $text;
    }

    private static function decodeNamedEntity($match)
    {
        if (\in_array(strtolower($match[1]), self::HTML_NAMED_ENTITIES, true)) {
            return $match[0];
        }

        $decoded = html_entity_decode($match[0], ENT_QUOTES | ENT_HTML5, 'UTF-8');

        return $decoded === $match[0] ? '&amp;' . $match[1] . ';' : htmlspecialchars($decoded, ENT_NOQUOTES, 'UTF-8');
    }

    private static function utf16Length($text)
    {
        return (int) (\strlen(mb_convert_encoding($text, 'UTF-16LE', 'UTF-8')) / 2);
    }

    private static function splitPlainText($text, $limit)
    {
        $pieces = [];
        $current = '';
        $currentLength = 0;

        foreach (mb_str_split($text, 1, 'UTF-8') as $char) {
            $charLength = static::utf16Length($char);

            if ($currentLength + $charLength > $limit) {
                $pieces[] = $current;
                $current = '';
                $currentLength = 0;
            }

            $current .= $char;
            $currentLength += $charLength;
        }

        if ($current !== '') {
            $pieces[] = $current;
        }

        return $pieces;
    }
}
