const users = [
  {
    fullName: "Aisha Verma",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    profession: "Data Scientist",
    description: "Aisha extracts insights from large datasets using Python, R and ML. She builds predictive models and visualizes results for business decisions.",
    tags: ["machine-learning", "python", "data-visualization"]
  },
  {
    fullName: "Rohan Singh",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    profession: "Cloud DevOps Engineer",
    description: "Rohan designs and maintains AWS cloud infrastructure, improves CI/CD pipelines, and focuses on automation and reliability.",
    tags: ["aws", "docker", "terraform", "ci/cd"]
  },
  {
    fullName: "Priya Iyer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    profession: "Full-Stack Web Developer",
    description: "Priya builds scalable web apps using React and Node.js. Passionate about UI/UX, responsive design, and clean engineering.",
    tags: ["javascript", "react", "nodejs", "ui/ux"]
  },
  {
    fullName: "Karan Patel",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=600&q=80",
    profession: "QA Automation Engineer",
    description: "Karan creates automation test suites using Selenium, performs manual regression testing, and ensures the highest product quality.",
    tags: ["selenium", "automated-testing", "jira", "sql"]
  },
  {
    fullName: "Deepa Chandrashekhar",
    image: "https://images.unsplash.com/photo-1544725176-7c40e5a2c9f9?auto=format&fit=crop&w=600&q=80",
    profession: "Technical Project Manager",
    description: "Deepa manages cross-functional teams, drives agile sprint planning, and ensures timely and successful delivery of software projects.",
    tags: ["agile", "project-management", "leadership", "planning"]
  }
];


let sum = "";
users.forEach(function (elem) {
    sum = sum +
        `<div class="card">
            <img src="${elem.image}" alt="">
            <h3>${elem.fullName}</h3>
            <h4>${elem.profession}</h4>
            <p>${elem.description}</p>
        </div>`;
});

let main = document.querySelector("main");
main.innerHTML = sum; 