const OUTER_SEGMENTS = 60;
const INNER_SEGMENTS = 60;

const ringOuter = document.getElementById('ring-outer');
const ringInner = document.getElementById('ring-inner');
const timeDisplay = document.getElementById('time-display');

function createRing(container, count, radiusRatio) {
  const segments = [];

  for (let i = 0; i < count; i++) {
    const segment = document.createElement('div');
    segment.className = 'segment';
    container.appendChild(segment);
    segments.push(segment);
  }

  layoutRing(container, segments, count, radiusRatio);
  return segments;
}

function layoutRing(container, segments, count, radiusRatio) {
  const size = container.offsetWidth;
  const radius = size * radiusRatio;

  segments.forEach((segment, i) => {
    segment.style.transform = `rotate(${(360 / count) * i}deg) translateY(-${radius}px)`;
  });
}

function updateRing(segments, activeCount, total) {
  segments.forEach((segment, index) => {
    segment.classList.remove('lit', 'lit-bright');

    if (index < activeCount) {
      segment.classList.add('lit');

      const isLeading = index === activeCount - 1;
      const isTopZone = index <= 2 || index >= total - 3;
      if (isLeading || isTopZone) {
        segment.classList.add('lit-bright');
      }
    }
  });
}

function pad(n) {
  return String(n).padStart(2, '0');
}

function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  timeDisplay.textContent = `${pad(hours)}:${pad(minutes)}`;

  updateRing(outerSegments, seconds + 1, OUTER_SEGMENTS);
  updateRing(innerSegments, minutes + 1, INNER_SEGMENTS);
}

const outerSegments = createRing(ringOuter, OUTER_SEGMENTS, 0.49);
const innerSegments = createRing(ringInner, INNER_SEGMENTS, 0.49);

function handleResize() {
  layoutRing(ringOuter, outerSegments, OUTER_SEGMENTS, 0.49);
  layoutRing(ringInner, innerSegments, INNER_SEGMENTS, 0.49);
}

window.addEventListener('resize', handleResize);

updateClock();
setInterval(updateClock, 1000);
