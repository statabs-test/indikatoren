(function () {
  return {
    series: [
      { "color": "#990300" }, // dunkelgrün
      { "color": "#FF8028" }, // grün
      { "color": "#A8C3CA" }, // orange
      { "color": "#73B97C" }, // rot
            { "color": "#0A3B19" }, // rot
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
