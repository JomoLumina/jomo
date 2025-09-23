// charts.js
export const animateSkillBars = () => {
  const skillBars = document.querySelectorAll(".skill-bar");
  skillBars.forEach((bar) => {
    const width = bar.style.width;
    bar.style.width = "0";
    setTimeout(() => (bar.style.width = width), 100);
  });
};

export const initCharts = () => {
  const html = document.querySelector("html");
  console.log(html);
  const canvas = document.getElementById("languagesChart");
  console.log(canvas);
  if (canvas) {
    const languagesCtx = canvas.getContext("2d");
    console.log(languagesCtx);
    new Chart(languagesCtx, {
      type: "doughnut",
      data: {
        labels: ["C#", "TypeScript/JS", "Java", "PHP", "Python"],
        datasets: [
          {
            data: [95, 95, 60, 70, 85],
            backgroundColor: [
              "#7C3AED",
              "#4F46E5",
              "#6366F1",
              "#8B5CF6",
              "#C4B5FD",
            ],
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "70%",
        plugins: {
          legend: {
            position: "right",
            labels: {
              color: "#E5E7EB",
            },
          },
        },
      },
    });
  }

  // Animate skill bars when visible
  const skillsSection = document.getElementById("skills");
  if (skillsSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateSkillBars();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(skillsSection);
  }
};
