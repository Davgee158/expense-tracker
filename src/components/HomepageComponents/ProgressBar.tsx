type ProgressBarProps = {
  value: number;
  max: number;
  color?: string;
  height?: string | number;
  padding?: string;
};

function ProgressBar({
  value,
  max,
  color = "#FF6B6B",
  height = "h-8",
  padding = "p-1",
}: ProgressBarProps) {
  const percentage = max > 0 ? (value / max) * 100 : 0;

  // Determine if height is a Tailwind class or a pixel value
  const isTailwindClass = typeof height === "string" && height.startsWith("h-");

  // Calculate inner bar height based on outer height
  let outerHeightClass = "h-8";
  let innerHeight = "24px";

  if (isTailwindClass) {
    outerHeightClass = height;
    // Map Tailwind class to approximately proportional inner height
    const heightMap: { [key: string]: string } = {
      "h-2": "6px",
      "h-3": "10px",
      "h-4": "12px",
      "h-5": "16px",
      "h-6": "20px",
      "h-8": "24px",
      "h-10": "32px",
      "h-12": "40px",
    };
    innerHeight = heightMap[height] || "24px";
  } else {
    // height is a number or pixel string
    const outerHeightPx =
      typeof height === "number" ? height : parseInt(height as string);
    innerHeight = `${outerHeightPx - 8}px`; // Subtract padding to get inner height
  }

  // Build container style for pixel-based heights
  const containerStyle = !isTailwindClass
    ? {
        height: typeof height === "number" ? `${height}px` : height,
      }
    : undefined;

  return (
    <div
      className={`w-full bg-gray-200 rounded-md ${isTailwindClass ? outerHeightClass : ""} flex items-center ${padding}`}
      style={containerStyle}
    >
      <div
        className="rounded-md transition-all duration-300"
        style={{
          height: innerHeight,
          width: `${Math.min(percentage, 100)}%`,
          backgroundColor: color,
        }}
      ></div>
    </div>
  );
}

export default ProgressBar;
