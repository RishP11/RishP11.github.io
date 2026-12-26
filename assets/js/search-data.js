// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "By clicking on PDF, you may be directed to my research notes on the respective work. If you wish to see the actual paper, please access the HTML which directs to the arXiv-generated page, where you can find the PDF of the paper.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-blog-gallery-misc",
          title: "Blog/Gallery/Misc.",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "post-formula-1-a-beginner-39-s-guide",
        
          title: "Formula 1 - A Beginner&#39;s Guide",
        
        description: "A distilled introduction to one of the fiercest sports in the world.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/formula1/";
          
        },
      },{id: "post-convocation",
        
          title: "Convocation",
        
        description: "Pics of 6th convocation at IIT Dharwad.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/convocation/";
          
        },
      },{id: "news-i-received-the-president-of-india-gold-medal-for-outstanding-academic-performance-during-my-undergrad",
          title: 'I received the President of India Gold Medal for outstanding academic performance during...',
          description: "",
          section: "News",},{id: "news-started-my-m-s-in-electrical-engineering-at-stanford-university",
          title: 'Started my M.S. in Electrical Engineering at Stanford University.',
          description: "",
          section: "News",},{id: "news-our-paper-on-goal-oriented-communication-beyond-age-of-information-accepted-at-the-ieee-infocom-2026-asoi-workshop",
          title: 'Our paper on goal-oriented communication beyond age of information accepted at the IEEE...',
          description: "",
          section: "News",},{id: "news-gave-a-talk-an-open-source-and-synthesizable-systemc-ucie-interface-for-connecting-cryptolet-chiplets-at-the-cryptolets-tutorial-isca-2026",
          title: 'Gave a talk, “An Open-Source and Synthesizable SystemC UCIe Interface for Connecting Cryptolet...',
          description: "",
          section: "News",},{id: "projects-gf28-cim-soc",
          title: 'GF28 CIM SoC',
          description: "A RISC-V SoC platform with an emerging-memory compute-in-memory macro, taped out in GlobalFoundries 28 nm",
          section: "Projects",handler: () => {
              window.location.href = "/projects/0a_gf28_soc/";
            },},{id: "projects-curie",
          title: 'CURIE',
          description: "Configurable UCIe for Rapid Integration and Exploration, an open-source, synthesizable SystemC UCIe 2.0 controller",
          section: "Projects",handler: () => {
              window.location.href = "/projects/0b_curie/";
            },},{id: "projects-dvb-s2x",
          title: 'DVB-S2x',
          description: "An ISRO RESPOND Project",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-park-assist",
          title: 'Park Assist',
          description: "An Ultrasonic-Sensor-Based Automotive Parking Aid",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-oled",
          title: 'OLED',
          description: "A driver for 0.96in OLED in C",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%72%69%73%68%61%62%68%70%6F%6D%61%6A%65%31%31@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/RishP11", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/rishabh-pomaje", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0002-6451-1777", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=FhlYPuEAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
