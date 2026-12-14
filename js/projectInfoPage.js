function populateProjectNav() {
    const nav = document.querySelector(".projectList");
    nav.innerHTML = "";

    const active = getActiveProject();

    for (let i = 0; i < Projects.length; i++) {
        const p = Projects[i];

        const el = document.createElement("a");
        el.className = "link";
        el.setAttribute("data-idx", i);
        if (active == i) el.classList.add("active");
        if (p.favourite) el.classList.add("favourite");

        el.innerHTML = `
            <span class="name">${p.name}</span>
        `;

        el.addEventListener("click", () => {
            loadProjectToPage(i);
        });

        nav.appendChild(el);
    }
}
populateProjectNav();

function getActiveProject() {
    const url = new URL(window.location.href);
    const q = url.searchParams.get("p");

    return q ? q : null;
}

function loadProjectToPage(projectIdx) {
    const p = Projects[projectIdx];
    if (!p) return;

    console.log(p);

    // Update query parameter in url.
    const newUrl = new URL(window.location.href);
    newUrl.searchParams.set("p", projectIdx);
    window.history.pushState(null, null, newUrl.href);

    // REmove active class from all links, then add to selected.
    document.querySelectorAll(".projectList .link").forEach(p => p.classList.remove("active"));
    const navEl = document.querySelector(`.projectList .link[data-idx='${projectIdx}']`);
    navEl.classList.add("active");

    const container = document.querySelector(".content .projectInfo");
    container.innerHTML = `
        <h1>${p.name} <span class="year">${p.year}</span></h1>
        <span class="languages">${p.languages.map(language => {
            const iconUrl = languageInfo[language]?.icon;
            const colour = languageInfo[language]?.colour;

            return `<span class="language ${language}"><span class="language_icon useIcon" style="background-image: url(${iconUrl}); background-color: ${colour}"></span> ${language}</span>`;
        }).join("")}</span>
        <hr>

        <p>${p.description}</p>
    `;

    if (p.assets.length > 0) {
        const images = new ImageCarousel();
        images.addImages(...p.assets.map(a => {
            return {
                description: a.desc,
                source: `assets/projects/${a.filename}`
            };
        }));
        
        images.addTo(container);

        // setInterval(() => images.next(), 2000);
    }
}

// Load project on page load if specified in url.
const preActive = getActiveProject();
// If we are given a name, search for the index and load using the found index.
if (isNaN(preActive)) loadProjectToPage(Projects.findIndex(p => p.name == preActive));
else if (preActive != null) loadProjectToPage(preActive);