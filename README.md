Earthquake Visualizer
This is a web application designed to help users like Casey, a geography student, visualize recent earthquake activity around the world and understand seismic patterns. The application fetches real-time data from the USGS Earthquake API and displays it on an interactive map.

User Persona: Casey
Name: Casey

Occupation: Geography Student

Need: To visualize recent earthquake activity globally to study seismic patterns and understand the distribution and magnitude of events. This application serves as a valuable tool for her studies, providing a clear and interactive view of a complex dataset.

Features
Interactive Global Map: A user-friendly and interactive map built with Leaflet allows users to pan and zoom to explore seismic events across the globe.

Real-time Data: The application fetches the latest earthquake data for the last 24 hours, ensuring the information is always up-to-date.

Magnitude-based Visualization: Earthquakes are represented by circular markers on the map. The size and color of each marker are directly proportional to the earthquake's magnitude, providing an intuitive visual hierarchy:

Green: Low magnitude (e.g., < 1.0)

Yellow: Minor magnitude (e.g., 1.0 - 2.9)

Orange: Moderate magnitude (e.g., 3.0 - 4.9)

Red: Significant magnitude (e.g., 5.0+)

Detailed Popups: Clicking on any earthquake marker reveals a popup containing key information such as the location, precise magnitude, and time of the event.

Responsiveness: The user interface is designed to be responsive, providing an optimal viewing experience on both desktop and mobile devices.

Robust Error Handling: The application handles potential issues gracefully, displaying clear and helpful messages if:

The API data fails to load (network error).

No earthquakes were reported in the last 24 hours.

Technology Stack
Framework: React

Mapping Library: react-leaflet (a React wrapper for the Leaflet library)

Data Fetching: Native fetch API for asynchronous data retrieval.

State Management: React's built-in hooks (useState, useEffect) for managing application state.

Styling: Plain CSS for a clean, consistent, and user-friendly design.

Project Structure and Code Quality
The project is structured with a focus on modularity and readability.

App.jsx: The main component responsible for fetching data, managing state, and rendering the MapContainer and its associated markers.

App.css: A separate CSS file to keep styling concerns isolated, ensuring a clean separation of presentation from logic.

Code Quality: The codebase is non-plagiarized, well-commented, and follows modern best practices to ensure it is easy to read, maintain, and extend.
