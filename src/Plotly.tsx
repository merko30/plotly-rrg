import type { Shape, Layout, PlotData } from "plotly.js";
import Plot from "react-plotly.js";

const center = {
  x: 0,
  y: 0,
};
// const radius = 1;
const regionColors = [
  "rgba(0,255,0,0.1)", // 0° - 45°
  "rgba(0,200,200,0.1)", // 45° - 90°
  "rgba(0,0,255,0.1)", // ...
  "rgba(100,0,200,0.1)",
  "rgba(255,0,255,0.1)",
  "rgba(255,0,0,0.1)",
  "rgba(255,165,0,0.1)",
  "rgba(255,255,0,0.1)", // 315° - 360°
];

function getTrianglePath(startAngle: number, endAngle: number, r = 10) {
  // 🔧 radius = 10
  const x1 = r * Math.cos((startAngle * Math.PI) / 180);
  const y1 = r * Math.sin((startAngle * Math.PI) / 180);
  const x2 = r * Math.cos((endAngle * Math.PI) / 180);
  const y2 = r * Math.sin((endAngle * Math.PI) / 180);
  return `M ${center.x},${center.y} 
          L ${x1},${y1} 
          L ${x2},${y2} 
          Z`;
}

const triangleShapes: Shape[] = regionColors.map((fillcolor, i) => {
  return {
    type: "path",
    path: getTrianglePath(i * 45, (i + 1) * 45),
    fillcolor,
    line: {
      width: 0,
    },
  } as Shape;
});

// Annotation type is not exported directly from plotly.js types, so use 'any' or define minimal type
const annotations = [
  {
    x: 0.8,
    y: 0.0,
    text: "Leading",
    showarrow: false,
  },
  {
    x: 0.5,
    y: -0.5,
    text: "Weakening",
    showarrow: false,
  },
  {
    x: 0.0,
    y: -0.8,
    text: "Lagging",
    showarrow: false,
  },
  {
    x: -0.5,
    y: -0.5,
    text: "Improving",
    showarrow: false,
  },
  {
    x: 0.7,
    y: 0.7,
    text: "Growth",
    showarrow: false,
  },
  {
    x: -0.7,
    y: 0.7,
    text: "Momentum",
    showarrow: false,
  },
  {
    x: -0.8,
    y: 0.0,
    text: "Recovery",
    showarrow: false,
  },
  {
    x: -0.5,
    y: 0.5,
    text: "Volatility",
    showarrow: false,
  },
];

const data: Partial<PlotData>[] = [
  {
    name: "Stock A",
    mode: "lines",
    type: "scatter",
    x: [-0.1, 0.2, 0.4, 0.6],
    y: [0.1, 0.3, 0.2, 0.1],
    marker: {
      size: 0,
      color: 'blue',
    },
    line: {
      color: 'blue',
      shape: "spline",
    },
  },
  {
    name: "Stock B",
    mode: "lines",
    type: "scatter",
    x: [0.2, 0.1, -0.2, -0.4],
    y: [-0.2, -0.1, 0.2, 0.4],
    marker: {
      size: 0,
      color: 'red',
    },
    line: {
      width: 1,
      shape: "spline",
      color: 'red',
    },
  },
];

const Plotly: React.FC = () => (
  <Plot
    data={data}
    config={{scrollZoom:true, displayModeBar:false}}
    layout={{
      dragmode: "pan",
      xaxis: {
        range: [-1.2, 1.2],
        zeroline: true,
        fixedrange: false,
      },
      yaxis: {
        range: [-1.2, 1.2],
        zeroline: true,
        fixedrange: false,
      },
      shapes: triangleShapes,
      annotations: annotations,
      showlegend: true,
      width: 800,
      height: 800,
    } as Partial<Layout>}
  />
);
export default Plotly;
