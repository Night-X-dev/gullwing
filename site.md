# GULLWING REVIVAL - ARCHITECTURE & BUILD INSTRUCTIONS

## 1. Context & Role
You are an Expert Senior React & WebGL (React Three Fiber) Developer. 
Your task is to build a modern, ultra-premium, "Apple/Dyson" style interactive 3D showcase for "Project Gullwing: The Revival" (a modernization of the classic Gullwing car).
CRITICAL RULE: DO NOT execute any destructive terminal commands (e.g., `rm -rf`, `Remove-Item *`). Only create or update files.

## 2. Tech Stack
* Framework: React (Vite)
* Styling: Tailwind CSS (Strictly use Tailwind for all UI elements, no external CSS files except standard index.css imports)
* 3D Rendering: `three`, `@react-three/fiber`, `@react-three/drei`
* Animation: `gsap` (for camera and UI transitions)
* Icons: `lucide-react`

## 3. Assets
The 3D model is already prepared with PBR textures and physical glass (transmission). 
Path: `/public/model/v2.glb`
Do not attempt to modify, move, or delete this file. Load it exactly from this path.

## 4. UI/UX Design System (The Premium Vibe)
* **Colors:** Background should be a very soft, warm off-white (`bg-[#F7F7F6]`). Text should be deep anthracite (`text-[#121212]`). Accent text should be metallic gray (`text-[#737373]`).
* **Typography:** Clean sans-serif. Use wide letter-spacing (`tracking-widest`) for uppercase labels. 
* **Layout:** `w-screen h-screen overflow-hidden relative`. The 3D Canvas takes the full background (`absolute inset-0 z-0`), and the UI sits on top (`absolute inset-0 z-10 pointer-events-none`). UI elements that need clicking must have `pointer-events-auto`.

## 5. Component Architecture
Create the following structure:

### A. `src/App.jsx` (Main Container)
* Holds the global state: `const [isVisionOpen, setIsVisionOpen] = useState(false);`
* Renders the `<Canvas>` and the `<Overlay />` side by side.
* Uses React `<Suspense>` to show a minimal "Loading the Legend..." text while the `.glb` is downloading.

### B. `src/components/Scene.jsx` (3D Environment)
* Contains the `@react-three/fiber` setup.
* **Environment:** MUST include `<Environment preset="city" />` or `preset="studio"` so the metallic paint and physical glass reflect properly.
* **Lighting:** Subtle `<ambientLight intensity={0.5} />` and a `<spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />`.
* **Shadows:** Add `<ContactShadows position={[0, -0.5, 0]} opacity={0.7} scale={10} blur={2.5} far={4} />` directly under the car to ground it.
* **Model Import:** Use `useGLTF('/model/v2.glb')` to load the car. Center it in the scene.
* **Controls:** `<PresentationControls global rotation={[0, -0.3, 0]} polar={[-0.1, 0.2]} azimuth={[-0.5, 0.5]} config={{ mass: 2, tension: 400 }}>` so the user can gently pan the car, but not flip it over.
* **GSAP Animation:** Listen to the `isVisionOpen` prop. When `true`, use GSAP to animate the camera position (using `useThree`'s camera) to a dynamic, closer angle. When `false`, return to the default elegant side/front angle.

### C. `src/components/Overlay.jsx` (The UI Manifesto)
Build a 2-state UI layout based on the `isVisionOpen` state. Use Framer Motion or GSAP to fade between these states gracefully.

**STATE 1: isVisionOpen = false (Hero View)**
* **Header (Top):** * Left: "Project Gullwing: The Revival" (small, tracked out).
  * Right: Nav links ("The Vision", "Design", "Engineering").
* **Sidebar (Left Middle):** Vertical text rotated -90deg: "01 / THE CONCEPT".
* **Footer (Bottom):**
  * Left: Huge, elegant serif/light header: "A Legend, Reborn." Below it, a short elegant paragraph: "Klasik hatların modern mühendislikle buluştuğu nokta."
  * Right: A button "Discover the Vision" (`bg-[#121212] text-white px-8 py-4`). OnClick -> `setIsVisionOpen(true)`.

**STATE 2: isVisionOpen = true (Details View)**
* **Header (Top):** Adds a "<- Back" button to return to State 1.
* **Footer Grid (Bottom):** The hero text is replaced by a sophisticated 3-column grid.
  * Col 1: Small gray label "HERITAGE", followed by short text about the iconic doors.
  * Col 2: Small gray label "MODERN CRAFTSMANSHIP", followed by text about carbon fiber chassis.
  * Col 3: Small gray label "TECHNOLOGY", followed by text about the modern drivetrain.
* Avoid using borders, heavy shadows, or boxes. Rely on typography, grid alignment, and negative space.

## 6. Execution Command
Begin writing the code for `App.jsx`, `Scene.jsx`, and `Overlay.jsx` implementing exactly this specification using Tailwind CSS classes. Ensure the `/model/v2.glb` path is correctly referenced.