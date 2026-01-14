
let classData = {
  pictureUrl: "https://i.imgur.com/WTlv13W.jpeg",
  SE11: [
    { name: "Kenny Deras, Jr.", funFact: "" },
    { name: "Valarie Frimpong", funFact: "" },
    { name: "Cayro Garcia", funFact: "" },
    { name: "Osmely German-Ortega", funFact: "" },
    { name: "Yoltzin Gonzalez", funFact: "" },
    { name: "Lizmary Guerrero", funFact: "" },
    { name: "Abdulhaqq Ibrahim", funFact: "" },
    { name: "Zahra Niass", funFact: "" },
    { name: "Michael Nieves", funFact: "" },
    { name: "Layla O'Bryant", funFact: "" },
    { name: "Aaman Ordonez", funFact: "" },
    { name: "Jennice Polanco", funFact: "" },
    { name: "Gleni Ramos", funFact: "" },
    { name: "Eddie Rivera", funFact: "" },
    { name: "Miguel Sanchez G11", funFact: "" },
    { name: "Mikheil Santana", funFact: "" },
    { name: "Jeron Smith", funFact: "" },
    { name: "Milenny Taveras (Mile)", funFact: "" }
  ],
  SE12: [
    { name: "Kokou Atedzi", funFact: "" },
    { name: "Derquan Augustin (Teige)", funFact: "" },
    { name: "Desiree Avornu", funFact: "" },
    { name: "Zamir Ballee", funFact: "" },
    { name: "Leandro Barreto", funFact: "" },
    { name: "Kyle Brown", funFact: "" },
    { name: "Ahmed Daiyan", funFact: "" },
    { name: "Fatma Diagne", funFact: "" },
    { name: "Destiny Francis", funFact: "" },
    { name: "Fernando Garcia Moscoso", funFact: "" },
    { name: "Lucas Gomez", funFact: "" },
    { name: "Hennedys Guerra", funFact: "" },
    { name: "Andry Hernandez", funFact: "" },
    { name: "Jeremy Herrera Ortiz", funFact: "" },
    { name: "Scarlett Jimenez", funFact: "" },
    { name: "Amirou Kaba", funFact: "" },
    { name: "Michael Laboy Jr.", funFact: "" },
    { name: "Jaylen Matthews", funFact: "" },
    { name: "Fallou Mbacke Mbaye", funFact: "" },
    { name: "Lorenzo Medina", funFact: "" },
    { name: "Shaquille Oemrawsingh", funFact: "" },
    { name: "Mariam Ozuna", funFact: "" },
    { name: "Kemil Pena Polanco", funFact: "" },
    { name: "Malik Pooran", funFact: "" },
    { name: "Rafsan Ratul", funFact: "" },
    { name: "Michael Robinson", funFact: "" },
    { name: "Miguel Sanchez G12", funFact: "" },
    { name: "Tom Saoura", funFact: "" },
    { name: "Pryah Statom", funFact: "" },
    { name: "Michael Valles", funFact: "" }
  ]
};


function getRandomIndex(sectionNumber) {
  if (sectionNumber === 11) {
    return Math.floor(Math.random() * data.SE11.length);
  } else if (sectionNumber === 12) {
    return Math.floor(Math.random() * data.SE12.length);
  } else {
    throw new Error("Invalid section number. Please enter 1 or 2 for a random index.")
  }
}


// app.get("/api/randomStudent/11", (req, res) => {
//     const index = getRandomIndex(11)
//     res.json(data.SE11[randomIndex])
// });
