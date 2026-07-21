# Pratik Sutar - Portfolio Website 🚀

Welcome to my personal portfolio! This is a modern, high-performance, fully immersive 3D portfolio website built to showcase my skills as a Backend Engineer, AI Developer, and Full Stack Engineer.

## 🎯 Features
- **Immersive 3D Graphics:** Utilizes WebGL with a floating, rotating Earth model and a 3D particle starfield background.
- **Premium Animations:** Smooth, scroll-triggered animations powered by GSAP and Framer Motion.
- **Magnetic Buttons:** Custom physics-based magnetic button interactions.
- **Live API Integration:** Fetches real-time GitHub contributions and LeetCode solved statistics.
- **Dynamic Counters:** Numbers smoothly animate from zero to their live values on scroll.
- **Smooth Scrolling:** Integrated Lenis for a buttery-smooth scrolling experience.
- **Fully Responsive:** Perfectly optimized layout for desktop, tablet, and mobile viewing.

## 🛠️ Tech Stack & Technologies Used

This project was built from the ground up using the best modern web technologies:

### Core Framework
- **[React 18](https://react.dev/):** The core UI library used for building highly interactive components.
- **[Vite](https://vitejs.dev/):** A lightning-fast frontend build tool and development server.

### 3D & WebGL
- **[Three.js](https://threejs.org/):** The underlying 3D rendering engine.
- **[React Three Fiber](https://docs.pmnd.rs/react-three-fiber):** A React reconciler for Three.js, making 3D models declarative and easy to manage.
- **[React Three Drei](https://github.com/pmndrs/drei):** Useful helpers and abstractions for React Three Fiber (used for OrbitControls, GLTF Loaders, etc).

### Animation & Physics
- **[GSAP (GreenSock)](https://gsap.com/):** The industry standard for high-performance scroll triggers and timeline animations.
- **[Framer Motion](https://www.framer.com/motion/):** Used for physics-based spring animations (like the magnetic buttons).
- **[Lenis](https://lenis.studiofreight.com/):** Lightweight robust smooth scrolling library.

### Styling & Design
- **[Tailwind CSS](https://tailwindcss.com/):** Utility-first CSS framework for rapid UI styling.
- **Vanilla CSS:** Custom keyframes, variables, and glassmorphism styling in `index.css`.

### External APIs
- **GitHub API:** To fetch live profile and contribution data.
- **LeetCode API:** (via `leetcode-api-faisalshohag.vercel.app`) To fetch real-time solved problems and rankings.

## 💻 Local Development Setup

To run this project locally, simply follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/pratiksutar841/pratik-portfolio.git
   cd pratik-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 📂 Project Structure Highlights
- `src/components/3d/`: Contains all WebGL/Canvas elements (`Earth.jsx`, `Stars.jsx`).
- `src/components/sections/`: Contains the main layout sections (`Hero.jsx`, `About.jsx`, `Activity.jsx`, etc.).
- `src/index.css`: Global styles, CSS variables, and core utility classes.
- `public/planet/`: Houses the raw `.gltf` 3D Earth model and its textures.

## 📄 License
This project is for my personal portfolio. Feel free to inspect the code for inspiration!

---
*Built with passion by [Pratik Sutar](https://github.com/pratiksutar841)*
