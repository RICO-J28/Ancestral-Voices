/* AGSUR: ANCESTRAL VOICES — STORIES LIBRARY */
document.addEventListener("DOMContentLoaded", function () {
    const storySearch = document.getElementById("storySearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const storyGrid = document.getElementById("storyGrid");
    const storyCount = document.getElementById("storyCount");
    const noResults = document.getElementById("noResults");
    if (!storyGrid || !Array.isArray(window.AGSUR_STORIES)) return;

    const defaultStoryImage = "../assets/images/stories/story-placeholder.jpg";

    function renderCards() {
        storyGrid.innerHTML = window.AGSUR_STORIES.map(story => {
            const categoryValue = story.category.toLowerCase().startsWith("legend") ? "legend" : story.category.toLowerCase();
            const image = story.image ? `../${story.image}` : defaultStoryImage;
            return `
                <article class="story-card" data-category="${categoryValue}">
                    <img class="story-card-image" src="${image}" alt="Cover image for ${escapeHTML(story.title)}" loading="lazy" onerror="this.hidden=true; this.parentElement.classList.add('story-card-no-image');">
                    <div class="story-card-content">
                        <span class="story-category">${escapeHTML(story.category)}</span>
                        <h3>${escapeHTML(story.title)}</h3>
                        <p>${escapeHTML(story.description)}</p>
                        <p class="story-location">${escapeHTML(story.location)}</p>
                        <div class="story-actions">
                            <a href="story-details.html?story=${encodeURIComponent(story.id)}#storyText" class="story-action read-action">Read Story</a>
                            <a href="story-details.html?story=${encodeURIComponent(story.id)}#storyAudio" class="story-action listen-action">Audio Info</a>
                        </div>
                    </div>
                </article>`;
        }).join("");
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
    }

    function filterStories() {
        const query = storySearch ? storySearch.value.trim().toLowerCase() : "";
        const selected = categoryFilter ? categoryFilter.value : "all";
        let visible = 0;
        storyGrid.querySelectorAll(".story-card").forEach(card => {
            const text = card.textContent.toLowerCase();
            const matchesQuery = text.includes(query);
            const matchesCategory = selected === "all" || card.dataset.category === selected;
            const show = matchesQuery && matchesCategory;
            card.hidden = !show;
            if (show) visible++;
        });
        if (storyCount) storyCount.textContent = visible;
        if (noResults) noResults.hidden = visible !== 0;
    }

    renderCards();
    filterStories();
    if (storySearch) storySearch.addEventListener("input", filterStories);
    if (categoryFilter) categoryFilter.addEventListener("change", filterStories);
});
