(function () {
  return {
    series: [
      { "color": "#FFBB58" }, // dunkelgrün
      { "color": "#FF8028" }, // grün
      { "color": "#DC440E" }, // orange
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
