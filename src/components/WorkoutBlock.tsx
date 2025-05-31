import { faClock, faInfoCircle, faLayerGroup, faPause } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Tippy from "@tippyjs/react";
import type { Block } from "../types";

type Props = {
  block: Block;
};

// Color mapping for different intensities
const intensityColors = {
  easy: "bg-green-100 text-green-800 border-green-200",
  fartlek: "bg-blue-100 text-blue-800 border-blue-200",
  hard: "bg-red-100 text-red-800 border-red-200",
  recovery: "bg-gray-100 text-gray-600 border-gray-200"
};

// Icons for different block types
const blockIcons = {
  duration_interval: <FontAwesomeIcon icon={faClock} className="h-5 w-5" />,
  rest: <FontAwesomeIcon icon={faPause} className="h-5 w-5" />,
  set: <FontAwesomeIcon icon={faLayerGroup} className="h-5 w-5" />
};

const WorkoutBlock = ({ block }: Props) => {
  // Handle simple duration intervals and rest blocks
  if (block.type === "duration_interval" || block.type === "rest") {
    const colorClass = block.intensity
      ? intensityColors[block.intensity as keyof typeof intensityColors]
      : "bg-gray-100 text-gray-800 border-gray-200";

    return (
      <div className={`p-3 rounded-md border ${colorClass} items-center`}>
        <div className="flex items-center gap-2 w-full">
          <div className="flex flex-grow items-center gap-2">
            {blockIcons[block.type]}
            <div className="font-medium capitalize">{block.render}</div>
          </div>
          <span className="capitalize text-xs px-2 py-1 rounded-full bg-white bg-opacity-50">{block.intensity}</span>
          {block.note && (
            <Tippy
              animation="scale"
              arrow
              content={<div className="p-2 max-w-xs">{block.note}</div>}
              interactive
              placement="top"
            >
              <FontAwesomeIcon icon={faInfoCircle} className="h-4 w-4" />
            </Tippy>
          )}
        </div>
      </div>
    );
  }

  // Handle sets (repeated blocks)
  if (block.type === "set") {
    return (
      <div className="border border-gray-200 rounded-md p-4 bg-white">
        <div className="font-medium mb-3 flex items-center">
          {blockIcons[block.type]}
          <span className="ml-2">{block.render}</span>
        </div>
        <div className="pl-4 border-l-2 border-gray-300 space-y-2">
          {block.blocks?.map(innerBlock => (
            <WorkoutBlock key={innerBlock.id} block={innerBlock} />
          ))}
        </div>
      </div>
    );
  }

  // Fallback for any other block types
  return <div className="p-3 rounded-md border border-gray-200">{block.render || "Unknown block type"}</div>;
};

export default WorkoutBlock;
