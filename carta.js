
const envelope = document.querySelector('.envelope');
const heartSeal = document.querySelector('.heart-seal');
let timeoutId;

envelope.addEventListener('mouseover', () => {
    clearTimeout(timeoutId);
    heartSeal.style.opacity = 0;
});

envelope.addEventListener('mouseout', () => {
    timeoutId = setTimeout(() => {
        heartSeal.style.opacity = 1;
    }, 1500); 
});

heartSeal.style.transition = 'opacity 10s ease';

document.addEventListener("mousemove", (e) => {
  const circle = document.createElement("div");
  circle.className = "circle";
  circle.style.left = `${e.pageX - 10}px`;
  circle.style.top = `${e.pageY - 10}px`;
  document.body.appendChild(circle);
  setTimeout(() => circle.remove(), 1000);
});