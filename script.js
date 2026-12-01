function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString("en-MY", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    const clock = document.getElementById("live-clock");

    if (clock) {
        clock.textContent = "Your time, right now: " + time;
    }

    const greeting = document.getElementById("greeting");

    if (greeting) {
        const hour = now.getHours();

        if (hour < 12) {
            greeting.textContent = "A lovely morning to you.";
        } else if (hour < 18) {
            greeting.textContent = "A little afternoon pause.";
        } else {
            greeting.textContent = "A quiet evening moment.";
        }
    }
}

updateClock();

setInterval(updateClock, 1000);


/* =====================================
   DREAM DESTINATIONS IMAGE MAP
===================================== */

const dreamImage = document.getElementById("dream-map-image");

if (dreamImage) {

    const areas = document.querySelectorAll("#dreammap area");

    const originalCoordinates = [
        [0, 0, 720, 426],
        [0, 427, 720, 852],
        [0, 853, 720, 1280]
    ];

    function resizeDreamMap() {

        const scaleX = dreamImage.clientWidth / 720;
        const scaleY = dreamImage.clientHeight / 1280;

        areas.forEach((area, index) => {

            const scaled = originalCoordinates[index].map(
                (coordinate, i) =>
                    Math.round(
                        coordinate * (i % 2 === 0 ? scaleX : scaleY)
                    )
            );

            area.coords = scaled.join(",");
        });
    }

    dreamImage.addEventListener("load", resizeDreamMap);
    window.addEventListener("resize", resizeDreamMap);

    if (dreamImage.complete) {
        resizeDreamMap();
    }

}

/* =====================================
   INTERACTIVE VINYL AUDIO PLAYER
===================================== */

const mySong = document.getElementById("mySong");
const vinylTrigger = document.getElementById("vinylTrigger");
const vinylRecord = document.querySelector(".vinyl-record");

if (mySong && vinylTrigger && vinylRecord) {

    vinylTrigger.addEventListener("click", function () {

        if (mySong.paused) {

            mySong.play().catch(error => {
                console.log("Audio could not play:", error);
            });

        } else {

            mySong.pause();

        }

    });

    mySong.addEventListener("play", function () {
        vinylRecord.classList.add("playing");

        vinylTrigger.setAttribute(
            "aria-label",
            "Pause High Hopes by Gabriela Bee"
        );
    });

    mySong.addEventListener("pause", function () {
        vinylRecord.classList.remove("playing");

        vinylTrigger.setAttribute(
            "aria-label",
            "Play High Hopes by Gabriela Bee"
        );
    });

    mySong.addEventListener("ended", function () {
        vinylRecord.classList.remove("playing");

        vinylTrigger.setAttribute(
            "aria-label",
            "Play High Hopes by Gabriela Bee"
        );
    });

}
// =====================================
// LIVE SEARCH TOGGLE
// =====================================

const searchToggle = document.getElementById("search-toggle");
const searchBox = document.getElementById("search-box");
const searchInput = document.getElementById("site-search");

if (searchToggle && searchBox) {

    searchToggle.addEventListener("click", function () {

        searchBox.classList.toggle("show");

        if (searchBox.classList.contains("show")) {
            searchInput.focus();
        }

    });

}


// =====================================
// LIVE SEARCH RESULTS
// =====================================

const searchResults = document.getElementById("search-results");

const websitePages = [
    {
        title: "Home",
        description: "Welcome to my little world",
        url: "index.html",
        keywords: "home welcome little world raiyana",
        icon: "fa-house"
    },
    {
        title: "About",
        description: "Get to know me and my interests",
        url: "about.html",
        keywords: "about me biodata profile personal details hobbies",
        icon: "fa-user"
    },
    {
        title: "My Journey",
        description: "My experiences and achievements",
        url: "experience.html",
        keywords: "journey experience internship activities achievements university",
        icon: "fa-star"
    },
    {
        title: "Education",
        description: "My academic journey and milestones",
        url: "education.html",
        keywords: "education school uitm learning academic studies",
        icon: "fa-graduation-cap"
    },
    {
        title: "Family",
        description: "The people closest to my heart",
        url: "family.html",
        keywords: "family friends loved ones memories",
        icon: "fa-heart"
    },
    {
        title: "Gallery",
        description: "Photos, videos and little memories",
        url: "gallery.html",
        keywords: "gallery photos pictures videos memories adventures",
        icon: "fa-images"
    },
    {
        title: "Contact",
        description: "Get in touch with me",
        url: "contact.html",
        keywords: "contact email message get in touch",
        icon: "fa-envelope"
    }
];

if (searchInput && searchResults) {

    searchInput.addEventListener("input", function () {

        const keyword = searchInput.value.toLowerCase().trim();

        searchResults.innerHTML = "";

        if (keyword === "") {

            searchResults.innerHTML =
                '<p class="search-hint">Start typing to explore my little world ♡</p>';

            return;
        }

        const matchedPages = websitePages.filter(function (page) {

            return (
                page.title.toLowerCase().includes(keyword) ||
                page.description.toLowerCase().includes(keyword) ||
                page.keywords.toLowerCase().includes(keyword)
            );

        });

        if (matchedPages.length > 0) {

            matchedPages.forEach(function (page) {

                const result = document.createElement("a");

                result.href = page.url;
                result.className = "search-result";

                result.innerHTML = `
                    <i class="fa-solid ${page.icon}"></i>
                    <span>
                        <strong>${page.title}</strong>
                        <small>${page.description}</small>
                    </span>
                `;

                searchResults.appendChild(result);

            });

        } else {

            searchResults.innerHTML =
                '<p class="search-empty">Oops! Nothing found here ♡</p>';

        }

    });

}

// =====================================
// CLOSE SEARCH WHEN CLICKING OUTSIDE
// =====================================

document.addEventListener("click", function (event) {

    const navSearch = document.querySelector(".nav-search");

    if (
        navSearch &&
        !navSearch.contains(event.target) &&
        searchBox
    ) {
        searchBox.classList.remove("show");
    }

});

// =====================================
// CLOSE SEARCH WITH ESCAPE KEY
// =====================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && searchBox) {

        searchBox.classList.remove("show");

        if (searchInput) {
            searchInput.value = "";
        }

        if (searchResults) {
            searchResults.innerHTML = "";
        }

    }

});

/* ==================================
   GALLERY VIDEO EFFECTS
=================================== */

// VIDEO SLOW MOTION
document.querySelectorAll('.video-card video').forEach(video => {

    video.playbackRate = 0.5;

    // VIDEO CLICK TO ZOOM
    video.addEventListener('click', function() {
        this.classList.toggle('video-zoomed');
    });

});

