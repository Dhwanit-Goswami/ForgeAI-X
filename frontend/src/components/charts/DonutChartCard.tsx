import type { ReactNode } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardHeader } from "../ui/Card";

export interface DonutSlice {
  name: string;
  value: number;
  color: string;
}

export function DonutChartCard({
  title,
  icon,
  centerLabel,
  centerValue,
  data,
  rightSlot,
}: {
  title: string;
  icon?: ReactNode;
  centerLabel: string;
  centerValue: string;
  data: DonutSlice[];
  rightSlot?: ReactNode;
}) {
  return (
    <Card>
      <CardHeader title={title} icon={icon} action={rightSlot} />
      <div className="flex flex-col items-center gap-5 sm:flex-row">
        <div className="relative h-40 w-40 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={48}
                outerRadius={70}
                paddingAngle={2}
                strokeWidth={0}
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="tabular-nums text-xl font-bold text-[#0F172A]">{centerValue}</span>
            <span className="text-[11px] text-[#64748B]">{centerLabel}</span>
          </div>
        </div>
        <ul className="w-full space-y-2 text-sm">
          {data.map((slice) => (
            <li key={slice.name} className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-[#475569]">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: slice.color }}
                  aria-hidden="true"
                />
                {slice.name}
              </span>
              <span className="tabular-nums font-semibold text-[#0F172A]">{slice.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
