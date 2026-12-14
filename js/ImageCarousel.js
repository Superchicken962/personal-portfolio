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
                <div class="prev"><</div>
                <div class="next">></div>
            </div>
        `;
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

    next() {
        const imgs = this.#element.querySelectorAll(".image");
        this.#currentImgIndex = (this.#currentImgIndex + 1) % imgs.length;

        imgs.forEach(img => img.classList.remove("active"));
        imgs[this.#currentImgIndex].classList.add("active");

        console.log(this.#currentImgIndex);
    }

    previous() {
        
    }
}