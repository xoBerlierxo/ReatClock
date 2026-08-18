# Real-Time Flip Clock in React

This project is a small but polished React application that displays the current time as a modern digital flip clock. Instead of showing plain text like `12:34:56`, it splits each digit into a separate animated card that flips when the value changes.

The goal of the app is to mimic the look and feel of a classic mechanical clock while using modern web technologies: React for component rendering, CSS for animation and styling, and JavaScript timing logic to update the time every second.

---

## Project overview

The app is built with:

- React 19
- Vite 8
- CSS animations
- JavaScript Date API

The main idea is simple:

1. Get the current time from the browser using `new Date()`.
2. Split the time into separate digits for hours, minutes, and seconds.
3. Store the previous time so the app knows what changed.
4. Render each digit as its own flip card.
5. Trigger a CSS flip animation when a digit changes.

This creates the effect of a physical flipping clock, where each individual number appears to turn over like a real mechanical display.

---

## Folder structure

```bash
clock-project-react/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
└── README.md
```

### Important files

- `src/App.jsx` — the app logic and component rendering
- `src/App.css` — the clock styling and flip animations
- `src/main.jsx` — the app entry point
- `src/index.css` — base reset and global page styling

---

## How the app starts

The app entry point is in `src/main.jsx`:

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

This code:

- creates the React root
- mounts the `App` component inside the `#root` element
- imports the global CSS
- wraps the application in `StrictMode` for development checks

---

## Main component: `App`

The main logic lives in `src/App.jsx`. The file is organized into two main parts:

- `FlipUnit` component
- `App` component

### 1. `FlipUnit`

```jsx
function FlipUnit({ value, previousValue }) {
  const isFlipping = value !== previousValue;

  return (
    <div className={`flip-unit ${isFlipping ? 'is-flipping' : ''}`}>
      <div className="digit digit-current">{value}</div>
      <div className="digit digit-previous">{previousValue}</div>
      <div className="digit digit-flip-top">{previousValue}</div>
      <div className="digit digit-flip-bottom">{value}</div>
    </div>
  );
}
```

This component creates a single digit display tile.

It renders:

- a current visible number
- a previous number for comparison
- a top half that flips upward
- a bottom half that flips downward

The key point is that the digit itself is not just static text; it is a layered structure designed to animate when the number changes.

The line:

```jsx
const isFlipping = value !== previousValue;
```

decides whether the tile should animate. If the current number matches the previous number, the card stays still. If they differ, the flip animation is triggered.

---

### 2. `App` component and state

```jsx
const [time, setTime] = useState(() => new Date());
const [previousTime, setPreviousTime] = useState(() => new Date());
```

Two pieces of state are tracked:

- `time`: the current time
- `previousTime`: the last time value before the update

These are updated with a `setInterval`:

```jsx
useEffect(() => {
  const timer = setInterval(() => {
    setTime((current) => {
      setPreviousTime(current);
      return new Date();
    });
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

### What this does

Every second:

1. `setTime` is called with the new current date
2. the previous value is stored before the update
3. the component re-renders with the new time
4. each digit compares its old and new value
5. the CSS animation runs if they changed

This is the heart of the real-time clock behavior.

---

## How the time is split into digits

The app calculates each digit individually:

```jsx
const currentDigits = [
  String(Math.floor(time.getHours() / 10)),
  String(time.getHours() % 10),
  String(Math.floor(time.getMinutes() / 10)),
  String(time.getMinutes() % 10),
  String(Math.floor(time.getSeconds() / 10)),
  String(time.getSeconds() % 10),
];
```

This turns the clock into six separate values:

- hours tens
- hours ones
- minutes tens
- minutes ones
- seconds tens
- seconds ones

The same is done for `previousTime`:

```jsx
const previousDigits = [
  String(Math.floor(previousTime.getHours() / 10)),
  String(previousTime.getHours() % 10),
  String(Math.floor(previousTime.getMinutes() / 10)),
  String(previousTime.getMinutes() % 10),
  String(Math.floor(previousTime.getSeconds() / 10)),
  String(previousTime.getSeconds() % 10),
];
```

This makes it possible to compare what was previously displayed with what is now displayed for each digit.

---

## Rendering the actual clock layout

The display is built in three groups:

```jsx
<div className="clock">
  <div className="digit-group">
    <FlipUnit value={currentDigits[0]} previousValue={previousDigits[0]} />
    <FlipUnit value={currentDigits[1]} previousValue={previousDigits[1]} />
  </div>

  <span className="separator">:</span>

  <div className="digit-group">
    <FlipUnit value={currentDigits[2]} previousValue={previousDigits[2]} />
    <FlipUnit value={currentDigits[3]} previousValue={previousDigits[3]} />
  </div>

  <span className="separator">:</span>

  <div className="digit-group">
    <FlipUnit value={currentDigits[4]} previousValue={previousDigits[4]} />
    <FlipUnit value={currentDigits[5]} previousValue={previousDigits[5]} />
  </div>
