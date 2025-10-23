 // use a script tag or an external JS file
 document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrollTrigger)
  // gsap code here!
  gsap.from(".navbar",{
    y: -80,
    duration: 1.5,
    ease: "bounce.out"
  })
  gsap.from(".hero-text h5",{y: 400, duration: 1.5, })
  gsap.from(".hero-text h1",{y: 400, duration: 1.5,  delay: 0.2})
  gsap.from(".p-text",{y: 400, duration: 1.5,  delay: 0.4})
  gsap.from(".buttons",{y: 400, duration: 1.5,  delay: 0.6})
  gsap.from(".star",{y: 400, duration: 1.5, delay: 0.8})

  gsap.to(".hero-image img",{
    clipPath: "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
})
 });

