import { Activity, Cloud, Droplets, Flame } from 'lucide-react';

interface Props {
  temperatureC: number;
  humidityPct: number;
  smokeDetected: boolean;
  color: string;
  riskWord: string;
}

export default function EnvironmentStats({
  temperatureC,
  humidityPct,
  smokeDetected,
  color,
  riskWord,
}: Props) {
  return (
    <div className="grid grid-cols-3 gap-2 text-center">
      <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
        <div className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500">
          <Activity className="h-3.5 w-3.5" />
          Θερμοκρασία
        </div>
        <div className="mt-1 text-lg font-semibold text-slate-800">
          {temperatureC} °C
        </div>
      </div>
      <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
        <div className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500">
          <Droplets className="h-3.5 w-3.5" />
          Υγρασία
        </div>
        <div className="mt-1 text-lg font-semibold text-slate-800">
          {humidityPct}%
        </div>
      </div>
      <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
        <div className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500">
          <Flame className="h-3.5 w-3.5" />
          Καπνός
        </div>
        <div
          className="mt-1 text-lg font-semibold"
          style={{ color: smokeDetected ? '#b91c1c' : '#16a34a' }}
        >
          {smokeDetected ? 'Ναι' : 'Όχι'}
        </div>
      </div>
      <div className="col-span-3 flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-white" style={{ backgroundColor: color }}>
        <Cloud className="h-4 w-4" />
        {riskWord}
      </div>
    </div>
  );
}
