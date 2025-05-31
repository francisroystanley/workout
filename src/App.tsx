import WorkoutDisplay from "./components/WorkoutDisplay";
import workoutData from "./data/workoutData.json";

import "tippy.js/dist/tippy.css"; // Base CSS for Tooltip
import "tippy.js/animations/scale.css"; // Animation CSS for Tooltip

const App = () => (
  <div className="bg-gray-100 py-8 px-4">
    <WorkoutDisplay workout={workoutData} />
  </div>
);

export default App;
