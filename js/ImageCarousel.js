/**
 * @typedef { Object } CarouselImageData
 * @property { String } description - Description / label of image.
 * @property { String } source - Source / path.
 */

class ImageCarousel {
    #element;
    /** @type { CarouselImageData[] } */
    #images = [];
    
    constructor() {
        this.#element = document.createElement("div");
        this.#element.className = "imageCarousel";

        this.#element.innerHTML = `
            <div class="images"></div>

            <div class="buttons">
                <div class="button prev"><i class="fa fa-arrow-left"></i></div>
                <div class="button next"><i class="fa fa-arrow-right"></i></div>
            </div>
        `;

        this.#element.querySelector(".buttons .prev").addEventListener("click", () => this.previous());
        this.#element.querySelector(".buttons .next").addEventListener("click", () => this.next());
    }

    #getButtons() {
        return {
            next: this.#element.querySelector(".buttons .next"),
            prev: this.#element.querySelector(".buttons .prev")
        }
    }

    /**
     * Add element to given container.
     * 
     * @param { HTMLElement } container
     */
    addTo(container) {
        container.appendChild(this.#element);
    }

    #updateImages() {
        this.#element.querySelector(".images").innerHTML = this.#images.map((img, i) => {
            return `
                <div class="image ${i == 0 ? "active" : ""}">
                    <img src="${img.source}" />
                    <p class="label">${img.description}</p>
                </div>
            `;
        }).join("");

        // Hide buttons if there is no more than 1 image.
        const { next, prev } = this.#getButtons();
        if (this.#images.length > 1) {
            next.classList.remove("hidden");
            prev?.classList.remove("hidden");
        } else {
            next.classList.add("hidden");
            prev?.classList.add("hidden");
        }
    }

    /**
     * Add one or more image to the carousel.
     * 
     * @param  { ...CarouselImageData } images 
     */
    addImages(...images) {
        this.#images.push(...images);
        this.#updateImages();
    }

    #currentImgIndex = 0;

    #setIndex(idx) {
        const imgs = this.#element.querySelectorAll(".image");

        imgs.forEach(img => img.classList.remove("active"));
        imgs[idx].classList.add("active");
    }

    next() {
        this.#currentImgIndex = (this.#currentImgIndex + 1) % this.#images.length;
        this.#setIndex(this.#currentImgIndex);
    }

    previous() {
        if (this.#currentImgIndex == 0) this.#currentImgIndex = this.#images.length;

        this.#currentImgIndex = (this.#currentImgIndex - 1) % this.#images.length;
        this.#setIndex(this.#currentImgIndex);
    }
}