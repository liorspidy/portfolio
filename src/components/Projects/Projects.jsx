import { useEffect, useRef, useState } from "react";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";
import classes from "./Projects.module.scss";
import { projectsData } from "../../projects";
import PickedProject from "./PickedProject/PickedProject";
import ProjectsList from "./ProjectsList/ProjectsList";

const Projects = () => {
  const { isVisible, elementRef } = useIntersectionObserver(0.3);
  const [currentProject, setCurrentProject] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  const contentRef = useRef(null);
  const projects = projectsData;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (currentProject && contentRef && isMobile) {
      const { top } = contentRef.current.getBoundingClientRect();
      window.scrollTo({
        top: window.scrollY + top,
        behavior: "smooth",
      });
    }
  }, [currentProject, isMobile]);

  return (
    <section className={classes.projects} ref={elementRef} id="projects">
      <h2 className={classes.title}>Cool Projects</h2>
      <div className={classes.main}>
        <ul className={classes.list}>
          <ProjectsList
            projects={projects}
            isVisible={isVisible}
            currentProject={currentProject}
            setCurrentProject={setCurrentProject}
          />
        </ul>
        <div className={classes.content} ref={contentRef}>
          {!currentProject && (
            <p className={classes.text}>
              Here are some of the projects I have worked on. <br />
              Press one for more details.
            </p>
          )}
          {currentProject && <PickedProject project={currentProject} />}
        </div>
      </div>
    </section>
  );
};

export default Projects;
