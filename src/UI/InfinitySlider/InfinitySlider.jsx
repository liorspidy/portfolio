/* eslint-disable react/prop-types */
import { memo, useCallback, useEffect, useRef } from "react";
import classes from "./InfinitySlider.module.scss";
import { motion } from "framer-motion";

const InfinitySlider = memo(function InfinitySlider({items, isVisible, currentItem, setCurrentItem, logos}) {

  const orderedListRef = useRef([3, 4, 5, 1, 2]);
  const touchDelta = useRef(0);
  const touchStart = useRef(0);
  const carouselRef = useRef(null);

  const slideLeft = useCallback(() => {
    const list = [...orderedListRef.current];
    const lastItem = list.pop();
    list.unshift(lastItem);
    orderedListRef.current = list;
  }, []);

  const slideRight = useCallback(() => {
    const list = [...orderedListRef.current];
    const firstItem = list.shift();
    list.push(firstItem);
    orderedListRef.current = list;
  }, []);

  const itemPressHandler = useCallback((item, index) => {
    const list = [...orderedListRef.current];
    if (list[index] === 4) slideLeft();
    if (list[index] === 2) slideRight();
    setCurrentItem(item);
  }, [setCurrentItem, slideLeft, slideRight]);

  const touchStartHandler = useCallback((event) => {
    touchStart.current = event.touches[0].clientX;
  }, []);

  const touchMoveHandler = useCallback((event) => {
    const touchCurrent = event.touches[0].clientX;
    touchDelta.current = touchStart.current - touchCurrent;
  }, []);

  const touchEndHandler = () => {
    const newOrderdList = [...orderedListRef.current];

    // If the touchDelta is greater than 20, slide left
    if (touchDelta.current > 20) {
      const lastItem = orderedListRef.current[orderedListRef.current.length - 1];
      slideLeft(newOrderdList, lastItem);
      // If currentItem is not set, set it to the last item
      if(!currentItem) {
        const nextItem = items.find((item) => item.id === 2);
        setCurrentItem(nextItem);
      } else {
        // If currentItem is set, find the next item
        const currentItemId = currentItem.id;
        const nextItem = items.find((item) => {
          if(currentItemId === items.length) {
            return item.id === 1;
          }
          return item.id === currentItemId + 1;
        });
        setCurrentItem(nextItem);
      }
      // If the touchDelta is less than -20, slide right
    } else if (touchDelta.current < -20) {
      const firstItem = newOrderdList[0];
      slideRight(newOrderdList, firstItem);
      // If currentItem is not set, set it to the first item
      if(!currentItem) {
        const previousItem = items.find((item) => item.id === items.length);
        setCurrentItem(previousItem);
      } else {
        // If currentItem is set, find the previous item
        const currentItemId = currentItem.id;
        const previousItem = items.find((item) => {
          if(currentItemId === 1) {
            return item.id === items.length;
          }
          return item.id === currentItemId - 1;
        });
        setCurrentItem(previousItem);
      }
    }

    touchDelta.current = 0;
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    carousel.addEventListener("touchstart", touchStartHandler);
    carousel.addEventListener("touchmove", touchMoveHandler);
    carousel.addEventListener("touchend", touchEndHandler);

    return () => {
      carousel.removeEventListener("touchstart", touchStartHandler);
      carousel.removeEventListener("touchmove", touchMoveHandler);
      carousel.removeEventListener("touchend", touchEndHandler);
    };
  }, [orderedListRef.current]);

  const itemsList = items.map((item, index) => (
    <li
      key={item.id}
      className={`${classes.item} ${classes[`child-${orderedListRef.current[index]}`]}`}
      id={item.id}
    >
      <button
        className={classes.card}
        onClick={itemPressHandler.bind(null, item, index)}
      >
        <div className={classes.itemContent}>
          <h3 className={classes.itemName}>{item.name}</h3>
          <p className={classes.shortDesc}>{item.shortDesc}</p>
          <div className={classes.techStack}>
            {item.techStack.map((tech) => {
              const techIcon = logos.find((logo) => logo.name === tech)?.link;
              return (
                <div key={tech} className={classes.techIcon}>
                  {techIcon ? (
                    <img
                      className={classes.icon}
                      src={techIcon}
                      alt={tech}
                      loading="lazy"
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
        <div className={classes.itemImage}>
          <img
            className={`${classes.image} ${
              item.name === "WordsPlay" ? classes.wordsPlay : ""
            }`}
            src={item.image}
            alt={item.name}
          />
        </div>
      </button>
    </li>
  ));

  return (
    <motion.ul
      ref={carouselRef}
      initial={{ y: 50, opacity: 0 }}
      animate={isVisible ? { y: 0, opacity: 1 } : {}}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 7,
        duration: 0.5,
      }}
      className={classes.InfinitySlider}
    >
      {itemsList}
    </motion.ul>
  );
});

export default InfinitySlider;
