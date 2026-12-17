// const cards=document.querySelector('#cards')
// const filters=document.querySelectorAll('#filters button')
// let projects=[]
// function render(filter){
//   cards.replaceChildren()
//   projects.forEach((project,index)=>{
//     if(filter!=='All' && project.category!==filter) return
//     const card=document.createElement('article')
//     function add(tag,value,parent=card){
//       const el=document.createElement(tag)
//       el.textContent=value
//       parent.append(el)
//       return el
//     }
//     add('small',String(index+1).padStart(2,'0')+' / '+project.category.toUpperCase())
//     add('h3',project.title)
//     add('p',project.summary)
//     add('p',project.stack)
//     const details=add('details','')
//     add('summary','How it works',details)
//     add('p',project.detail,details)
//     cards.append(card)
//   })
// }
// fetch('/api/projects').then(r=>r.json()).then(data=>{
//   projects=data
//   render('All')
//   filters.forEach(button=>button.onclick=()=>{
//     filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
//     render(button.textContent)
//   })
// }).catch(()=>cards.textContent='Could not load projects. Refresh to retry.')

// const form=document.querySelector('form')
// form.onsubmit=async event=>{
//   event.preventDefault()
//   const button=form.querySelector('button')
//   const status=form.querySelector('[role=status]')
//   button.disabled=true
//   status.textContent='Sending…'
//   try{
//     const response=await fetch('/api/contact',{
//       method:'POST',headers:{'Content-Type':'application/json'},
//       body:JSON.stringify(Object.fromEntries(new FormData(form)))
//     })
//     status.textContent=await response.text()
//     if(response.ok) form.reset()
//   }catch{
//     status.textContent='Connection lost. Please try again.'
//   }finally{button.disabled=false}
// }

// // Draw a twisting loop from tilted elliptical cross sections.
// const ctx=document.querySelector('canvas').getContext('2d')
// const motion=matchMedia('(prefers-reduced-motion: reduce)')
// function draw(time){
//   ctx.clearRect(0,0,900,900)
//   ctx.lineWidth=2.5
//   for(let i=0;i<168;i++){
//     const angle=i*Math.PI/84
//     const phase=angle*3+time*.00055
//     const radius=258+42*Math.sin(phase)
//     ctx.beginPath()
//     ctx.ellipse(450+radius*Math.cos(angle),450+radius*Math.sin(angle),
//       140,47+28*Math.cos(phase),angle+phase/2,0,2*Math.PI)
//     ctx.strokeStyle=i<84?'#ccff65':'#bfabff'
//     ctx.stroke()
//   }
//   if(!motion.matches) requestAnimationFrame(draw)
// }
// draw(0)
// motion.onchange=()=>{if(!motion.matches)requestAnimationFrame(draw)}

// // Developer Code Typing Animation

// const typingCode = document.getElementById("typing-code");

// const developerCode = `const developer = {
//   name: "Anushka Garg",
//   role: "Full Stack Developer",
//   location: "India",

//   frontend: ["React", "Next.js"],
//   backend: ["Node.js", "Express"],
//   database: ["MongoDB", "MySQL"],

//   openToWork: true
// };`;

// let charIndex = 0;

// function typeCode() {
//   if (!typingCode) return;

//   if (charIndex < developerCode.length) {
//     typingCode.textContent += developerCode[charIndex];

//     charIndex++;

//     const lines = typingCode.textContent.split("\n");

//     const position = document.querySelector(
//       ".editor-footer span:last-child"
//     );

//     if (position) {
//       position.textContent =
//         `Ln ${lines.length}, Col ${lines.at(-1).length + 1}`;
//     }

//     setTimeout(typeCode, 30);
//   }
// }

// if (typingCode) {
//   if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
//     typingCode.textContent = developerCode;
//   } else {
//     typeCode();
//   }
// }


// Project Section

const cards = document.querySelector("#cards");
const filters = document.querySelectorAll("#filters button");

let projects = [];

// Render Projects

function render(filter) {
  cards.replaceChildren();

  projects.forEach((project, index) => {
    if (filter !== "All" && project.category !== filter) {
      return;
    }

    const card = document.createElement("article");

    function add(tag, value, parent = card) {
      const el = document.createElement(tag);

      el.textContent = value;
      parent.append(el);

      return el;
    }

    add(
      "small",
      String(index + 1).padStart(2, "0") +
        " / " +
        project.category.toUpperCase()
    );

    add("h3", project.title);
    add("p", project.summary);
    add("p", project.stack);

    const details = add("details", "");

    add("summary", "How it works", details);
    add("p", project.detail, details);

    cards.append(card);
  });
}

// Fetch Projects from Backend

fetch("/api/projects")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Failed to fetch projects");
    }

    return response.json();
  })
  .then((data) => {
    projects = data;

    render("All");

    filters.forEach((button) => {
      button.onclick = () => {
        filters.forEach((btn) => {
          btn.setAttribute(
            "aria-pressed",
            String(btn === button)
          );
        });

        render(button.textContent.trim());
      };
    });
  })
  .catch(() => {
    cards.textContent = "Could not load projects. Refresh to retry.";
  });

// Contact Form

const form = document.querySelector("form");

form.onsubmit = async (event) => {
  event.preventDefault();

  const button = form.querySelector("button");
  const status = form.querySelector('[role="status"]');

  button.disabled = true;
  status.textContent = "Sending...";

  try {
    const response = await fetch("/api/contact", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(
        Object.fromEntries(new FormData(form))
      ),
    });

    status.textContent = await response.text();

    if (response.ok) {
      form.reset();
    }
  } catch (error) {
    status.textContent = "Connection lost. Please try again.";
  } finally {
    button.disabled = false;
  }
};

// Typing Animation

const roleText = document.querySelector(".hero-content h2");

const roles = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Frontend Developer",
  "Backend Developer",
];

let roleIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function typingEffect() {
  const currentRole = roles[roleIndex];

  roleText.textContent = currentRole.substring(
    0,
    letterIndex
  );

  let speed = isDeleting ? 45 : 90;

  if (!isDeleting && letterIndex === currentRole.length) {
    speed = 2000;
    isDeleting = true;
  } else if (isDeleting && letterIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  } else {
    letterIndex += isDeleting ? -1 : 1;
  }

  setTimeout(typingEffect, speed);
}

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (roleText && !reduceMotion) {
  typingEffect();
}

// Scroll Reveal Animation

// Scroll Reveal Animation

if (!reduceMotion && "IntersectionObserver" in window) {
  const sections = document.querySelectorAll(".section");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        } else {
          entry.target.classList.remove("active");
        }
      });
    },
    {
      threshold: 0.05,
    }
  );

  sections.forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
  });
}

// Animated Background Particles

const particleContainer = document.getElementById("particles");

if (
  particleContainer &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const particleCount = window.innerWidth < 768 ? 15 : 35;

  const colors = [
    "#803d4b",
    "#b76e79",
    "#c98b93",
    "#c49a6c",
  ];

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("span");

    particle.classList.add("particle");

    const size = Math.random() * 5 + 3;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    particle.style.left = `${Math.random() * 100}%`;

    particle.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    particle.style.animationDuration =
      `${Math.random() * 15 + 12}s`;

    particle.style.animationDelay =
      `${Math.random() * -25}s`;

    particleContainer.appendChild(particle);
  }
}