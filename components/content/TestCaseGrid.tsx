interface TestCaseGridProps {
  valid: number;
  invalid: number;
  label: string;
}

// Satu kotak mewakili satu kasus uji
const TestCaseGrid = ({ valid, invalid, label }: TestCaseGridProps) => (
  <div role="img" aria-label={label} className="flex flex-wrap gap-1">
    {Array.from({ length: valid + invalid }, (_, index) => (
      <span
        key={index}
        className={`w-3 h-3 rounded-sm ${
          index < valid ? 'bg-emerald-500' : 'bg-red-500'
        }`}
      />
    ))}
  </div>
);

export default TestCaseGrid;
