/* eslint-disable react/prop-types */
import { logosData } from "../../../logos";
import InfinitySlider from "../../../UI/InfinitySlider/InfinitySlider";

const ProjectsList = ({
  projects,
  isVisible,
  currentProject,
  setCurrentProject,
}) => {
  const logos = logosData;

  return (
    <>
      <InfinitySlider
        items={projects}
        isVisible={isVisible}
        currentItem={currentProject}
        setCurrentItem={setCurrentProject}
        logos={logos}
      ></InfinitySlider>
    </>
  );
};

export default ProjectsList;
