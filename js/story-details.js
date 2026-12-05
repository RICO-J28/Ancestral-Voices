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

    // Reveal each sentence as it approaches the reading area.
    // Sentences remain visible after they have appeared.
    const revealObserver = "IntersectionObserver" in window
        ? new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { root: null, threshold: 0, rootMargin: "0px 0px -12% 0px" })
        : null;

    story.narrative.forEach(paragraph => {
        const paragraphGroup = document.createElement("p");
        paragraphGroup.className = "story-paragraph";
        const sentences = paragraph.match(/[^.!?]+(?:[.!?]+[”’"')\]]*|$)/g) || [paragraph];
        sentences.forEach(sentence => {
            if (!sentence.trim()) return;
            const line = document.createElement("span");
            line.className = "story-sentence-reveal";
            line.textContent = sentence.trim();
            paragraphGroup.appendChild(line);
            if (revealObserver) revealObserver.observe(line);
            else line.classList.add("is-visible");
        });
        narrative.appendChild(paragraphGroup);
    });

    document.getElementById("storyMoral").textContent = story.moral || "";
    const note = document.getElementById("storyMoralNote");
    note.textContent = story.moralNote || "";
    note.hidden = !story.moralNote;
    const list = document.getElementById("referenceList");
    (story.references || []).forEach(reference => {
        const li = document.createElement("li");
        li.textContent = reference;
        list.appendChild(li);
    });

    // Match each recording to its story. No autoplay: visitors choose when to listen.
    const audioFiles = {
        "tale-of-kamanduan": "../assets/audio/tale-of-kamanduan.mp3",
        "to-mahaba-no-bubue-ni-igi": "../assets/audio/mahaba-no-bubue-ni-igi.mp3",
        "legend-of-motong-falls": "../assets/audio/legend-of-motong-falls.mp3"
    };
    const audioContainer = document.querySelector("#storyAudio .audio-player-container");
    const audioPath = audioFiles[story.id];

    if (audioContainer && audioPath) {
        audioContainer.replaceChildren();
        const information = document.createElement("div");
        information.className = "audio-information";

        const audioTitle = document.createElement("h3");
        audioTitle.textContent = story.title + " — Audio Recording";

        const description = document.createElement("p");
        description.textContent = "Listen to the recorded version of this story. Use the audio controls to play, pause, or adjust the volume.";

        const player = document.createElement("audio");
        player.className = "story-audio-player";
        player.controls = true;
        player.preload = "metadata";
        player.setAttribute("aria-label", "Audio recording of " + story.title);

        const source = document.createElement("source");
        source.src = audioPath;
        source.type = "audio/mpeg";
        player.appendChild(source);

        const fallback = document.createElement("p");
        fallback.className = "audio-fallback";
        fallback.textContent = "Your browser does not support the audio player. Please try a current version of Chrome, Edge, Firefox, or Safari.";
        player.appendChild(fallback);

        information.append(audioTitle, description, player);
        audioContainer.appendChild(information);
    }
});
