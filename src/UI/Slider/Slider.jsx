/* eslint-disable react/prop-types */
import { useEffect, useState, useRef } from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close";
import classes from "./Slider.module.scss";
import { createPortal } from "react-dom";

const Slider = ({ project }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(1);
  const [imageInlarged, setImageInlarged] = useState(null);
  const sliderRef = useRef(null);

  useEffect(() => {
    setCurrentSlideIndex(1);
  }, []);

  const updateCurrentSlideIndex = () => {
    const slider = sliderRef.current;
    const slides = slider.querySelectorAll(`.${classes.sliderImageContainer}`);
    const slideWidth = slides[0].offsetWidth;
    const scrollPosition = slider.scrollLeft;
    const newSlideIndex = Math.round(scrollPosition / slideWidth);

    setCurrentSlideIndex(newSlideIndex + 1);
  };

  const nextSlideHandler = () => {
    const slider = sliderRef.current;
    const slides = slider.querySelectorAll(`.${classes.sliderImageContainer}`);
    const slideCount = slides.length;

    if (currentSlideIndex < slideCount) {
      setCurrentSlideIndex((prevIndex) => prevIndex + 1);
      slides[currentSlideIndex].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  };

  const prevSlideHandler = () => {
    const slider = sliderRef.current;
    const slides = slider.querySelectorAll(`.${classes.sliderImageContainer}`);

    if (currentSlideIndex > 1) {
      setCurrentSlideIndex((prevIndex) => prevIndex - 1);
      slides[currentSlideIndex - 2].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  };

  useEffect(() => {
    const slider = sliderRef.current;
    slider.addEventListener("scroll", updateCurrentSlideIndex);

    return () => {
      slider.removeEventListener("scroll", updateCurrentSlideIndex);
    };
  }, []);

  const inlargeHandler = (image) => {
    setImageInlarged(image);
  };

  const removeInlargedHandler = () => {
    setImageInlarged(null);
  };

  const sliderImages = project?.sliderImages?.map((image, index) => (
    <li className={classes.sliderImageContainer} key={index}>
      <img
        onClick={inlargeHandler.bind(this, image)}
        className={classes.sliderImage}
        src={image}
        alt={project.name}
        loading="lazy"
      />
    </li>
  ));

  const inlargedImageElement = createPortal(
    <div className={classes.imageInlarged} onClick={removeInlargedHandler}>
      <button className={classes.closeImage} onClick={removeInlargedHandler}>
        <CloseIcon
          sx={{
            fontSize: {
              md: 24,
              lg: 32,
              xl: 40,
            },
            color: "black",
            borderRadius: "50%",
          }}
        />
      </button>
      <img
        className={classes.image}
        src={imageInlarged}
        alt={project.name}
        onClick={(e) => e.stopPropagation()}
      />
    </div>,
    document.body
  );

  return (
    <div className={classes.sliderContainer} key={project.id}>
      {imageInlarged && inlargedImageElement}
      <button
        className={`${classes.button} ${classes.prev}`}
        onClick={prevSlideHandler}
      >
        <ChevronLeftIcon
          sx={{
            fontSize: {
              md: 24,
              lg: 32,
              xl: 40,
            },
            color: "white",
            verticalAlign: "middle",
            borderRadius: "50%",
          }}
        />
      </button>
      <ul ref={sliderRef} className={classes.slider}>
        {sliderImages}
      </ul>
      <button
        className={`${classes.button} ${classes.next}`}
        onClick={nextSlideHandler}
      >
        <ChevronRightIcon
          sx={{
            fontSize: {
              md: 24,
              lg: 32,
              xl: 40,
            },
            color: "white",
            verticalAlign: "middle",
            borderRadius: "50%",
          }}
        />
      </button>
    </div>
  );
};

export default Slider;
