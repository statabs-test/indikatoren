(function(){
    return {
        
      legend:{
      	style: {
		fontSize: "12px"
		}
      },
      "series": [ 
          {
              borderWidth: 0,
              "name": "Anteil"
          }        
      ],
    	"tooltip": {
    		"pointFormat": '<span style="color:{point.color}">\u25CF</span> {series.name}: <b>{point.percentage:,.1f}%</b><br/>',
        "shared": false
      },
      plotOptions: {
        pie: {
         colors: [
           "#B00000",
           "#1B5268", 
           "#146C8B",
           "#0E81A7",
           "#079BCA",
           "#51b9da",
           "#85D4EE", 
           "#B6EDFA",
           "#DBF9FF",
           "#F2FDFF",
           "#8A8A8A",
        ],
		/*dataLabels: {
		                enabled: true,
		                format: '{point.percentage:.1f}',
		                distance: 1,
		                style: {
		                    color: 'black',
		                    textOutline: "0px black", 
                        fontWeight: "normal", 
                        fontSize: "12px"
		                }
	      }*/
      }
      }
    
    };
}());
