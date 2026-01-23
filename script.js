let rect = document.querySelector(".rectangle");

rect.addEventListener("mousemove", function (e) {
    let rectLoc = rect.getBoundingClientRect();
    let x = e.clientX - rectLoc.left;
    let half = rectLoc.width / 2;

    if (x < half) {
    
        let red = gsap.utils.mapRange(0, half, 255, 0, x);

        gsap.to(rect, {
            backgroundColor: `rgb(${red}, 0, 0)`,
            ease: "power4.out"
        });

    } else {
    
        let blue = gsap.utils.mapRange(half, rectLoc.width, 0, 255, x);

        gsap.to(rect, {
            backgroundColor: `rgb(0, 0, ${blue})`,
            ease: "power4.out"
        });
    }
});
