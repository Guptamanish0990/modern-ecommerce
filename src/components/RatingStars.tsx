export default function RatingStars({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <div className="text-yellow-400">
      {"★".repeat(full)}
      {half ? "☆" : ""}
      <span className="text-gray-300">{"★".repeat(empty)}</span>
    </div>
  );
}
