/* eslint-disable react/prop-types */
import { memo, useCallback, useRef, useState } from "react";
import classes from "./InfinitySlider.module.scss";
import { motion } from "framer-motion";

// Each item is assigned a slot whose styling lives in `.child-*` (see the SCSS):
//   CENTER  – the active, front-facing card
//   LEFT    – dimmed neighbor rotated in from the left
//   RIGHT   – dimmed neighbor rotated in from the right
//   the remaining two slots are parked off-screen.
const SLOT = { LEFT: 2, CENTER: 3, RIGHT: 4 };
const INITIAL_ORDER = [3, 4, 5, 1, 2];
const SWIPE_THRESHOLD = 20; // px of horizontal travel before a swipe counts

// Rotating the slot ring one way brings the right neighbor toward the center,
// the other way brings the left neighbor in. These are pure helpers.
const bringRightToCenter = (order) => {
  const next = [...order];
  next.unshift(next.pop());
  return next;
};

const bringLeftToCenter = (order) => {
  const next = [...order];
  next.push(next.shift());
  return next;
};

const InfinitySlider = memo(function InfinitySlider({
  items,
  isVisible,
  currentItem,
  setCurrentItem,
  logos,
}) {
  const [order, setOrder] = useState(INITIAL_ORDER);
  const touchStartX = useRef(0);
  const touchDelta = useRef(0);

  // Resolve the item `step` positions away from the current one, wrapping
  // around the ends. When nothing is selected yet, fall back to the first /
  // last item depending on swipe direction (preserves the original behavior).
  const itemByStep = useCallback(
    (step) => {
      if (!currentItem) {
        return items.find((item) => item.id === (step > 0 ? 2 : items.length));
      }
      let targetId = currentItem.id + step;
      if (targetId > items.length) targetId = 1;
      if (targetId < 1) targetId = items.length;
      return items.find((item) => item.id === targetId);
    },
    [currentItem, items]
  );

  const goNext = useCallback(() => {
    setOrder(bringRightToCenter);
    setCurrentItem(itemByStep(1));
  }, [itemByStep, setCurrentItem]);

  const goPrev = useCallback(() => {
    setOrder(bringLeftToCenter);
    setCurrentItem(itemByStep(-1));
  }, [itemByStep, setCurrentItem]);

  const handleItemPress = useCallback(
    (item, index) => {
      // Clicking a side neighbor rotates it into the center; clicking the
      // center (or a parked card) just selects it.
      if (order[index] === SLOT.RIGHT) setOrder(bringRightToCenter);
      if (order[index] === SLOT.LEFT) setOrder(bringLeftToCenter);
      setCurrentItem(item);
    },
    [order, setCurrentItem]
  );

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
    touchDelta.current = 0;
  };

  const handleTouchMove = (event) => {
    touchDelta.current = touchStartX.current - event.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchDelta.current > SWIPE_THRESHOLD) goNext();
    else if (touchDelta.current < -SWIPE_THRESHOLD) goPrev();
    touchDelta.current = 0;
  };

  const itemsList = items.map((item, index) => (
    <li
      key={item.id}
      className={`${classes.item} ${classes[`child-${order[index]}`]}`}
      id={item.id}
    >
      <button
        className={classes.card}
        onClick={() => handleItemPress(item, index)}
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
      initial={{ y: 50, opacity: 0 }}
      animate={isVisible ? { y: 0, opacity: 1 } : {}}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 7,
        duration: 0.5,
      }}
      className={classes.InfinitySlider}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {itemsList}
    </motion.ul>
  );
});

export default InfinitySlider;
