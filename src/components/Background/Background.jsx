import classes from "./Background.module.scss";

const Background = () => {
  return (
    <>
      <div className={classes.bg}></div>
      <div className={`${classes.bg} ${classes.bg2}`}></div>
      <div className={`${classes.bg} ${classes.bg3}`}></div>
    </>
  );
};

export default Background;
