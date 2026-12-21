import { useEffect, useState } from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { DimensionId } from "../../data/ai-readiness-assessment";
import { roundScore, type DimensionResult } from "../../lib/ai-readiness-scoring";

interface ReadinessRadarProps {
  dimensions: DimensionResult[];
  simulatedScores?: Partial<Record<DimensionId, number>>;
  title?: string;
  showTable?: boolean;
  compact?: boolean;
}

/**
 * Six-dimensional readiness radar powered by Recharts.
 * Never plots unassessed dimensions as zero: falls back to an accessible horizontal
 * readiness profile whenever any dimension is unassessed.
 */
export function ReadinessRadar({
  dimensions,
  simulatedScores,
  title = "Six-Dimension Readiness Profile",
  showTable = true,
  compact = false,
}: ReadinessRadarProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const hasUnassessed = dimensions.some((d) => d.score === null);
  const hasSimulation = Boolean(simulatedScores && Object.keys(simulatedScores).length > 0);

  const chartData = dimensions.map((d) => ({
    dimension: d.shortLabel,
    fullLabel: d.label,
    score: d.score !== null ? roundScore(d.score) : null,
    simulated:
      simulatedScores && simulatedScores[d.id] !== undefined
        ? roundScore(simulatedScores[d.id]!)
        : d.score !== null
          ? roundScore(d.score)
          : null,
  }));

  return (
    <div className="space-y-5">
      {hasUnassessed ? (
        <div
          className="rounded-2xl border border-border bg-secondary/35 p-5 sm:p-6 space-y-4"
          role="region"
          aria-label={`${title} (partial profile)`}
        >
          <p className="text-sm text-muted-foreground leading-relaxed">
            A full six-axis radar chart is not displayed because one or more dimensions are
            unassessed. Unknown dimensions are never plotted as zero.
          </p>
          <div className="space-y-3">
            {dimensions.map((d) => (
              <div key={d.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-foreground">
                    {d.label}
                    {d.coverageStatus === "limited" && (
                      <span className="ml-2 text-xs font-normal text-amber-700 dark:text-amber-400">
                        (Limited coverage)
                      </span>
                    )}
                  </span>
                  <span className="font-semibold tabular-nums text-foreground">
                    {d.score !== null ? `${roundScore(d.score)} / 100` : "Unassessed"}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-border/80 overflow-hidden">
                  {d.score !== null ? (
                    <div
                      className="h-full rounded-full bg-azure transition-all duration-300"
                      style={{ width: `${Math.max(2, roundScore(d.score))}%` }}
                    />
                  ) : (
                    <div className="h-full w-full bg-[repeating-linear-gradient(45deg,transparent,transparent_6px,rgba(100,116,139,0.18)_6px,rgba(100,116,139,0.18)_12px)]" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div
          className={`w-full ${compact ? "h-[280px]" : "h-[320px] sm:h-[360px]"}`}
          role="img"
          aria-label={`${title}: ${dimensions
            .map((d) => `${d.label} ${roundScore(d.score!)} out of 100`)
            .join(", ")}`}
        >
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={260}>
              <RadarChart cx="50%" cy="50%" outerRadius={compact ? "64%" : "68%"} data={chartData}>
                <PolarGrid stroke="oklch(0.86 0.015 255)" />
                <PolarAngleAxis
                  dataKey="dimension"
                  tick={{ fill: "oklch(0.28 0.05 258)", fontSize: 12, fontWeight: 600 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tickCount={5}
                  tick={{ fill: "oklch(0.55 0.03 258)", fontSize: 10 }}
                  axisLine={false}
                />
                {hasSimulation && (
                  <Radar
                    name="Original Assessment"
                    dataKey="score"
                    isAnimationActive={false}
                    stroke="oklch(0.32 0.11 256)"
                    strokeWidth={2}
                    strokeDasharray="5 4"
                    fill="oklch(0.32 0.11 256)"
                    fillOpacity={0.12}
                  />
                )}
                {hasSimulation && (
                  <Radar
                    name="Modeled Scenario"
                    dataKey="simulated"
                    isAnimationActive={false}
                    stroke="oklch(0.55 0.16 240)"
                    strokeWidth={2.5}
                    fill="oklch(0.55 0.16 240)"
                    fillOpacity={0.28}
                  />
                )}
                {!hasSimulation && (
                  <Radar
                    name="Readiness Score"
                    dataKey="score"
                    isAnimationActive={false}
                    stroke="oklch(0.55 0.16 240)"
                    strokeWidth={2.25}
                    fill="oklch(0.55 0.16 240)"
                    fillOpacity={0.24}
                  />
                )}
                <Tooltip
                  formatter={(value: number, name: string) => [`${value} / 100`, name]}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid oklch(0.92 0.01 255)",
                    boxShadow: "0 8px 24px -10px rgba(15, 23, 42, 0.18)",
                    fontSize: "12px",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full grid place-items-center text-sm text-muted-foreground">
              Loading visualization…
            </div>
          )}
        </div>
      )}

      {showTable && (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full text-sm text-left">
            <caption className="sr-only">Numerical readiness scores by dimension</caption>
            <thead className="bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
              <tr>
                <th scope="col" className="px-4 py-2.5 font-semibold">
                  Dimension
                </th>
                <th scope="col" className="px-4 py-2.5 font-semibold text-right">
                  Weight
                </th>
                <th scope="col" className="px-4 py-2.5 font-semibold text-right">
                  Score
                </th>
                <th scope="col" className="px-4 py-2.5 font-semibold text-right">
                  Coverage
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {dimensions.map((d) => (
                <tr key={d.id}>
                  <th scope="row" className="px-4 py-2.5 font-medium text-foreground">
                    {d.label}
                  </th>
                  <td className="px-4 py-2.5 text-right text-muted-foreground tabular-nums">
                    {d.weight}%
                  </td>
                  <td className="px-4 py-2.5 text-right font-semibold text-foreground tabular-nums">
                    {d.score !== null ? `${roundScore(d.score)} / 100` : "Unassessed"}
                  </td>
                  <td className="px-4 py-2.5 text-right text-xs text-muted-foreground">
                    {d.coverageStatus === "full" && "2 of 2"}
                    {d.coverageStatus === "limited" && "1 of 2 (limited)"}
                    {d.coverageStatus === "unassessed" && "0 of 2"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
