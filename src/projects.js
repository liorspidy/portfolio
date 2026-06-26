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
      desc: "McOrder is a voice-activated ordering system built in React.js, simulating a McDonald's drive-thru experience. Developed as a final project with a partner, it uses a replicated McDonald's menu database and Google's DialogFlow for accurate voice recognition. Built with React, Node.js, MongoDB, and DialogFlow. Currently offline due to hosting costs.",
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
      desc: "WordsPlay is a mobile-first web app — a variation of the popular 'CodeNames' board game with real-time multiplayer support. Built for exactly 4 players per room using Socket.io for live game state. Built with React, Node.js, MongoDB, and Socket.io.",
      github: "https://github.com/liorspidy/wordsPlay",
      link: "https://wordsplaylf.netlify.app",
      image: wordsPlayImage,
      video: wordsPlayVideo,
      techStack: ["react", "node", "mongo", "socketio"]
    },
    {
      id: 3,
      name: "Sensors Stories",
      shortDesc: "A site to showcase Ketty Birman’s children’s book",
      desc: "A playful, interactive web app bringing Ketty Birman's children's book 'Stories of the Senses' to digital life. Designed for young readers and families, with colorful storytelling and personalized character experiences. Built with React, Node.js, and CSS.",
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
      desc: "WordlePlus is a mobile-first Wordle clone with extra modes — play daily like the original, or switch to infinite mode for a continuous stream of new words. A pure frontend project built with React.js and CSS Modules.",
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
      desc: "SmartList is a mobile-focused app for creating smart shopping lists that compare prices across multiple supermarkets. It highlights the best deal per item and supports full CRUD — adding, updating, and removing items with price adjustments. Built with React, Node.js, and MongoDB.",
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
  