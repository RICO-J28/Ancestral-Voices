/* AGSUR: ANCESTRAL VOICES — STORY DETAIL VIEW */
document.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("story");
    const stories = window.AGSUR_STORIES || [];
    const story = stories.find(item => item.id === id);
    const title = document.getElementById("storyTitle");
    const narrative = document.getElementById("storyNarrative");
    if (!story) {
        title.textContent = "Story Not Found";
        document.getElementById("storyLocation").textContent = "Please return to the Stories collection and choose an available story.";
        document.getElementById("writtenStoryTitle").textContent = "This story is not available";
        narrative.textContent = "The requested story could not be found.";
        document.getElementById("storyMoralSection").hidden = true;
        document.getElementById("storyReferences").hidden = true;
        document.getElementById("storyAudio").hidden = true;
        return;
    }
    document.title = story.title + " | Agsur: Ancestral Voices";
    title.textContent = story.title;
    document.getElementById("storyCategory").textContent = story.category;
    document.getElementById("storyLocation").textContent = story.location;
    document.getElementById("writtenStoryTitle").textContent = story.title;
    document.getElementById("audioStoryTitle").textContent = story.title + " — Audio Recording";
    // Reveal each sentence as it approaches the reader's reading area.
    // Sentences remain visible after they have appeared.
    const canObserve = "IntersectionObserver" in window;
    const revealObserver = canObserve
        ? new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0,
            rootMargin: "0px 0px -12% 0px"
        })
        : null;

    story.narrative.forEach(paragraph => {
        const paragraphGroup = document.createElement("p");
        paragraphGroup.className = "story-paragraph";

        // Split at sentence-ending punctuation while preserving punctuation.
        const sentences = paragraph.match(/[^.!?]+(?:[.!?]+[”’"')\]]*|$)/g) || [paragraph];

        sentences.forEach(sentence => {
            if (!sentence.trim()) return;

            const line = document.createElement("span");
            line.className = "story-sentence-reveal";
            line.textContent = sentence.trim();
            paragraphGroup.appendChild(line);

            if (revealObserver) {
                revealObserver.observe(line);
            } else {
                line.classList.add("is-visible");
            }
        });

        narrative.appendChild(paragraphGroup);
    });

    document.getElementById("storyMoral").textContent = story.moral;
    const note = document.getElementById("storyMoralNote");
    note.textContent = story.moralNote || "";
    note.hidden = !story.moralNote;
    const list = document.getElementById("referenceList");
    story.references.forEach(reference => {
        const li = document.createElement("li");
        li.textContent = reference;
        list.appendChild(li);
    });
});
