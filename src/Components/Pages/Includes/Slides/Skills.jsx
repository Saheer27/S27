import React from "react";
import html_logo from "../../../../Assets/Modules/img/html_logo.png";
import css_logo from "../../../../Assets/Modules/img/css-3_logo.png";
import js_logo from "../../../../Assets/Modules/img/js_logo.png";
import react_logo from "../../../../Assets/Modules/img/react_logo.png";
import bootstrap_logo from "../../../../Assets/Modules/img/bootstrap_logo.png";
import laravel_logo from "../../../../Assets/Modules/img/laravel_logo.png";
import php_logo from "../../../../Assets/Modules/img/php_logo.png";
import mysql_logo from "../../../../Assets/Modules/img/mysql_logo.png";
import git_logo from "../../../../Assets/Modules/img/git_logo.png";
import skills from "../../../../Assets/Modules/img/skills.png";

const skillsData = [
  { name: "HTML", icon: html_logo },
  { name: "CSS", icon: css_logo },
  { name: "JavaScript", icon: js_logo },
  { name: "React JS", icon: react_logo },
  { name: "Bootstrap-5", icon: bootstrap_logo },
  { name: "Laravel", icon: laravel_logo },
  { name: "PHP", icon: php_logo },
  { name: "MySQL", icon: mysql_logo },
  { name: "GIT", icon: git_logo },
];

const Skills = ({ skillSection }) => {
  return (
    <div
      className="skills"
      data-aos="fade-up"
      data-aos-anchor-placement="top-bottom"
      ref={skillSection}
    >
      <div className="container">
        <h3 className="heading">
          Skills &nbsp;
          <img src={skills} alt="skills" />
        </h3>

        <div className="row">
          {skillsData.map((skill, index) => (
            <div
              className="col"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              key={index}
            >
              <div className="skillflexBox">
                <div className="row">
                  <div className="col">
                    <img src={skill.icon} alt={skill.name} />
                  </div>
                  <div className="col">
                    <div className="textSkills">{skill.name}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
