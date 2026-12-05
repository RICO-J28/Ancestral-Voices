
/* ========================================
   AGSUR: ANCESTRAL VOICES
   STORIES JAVASCRIPT
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ========================================
       1. GET HTML ELEMENTS
    ======================================== */

    const storySearch = document.getElementById("storySearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const storyGrid = document.getElementById("storyGrid");
    const storyCount = document.getElementById("storyCount");
    const noResults = document.getElementById("noResults");

    // Stop if the Stories page elements are unavailable
    if (!storyGrid) {
        return;
    }

    const storyCards = Array.from(
        storyGrid.querySelectorAll(".story-card")
    );


    /* ========================================
       2. FILTER STORIES
    ======================================== */

    function filterStories() {

        const searchValue = storySearch
            ? storySearch.value.trim().toLowerCase()
            : "";

        const selectedCategory = categoryFilter
            ? categoryFilter.value
            : "all";

        let visibleCount = 0;

        storyCards.forEach(function (card) {

            const title = card.querySelector("h3");
            const description = card.querySelector("p");
            const category = card.dataset.category || "";

            const titleText = title
                ? title.textContent.toLowerCase()
                : "";

            const descriptionText = description
                ? description.textContent.toLowerCase()
                : "";

            const matchesSearch =
                titleText.includes(searchValue) ||
                descriptionText.includes(searchValue) ||
                category.includes(searchValue);

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            const shouldShow = matchesSearch && matchesCategory;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleCount++;
            }

        });


        /* ========================================
           3. UPDATE STORY COUNT
        ======================================== */

        if (storyCount) {

            storyCount.textContent = visibleCount;

        }


        /* ========================================
           4. NO RESULTS MESSAGE
        ======================================== */

        if (noResults) {

            noResults.hidden = visibleCount !== 0;

        }

    }


    /* ========================================
       5. SEARCH EVENT
    ======================================== */

    if (storySearch) {

        storySearch.addEventListener("input", filterStories);

    }


    /* ========================================
       6. CATEGORY FILTER EVENT
    ======================================== */

    if (categoryFilter) {

        categoryFilter.addEventListener("change", filterStories);

    }


    /* ========================================
       7. INITIALIZE
    ======================================== */

    filterStories();

});
