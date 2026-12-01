// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import reduxLogo from './assets/tech_logo/redux.png';
// import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import netlifyLogo from './assets/tech_logo/netlify.png';



// Education Section Logo's
import rgpvLogo from './assets/education_logo/rgpv_logo.png';
import highLogo from './assets/education_logo/high_logo.png';

// Project Section Logo's
import ebayLogo from './assets/work_logo/ebay.png';
import skywingsLogo from './assets/work_logo/skywings.png';
// import coutryLogo from './assets/work_logo/country.jpg';
// import learningLogo from './assets/work_logo/learn_section.png';
import heritage from './assets/work_logo/heritage.png';
import indiatemple from './assets/work_logo/indiatemple.jpg';
import enterskill from './assets/work_logo/enterskill.jpg';





export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      // { name: 'Redux', logo: reduxLogo },
      // { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },

    ],
  },
  // {
  //   title: 'Backend',
  //   skills: [

  //     { name: 'Node JS', logo: nodejsLogo },
  //     { name: 'Express JS', logo: expressjsLogo },
  //     { name: 'MongoDB', logo: mongodbLogo },

  //   ],
  // },
  
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Netlify', logo: netlifyLogo },

    ],
  },
];


export const education = [

  {
    id: 0,
    img: rgpvLogo,
    school: "SGBM College, Jabalpur",
    date: "July 2019 - June 2023",
    grade: "8.33 CGPA",
    desc: "I have completed my Bachelor's degree in Computer Science Engineering (CSE) from RGPV University Bhopal, Jabalpur. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Object-Oriented Programming, Computer Science, Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time at SGBM College allowed me to work on projects that applied theoretical concepts to real-world problems.",
    degree: "Bachelor of Technology - CSE (Computer Science Engineering)",
  },
  {
    id: 1,
    img: highLogo,
    school: "Higher Secondary School Pathasihora, Mandla",
    date: "Apr 2018 - March 2019",
    grade: "68.87%",
    desc: "I completed my class 12 education from Higher Secondary School, Pathasihora, Mandla, under the Mp board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
    degree: "Mp Board(XII) - PCM with Computer Science",
  },
  {
    id: 2,
    img: highLogo,
    school: "High School Deori, Mandla",
    date: "Apr 2016 - March 2017",
    grade: "63.33%",
    desc: "I completed my class 10 education from High  School, Deori, under the Mp board, where I studied Science with Additional Subjects .",
    degree: "Mp Board(X), Science with Additional Subjects ",
  },
];

export const projects = [
   
  {
    id: 1,
    title: "skywings travel",
    description:
    "A responsive frontend travel website built using HTML, CSS, and JavaScript that allows users to explore destinations and book trips with a smooth and user-friendly interface.",
    image: skywingsLogo,
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ambikasahu482/travel-app",
    webapp: "https://amtravel.netlify.app/",
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description:
    "Responsive online shopping website with interactive UI, product listings, and REST API integration.",
    image: ebayLogo,
    tags: [ "HTML", "CSS", "JavaScript","Rest API","React"],
    github: "https://github.com/ambikasahu482/ebay-frontend-web",
    webapp: "https://amtrends.netlify.app/",
  },
 
  {
    id: 3,
    title: "Heritage Learning Hub ",
    description:
    "Responsive educational platform promoting Indian heritage, culture, and traditional learning.",
    image: heritage,
    tags: [ "HTML", "CSS", "JavaScript","Rest API" ,"React","Tailwind Css"],
    github: "https://github.com/ambikasahu482/Learning-Hub",
    webapp: "https://heritage-learning.netlify.app/",
  },
 {
    id: 4,
    title: "Enter Skill Hub ",
    description:
    "Responsive skill development platform designed to help users explore learning resources and improve their technical skills.",
    image: enterskill,
    tags: [ "HTML", "CSS", "JavaScript","Rest API" ,"React","Tailwind Css"],
    github: "https://github.com/ambikasahu482/EnterSkillHub",
    webapp: "https://enterskillhub.netlify.app/",
  },
 {
    id: 5,
    title: "India Temple Pilgrimage ",
    description:
    "Responsive website showcasing famous Indian temples, pilgrimage destinations, and cultural heritage.",
    image: indiatemple,
    tags: [ "HTML", "CSS", "JavaScript","Rest API" ,"React","Tailwind Css"],
    github: "https://github.com/ambikasahu482/Heritage",
    webapp: "https://touristsattraction.netlify.app/",
  },
 
];  

