function populateProjectNav() {
    const nav = document.querySelector(".projectList");
    nav.innerHTML = "";

    for (let i = 0; i < Projects.length; i++) {
        const p = Projects[i];

        const el = document.createElement("a");
        el.className = "link";
        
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

function loadProjectToPage(projectIdx) {
    const p = Projects[projectIdx];
    console.log(p);
}