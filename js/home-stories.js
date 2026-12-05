
/* Smooth center-focused automatic story carousel
   Agsur: Ancestral Voices
*/
(() => {
    "use strict";

    const stage = document.getElementById("storyLoopTrack");
    const stories = window.AGSUR_STORIES;
    const previousButton = document.getElementById("storyCarouselPrev");
    const nextButton = document.getElementById("storyCarouselNext");

    if (!stage || !Array.isArray(stories) || stories.length === 0) {
        if (stage) {
            stage.innerHTML = '<p class="story-loop-loading">Stories are currently unavailable.</p>';
        }
        return;
    }

    let activeIndex = 0;
    let autoTimer = null;
    const AUTO_DELAY = 6500;

    const getStoryUrl = (story) =>
        `pages/story-details.html?story=${encodeURIComponent(story.id)}#storyText`;

    const categoryClass = (category = "") => {
        const value = category.toLowerCase();

        if (value.includes("epic")) return "epic";
        if (value.includes("folk")) return "folktale";
        if (value.includes("legend")) return "legend";

        return "traditional";
    };

    const createCard = (story, index) => {
        const article = document.createElement("article");

        article.className = `home-story-card ${categoryClass(story.category)}`;
        article.dataset.index = String(index);

        /* Clickable story image */
        const imageLink = document.createElement("a");
        imageLink.className = "home-story-image-link";
        imageLink.href = getStoryUrl(story);
        imageLink.setAttribute(
            "aria-label",
            `View ${story.title || "this story"}`
        );

        const image = document.createElement("img");

        image.className = "home-story-image";
        image.src = story.image || "assets/images/stories/story-placeholder.jpg";
        image.alt = `Cover image for ${story.title || "this story"}`;
        image.loading = "lazy";

        image.addEventListener("error", () => {
            image.hidden = true;
            article.classList.add("has-no-story-image");
        }, { once: true });

        imageLink.appendChild(image);

        const top = document.createElement("div");
        top.className = "home-story-card-top";

        const category = document.createElement("span");
        category.className = "home-story-category";
        category.textContent = story.category || "Traditional Story";

        const mark = document.createElement("span");
        mark.className = "home-story-mark";
        mark.setAttribute("aria-hidden", "true");
        mark.textContent = "✦";

        top.append(category, mark);

        const title = document.createElement("h3");
        title.textContent = story.title || "Untitled Story";

        const description = document.createElement("p");
        description.className = "home-story-description";
        description.textContent =
            story.description ||
            "Discover a story from the Manobo oral tradition.";

        const location = document.createElement("p");
        location.className = "home-story-location";
        location.textContent = story.location || "Agusan del Sur";

        const link = document.createElement("a");
        link.className = "home-story-link";
        link.href = getStoryUrl(story);
        link.textContent = "Read Story";
        link.setAttribute(
            "aria-label",
            `Read ${story.title || "this story"}`
        );

        article.append(
            imageLink,
            top,
            title,
            description,
            location,
            link
        );

        return article;
    };

    const cards = stories.map(createCard);
    stage.replaceChildren(...cards);

    function positionCards() {
        const total = cards.length;

        cards.forEach((card, index) => {
            card.classList.remove(
                "is-center",
                "is-before",
                "is-after",
                "is-hidden"
            );

            card.removeAttribute("aria-current");
            card.removeAttribute("aria-hidden");

            const links = card.querySelectorAll("a");

            links.forEach(link => {
                link.tabIndex = 0;
            });

            if (index === activeIndex) {
                card.classList.add("is-center");
                card.style.setProperty("--card-x", "0%");
                card.style.zIndex = "5";
                card.setAttribute("aria-current", "true");
                return;
            }

            const forward = (index - activeIndex + total) % total;
            const backward = (activeIndex - index + total) % total;
            const isAfter = forward <= backward;
            const distance = Math.min(forward, backward);

            if (total > 1 && distance === 1) {
                card.classList.add(isAfter ? "is-after" : "is-before");
                card.style.setProperty(
                    "--card-x",
                    isAfter ? "72%" : "-72%"
                );
                card.style.zIndex = "3";
            } else {
                card.classList.add("is-hidden");
                card.style.setProperty(
                    "--card-x",
                    isAfter ? "145%" : "-145%"
                );
                card.style.zIndex = "1";

                links.forEach(link => {
                    link.tabIndex = -1;
                });

                card.setAttribute("aria-hidden", "true");
            }
        });

        stage.dataset.activeIndex = String(activeIndex);
    }

    function stopAutoplay() {
        if (autoTimer !== null) {
            window.clearTimeout(autoTimer);
            autoTimer = null;
        }
    }

    function startAutoplay() {
        stopAutoplay();

        if (!document.hidden && cards.length > 1) {
            autoTimer = window.setTimeout(() => {
                activeIndex = (activeIndex + 1) % cards.length;
                positionCards();
                startAutoplay();
            }, AUTO_DELAY);
        }
    }

    function move(direction) {
        activeIndex =
            (activeIndex + direction + cards.length) % cards.length;

        positionCards();
        startAutoplay();
    }

    previousButton?.addEventListener("click", () => move(-1));
    nextButton?.addEventListener("click", () => move(1));

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stopAutoplay();
        } else {
            startAutoplay();
        }
    });

    positionCards();
    startAutoplay();
})();
