'use strict';

document.addEventListener('DOMContentLoaded', () => {
    let scrollpos = window.scrollY;
    const header = document.getElementById("header");
    const navcontent = document.getElementById("nav-content");
    const feedbackButton = document.getElementById("navAction");
    const feedbackMenu = document.getElementById("feedbackMenu");
    const toToggle = document.querySelectorAll(".toggleColour");
    const navMenuDiv = document.getElementById("nav-content");
    const navMenu = document.getElementById("nav-toggle");
    const sectionLinks = Array.from(navcontent.querySelectorAll('ul a[href^="#"]'));
    const sections = sectionLinks
        .map((link) => document.getElementById(link.hash.slice(1)))
        .filter((section) => section !== null);
    document.onclick = check;

    function updateActiveNavLink() {
        const scrollMargin = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) || 0;
        const activationPoint = Math.max(header.offsetHeight, scrollMargin) + 1;
        let activeSection = null;

        for (const section of sections) {
            if (section.getBoundingClientRect().top <= activationPoint) {
                activeSection = section;
            } else {
                break;
            }
        }

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1) {
            activeSection = sections[sections.length - 1];
        }

        sectionLinks.forEach((link) => {
            const isActive = activeSection !== null && link.hash === `#${activeSection.id}`;
            link.classList.toggle("font-bold", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    document.addEventListener("scroll", function () {
        scrollpos = window.scrollY;
        if (scrollpos > 10) {
            header.classList.add("bg-white");
            feedbackButton.classList.remove("bg-white");
            feedbackButton.classList.add("gradient");
            feedbackButton.classList.remove("text-gray-800");
            feedbackButton.classList.add("text-white");
            for (var i = 0; i < toToggle.length; i++) {
                toToggle[i].classList.add("text-gray-800");
                toToggle[i].classList.remove("text-white");
            }
            header.classList.add("shadow");
            navcontent.classList.remove("bg-gray-100");
            navcontent.classList.add("bg-white");
        } else {
            header.classList.remove("bg-white");
            feedbackButton.classList.remove("gradient");
            feedbackButton.classList.add("bg-white");
            feedbackButton.classList.remove("text-white");
            feedbackButton.classList.add("text-gray-800");
            for (var i = 0; i < toToggle.length; i++) {
                toToggle[i].classList.add("text-white");
                toToggle[i].classList.remove("text-gray-800");
            }
            header.classList.remove("shadow");
            navcontent.classList.remove("bg-white");
            navcontent.classList.add("bg-gray-100");
        }
        updateActiveNavLink();
    });
    updateActiveNavLink();
    function setMenuOpen(open) {
        feedbackButton.setAttribute("aria-expanded", String(open));
        feedbackMenu.classList.toggle("hidden", !open);
    }

    feedbackButton.addEventListener("click", () => {
        const isOpen = feedbackButton.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isOpen);
    });

    document.addEventListener("click", (event) => {
        if (!event.target.closest("#navAction") && !event.target.closest("#feedbackMenu")) {
            setMenuOpen(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setMenuOpen(false);
            feedbackButton.focus();
        }
    });
    function check(e) {
        var target = (e && e.target) || (event && event.srcElement);


        if (!checkParent(target, navMenuDiv)) {

            if (checkParent(target, navMenu)) {

                if (navMenuDiv.classList.contains("hidden")) {
                    navMenuDiv.classList.remove("hidden");
                } else {
                    navMenuDiv.classList.add("hidden");
                }
            } else {
                navMenuDiv.classList.add("hidden");
            }
        }
    }
    function checkParent(t, elm) {
        while (t.parentNode) {
            if (t == elm) {
                return true;
            }
            t = t.parentNode;
        }
        return false;
    }
});