
/* ========================================
   AGSUR: ANCESTRAL VOICES
   GENERAL SEARCH JAVASCRIPT
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    const searchInputs = document.querySelectorAll("[data-search-input]");

    searchInputs.forEach(function (searchInput) {

        const targetSelector = searchInput.dataset.searchTarget;

        if (!targetSelector) {
            return;
        }

        const searchContainer = document.querySelector(targetSelector);

        if (!searchContainer) {
            return;
        }

        const searchableItems = searchContainer.querySelectorAll(
            "[data-searchable]"
        );

        searchInput.addEventListener("input", function () {

            const searchValue = searchInput.value.trim().toLowerCase();

            searchableItems.forEach(function (item) {

                const searchableText = (
                    item.dataset.searchable ||
                    item.textContent
                ).toLowerCase();

                const matches = searchableText.includes(searchValue);

                item.hidden = !matches;

            });

        });

    });

});
