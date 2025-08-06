// STEP 1 - Include Dependencies
// Include react
import React from "react";

// Include the react-fusioncharts component
import ReactFC from "react-fusioncharts";

// Include the fusioncharts library
import FusionCharts from "fusioncharts";

// Include the chart type
import Chart from "fusioncharts/fusioncharts.charts";

// Include the theme as fusion
import FusionTheme from "fusioncharts/themes/fusioncharts.theme.fusion";

// Adding the chart and theme as dependency to the core fusioncharts
ReactFC.fcRoot(FusionCharts, Chart, FusionTheme);

// STEP 2 - Chart Data

// STEP 3 - Creating the JSON object to store the chart configurations


const ChartComponent = ({data}) => {
  const chartConfigs = {
    type: "column3d",
    width: "100%",
    height: "400",
    dataFormat: "json",
    dataSource: {
      chart: {
       caption: "Most Popular",
       yAxisName: "Stars",
       xAxisName: "Repos", 
       xAxisNameFontSize: "16px",
       yAxisNameFontSize: "16px",
       paletteColors: "#0075c2,#1aaf5d,#f2c500,#e44a00,#cb3a53,#044063,#076a30,#725900,#942e00,#812431",
       showBorder: "0",
       showShadow: "0",
       enableSmartLabels: "1",
       baseFont: "Helvetica Neue, Arial",
       baseFontSize: "12",
       baseFontColor: "#333333",
       toolTipBgColor: "#FFFFFF",
       toolTipBorderColor: "#CCCCCC",
       toolTipPadding: "8",
       toolTipBorderRadius: "3",
       bgColor: "#ffffff",
       bgAlpha: "0",
       canvasBgAlpha: "0",
       plotBorderAlpha: "0",
       plotSpacePercent: "0",
       showLegend: "1",
       legendItemFontColor: "#666666",
       legendItemFontSize: "12",
       legendPosition: "right",
       usePlotGradientColor: "0",
       showValues: "0",
       placeValuesInside: "0",
       adjustDiv: "0",
       divLineAlpha: "0",
       canvasBorderAlpha: "0",
       showXAxisLine: "0",
       xAxisLineColor: "#999999",
       showYAxisLine: "0",
       yAxisLineColor: "#999999",
       plotToolText: "$label, <b>$value</b> stars",
       valueFontColor: "#333333",
      },
      data,
    }
  };
  return (<ReactFC {...chartConfigs} />);
}


export default ChartComponent;