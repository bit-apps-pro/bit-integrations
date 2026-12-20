<?php

namespace BitApps\Integrations\Actions\Telegram;

use BitApps\Integrations\Core\Util\HttpHelper;
use BitApps\Integrations\Log\LogHandler;

class TelegramService
{
    private $_defaultHeader;

    private $_integrationID;

    private $_apiEndPoint;

    public function __construct($apiEndPoint, $integId)
    {
        $this->_defaultHeader['Content-Type'] = 'multipart/form-data';
        $this->_integrationID = $integId;
        $this->_apiEndPoint = $apiEndPoint;
    }

    public function sendMessages($data)
    {
        $insertRecordEndpoint = $this->_apiEndPoint . '/sendMessage';

        return HttpHelper::get($insertRecordEndpoint, $data, $this->_defaultHeader);
    }

    public function execute($integrationDetails, $fieldValues)
    {
        $formats = static::messageFormats($integrationDetails, $fieldValues);
        $chatId = $integrationDetails->chat_id;
        $files = static::attachedFiles($integrationDetails, $fieldValues);

        if (empty($files)) {
            $recordApiResponse = $this->sendText($chatId, $formats);
        } else {
            $recordApiResponse = $this->sendFiles($chatId, $files, $formats);
        }

        $type = 'insert';

        if (!empty($recordApiResponse) && isset($recordApiResponse->ok) && $recordApiResponse->ok == true) {
            LogHandler::save($this->_integrationID, ['type' => 'record', 'type_name' => $type], 'success', $recordApiResponse);
        } else {
            LogHandler::save($this->_integrationID, ['type' => 'record', 'type_name' => $type], 'error', $recordApiResponse);
        }

        return $recordApiResponse;
    }

    private static function messageFormats($integrationDetails, $fieldValues)
    {
        $legacyMessage = MessageFormatter::legacyMarkdown($integrationDetails->body, $fieldValues);
        $message = $integrationDetails->parse_mode === 'MarkdownV2'
            ? ['text' => MessageFormatter::markdownV2($integrationDetails->body, $fieldValues), 'parse_mode' => 'MarkdownV2']
            : ['text' => MessageFormatter::html($integrationDetails->body, $fieldValues), 'parse_mode' => 'HTML'];

        return [
            $message,
            ['text' => $legacyMessage, 'parse_mode' => 'Markdown'],
            ['text' => $legacyMessage, 'parse_mode' => null],
        ];
    }

    private static function attachedFiles($integrationDetails, $fieldValues)
    {
        if (empty($integrationDetails->actions->attachments)) {
            return [];
        }

        $file = null;

        foreach ($fieldValues as $fieldKey => $fieldValue) {
            if ($integrationDetails->actions->attachments == $fieldKey) {
                $file = $fieldValue;
            }
        }

        $file = self::getFiles($file);

        if (empty($file)) {
            return [];
        }

        return array_values((array) $file);
    }

    private function sendText($chatId, array $formats)
    {
        [$message] = $formats;

        if (MessageFormatter::visibleLength($message['text'], $message['parse_mode']) <= MessageFormatter::TEXT_LIMIT) {
            $response = $this->sendWithFallback(
                $formats,
                fn ($format) => $this->sendMessages(static::withParseMode(['chat_id' => $chatId, 'text' => $format['text']], $format['parse_mode']))
            );

            if (!static::isTooLongError($response)) {
                return $response;
            }
        }

        return $this->sendLongText($chatId, $message);
    }

    private function sendLongText($chatId, array $message)
    {
        $response = null;

        foreach (MessageFormatter::split($message['text'], $message['parse_mode']) as $part) {
            $plainPart = ['text' => MessageFormatter::toPlainText($part['text'], $part['parse_mode']), 'parse_mode' => null];
            $response = $this->sendWithFallback(
                [$part, $plainPart],
                fn ($format) => HttpHelper::post(
                    $this->_apiEndPoint . '/sendMessage',
                    static::withParseMode(['chat_id' => $chatId, 'text' => $format['text']], $format['parse_mode']),
                    $this->_defaultHeader
                )
            );

            if (empty($response->ok)) {
                return $response;
            }
        }

        return $response;
    }

    private function sendFiles($chatId, array $files, array $formats)
    {
        [$message] = $formats;
        $captionFits = MessageFormatter::visibleLength($message['text'], $message['parse_mode']) <= MessageFormatter::CAPTION_LIMIT;
        $captionFormats = $captionFits ? $formats : [['text' => '', 'parse_mode' => null]];
        $filesApiHelper = new TelegramFilesService();

        $response = $this->sendWithFallback(
            $captionFormats,
            function ($format) use ($filesApiHelper, $chatId, $files) {
                $data = static::withParseMode(['chat_id' => $chatId, 'caption' => $format['text']], $format['parse_mode']);

                if (\count($files) > 1) {
                    return $filesApiHelper->uploadMultipleFiles($this->_apiEndPoint, $data + ['media' => $files]);
                }

                return $filesApiHelper->uploadFiles($this->_apiEndPoint, $data + ['photo' => $files[0]]);
            }
        );

        if (!$captionFits && !empty($response->ok)) {
            return $this->sendText($chatId, $formats);
        }

        return $response;
    }

    private function sendWithFallback(array $formats, callable $send)
    {
        foreach ($formats as $format) {
            $response = $send($format);
            $response = \is_string($response) ? json_decode($response) : $response;

            if (!static::isEntityParseError($response)) {
                return $response;
            }
        }

        return $response;
    }

    private static function isEntityParseError($response)
    {
        return static::hasErrorDescription($response, "can't parse entities");
    }

    private static function isTooLongError($response)
    {
        return static::hasErrorDescription($response, 'is too long');
    }

    private static function hasErrorDescription($response, $needle)
    {
        return \is_object($response)
            && empty($response->ok)
            && isset($response->description)
            && stripos($response->description, $needle) !== false;
    }

    private static function withParseMode(array $data, $parseMode)
    {
        if (!empty($parseMode)) {
            $data['parse_mode'] = $parseMode;
        }

        return $data;
    }

    private static function getFiles($files)
    {
        $allFiles = [];
        if (\is_array($files)) {
            foreach ($files as $file) {
                if (\is_array($file)) {
                    $allFiles = self::getFiles($file);
                } else {
                    $allFiles[] = $file;
                }
            }
        } else {
            return $files;
        }

        return $allFiles;
    }
}
