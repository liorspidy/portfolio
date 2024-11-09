/* eslint-disable react/prop-types */
import classes from "./ProjectsList.module.scss";
import { motion } from "framer-motion";
import { logosData } from "../../../logos";

const ProjectsList = ({
  projects,
  isVisible,
  currentProject,
  setCurrentProject,
}) => {
  const logos = logosData;

  const projectPickHandler = (project, e) => {
    e.stopPropagation();
    setCurrentProject(project);
  };

  const projectsList = projects.map((project) => (
    <motion.li
      key={project.id}
      className={classes.project}
      initial={{ y: 50, opacity: 0 }}
      animate={isVisible ? { y: 0, opacity: 1 } : {}}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 7,
        duration: 0.5,
        delay: project.id * 0.1,
      }}
    >
      <button
        className={`${classes.card} ${
          currentProject?.id === project.id ? classes.picked : ""
        }`}
        onClick={projectPickHandler.bind(null, project)}
      >
        <div className={classes.projectContent}>
          <h3 className={classes.projectName}>{project.name}</h3>
          <p className={classes.shortDesc}>{project.shortDesc}</p>
          <div className={classes.techStack}>
            {project.techStack.map((tech) => {
              const techIcon = logos.find((logo) => logo.name === tech)?.link;
              return (
                <div key={tech} className={classes.techIcon}>
                  {techIcon ? (
                    <img className={classes.icon} src={techIcon} alt={tech} />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
        <div className={classes.projectImage}>
          <img
            className={`${classes.image} ${
              project.name === "WordsPlay" ? classes.wordsPlay : ""
            }`}
            src={project.image}
            alt={project.name}
          />
        </div>
      </button>
    </motion.li>
  ));

  return <>{projectsList}</>;
};

export default ProjectsList;
