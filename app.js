function animate(){
let tl=gsap.timeline()
tl.from(".nav h4",{
    y:-30,
    delay:1,
    duration:1,
    opacity:0
})
tl.from(".part2 p,.part2 button",{
    y:-30,
    delay:0.2,
    duration:0.5,
    opacity:0,
    stagger:0.2
})
tl.from(".center h4",{
    x:-300,
    opacity:0,
    duration:0.5,
    stagger:false

})
tl.from(".center p",{
    x:-300,
    opacity:0,
    duration:0.2,
})
tl.from(".center button",{
    x:-300,
    opacity:0,
    duration:0.4,
})

tl.from(".centerpart2 img",{
    x:200,
    opacity:0,
    delay:5,
    duration:0.4,
},"-0.3")

tl.from(".section1bottom img",{
    y:30,
    opacity:0,
    stagger:0.3,
    delay:0.5
})
}
animate();

let tl2=gsap.timeline({
    scrollTrigger:{
        trigger:"#servise",
        scroller:"body",
        scrub:2

    }
})

tl2.from("#servise #right",{
    x:-300,
    duration:1,
    opacity:0,
    
   
},"anime")
tl2.from("#servise #left",{
    x:300,
    duration:1,
    opacity:0,

   
},"anime")