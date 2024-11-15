/* eslint-disable react/prop-types */
import { useState } from "react";
import classes from "./InfinitySlider.module.scss";
import { motion } from "framer-motion";

const InfinitySlider = (props) => {
  const { items, isVisible, currentItem, setCurrentItem, logos } = props;

  const [orderedList, setOrderedList] = useState([3, 4, 5, 1, 2]);

  const itemPressHandler = (item, index) => {
    const newOrderdList = [...orderedList];
    const firstItem = newOrderdList[0];
    const lastItem = newOrderdList[newOrderdList.length - 1];

    switch (orderedList[index]) {
      case 4:
        newOrderdList.pop();
        newOrderdList.unshift(lastItem);
        break;
      case 2:
        newOrderdList.shift();
        newOrderdList.push(firstItem);
        break;
      default:
        break;
    }

    setOrderedList(newOrderdList);
    setCurrentItem(item);
  };

  const itemsList = items.map((item, index) => (
    <li
      key={item.id}
      className={`${classes.item} ${classes[`child-${orderedList[index]}`]}`}
      id={item.id}
    >
      <button
        className={`${classes.card} ${
          currentItem?.id === item.id ? classes.picked : ""
        }`}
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
                    <img className={classes.icon} src={techIcon} alt={tech} loading="lazy"/>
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
    >
      {itemsList}
    </motion.ul>
  );
};

export default InfinitySlider;
