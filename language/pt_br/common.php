<?php
/**
 *
 * BBCode Select extension for the phpBB Forum Software package.
 *
 * @copyright (c) 2026 Mundo phpBB
 * @license GNU General Public License, version 2 (GPL-2.0-only)
 *
 */

if (!defined('IN_PHPBB')) {
    exit;
}

if (empty($lang) || !is_array($lang)) {
    $lang = [];
}

$lang = array_merge($lang, [
    'BBCODESELECT_LABEL' => 'BBCodes',
    'BBCODESELECT_PLACEHOLDER' => 'BBCodes',
    'BBCODESELECT_TITLE' => 'Inserir um BBCode personalizado',
]);
