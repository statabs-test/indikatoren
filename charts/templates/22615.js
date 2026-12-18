(function(){
    return {
    "yAxis":{
        tickInterval:25,
    },
 	"xAxis": {
        "type": "category",
        "labels": {
		  align: "left",
          x: -110,
            "formatter": function() {
                //add sum of observations of visible series to the axis label
                var allVisibleSeries = this.chart.series.filter(function(val, i, arr){
                    return val.visible;
                });
                var indexOfCurrentValue = this.axis.names.indexOf(this.value);
                var sum = allVisibleSeries.reduce(function(accumulator, series, index, arr){
                    return accumulator + series.yData[indexOfCurrentValue];
                }, 0);
                //use N if all series are visible, otherwise use n
               var nString = (sum === 0 || (this.chart.series.length == allVisibleSeries.length && sum >= 1482)) ? 'N=' : 'n=';
                var formattedSum = Highcharts.numberFormat(sum, 0, ",", "")
                //check for value that contains only spaces
            	return (this.value.replace(/\s/g,"") == "") ? this.value : this.value + ' (' + nString + formattedSum + ')';
                //Alternative: return (this.value.replace(/\s/g,"") == "" || sum === 0)     ? this.value     : this.value + ' (' + nString + formattedSum + ')';
            }
        } 
      },  
      plotOptions: {
      	column: {
      		groupPadding: 0,
    
      	}
      },
      "series": [
            { "color": "#007a2f", index: 6, legendIndex: 0}, // dunkelgrün
            { "color": "#68ab2b", index: 5, legendIndex: 1}, // grün
            { "color": "#FABD24", index: 4, legendIndex: 2}, // gelb
            { "color": "#DC440E", index: 3, legendIndex: 3}, // orange
            { "color": "#C8C8C8", index: 1, legendIndex: 5}, // hellgrau
            { "color": "#6F6F6F", index: 0, legendIndex: 6}, // dunkelgrau
      ],
    "chart": {      
    	 marginLeft: 125,
         "inverted": true,
      },
    "legend": {
        "layout": "vertical",
        "verticalAlign": "middle",
        "itemMarginBottom": 5,     
        "align": "right",
        "useHTML": false,
        "itemStyle": {
            "fontWeight": "normal"
        },
        "symbolRadius": 0,
        "labelFormatter": function () {
            return this.name.replace('/', '/<br/>');
        }
    }
    };
}());
