import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000
};

const illustration = {
  animated: true
};

const greeting = {
  username: "Aditya Sure",
  title: "Hi, I'm Aditya",
  subTitle:
    "I'm a Software Dev Engineer at Amazon, where I build LLM pipelines, tools and inference benchmarks for Alexa for Shopping. Before Amazon, I built full-stack web apps with React and Node.js, including open-source work for One Community Global. M.S. in Computer Science, University of Florida.",
  resumeLink:
    "https://drive.google.com/file/d/1r_In65hCTrJepJG4ssEUtx-ditoP5oFc/view?usp=drive_link",
  displayGreeting: true
};

const socialMediaLinks = {
  github: "https://github.com/adityasure9",
  linkedin: "https://www.linkedin.com/in/adityasure9",
  gmail: "adityasure980@gmail.com",
  medium: "https://medium.com/@adityvardan",
  display: true
};

const skillsSection = {
  title: "Skills",
  subTitle: "LLM systems, backend services and full-stack web apps",
  skills: [
    emoji("⚡ LLM systems on AWS: batch inference pipelines, LLM-assisted internal tools and model benchmarking"),
    emoji("⚡ Full-stack web apps with React, Redux and Angular on the front end, and Node.js, Python (Flask, Django) and Java (Spring Boot) on the back end"),
    emoji("⚡ Cloud deployment and automation on AWS, Azure and GCP")
  ],
  softwareSkills: [
    {
      skillName: "HTML5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "CSS3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "React.js",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "Angular",
      fontAwesomeClassname: "fab fa-angular"
    },
    {
      skillName: "Node.js",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "Java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "SQL/NoSQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "AWS",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "Azure",
      fontAwesomeClassname: "fab fa-microsoft"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "Kubernetes",
      fontAwesomeClassname: "fas fa-cubes"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git"
    },
    {
      skillName: "GitHub",
      fontAwesomeClassname: "fab fa-github"
    }
  ],
  display: true
};


const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "University of Florida",
      logo: `${process.env.PUBLIC_URL}/uflogo.png`,
      subHeader: "Master of Science in Computer Science",
      duration: "August 2022 - May 2024",
      desc: "CGPA: 3.6/4",
    },
    {
      schoolName: "Jawaharlal Nehru Technological University, Kakinada (JNTUK)",
      logo: `${process.env.PUBLIC_URL}/Jntuk-logo.png`,
      subHeader: "Bachelor of Technology in Computer Science and Engineering",
      duration: "August 2018 - May 2022",
      desc: "CGPA: 8.2/10",
    },
  ]
};

const techStack = {
  viewSkillBars: false,
  experience: [
    {
      Stack: "Frontend",
      progressPercentage: "90%"
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    },
    {
      Stack: "Programming",
      progressPercentage: "75%"
    }
  ],
  displayCodersrank: true
};

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Software Dev Engineer I",
      company: "Amazon",
      companylogo: `${process.env.PUBLIC_URL}/amazon.png`,
      date: "Dec 2024 - Present",
      desc: "Building LLM batch pipelines, an internal review web app with an LLM assistant, and model inference benchmarks for Alexa for Shopping (formerly Rufus). Before that, search autocomplete infrastructure across AWS regions."
    },
    {
      role: "Software Engineer — Open Source Contributor",
      company: "One Community Global",
      companylogo: `${process.env.PUBLIC_URL}/ocg.jpg`,
      date: "Jul 2024 - Dec 2024",
      desc: "Built features and fixed reliability issues in the HGNv2 web app (React, Node.js, MongoDB) for a global non-profit's open-source project, and automated its Azure deployments.",
      link: {
        name: "Featured by One Community Global",
        url: "https://onecommunityglobal.org/one-community-welcomes-aditya-sure-to-the-software-development-team/"
      }
    },
    {
      role: "Software Developer",
      company: "Indian Servers",
      companylogo: `${process.env.PUBLIC_URL}/isa.png`,
      date: "Feb 2021 - Jul 2021",
      desc: "Built a public-safety Progressive Web App with real-time incident reporting and community alerts, deployed on AWS."
    },
    {
      role: "AR Open Program Student",
      company: "The School of Innovation from Facebook",
      companylogo: `${process.env.PUBLIC_URL}/siiff.jpg`,
      date: "Mar 2020 - Jun 2020",
      desc: "Spark AR program run by Pupilfirst: built an AR game filter for Chumbak with a teammate in Spark AR Studio."
    }
  ]
};

