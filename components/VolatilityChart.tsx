import Plot from "react-plotly.js";
type Grid = { strikes: number[]; months: number[]; iv: number[][] };
export default function VolatilityChart({
  view,
  grid,
}: {
  view: "heatmap" | "surface";
  grid: Grid;
}) {
  const axis = (text: string) => ({
    title: { text },
    gridcolor: "#dce6e3",
    zeroline: false,
  });
  const xaxis = axis("Strike (% of forward)"),
    yaxis = axis("Months");
  return (
    <Plot
      key={view}
      useResizeHandler
      style={{ width: "100%", height: "100%" }}
      config={{ displayModeBar: false, responsive: true, scrollZoom: false }}
      data={[
        {
          type: view,
          x: grid.strikes,
          y: grid.months,
          z: grid.iv,
          colorscale: [
            [0, "#192f61"],
            [0.22, "#166b8c"],
            [0.45, "#20aa9a"],
            [0.7, "#a3db97"],
            [1, "#ffcd62"],
          ],
          colorbar: { ticksuffix: "%", thickness: 10, len: 0.75 },
          hovertemplate:
            "Strike %{x}%<br>%{y} months<br>IV %{z:.2f}%<extra></extra>",
        },
      ]}
      layout={{
        autosize: true,
        font: { color: "#375359" },
        margin:
          view === "surface"
            ? { l: 0, r: 0, t: 0, b: 0 }
            : { l: 54, r: 10, t: 22, b: 55 },
        xaxis,
        yaxis,
        scene: {
          xaxis,
          yaxis,
          zaxis: axis("IV (%)"),
          aspectratio: { x: 1.6, y: 1, z: 0.8 },
          camera: { eye: { x: 1.1, y: -1.65, z: 0.9 } },
        },
      }}
    />
  );
}
