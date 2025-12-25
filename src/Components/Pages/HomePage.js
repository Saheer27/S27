import { React, useEffect, useRef, useState } from "react";
import NavBar from "./Includes/Layouts/NavBar";
import About from "./Includes/Slides/About";
import Skills from "./Includes/Slides/Skills";
import Experience from "./Includes/Slides/Experience";
import MyInfo from "./Includes/Slides/MyInfo";
import Footer from "./Includes/Slides/Footer";
import ChatBot from "./Includes/Layouts/ChatBot";
import { useInView } from "react-intersection-observer";

const HomePage = () => {
  const aboutSection = useRef(null);
  const skillSection = useRef(null);
  const experienceSection = useRef(null);
  const myInfoSection = useRef(null);
  const [questAnswers, setQuestAnswers] = useState([]);
  const [loader, setLoader] = useState(true);
  const [components, setComponents] = useState(false);

  const { ref: experienceRef, inView: experienceInView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const { ref: myInfoRef, inView: myInfoInView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <>
      <div className="S27">
        <div className="Bg-Container">
          <NavBar
            aboutSection={aboutSection}
            skillSection={skillSection}
            experienceSection={experienceSection}
            myInfoSection={myInfoSection}
          />
          <About aboutSection={aboutSection} />
          <ChatBot setQuestAnswers={setQuestAnswers} />
          <Skills skillSection={skillSection} />
          <Experience
            reff={experienceRef}
            inView={experienceInView}
            experienceSection={experienceSection}
          />
          <MyInfo
            reff={myInfoRef}
            inView={myInfoInView}
            myInfoSection={myInfoSection}
            questAnswers={questAnswers}
          />
          <Footer />
        </div>
      </div>
    </>
  );
};

export default HomePage;
