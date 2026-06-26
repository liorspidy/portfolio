/* eslint-disable react/prop-types */
import { useEffect, useRef } from "react";
import classes from "./PickedProject.module.scss";
import githubIcon from "../../../assets/logos/github.svg";
import Slider from "../../../UI/Slider/Slider";

const PickedProject = ({ project, isMobile }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, [project?.video]);

  const linksElements = (
    <div className={classes.links}>
      {project.github && (
        <a
          className={`${classes.link} ${classes.icon}`}
          href={project?.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img className={classes.icon} src={githubIcon} alt="GitHub" loading="lazy" />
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
  );

  return (
    <div className={classes.pickedProject} key={project.id}>
      <div className={classes.nameAndLink}>
        <h2 className={classes.title}>{project?.name}</h2>
        {!isMobile && linksElements}
      </div>
      <p className={classes.description}>{project?.desc}</p>
      {isMobile && linksElements}
      {project?.video && (
        <div className={classes.video}>
          <video
            ref={videoRef}
            className={classes.videoInput}
            controls
            loop
            muted
            playsInline
          >
            <source src={project.video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}
      {project?.sliderImages && <Slider project={project} />}
    </div>
  );
};

export default PickedProject;