</div>
```

This produces the format:

```text
HH : MM : SS
```

Each of the six positions is a separate `FlipUnit` card, and the `:` separators are plain text spans styled to look like clock dividers.

---

## Date text under the clock

The app also displays the current date below the time:

```jsx
<p className="date">
  {time.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })}
</p>
```

This uses the browser’s locale-aware date formatting so the output looks natural in the user’s language and region settings.

---

## CSS: the real visual effect

The entire flip-clock appearance comes from `src/App.css`.

### 1. Page background

```css
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: radial-gradient(circle at top, #2b2442 0%, #13131c 42%, #08090d 100%);
  color: #f5f7ff;
}
```

This gives the app a dark premium-looking background, which makes the clock stand out like a digital desktop display.

### 2. The clock card container

```css
.clock-card {
  width: min(92vw, 820px);
  padding: 34px 30px 28px;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: ...;
}
```

This creates the luxury panel styling around the clock.

### 3. Digit tile styling

```css
.flip-unit {
  position: relative;
  width: 82px;
  height: 136px;
  border-radius: 14px;
  overflow: hidden;
  background: linear-gradient(180deg, #1a1d2a, #090d16);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
```

This defines the physical card that represents a single digit.

The card has:

- a fixed size
- a dark metallic look
- a curved edge
- a shadow to mimic depth
- a glossy gradient overlay

### 4. The center divider line

```css
.flip-unit::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 2px;
  background: rgba(0, 0, 0, 0.7);
}
```

This creates the separator line in the middle of the digit card, which makes it look like a real digital display with a split face.

---

## How the flip animation works

The key animation is driven by CSS keyframes:

```css
.is-flipping .digit-flip-top {
  animation: topFlip 0.45s ease-in forwards;
  opacity: 1;
}

.is-flipping .digit-flip-bottom {
  animation: bottomFlip 0.45s ease-out forwards;
  opacity: 1;
}
```

### `topFlip`

```css
@keyframes topFlip {
  0% {
    opacity: 1;
    transform: rotateX(0deg);
  }
  100% {
    opacity: 0;
    transform: rotateX(-90deg);
  }
}
```

The upper half rotates upward and becomes hidden as the card flips forward.

### `bottomFlip`

```css
@keyframes bottomFlip {
  0% {
    opacity: 0;
    transform: rotateX(90deg);
  }
  100% {
    opacity: 1;
    transform: rotateX(0deg);
  }
}
```

The lower half rotates into view to show the new number.

This combination creates a smooth flipping effect that imitates a mechanical clock changing from one number to the next.

---

## Why this feels like a real clock

This app looks realistic because it does several things together:

- each number is a physical tile
- tiles update only when the value changes
- the previous and current values are compared
- a 3D flip animation is used
- dark metallic styling adds depth
- the layout matches a classic digital clock face

The effect is not just a color change. It is a full visual transition between one value and the next.

---

## Step-by-step behavior

Here is the full flow of how the app works from start to finish:

1. The app loads.
2. `App` creates the initial `time` and `previousTime` values from `new Date()`.
3. A `setInterval` is set to tick every 1000 milliseconds.
4. At each tick, the app updates the time.
5. It splits hours, minutes, and seconds into separate digits.
6. For each digit, it compares the current value to the previous value.
7. If changed, `FlipUnit` gets a different value and toggles the animation.
8. CSS transforms the top and bottom layers to simulate flipping.
9. The DOM re-renders with the new time while preserving the visual motion.

---

## Why it is efficient

This app is intentionally simple and efficient because:

- it uses a single interval
- it only updates once per second
- each digit is rendered directly from a small array
- the animations are CSS-based instead of JS-heavy

This keeps the app responsive and easy to understand while still producing a polished effect.

---

## Running the project

From the project folder, install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## Customization ideas

You can easily enhance the app by changing:

- background colors
- card size and spacing
- font weight and letter spacing
- animation speed
- clock size for desktop or mobile
- date display style
- 12-hour vs 24-hour clock formats

For example, you could add:

- AM/PM indicator
- theme switcher
- glassmorphism style
- larger wall-clock proportions
- more dramatic 3D motion

---

## Summary

This project is a simple but elegant example of combining:

- React state management
- JavaScript timing
- CSS animation
- modular component design

The real key idea is that the clock is not rendered as one text string. Instead, each digit is a separate card that animates between its previous and next value, making the time feel alive and mechanical.

That is why it looks like a real flipping clock rather than a simple digital timer.

---

## Quick mental model

Think of the app like this:

- `Date()` gives the real current time
- React stores the current time and previous time
- each digit is a tiny card
- when the number changes, the card flips
- CSS handles the physical motion

That is the entire system in one sentence: a real-time clock transformed into a set of animated flip cards.
