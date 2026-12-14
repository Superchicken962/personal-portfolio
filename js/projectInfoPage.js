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

    return q ? parseInt(q) : null;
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
    console.log(navEl);
    navEl.classList.add("active");
}