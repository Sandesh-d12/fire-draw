# Project Proposal Report

**Project Title:** Canvas Drawing Application — A Browser-Based Vector Drawing Tool

**Submitted By:** [Your Full Name]
**Program:** Bachelor of Computer Application (BCA)
**Roll No.:** [Your Roll Number]
**College:** [Your College Name]
**Supervisor / Tutor:** [Tutor's Name]
**Submission Date:** [Date]

---

## 1. Introduction

In the modern era of digital communication and visual design, drawing and diagramming tools have become essential in everyday computing. From creating flowcharts and wireframes to sketching ideas and annotating documents, users rely heavily on intuitive graphical tools. Most existing tools are either too complex for casual use or require installation of heavy software.

This project proposes the development of a **Canvas Drawing Application** — a lightweight, browser-based vector drawing tool built using **TypeScript**, **HTML5 Canvas API**, and **Vite** as the build tool. The application runs entirely in the web browser without requiring any installation, making it highly accessible and platform-independent.

The application follows a **plugin-based architecture**, where each drawing component (rectangle, circle, line, etc.) is an independently registered plugin. A central core engine manages the canvas lifecycle, state, and event handling. This design makes the system modular, extensible, and easy to maintain.

The project demonstrates practical application of concepts such as object-oriented programming, event-driven architecture, state management, and component-based design — all of which are core topics in the BCA curriculum.

---

## 2. Problem Statement

Currently, most vector drawing tools available on the web are either:

- **Too feature-heavy** (e.g., Adobe Illustrator, Figma) — requiring accounts, subscriptions, or significant system resources.
- **Too simplistic** — lacking support for multiple shape types, selection, movement, and real-time interaction.
- **Not extensible** — built as monolithic applications where adding a new shape or tool requires modifying core logic.

There is a clear need for a **minimal, extensible, browser-based drawing tool** that:

- Runs directly in the browser with no installation.
- Supports drawing multiple shape types (rectangles, circles, lines).
- Allows users to select, move, and interact with drawn elements.
- Is built with a clean, plugin-based architecture that allows new drawing tools to be added without changing the core system.

This project addresses that gap by building such a tool from scratch using modern web technologies.

---

## 3. Objectives

The primary objectives of this project are:

1. **To design and develop a browser-based canvas drawing application** using HTML5 Canvas API and TypeScript.

2. **To implement a plugin-based architecture** where each drawing component (rectangle, circle, line) is an independently registered plugin that hooks into a central lifecycle system.

3. **To build a robust state management system** that tracks mouse state, application state, element states, and user interactions in real time.

4. **To implement a lifecycle event system** that handles mouse events (click, mousedown, mouseup, mousemove, drag) and keyboard shortcuts for tool switching.

5. **To support core drawing interactions** including:
   - Drawing rectangles, circles, and lines on the canvas.
   - Real-time preview while dragging to draw.
   - Selecting and moving drawn elements.
   - Keyboard shortcuts for switching between tools.

6. **To ensure the system is extensible**, so that new shape types or tools can be added as plugins without modifying the core engine.

7. **To demonstrate practical application of software engineering principles** such as separation of concerns, modularity, and event-driven programming.

---

## 4. Methodology

### a. Requirement Identification

#### i. Study of Existing System

Before designing this application, a study of existing browser-based drawing tools was conducted:

- **MS Paint (Web):** Simple but limited to raster drawing; no vector support or element selection.
- **Excalidraw:** Open-source, browser-based whiteboard tool. Supports shapes and collaboration but is a large, complex codebase not suitable for learning or extension.
- **Canva:** Cloud-based design tool. Requires login, internet connection, and is not open for customization.
- **tldraw:** A modern whiteboard tool built with React. Feature-rich but tightly coupled to its own framework.

Key observations from studying these systems:
- Most tools are monolithic and difficult to extend.
- State management is often complex and scattered.
- There is no lightweight, plugin-based open drawing engine suitable for academic or learning purposes.

#### ii. Literature Review

The following concepts and technologies were reviewed during the planning phase:

- **HTML5 Canvas API:** The native browser API for 2D drawing. Provides methods for drawing paths, shapes, text, and images. The `Path2D` object was identified as the key mechanism for storing and re-rendering shapes.

- **TypeScript:** A statically typed superset of JavaScript. Chosen for its type safety, better tooling support, and ability to define clear interfaces and types for the plugin system and state management.

- **Event-Driven Architecture:** A design pattern where components communicate through events. Applied here through the lifecycle system that dispatches mouse and keyboard events to registered plugins.

- **Plugin Architecture / Strategy Pattern:** A software design pattern where behavior is encapsulated in interchangeable modules. Each drawing tool (rect, circle, line) is implemented as a plugin that registers lifecycle hooks.

- **Singleton Pattern:** Used in the state management layer (`GlobalState`, `ApplicationState`, `MouseState`) to ensure a single shared state instance across the application.

- **Vite:** A modern frontend build tool that provides fast development server and optimized production builds. Chosen for its simplicity and speed over alternatives like Webpack.

#### iii. Requirement Analysis

**Functional Requirements:**

| ID  | Requirement |
|-----|-------------|
| FR1 | The system shall allow users to draw rectangles on the canvas by clicking and dragging. |
| FR2 | The system shall allow users to draw circles (ellipses) on the canvas by clicking and dragging. |
| FR3 | The system shall allow users to draw lines on the canvas by clicking to set points. |
| FR4 | The system shall provide a real-time preview of the shape being drawn while the user is dragging. |
| FR5 | The system shall allow users to switch between drawing tools using toolbar buttons. |
| FR6 | The system shall support keyboard shortcuts for tool switching (R = Rectangle, O = Circle, L = Line). |
| FR7 | The system shall allow users to select drawn elements by clicking on them. |
| FR8 | The system shall allow users to move selected elements by dragging. |
| FR9 | The system shall re-render (rehydrate) all elements on the canvas after any state change. |
| FR10 | The system shall support registering new drawing tools as plugins without modifying core logic. |

**Non-Functional Requirements:**

| ID   | Requirement |
|------|-------------|
| NFR1 | The application shall run entirely in the browser with no backend or installation required. |
| NFR2 | The application shall be built with TypeScript for type safety and maintainability. |
| NFR3 | The codebase shall follow a modular, package-based structure for separation of concerns. |
| NFR4 | The application shall be responsive and adapt the canvas size to the parent container. |
| NFR5 | The system shall use a plugin architecture so new components can be added with minimal changes. |

---

### b. Feasibility Study

#### i. Technical Feasibility

The project is technically feasible. All required technologies are:

- **Freely available and open source:** TypeScript, HTML5 Canvas API, Vite.
- **Well-documented:** Extensive documentation and community support exist for all chosen technologies.
- **Already partially implemented:** The core engine, state management, lifecycle system, and three drawing plugins (rectangle, circle, line) are already in early development.
- **Platform-independent:** The application runs in any modern web browser (Chrome, Firefox, Edge, Safari) without any platform-specific dependencies.

The developer has the required knowledge of TypeScript, object-oriented programming, and web development to complete this project within the academic timeline.

#### ii. Operational Feasibility

The application is operationally feasible:

- **End users** only need a modern web browser to use the application — no installation, no account, no internet connection required after loading.
- **The interface** is simple and intuitive: a toolbar with tool buttons and a full-screen canvas area.
- **Keyboard shortcuts** provide an efficient workflow for users familiar with drawing tools.
- **Maintenance** is straightforward due to the modular plugin architecture — new tools can be added or existing ones modified independently.

The system does not require any server infrastructure, database, or external services, making deployment and operation extremely simple.

#### iii. Economic Feasibility

The project has zero direct cost:

- All technologies used (TypeScript, Vite, HTML5 Canvas) are free and open source.
- No paid APIs, services, or licenses are required.
- Development is done on a standard personal computer with a web browser and a code editor.
- Hosting (if required) can be done for free using platforms like GitHub Pages or Netlify.

The only investment is time and effort from the developer, making this project fully economically feasible within the scope of a BCA academic project.

---

### c. High Level Design of System

#### Overview of Architecture

The system is divided into the following layers:

```
┌─────────────────────────────────────────────────┐
│                  index.html (UI)                │
│         Toolbar Buttons + Canvas Element        │
└────────────────────┬────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────┐
│              main.ts (Entry Point)              │
│   Initializes CoreContext, registers plugins    │
└────────────────────┬────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────┐
│           CoreContext (Core Engine)             │
│  - Manages canvas setup                         │
│  - Registers plugins                            │
│  - Delegates events to LifeCycle                │
│  - Calls rehydrate() to re-render canvas        │
└──────┬─────────────┬──────────────┬─────────────┘
       │             │              │
┌──────▼──────┐ ┌────▼─────┐ ┌─────▼──────────────┐
│  LifeCycle  │ │  State   │ │     Plugins         │
│  (Events)   │ │ Manager  │ │  RectanglePlugin    │
│             │ │          │ │  CirclePlugin       │
│ onClick     │ │ AppState │ │  LinePlugin         │
│ onMouseDown │ │ MouseSt. │ │  (+ future plugins) │
│ onMouseUp   │ └──────────┘ └────────────────────┘
│ onMouseDrag │
│ onMouseMove │
│ onKeyDown   │
│ onScroll    │
└─────────────┘
```

#### Working Mechanism of the Proposed System

**Step 1 — Initialization:**
When the page loads, `main.ts` creates a `GlobalState` singleton, a `LifeCycle` instance, and a `CoreContext` (the core engine). The three drawing plugins (Rectangle, Circle, Line) are registered with the core engine.

**Step 2 — Plugin Registration:**
Each plugin provides a `name`, `type`, `draw` function, and a `lifecycle` object containing event handler hooks (`onClick`, `onMouseDown`, `onMouseUp`, `onMouseDrag`, `onMove`, `onKeyDown`). The core engine stores these plugins and filters them by which lifecycle hooks they implement.

**Step 3 — Event Handling:**
The `LifeCycle` class attaches event listeners to the canvas. When a user interacts with the canvas (e.g., clicks, drags), the lifecycle system:
1. Updates the shared `MouseState` (current position, start/end points).
2. Checks the current `selectedAction` in `ApplicationState`.
3. Calls the matching lifecycle hook only on the plugin whose name matches the selected action.

**Step 4 — Drawing:**
Each plugin's `draw` function uses the HTML5 Canvas 2D context to render the shape. During drag (`inbetween: true`), a preview is drawn. On mouse up (`inbetween: false`), the final shape is committed to the `elementStates` map with a unique key, storing its `Path2D`, fill color, stroke color, dimensions, and position.

**Step 5 — Rehydration:**
After any state change, the `rehydrate()` function is called. It clears the entire canvas and re-draws all elements stored in `elementStates` using `requestAnimationFrame` for smooth rendering.

**Step 6 — Selection and Movement:**
In MOVE mode, the user can click on a drawn element to select it (detected by checking if the click point is within the element's path using `isPointInPath`). The selected element can then be dragged to a new position, after which the canvas is rehydrated.

#### Description of Algorithms

**Algorithm 1: Unique Element ID Generation**
```
FUNCTION unique_id():
    r_number = random integer between 1 and 100000
    r_letter = random integer between 64 and 89 (ASCII A-Z)
    RETURN r_number + "_" + r_letter
```
Each drawn element is assigned a unique key using this function, which is used as the key in the `elementStates` HashMap.

**Algorithm 2: Canvas Rehydration (Re-render)**
```
FUNCTION rehydrate():
    REQUEST animation frame:
        SAVE canvas context state
        CLEAR entire canvas (clearRect)
        FOR EACH element in elementStates:
            SET fillStyle = element.fill
            IF element has stroke:
                SET strokeStyle = element.stroke
                DRAW stroke path
            DRAW fill path
        RESTORE canvas context state
```

**Algorithm 3: Shape Drawing (Rectangle Example)**
```
FUNCTION drawRectangle(context, startPoint, endPoint, fill, inbetween):
    width  = endPoint.x - startPoint.x
    height = endPoint.y - startPoint.y
    path   = new Path2D()
    path.rect(startPoint.x, startPoint.y, width, height)
    context.fillStyle = fill
    context.fill(path)
    IF NOT inbetween:
        key = unique_id()
        elementStates.set(key, { path, fill, width, height, startPoint, endPoint })
```

**Algorithm 4: Element Selection (Hit Detection)**
```
FUNCTION selectElement(clickPoint):
    FOR EACH (key, element) in elementStates (reverse order):
        IF context.isPointInPath(element.path, clickPoint.x, clickPoint.y):
            applicationState.selectedEle = { key, value: element }
            RETURN
    applicationState.selectedEle = null
```

#### Use Case Diagram

```
                    +------------------------------------------+
                    |      Canvas Drawing Application          |
                    |                                          |
                    |   +----------------------------------+   |
                    |   |   UC1: Select Drawing Tool       |   |
                    |   +----------------------------------+   |
                    |                                          |
                    |   +----------------------------------+   |
                    |   |   UC2: Draw Rectangle            |   |
                    |   +----------------------------------+   |
                    |                                          |
   +----------+     |   +----------------------------------+   |
   |          |-----+-->|   UC3: Draw Circle               |   |
   |   User   |     |   +----------------------------------+   |
   | (Stick   |     |                                          |
   |  Figure) |     |   +----------------------------------+   |
   |          |-----+-->|   UC4: Draw Line                 |   |
   +----------+     |   +----------------------------------+   |
        |           |                                          |
        |           |   +----------------------------------+   |
        |           |   |   UC5: Select a Shape            |   |
        +-----------+-->|                                  |   |
        |           |   +----------------------------------+   |
        |           |          <<include>>                     |
        |           |   +----------------------------------+   |
        +-----------+-->|   UC6: Move a Shape              |   |
                    |   +----------------------------------+   |
                    |                                          |
                    +------------------------------------------+

  Actor:
  [User] -- A person who opens the application in a web browser
            and interacts with the canvas using mouse and keyboard.

  Note: UC6 (Move a Shape) <<include>> UC5 (Select a Shape)
        meaning the user must first select a shape before moving it.
```

| Use Case ID | Use Case Name       | Actor | Description                                              |
|-------------|---------------------|-------|----------------------------------------------------------|
| UC1         | Select Drawing Tool | User  | User clicks a toolbar button to choose Rectangle, Circle, Line, or Move tool |
| UC2         | Draw Rectangle      | User  | User clicks and drags on the canvas to draw a rectangle  |
| UC3         | Draw Circle         | User  | User clicks and drags on the canvas to draw a circle     |
| UC4         | Draw Line           | User  | User clicks on the canvas to place a line between points |
| UC5         | Select a Shape      | User  | User clicks on an existing shape to select it            |
| UC6         | Move a Shape        | User  | User drags a selected shape to a new position on canvas  |
| UC6 | User | Uses keyboard shortcuts to switch the active drawing tool |

---

#### Flowchart of System Operation

```
        [User opens the application in a web browser]
                  │
        [A blank canvas and a toolbar appear on screen]
                  │
        [User picks a drawing tool from the toolbar]
        │              │              │
   [Rectangle]     [Circle]        [Line]
        │              │              │
        └──────────────┴──────────────┘
                       │
        [User moves cursor to the canvas]
                       │
        [User clicks and holds on the canvas]
                       │
        [A shape preview appears and follows the cursor]
                       │
        [User releases the mouse button]
                       │
        [Shape is permanently drawn on the canvas]
                       │
             ┌─────────┴──────────┐
             │                    │
    [User draws more shapes]   [User switches to Move tool]
             │                    │
             │         [User clicks on a drawn shape]
             │                    │
             │         [Shape gets selected / highlighted]
             │                    │
             │         [User drags it to a new position]
             │                    │
             └─────────┬──────────┘
                       │
              [Continue working or close the browser]
```

---

## 5. Expected Outcome

By the completion of this project, the following outcomes are expected:

1. **A fully functional browser-based drawing application** that allows users to draw rectangles, circles, and lines on an HTML5 canvas.

2. **A working plugin architecture** where new drawing tools can be added by simply creating a new plugin file and registering it with the core engine — without modifying any existing code.

3. **A robust state management system** that correctly tracks all drawn elements, the currently selected tool, the selected element, and mouse interaction state.

4. **Smooth real-time drawing experience** with live preview during drag operations and instant re-rendering after each action using `requestAnimationFrame`.

5. **Keyboard shortcut support** for switching tools (R for Rectangle, O for Circle, L for Line) and a toolbar UI for mouse-based tool selection.

6. **A codebase that demonstrates** practical application of software engineering concepts including:
   - Object-Oriented Programming (classes, interfaces, encapsulation)
   - Design Patterns (Singleton, Plugin/Strategy, Observer)
   - Event-Driven Architecture
   - Modular TypeScript development

7. **Future extensibility** — the architecture is designed to support additional features such as:
   - Pen/freehand drawing tool
   - Element resize and rotation handles
   - Color and fill attribute controls
   - Undo/redo functionality
   - Export to image (PNG/SVG)

---

## 6. References

1. Mozilla Developer Network (MDN). *Canvas API Documentation*. Available at: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API

2. Mozilla Developer Network (MDN). *Path2D API*. Available at: https://developer.mozilla.org/en-US/docs/Web/API/Path2D

3. TypeScript Documentation. *TypeScript Handbook*. Microsoft. Available at: https://www.typescriptlang.org/docs/

4. Vite Documentation. *Vite — Next Generation Frontend Tooling*. Available at: https://vitejs.dev/guide/

5. Gamma, E., Helm, R., Johnson, R., & Vlissides, J. (1994). *Design Patterns: Elements of Reusable Object-Oriented Software*. Addison-Wesley.

6. Flanagan, D. (2020). *JavaScript: The Definitive Guide* (7th ed.). O'Reilly Media.

7. Excalidraw — Open Source Whiteboard. Available at: https://github.com/excalidraw/excalidraw

8. tldraw — Open Source Drawing Tool. Available at: https://github.com/tldraw/tldraw

9. W3Schools. *HTML5 Canvas Tutorial*. Available at: https://www.w3schools.com/html/html5_canvas.asp

10. Fowler, M. (2002). *Patterns of Enterprise Application Architecture*. Addison-Wesley.

---

*This document is prepared as a project proposal for partial fulfillment of the requirements of the Bachelor of Computer Application (BCA) program.*