const openSource = {
  showGithubProfile: "false",
  display: false
};

const bigProjects = {
  title: "Projects",
  subtitle: "Selected work from open source and personal projects",
  projects: [
    {
      image: `${process.env.PUBLIC_URL}/hgn.jpeg`,
      projectName: "Highest Good Network (HGNv2) React App",
      projectDesc: "Led the development of key features in the HGNv2 React App, improving user experience and system stability. Managed CI/CD pipelines, resolved critical bugs, and integrated Sentry.io for enhanced error tracking.",
      footerLink: [
        {
          name: "View Project",
          url: "https://github.com/OneCommunityGlobal/HighestGoodNetworkApp"
        },
        {
          name: "One Community's Post",
          url: "https://onecommunityglobal.org/one-community-welcomes-aditya-sure-to-the-software-development-team/"
        }
      ]
    },
    {
      image: `${process.env.PUBLIC_URL}/ep.jpg`,
      projectName: "Artist Website: Emmanuel Pandula",
      projectDesc: "Official website for Telugu Christian music artist Emmanuel Pandula: a live-performance video hero, latest releases, a photo gallery and a booking call to action. Hand-written HTML, CSS and JavaScript; cut the hero video from 83 MB to 4.9 MB so the page loads fast on phones.",
      footerLink: [
        {
          name: "Live Site",
          url: "https://emmanuelpandula.netlify.app/"
        },
        {
          name: "View Code",
          url: "https://github.com/adityasure9/music"
        }
      ]
    },
    {
      image: `${process.env.PUBLIC_URL}/e.jpg`,
      projectName: "E-commerce Website",
      projectDesc: "Full-stack MERN store with user accounts (bcrypt and JWT cookies), a searchable product catalog, a saved cart, Stripe Checkout payments and order history. Responsive on phones and desktops, with API tests on an in-memory MongoDB.",
      footerLink: [
        {
          name: "Live Demo",
          url: "https://adityasure.netlify.app/shop/"
        },
        {
          name: "View Code",
          url: "https://github.com/adityasure9/Ecommerce"
        }
      ]
    }
  ],
  display: true
};


const achievementSection = {
  title: emoji(""),
  subtitle: "",
  achievementsCards: [
    {
      title: "",
      subtitle:
        "",
      image: "",
      imageAlt: "",
      footerLink: [
        {
          name: "",
          url: ""
        },
        {
          name: "",
          url: ""
        },
        {
          name: "",
          url: ""
        }
      ]
    },
    {
      title: "",
      subtitle:
        "",
      image: "",
      imageAlt: "",
      footerLink: [
        {
          name: "",
          url: ""
        }
      ]
    },
    {
      title: "",
      subtitle: "",
      image: "",
      imageAlt: "",
      footerLink: [
        { name: "", url: "" },
        {
          name: "",
          url: ""
        }
      ]
    }
  ],
  display: false
};

const blogSection = {
  title: "Blogs",
  subtitle:
    "",
  displayMediumBlogs: "false",
  blogs: [
    {
      url: "",
      title: "",
      description:
        ""
    },
    {
      url: "",
      title: "",
      description:
        ""
    }
  ],
  display: false
};

const talkSection = {
  title: "",
  subtitle: emoji(
    ""
  ),
  talks: [
    {
      title: "",
      subtitle: "",
      slides_url: "",
      event_url: ""
    }
  ],
  display: false
};

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",
  podcast: [
    ""
  ],
  display: false
};

const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: true
};

const contactInfo = {
  title: "Get in Touch",
  subtitle: "Email is the best way to reach me. I'm also on LinkedIn and GitHub.",
  email_address: "adityasure980@gmail.com"
};

const twitterDetails = {
  userName: "twitter",
  display: false
};

const isHireable = true;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
