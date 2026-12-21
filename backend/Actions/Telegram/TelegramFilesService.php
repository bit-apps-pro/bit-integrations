<?php

namespace BitApps\Integrations\Actions\Telegram;

use BitApps\Integrations\Core\Util\Common;
use BitApps\Integrations\Core\Util\HttpHelper;
use CURLFile;

final class TelegramFilesService
{
    private const MEDIA_GROUP_LIMIT = 10;

    private $_defaultHeader;

    private $_payloadBoundary;

    public function __construct()
    {
        $this->_payloadBoundary = wp_generate_password(24);
        $this->_defaultHeader['Content-Type'] = 'multipart/form-data; boundary=' . $this->_payloadBoundary;
    }

    public function uploadFiles($apiEndPoint, $data)
    {
        $safePath = Common::safeUploadFilePath($data['photo']);
        if ($safePath === '') {
            return false;
        }

        $mimeType = mime_content_type($safePath);
        $fileType = explode('/', $mimeType);

        switch ($fileType[0]) {
            case 'image':
                $apiMethod = '/sendPhoto';
                $param = 'photo';

                break;

            case 'audio':
                $apiMethod = '/sendAudio';
                $param = 'audio';

                break;
            case 'video':
                $apiMethod = '/sendVideo';
                $param = 'video';

                break;

            default:
                $apiMethod = '/sendDocument';
                $param = 'document';

                break;
        }
        $uploadFileEndpoint = $apiEndPoint . $apiMethod;

        $data[$param] = new CURLFile($safePath);

        if ($param != 'photo') {
            unset($data['photo']);
        }

        return HttpHelper::post(
            $uploadFileEndpoint,
            $data,
            [
                'Content-Type' => 'multipart/form-data',
            ]
        );
    }

    public function uploadMultipleFiles($apiEndPoint, $data)
    {
        $caption = $data['caption'] ?? '';
        $parseMode = $data['parse_mode'] ?? null;
        $response = false;

        foreach (static::groupMedia($data['media']) as $group) {
            foreach (array_chunk($group, self::MEDIA_GROUP_LIMIT) as $album) {
                $response = \count($album) === 1
                    ? $this->uploadFiles($apiEndPoint, static::captioned(['chat_id' => $data['chat_id'], 'photo' => $album[0]['path']], $caption, $parseMode))
                    : $this->sendMediaGroup($apiEndPoint, $data['chat_id'], $album, $caption, $parseMode);
                $response = \is_string($response) ? json_decode($response) : $response;
                $caption = '';

                if (empty($response->ok)) {
                    return $response;
                }
            }
        }

        return $response;
    }

    private function sendMediaGroup($apiEndPoint, $chatId, array $album, $caption, $parseMode)
    {
        $postFields = ['chat_id' => $chatId];
        $media = [];

        foreach ($album as $index => $item) {
            $attachName = "file{$index}";
            $mediaItem = ['type' => $item['type'], 'media' => "attach://{$attachName}"];
            $media[] = $index === 0 ? static::captioned($mediaItem, $caption, $parseMode) : $mediaItem;
            $postFields[$attachName] = new CURLFile($item['path']);
        }

        $postFields['media'] = wp_json_encode($media);

        return HttpHelper::post(
            $apiEndPoint . '/sendMediaGroup',
            $postFields,
            [
                'Content-Type' => 'multipart/form-data',
            ]
        );
    }

    private static function groupMedia(array $files)
    {
        $groups = [];

        foreach ($files as $file) {
            $safePath = Common::safeUploadFilePath($file);
            if ($safePath === '') {
                continue;
            }

            $type = static::mediaType((string) mime_content_type($safePath));
            $groupKey = \in_array($type, ['photo', 'video'], true) ? 'visual' : $type;
            $groups[$groupKey][] = ['type' => $type, 'path' => $safePath];
        }

        return array_values($groups);
    }

    private static function mediaType($mimeType)
    {
        $fileType = explode('/', $mimeType)[0];

        if ($fileType === 'image') {
            return 'photo';
        }

        return \in_array($fileType, ['video', 'audio'], true) ? $fileType : 'document';
    }

    private static function captioned(array $item, $caption, $parseMode)
    {
        if ($caption === '') {
            return $item;
        }

        $item['caption'] = $caption;

        if (!empty($parseMode)) {
            $item['parse_mode'] = $parseMode;
        }

        return $item;
    }
}
