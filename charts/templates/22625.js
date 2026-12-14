(function () {
  return {
    series: [
      { "color": "#CD9C00" }, // dunkelgrün
      { "color": "#FFDA80" }, // grün
      { "color": "#A8C3CA" }, // orange
      { "color": "#FFBB58" }, // rot
      { "color": "#B00000" }, // rot
      { "color": "#C8C8C8" }, // grau
      { "color": "#6F6F6F" }, // grau
    ],
    xAxis: {
      type: "category"
    },
    yAxis: {
      reversedStacks: false,
    },
    legend: {
      reversed: false,
      "layout": "horizontal",
      "verticalAlign": "top",
      "itemMarginBottom": 4,
      "align": "left",
      labelFormatter: function () {
        return this.name.replace("/", " /<br/>");

      }
    }
  };
}());
