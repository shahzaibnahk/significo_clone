const heroAnimation = () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#home",
      scrub: 2,
      start: "top top",
      end: "bottom bottom",
    },
  });

  gsap.set(".marquee-content", {
    scale: 10,
  });

  tl.to(
    ".video-container",
    {
      "--clip": "0%",
      ease: Power2,
      duration: 2,
    },
    "a"
  )
    .to(
      ".marquee-content",
      {
        scale: 1,
        ease: Power2,
        duration: 2,
      },
      "a"
    )
    .to(
      ".lft",
      {
        xPercent: -20,
        ease: Power4,
        duration: 2,
      },
      "b"
    )

    .to(
      ".rgt",
      {
        xPercent: 20,
        ease: Power4,
        duration: 2,
      },
      "b"
    );
};

const horizontalScroll = () => {
  gsap.to(".slide", {
    scrollTrigger: {
      trigger: "#horizontal",
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
    },

    xPercent: -100,
    ease: Power4,
  });
};

const loco = () => {
  const locomotiveScroll = new LocomotiveScroll();
};
const changeBodyColor = () => {
  document.querySelectorAll(".section").forEach((s) => {
    ScrollTrigger.create({
      trigger: s,
      start: "top 50%",
      end: "bottom 50%",
      onEnter: () => {
        document.body.setAttribute("theme", s.dataset.color);
      },

      onEnterBack: () => {
        document.body.setAttribute("theme", s.dataset.color);
      },
    });
  });
};

const textPara = () => {
  let clutter = "";

  const text = document
    .querySelector(".textPara")
    .textContent.split("")
    .forEach((t) => {
      if (t === " ") clutter += `<span>&nbsp;</span>`;
      clutter += `<span>${t}</span>`;
    });


  document.querySelector(".textPara").innerHTML = clutter;

  gsap.set(".textPara span", {
    opacity: 0.1,
  });

  gsap.to(".textPara span", {
    scrollTrigger: {
      trigger: "#team-details .row",
      start: "top 60%",
      end: "bottom 90%",
      scrub: 1,
    },

    opacity: 1,
    stagger: 0.3,
    ease: Power4,
    duration: .8
  });
};

loco();
textPara();
changeBodyColor();
horizontalScroll();
heroAnimation();
