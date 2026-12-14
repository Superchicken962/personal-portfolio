function populateNotices() {
    const container = document.querySelector(".notices");
    container.innerHTML = "";

    for (const notice of Notices) {
        const el = document.createElement("div");
        el.className = "notice";

        const date = new Date(notice.date);
        
        el.innerHTML = `
            <h3 class="title">${notice.title}</h3>
            <p class="date">${date.toLocaleDateString("en-AU", { day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })}</p>

            <p class="content">${notice.description}</p>
        `;

        container.appendChild(el);
    }
}
populateNotices();