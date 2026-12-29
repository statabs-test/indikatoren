(function(){
    return {
      "plotOptions": {
          column: {
              stacking: 'normal'
          },
        "series": {  
            pointPadding: 0,
            borderWidth: 0,
            //pointWidth: 10, 
          "dataLabels": {
            "style": {
              "fontSize": "10px"
            }
          }
        },
      },
      "xAxis": {
      },
      "yAxis": {
          reversedStacks: false, 
          tickAmount: 5
      },
      "series": [
        {
            stack: 1,
            color: 'rgb(255, 159, 146)'
        },
        {
            stack: 1,
            color: 'rgb(133, 212, 238)'
        },
        {
            stack: 2,
            color: 'rgb(255, 30, 0)',
            visible: true,
        },
        {
            stack: 2,
            color: 'rgb(7, 155, 202)',
            visible: true,
        },
        {
            stack: 3,
            color: 'rgb(176, 0, 0)',
            visible: true,
        },
        {
            stack: 3,
            color: 'rgb(20, 108, 139)',
            visible: true,
        }
      ],
      "legend": {
        "enabled": true,
        "layout": "horizontal",
        "verticalAlign": "top",
        "align": "left",
        itemWidth: 180, 
        itemMarginBottom: 5,
		    //"y": 35,    
        "itemStyle": {
          "fontWeight": "normal"
        }
      },
      "chart": {      
        "type": "column"
      },
	tooltip: {
           //headerFormat: '<span style="font-size: 10px"> {point.key}</span><br/>',
           pointFormat: '<span style="color:{point.color}">●</span> {series.name}: <b>{point.y:,.0f}</b><br/>',    
           footerFormat: '<span style="color: black">\u25CF</span> Total: <b>{point.total:,.0f}</b>' }
	};
}());
