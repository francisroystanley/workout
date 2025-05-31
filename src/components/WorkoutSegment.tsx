import type { Segment } from "../types";
import WorkoutBlock from "./WorkoutBlock";

type Props = {
  segment: Segment;
};

const WorkoutSegment = ({ segment }: Props) => {
  // Custom background color based on segment type
  const getSegmentColor = (title: string) => {
    switch (title.toLowerCase()) {
      case "warmup":
        return "bg-yellow-50";

      case "main set":
        return "bg-blue-50";

      case "cool down":
        return "bg-green-50";

      default:
        return "bg-gray-50";
    }
  };

  return (
    <div className={`rounded-lg p-4 ${getSegmentColor(segment.title)}`}>
      <h2 className="text-xl font-semibold text-gray-800 mb-3 flex items-center">{segment.title}</h2>
      <div className="space-y-3">
        {segment.blocks.map(block => (
          <WorkoutBlock key={block.id} block={block} />
        ))}
      </div>
    </div>
  );
};

export default WorkoutSegment;
