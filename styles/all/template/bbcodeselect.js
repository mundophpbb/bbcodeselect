(function () {
    'use strict';

    function getConfig() {
        var node = document.getElementById('bbcodeselect-config');

        return {
            label: node ? (node.getAttribute('data-label') || 'Custom BBCodes') : 'Custom BBCodes',
            placeholder: node ? (node.getAttribute('data-placeholder') || 'Custom BBCodes') : 'Custom BBCodes',
            title: node ? (node.getAttribute('data-title') || 'Insert a custom BBCode') : 'Insert a custom BBCode',
            threshold: node ? parseInt(node.getAttribute('data-threshold'), 10) || 22 : 22
        };
    }

    function getToolbarContainers() {
        return document.querySelectorAll('#format-buttons, .format-buttons');
    }

    function getCustomButtons(toolbar, threshold) {
        var buttons = Array.prototype.slice.call(toolbar.querySelectorAll('button[name^="addbbcode"], input[name^="addbbcode"]'));

        return buttons.filter(function (button) {
            var name = button.getAttribute('name') || '';
            var matches = name.match(/^addbbcode(-?\d+)$/);

            if (!matches) {
                return false;
            }

            var id = parseInt(matches[1], 10);

            if (isNaN(id) || id < threshold) {
                return false;
            }

            if (button.classList.contains('bbcodeselect-generated')) {
                return false;
            }

            return true;
        });
    }

    function triggerNativeButton(button) {
        if (!button) {
            return;
        }

        if (typeof button.click === 'function') {
            button.click();
            return;
        }

        var event = document.createEvent('MouseEvents');
        event.initEvent('click', true, true);
        button.dispatchEvent(event);
    }

    function buildSelect(toolbar, customButtons, config) {
        if (!customButtons.length || toolbar.getAttribute('data-bbcodeselect-ready') === '1') {
            return;
        }

        var wrapper = document.createElement('span');
        wrapper.className = 'bbcodeselect-wrapper';

        var select = document.createElement('select');
        select.className = 'bbcodeselect-select';
        select.setAttribute('aria-label', config.label);
        select.setAttribute('title', config.title);

        var defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = config.placeholder;
        select.appendChild(defaultOption);

        customButtons.forEach(function (button, index) {
            var label = (button.textContent || button.value || '').replace(/\s+/g, ' ').trim();
            var title = button.getAttribute('title') || label;
            var option = document.createElement('option');

            button.classList.add('bbcodeselect-hidden-custom');
            button.setAttribute('data-bbcodeselect-index', index);

            option.value = String(index);
            option.textContent = label || ('BBCode ' + index);
            option.title = title;
            select.appendChild(option);
        });

        select.addEventListener('change', function () {
            var selectedIndex = parseInt(select.value, 10);

            if (isNaN(selectedIndex) || !customButtons[selectedIndex]) {
                select.selectedIndex = 0;
                return;
            }

            triggerNativeButton(customButtons[selectedIndex]);
            select.selectedIndex = 0;
        });

        wrapper.appendChild(select);

        var anchor = customButtons[0];
        if (anchor && anchor.parentNode) {
            anchor.parentNode.insertBefore(wrapper, anchor);
        } else {
            toolbar.appendChild(wrapper);
        }

        toolbar.setAttribute('data-bbcodeselect-ready', '1');
    }

    function init() {
        var config = getConfig();
        var toolbars = getToolbarContainers();

        if (!toolbars.length) {
            return;
        }

        Array.prototype.forEach.call(toolbars, function (toolbar) {
            var customButtons = getCustomButtons(toolbar, config.threshold);
            buildSelect(toolbar, customButtons, config);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
