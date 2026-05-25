const uranus = document.getElementById("uranus");
const message = document.getElementById("message");

let isDragging = false;
let currentAngle = 98;
let activeAnimation = null;

// mouse event
uranus.addEventListener("mousedown", startDrag);
window.addEventListener("mousemove", dragPlanet);
window.addEventListener("mouseup", stopDrag);

// touch event
uranus.addEventListener("touchstart", startDrag, { passive: true });
window.addEventListener("touchmove", dragPlanet, { passive: true });
window.addEventListener("touchend", stopDrag);

function startDrag() {
  isDragging = true;
  message.classList.remove("show");

  if (activeAnimation) {
    activeAnimation.cancel();
    activeAnimation = null;
  }
}

function dragPlanet(event) {
  if (!isDragging) return;

  // Obtain the current vertical position of the user
  // ternary operator to distinguish the events
  // Touch events / mouse events / touch point distance
  const clientY = event.touches ? event.touches[0].clientY : event.clientY;
  const centerY = window.innerHeight / 2;
  const distance = clientY - centerY;

  currentAngle = distance * 0.3;
  currentAngle = Math.max(-120, Math.min(120, currentAngle));

  // Template string
  uranus.style.transform = `translate(-50%, -50%) rotate(${currentAngle}deg)`;
}

function stopDrag() {
  if (!isDragging) return;
  isDragging = false;

  const fromAngle = currentAngle;

  // Invoke the browser to create an animation
  // https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API
  activeAnimation = uranus.animate(
    // Animation keyframe
    [
      { transform: `translate(-50%, -50%) rotate(${fromAngle}deg)` },
      { transform: `translate(-50%, -50%) rotate(98deg)` }
    ],
    // Animation configuration
    // Animation speed curve
    // https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/cubic-bezier
    {
      duration: 900,
      easing: "cubic-bezier(.34,1.56,.64,1)",
      fill: "forwards"
    }
  );

  currentAngle = 98;

  // Set up animation callback function
  activeAnimation.onfinish = () => {
    uranus.style.transform = `translate(-50%, -50%) rotate(98deg)`;
    activeAnimation.cancel();
    activeAnimation = null;
  };

  // Set up a function that is executed after a delay.
  setTimeout(() => {
    message.classList.add("show");
  }, 450);
}