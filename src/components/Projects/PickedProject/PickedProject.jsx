/* eslint-disable react/prop-types */
import classes from "./PickedProject.module.scss";
import githubIcon from "../../../assets/logos/github.svg";
import Slider from "../../../UI/Slider/Slider";

const PickedProject = ({ project }) => {
  return (
    <div className={classes.pickedProject} key={project.id}>
      <h2 className={classes.title}>{project?.name}</h2>
      <p className={classes.description}>{project?.desc}</p>
      <div className={classes.links}>
        {project.github && (
          <a
            className={`${classes.link} ${classes.icon}`}
            href={project?.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img className={classes.icon} src={githubIcon} alt="GitHub" />
          </a>
        )}
        {project.link !== "" && (
          <a
            className={`${classes.link} ${classes.projectlink}`}
            href={project?.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Project
          </a>
        )}
      </div>
      {project?.video && (
        <div className={classes.video}>
          <video
            className={classes.videoInput}
            controls
            loop
            autoPlay
          >
            <source src={project.video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}
      {project?.sliderImages && (
        <Slider project={project} />
      )}
    </div>
  );
};

export default PickedProject;
