export type Mode = 'learning' | 'calculator'

interface Props {
  mode: "pdf" | "cdf";
  onChange: (m: "pdf" | "cdf") => void;
}

const ModeToggle: React.FC<Props> = ({ mode, onChange }) => {
  return (
    <div className="p-4 border rounded-2xl shadow">
      <p className="font-semibold mb-2">Chart Mode</p>
      <div className="flex gap-2">
        <button
          onClick={() => onChange("pdf")}
          className={`px-3 py-1 rounded ${
            mode === "pdf" ? "bg-blue-500 text-white" : "border"
          }`}
        >
          PDF
        </button>
        <button
          onClick={() => onChange("cdf")}
          className={`px-3 py-1 rounded ${
            mode === "cdf" ? "bg-blue-500 text-white" : "border"
          }`}
        >
          CDF
        </button>
      </div>
    </div>
  );
};

export default ModeToggle