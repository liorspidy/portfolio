import mcOrderImage from "./assets/images/mcOrderImage.jpg";
import mcOrderVideo from "./assets/mcOrder.mp4";
import wordsPlayImage from "./assets/images/wordsPlayImage.png";
import wordsPlayVideo from "./assets/wordsPlay.mp4";
import wordleImage from "./assets/images/wordleImage.jpg";
import sensorsStoriesImage from "./assets/images/sensorsStories.png";
import sensors1 from "./assets/images/sensors/sensors1.jpg";
import sensors2 from "./assets/images/sensors/sensors2.jpg";
import sensors3 from "./assets/images/sensors/sensors3.jpg";
import sensors4 from "./assets/images/sensors/sensors4.jpg";
import sensors5 from "./assets/images/sensors/sensors5.jpg";
import sensors6 from "./assets/images/sensors/sensors6.jpg";
import sensors7 from "./assets/images/sensors/sensors7.jpg";
import wordle1 from "./assets/images/wordle/wordle1.jpg";
import wordle2 from "./assets/images/wordle/wordle2.jpg";
import wordle3 from "./assets/images/wordle/wordle3.jpg";
import wordle4 from "./assets/images/wordle/wordle4.jpg";
import wordle5 from "./assets/images/wordle/wordle5.jpg";
import wordle6 from "./assets/images/wordle/wordle6.jpg";
import smartListImage from "./assets/images/smartListImage.jpg";
import smartlist1 from "./assets/images/smartList/smartlist1.jpg";
import smartlist2 from "./assets/images/smartList/smartlist2.jpg";
import smartlist3 from "./assets/images/smartList/smartlist3.jpg";
import smartlist4 from "./assets/images/smartList/smartlist4.jpg";
import smartlist5 from "./assets/images/smartList/smartlist5.jpg";

export const projectsData = [
    {
      id: 1,
      name: "McOrder",
      shortDesc: "A smart voice recognition menu system",
      desc: "McOrder is a smart voice recognition system built in React.js, designed to simulate a voice-activated McDonald's drive-thru. Developed as a final project in a voice recognition class by me and a partner, it leverages a replicated McDonald's database and Google's DialogFlow for accurate gesture recognition. It was built with React, Node.js, MongoDB and DialogFlow. the project is currently off air due to pricing.",
      github: "https://github.com/liorspidy/McOrderPublic",
      link: "",
      image: mcOrderImage,
      video: mcOrderVideo,
      techStack: ["react", "node", "mongo", "dialogFlow"]
    },
    {
      id: 2,
      name: "WordsPlay",
      shortDesc: "A clone of the popular 'CodeNames' board game",
      desc: "WordsPlay is a web application built for mainly mobile devices, which is a clone varitaion of the popular 'CodeNames' board game. Currently the game supports only exactly 4 players at a room, but maybe will be updated in the future. It is built with React, Node.js, MongoDB and Socket.io.",
      github: "https://github.com/liorspidy/wordsPlay",
      link: "https://wordsplaylf.netlify.app",
      image: wordsPlayImage,
      video: wordsPlayVideo,
      techStack: ["react", "node", "mongo", "socketio"]
    },
    {
      id: 3,
      name: "Sensors Stories",
      shortDesc: "A site to showcase and sell Ketty Birman’s children’s book",
      desc: "This project is a playful, interactive web app built with React and Node.js, designed to bring Ketty Birman's Stories of the Senses to digital life. Created for young readers, the app engages kids in a sensory journey with colorful animations, interactive storytelling, and personalized character experiences. Each story encourages children to explore their preferences and feelings through dynamic content and responsive design, offering a smooth, kid-friendly interface. With a focus on accessibility and user experience, this project showcases my frontend skills in building engaging, intuitive applications that bridge content and audience in a meaningful way.",
      github: "https://github.com/liorspidy/sensorsStories",
      link: "https://kettybirman.netlify.app",
      image: sensorsStoriesImage,
      video: null,
      sliderImages: [
        sensors1,
        sensors2,
        sensors3,
        sensors4,
        sensors5,
        sensors6,
        sensors7
      ],
      techStack: ["react", "node", "motion", "css"]
    },
    {
      id: 4,
      name: "WordlePlus",
      shortDesc: "A Wordle clone with extra features",
      desc: "WordlePlus is a web application built for mainly mobile devices, which is a clone varitaion of the popular 'Wordle' game. It can be set to infinite mode, with a continues game with a new word on every game, or in a daily mode. It is a frontend project built with React.js and CSS modules.",
      github: "https://github.com/liorspidy/wordleClone",
      link: "https://liwordleplus.netlify.app/",
      image: wordleImage,
      video: null,
      sliderImages: [
        wordle1,
        wordle2,
        wordle3,
        wordle4,
        wordle5,
        wordle6
      ],
      techStack: ["react", "css"]
    },
    {
      id: 5,
      name: "SmartList",
      shortDesc: "A smart shopping list app for mobile",
      desc: "SmartList is a mobile focused application built with React and mongoDb, designed to help me create smart shopping lists while comparing prices across three or more supermarkets of my choice. The app shows me the best prices by comparing each item’s cost between stores. It also allows me to add, update, and delete items, adjust prices, and more—all in a user-friendly interface. With a focus on convenience and efficiency, I plan to add additional features in the future to further enhance the user experience.",
      github: "https://github.com/liorspidy/smartListFE",
      link: "https://smartlistlf.netlify.app/",
      image: smartListImage,
      video: null,
      sliderImages: [
        smartlist1,
        smartlist2,
        smartlist3,
        smartlist4,
        smartlist5
      ],
      techStack: ["react", "mongo", "css"]
    }
  ]
  