
const STAFF = [
  {
    name: "Mira Terrazas",
    title: "Instructor",
    styles: ["Ballet", "Pilates"],
    bio: "Mira graduated from the State Academy of Choreography in Tashkent City where she studied classical Russian ballet technique, historical dance, character dance, and partnering technique. She performed in many shows during her 8 years of studying. She danced in an A. Navoi Opera and Ballet Theatre and later joined a dance company in South Korea where she met her husband and moved to the United States. She has taught ballet and pilates at SDC for the past 11 years.",
    photo: "",
  },
  {
    name: "Andrea Pardi",
    title: "Instructor/Coach",
    styles: ["Ballet", "Jazz", "Modern"],
    bio: "Andrea has 26 years of dance experience primarily in ballet, jazz, and modern. She has performed leading roles such as the Sugar Plum Fairy in The Nutcracker and Teresina in Napoli and was a top five finalist in the American College Dance Association Gala Concert. Andrea has a Bachelor of Fine Arts in Dance Education and a Master of Fine Arts in Creative Practice. With 19 years of teaching experience, she has taught dance at several studios and schools including Central High School, Grand Canyon University, and Saint Mary’s College. She has also led and helped develop curriculum for dance outreach programs at the University of Arizona and Ballet Arizona. Andrea’s mission is to guide her students to attain a strong technical foundation, discover their full potential, and instill confidence in both performance and personal life. Most importantly, she wants to help her students connect to themselves and others through dance.",
    photo: "./imgs/staffImgs/teacherandrea.jpg",
  },
  {
    name: "Rosella Martinez",
    title: "Instructor/Coach",
    styles: [],
    bio: "",
    photo: "./imgs/staffImgs/teacherrosella.jpg",
  },
  {
    name: "Liliana Victorino",
    title: "Instructor/Coach",
    styles: [],
    bio: "",
    photo: "./imgs/staffImgs/teacherliliana.jpg",
  },
  {
    name: "Sebastian Martinez",
    title: "Instructor/Coach",
    styles: [],
    bio: "",
    photo: "./imgs/staffImgs/teachersebastian.jpg",
  },
  {
    name: "Sierra Elliott",
    title: "Instructor/Coach",
    styles: [],
    bio: "Sierra grew up dancing at Sahuarita Dance Center where she spent 14 years training in ballet, hip hop, jazz, lyrical, tap, and other dance styles. In high school, she joined the PAC Dance Team and earned two State Championship titles and had the opportunity to perform on Good Morning America. After gaining professional teaching experience in Los Angeles, Sierra returned to Sahuarita and has spent the past five years teaching and managing SDC’s hip hop program. She is passionate about helping students grow in confidence, develop strong technique, and foster their love for dance. Her goal is to create a positive, encouraging environment where every dancer feels supported and inspired to reach their full potential.",
    photo: "./imgs/staffImgs/teachersierra.jpg",
  },
  {
    name: "Isa Albornoz",
    title: "Instructor",
    styles: [],
    bio: "",
    photo: "./imgs/staffImgs/teacherisa.jpg"
  },
  {
    name: "Rebekah Vanscoy",
    title: "Instructor",
    styles: [],
    bio: "Rebekah has been dancing and training at Sahuarita Dance Center for 20 years and has experience performing and teaching for ballet, gymnastics, and jazz as well as the SDC competitive teams and SDC’s performance companies. She has now taught for 8 years and strives to create a fun, safe, and loving environment for young dancers while helping them improve and feel confident in their skills. Aside from dance, Rebekah is a professional harpist and has been playing for 15 years. She is grateful to be a part of Sahuarita Dance Center’s dance family and hopes to introduce many young ones to the joys of dance.",
    photo: "./imgs/staffImgs/teacherbekah.jpg"
  },
  {
    name: "Jamie Quintero",
    title: "Instructor",
    styles: [],
    bio: "With over 30 years of gymnastics experience, Jamie is a USAG Developmental Coach and USAG Safety Certified professional. As a former University of Arizona gymnast, she earned a Bachelor of Arts in Communication with minors in Business and Special Education & Rehabilitation. Her competitive accomplishments include seven State Titles, JO Regional All-Around Title, Level 10 JO National Uneven Bars Champion, and a second-place All-Around finish at the Level 10 JO National Championships. She also represented the United States in multiple international competitions and was invited to the U.S. Olympic Training Center. At the U of A, she competed on a full athletic scholarship, was a four-time letter winner, team captain, Academic All-American, and helped lead the GymCats to the NCAA National Championships. In 2018, she was honored as a recipient of the ESPYS Arthur Ashe Courage Award. As a mother of three, she is passionate about helping young athletes grow in confidence, develop strong fundamentals, and achieve their goals through proper technique, hard work, and a love for the sport of gymnastics.",
    photo: "./imgs/staffImgs/teacherjamie.jpg"
  },
  {
    name: "Roxy Solis",
    title: "Instructor",
    styles: [],
    bio: "",
    photo: ""
  },
  {
    name: "Kadence Bunnow",
    title: "Instructor",
    styles: [],
    bio: "",
    photo: ""
  },
  {
    name: "Mara Stoffolano",
    title: "Instructor",
    styles: [],
    bio: "Mara has over 15 years of dance experience and began training in classical ballet under the late Hilda at The Sierra Vista Ballet. The emphasis on discipline, artistry, and lifelong learning led her to develop a deep appreciation for dance and continues to influence her teaching today. She has spent four years as a preschool teacher where she gained valuable experience fostering creativity, confidence, and positive learning environments for young children. Her background in performance and instruction has strengthened her ability to support the next generation of dancers' grow in technical skill, artistry, and confidence. She strives to create a supportive and encouraging classroom where students can build confidence, develop strong fundamentals, and discover a lifelong love of dance.",
    photo: ""
  },
  {
    name: "Natalie Leonard",
    title: "Instructor",
    styles: [],
    bio: "Natalie has been dancing at Sahuarita Dance Center since 2009 under Mrs. Michele and Mrs. Mira. She has performed many roles in SDC’s Senior Company including the Dew Drop Fairy in the Nutcracker. She enjoys teaching to share her passion for dance and ballet. She started as an assistant teacher for 10 years and now has experience teaching, choreographing, and cleaning dances for SDC’s recitals and winter performances.",
    photo: "./imgs/staffImgs/teachernatalie.jpg"
  },
  {
    name: "Esme O’Rand",
    title: "Instructor",
    styles: [],
    bio: "",
    photo: "./imgs/staffImgs/teacheresme.jpg"
  },
  {
    name: "Kylie Oliver",
    title: "Instructor",
    styles: [],
    bio: "",
    photo: ""
  },
  {
    name: "Addison Wagner",
    title: "Instructor",
    styles: [],
    bio: "",
    photo: ""
  },
  {
    name: "Annie Solorzano",
    title: "Instructor",
    styles: [],
    bio: "Annie started dancing at Sahuarita Dance Center in 2010 under the direction of Mrs. Michele. For 16 years, she trained in ballet, jazz, lyrical, hip hop, contemporary, and tap. She participated in many SDC productions and competed with SDC’s Senior Competitive Teams. She has now been teaching and assisting for 4 years while currently dancing professionally on the Sugar Skulls Dance Team under the indoor football league’s Tucson Sugar Skulls organization.",
    photo: ""
  },
  {
    name: "Ellen Fiehler",
    title: "Instructor",
    styles: [],
    bio: "Ellen Fiehler has been dancing at Sahuarita Dance center since she was 3 years old and has performed and competed with the studio’s Competitive Teams since 2014. She has also studied at Ballet Tucson and the University of Arizona. Ellen has performed in SDC’s production of The Nutcracker as the Arabian soloist, Snow Queen, and Sugar Plum Fairy. She is currently studying Engineering at the University of Arizona.",
    photo: ""
  },
  {
    name: "Estrella Villa",
    title: "Instructor",
    styles: [],
    bio: "",
    photo: ""
  },
];

function buildStaff(){
  const container = document.getElementById("staff-grid");
  if (!container) return;
  container.innerHTML = "";

  STAFF.forEach((member) => {
    const card = document.createElement("div");
    card.className = "staff-card";

    const tagsHTML = member.styles.length
      ? `<div class="staff-photo-tags">${member.styles.map(s => `<span class="photo-tag">${s}</span>`).join("")}</div>`
      : "";

    card.innerHTML = `
      <div class="staff-photo-wrap">
        <img src="${member.photo}" alt="${member.name}" class="staff-photo" />
        ${tagsHTML}
      </div>
      <div class="staff-info">
        <p class="staff-name">${member.name}</p>
        <p class="staff-role">${member.title}</p>
        <p class="staff-bio">${member.bio}</p>
        <button class="bio-toggle">Read bio ↓</button>
      </div>
    `;

    const bio = card.querySelector(".staff-bio");
    const btn = card.querySelector(".bio-toggle");

    btn.addEventListener("click", () => {
      const isOpen = bio.classList.toggle("open");
      btn.textContent = isOpen ? "Hide bio ↑" : "Read bio ↓";
    });

    container.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", buildStaff);
