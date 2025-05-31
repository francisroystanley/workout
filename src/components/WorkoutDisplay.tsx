import type { Workout } from "../types";
import WorkoutSegment from "./WorkoutSegment";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-solid-svg-icons";

type Props = {
  workout: Workout;
};

const WorkoutDisplay = ({ workout }: Props) => {
  if (!workout) return <div>No workout data available</div>;

  return (
    <div className="max-w-3xl mx-auto p-4 bg-white rounded-lg shadow-lg">
      {/* Workout Header */}
      <div className="mb-6 border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-800">{workout.name}</h1>
        <div className="flex items-center mt-2 text-sm">
          <span className="capitalize mr-4 px-2 py-1 bg-blue-100 text-blue-800 rounded-full">{workout.discipline}</span>
          <span className="font-medium flex items-center">
            <FontAwesomeIcon icon={faClock} className="h-4 w-4 mr-1" />
            {workout.duration.value} {workout.duration.unit}
          </span>
        </div>

        <p className="mt-3 text-gray-700">{workout.description}</p>
      </div>

      {/* Workout Segments */}
      <div className="space-y-6">
        {workout.segments.map((segment, index) => (
          <WorkoutSegment key={index} segment={segment} />
        ))}
      </div>
    </div>
  );
};

export default WorkoutDisplay;
