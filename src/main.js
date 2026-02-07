function getClass(className) {
    return document.querySelector(className)
}
const hamburger = getClass('.hamburger');
const bar1 = getClass('.bar1');
const bar2 = getClass('.bar2');
const bar3 = getClass('.bar3');
const mobileNav=getClass('.mobile-nav')
hamburger.addEventListener('click', function () {
    bar1.classList.toggle('animate-bar1');
    bar2.classList.toggle('animate-bar2');
    bar3.classList.toggle('animate-bar3');
    mobileNav.classList.toggle('hide-mobile-nav')
})
// const mobileNav=getClass('')