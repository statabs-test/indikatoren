(function () {
    return {
        "chart": {
            marginLeft: 200,
            inverted: true,
            height: 720,
        },
        plotOptions: {
            series: {
                pointPadding: 0.05,
                groupPadding: 0.02,
                borderWidth: 0,
                shadow: false,
                //pointWidth: 20,
            }
        },
        "yAxis": {
            tickInterval: 25,
        },
        "xAxis": {
            "type": "category",
            min: 0,
            //max: 46,
            "labels": {
                align: "left",
                x: -190,
                "formatter": function () {
                    //add sum of observations of visible series to the axis label
                    var allVisibleSeries = this.chart.series.filter(function (val, i, arr) {
                        return val.visible;
                    });
                    var indexOfCurrentValue = this.axis.names.indexOf(this.value);
                    var sum = Math.round(allVisibleSeries.reduce(function (accumulator, series, index, arr) {
    return accumulator + series.yData[indexOfCurrentValue];
}, 0));
                    //use N if all series are visible, otherwise use n
                    var nString = (this.chart.series.length == allVisibleSeries.length) ? 'N=' : 'n=';

                    var txt = this.value
                        .replace("mögl.", "m.")
                        .replace("im ", "")
                        .replace("am ", "")
                        .replace("in ", "")
                        .replace("versorgung", "vers.");

                    //check for value that contains only spaces
                    return (txt.replace(/\s/g, "") == "") ? txt : txt + ' (' + nString + sum + ')';
                }
            }
        },
        "series": [
      { "color": "#007a2f", index: 4, legendIndex: 0}, // dunkelgrün
      { "color": "#ffbb58", index: 3, legendIndex: 1}, // orange
      { "color": "#DC440E", index: 2, legendIndex: 2}, // rot
      { "color": "#C8C8C8", index: 1, legendIndex: 3}, // hellgrau
      { "color": "#6F6F6F", index: 0, legendIndex: 4}, // dunkelgrau
        ],
        "legend": {
            "layout": "horizontal",
            "verticalAlign": "top",
            "align": "left",
            padding: 0,
            itemDistance: 5,
        }
    };
}());

  