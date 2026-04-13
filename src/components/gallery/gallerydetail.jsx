import { useState } from "react";
import './gallerydetail.css'
import FaChevronLeft from "../fachevronleft";
import FaChevronRight from "../fachevronright";

export default function GalleryDetail({ sprites }) {
    /* here we will create and array and extract images from the pokemon.sprites object. since its an object we will use object.value */

    const imageArray = Object.values(sprites.other["official-artwork"])
    const [currentSlide, setCurrentSlide] = useState(0);

    // on click to next image
    function nextSlide() {
        let arrayLength = imageArray.length - 1;
        if (currentSlide < arrayLength) {
            setCurrentSlide(currentSlide + 1);
        }

        else {
            return
        }
    }
    // on click to previous image

    function prevSlide() {

        if (currentSlide == 0)
            return
        let arrayLength = imageArray.length;

        if (currentSlide < arrayLength) {
            console.log('currentSlide: ' + currentSlide);
            // setCurrentSlide(currentSlide - 1);
            setCurrentSlide((c) => c - 1)
        }

        else {
            return;
        }
    }
    return (

        <figure className="gallery">
            <div className="gallery__content">
                {/*   {currentSlide > 0 ? (<button className="gallery__right prev" onClick={prevSlide}>
                    <FaChevronLeft />
                </button>) : <div className="btn"></div>
                } */}
                <button className="gallery__right prev" onClick={prevSlide}>
                    <FaChevronLeft />
                </button>
                <img src={imageArray[currentSlide]} alt="pokemon" />
                {/*  {currentSlide < imageArray.length - 1 && (<button className="gallery__left next" onClick={nextSlide}>
                    <FaChevronRight />
                </button>)} */}
                <button className="gallery__left next" onClick={nextSlide}>
                    <FaChevronRight />
                </button>
            </div>
        </figure>


    )

}

/*<figure className="gallery">
            <div className="gallery__content">
                <button className="gallery__right prev" >&lt;</button>
                <img src={imageArray[currentSlide]} alt="pokemon" />
                <button className="gallery__left next">&gt;</button>
            </div>
        </figure>
 */
// console.log(sprites.other["official-artwork"].front_default);
