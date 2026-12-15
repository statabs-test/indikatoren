(function () {
    return {
        "series": [
            { color: "#246370", index: 0, legendIndex: 6 },
            { color: "#A8C3CA", index: 1, legendIndex: 5 },
            { color: "#FFBB58", index: 2, legendIndex: 4 },
            { color: "#DC440E", index: 3, legendIndex: 3 },
            { color: "#C8C8C8", index: 5, legendIndex: 1 },
            { color: "#6F6F6F", index: 6, legendIndex: 0 }
        ],

        "xAxis": {
            type: "category",
            labels: {
                useHTML: true,
                formatter: function () {
                    var label = String(this.value);

                    // Prüfen, ob die Beschriftung fett sein soll
                    var bold = label.charAt(0) === "+";

                    // Steuerzeichen am Anfang entfernen
                    label = label.replace(/^[+*]+/, "").trim();

                    // Beschriftung fett oder normal ausgeben
                    if (bold) {
                        return '<span style="font-weight: bold; background-color: #fff; padding: 8px;">' + label + '</span>';
                    }

                    return label;
                }
            }
        }
    };
}());