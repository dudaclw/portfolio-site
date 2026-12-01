export type Filter = "todos" | "salao" | "restaurante";
const options: [Filter, string][] = [["todos", "Todos"], ["salao", "Salões"], ["restaurante", "Restaurantes"]];

export default function ProjectFilter({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  return (
    <div role="group" aria-label="Filtrar projetos" className="flex flex-wrap gap-2">
      {options.map(([v, label]) => (
        <button key={v} aria-pressed={value === v} onClick={() => onChange(v)}
          className={`press border-2 border-night px-4 py-1.5 font-pixel text-sm ${value === v ? "bg-night text-ink" : "bg-bone shadow-hard-sm hover:bg-stone"}`}>
          {label}
        </button>
      ))}
    </div>
  );
}
