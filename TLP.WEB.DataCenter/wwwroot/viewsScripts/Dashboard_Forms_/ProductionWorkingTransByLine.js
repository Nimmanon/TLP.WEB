//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {

            var self = this;
            var lineName;
            var sendData1;
            var screenHeightNumber = 0;
            var numberNext = 0;
            var numberTopNext = 0;
            var stopTime;

            this.dataShow;

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getUrl = function () {
                var url = window.location.search.replace('?', '');
                if (url == '') {
                    document.getElementById("divLoading").style.display = "none";
                    $('#modalLine').modal('show');
                } else {
                    lineName = url;
                    self.switchData1();
                }
            }

            this.clickGetDataApi1 = function (n) {
                lineName = n;
                document.getElementById("divLoading").style.display = "block";
                $('#modalLine').modal('hide');
                self.switchData1();
            }

            this.switchData1 = function () {
                sendData1 = lineName
                self.getDataApi1();
            }

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionWorkingTrans_ViewLine/' + sendData1,
                }).then(function successCallback(response) {
                    if (response.data == null) {
                        self.getDataApi1();
                    } else {
                        self.dataShow = [];
                        self.dataShow = response.data;
                        clearTimeout(stopTime);
                        setTimeout(function () {
                            self.getDataApi1();
                        }, (5 * 60) * 1000);
                        //self.sliding();
                        document.getElementById("divLoading").style.display = "none";
                    }
                }, function (response) {
                    console.log(response);
                    setTimeout(function () {
                        self.getDataApi1();
                    }, (30 * 1000));
                });
            }

            this.bindTextEmployeeID = function (n) {
                var r;
                if (n.taskCurrent != null) {
                    var d1 = new Date(n.taskCurrent.estimateEndTime).getTime();
                    var d2 = new Date().getTime();
                    if (d1 > d2) {
                        r = "In Process";
                    } else if (d1 <= d2) {
                        r = "Over Plan";
                    }
                } else {
                    r = "Not Active";
                }
                return r;
            }

            this.bindTextTime = function (n1, n2) {
                var r;
                if (n1.taskCurrent != null) {
                    r = returnDate(n2, 4)
                }
                return r;
            }

            this.classColorHead = function (n) {
                var r;
                if (n.taskCurrent != null) {
                    var d1 = new Date(n.taskCurrent.estimateEndTime).getTime();
                    var d2 = new Date().getTime();
                    if (d1 > d2) {
                        r = "bg-green-head";
                    } else if (d1 <= d2) {
                        r = "bg-red-head";
                    }
                } else {
                    r = "bg-grey-head";
                }
                return r;
            }

            this.classColorBody = function (n) {
                var r;
                if (n.taskCurrent != null) {
                    var d1 = new Date(n.taskCurrent.estimateEndTime).getTime();
                    var d2 = new Date().getTime();
                    if (d1 > d2) {
                        r = "bg-green-body";
                    } else if (d1 <= d2) {
                        r = "bg-red-body";
                    }
                } else {
                    r = "bg-grey-body";
                }
                return r;
            }

            this.countdown = function (n) {
                if (n.taskCurrent != null) {
                    var d1 = new Date(n.taskCurrent.startDateTime).getTime();
                    var d2 = new Date(n.taskCurrent.estimateEndTime).getTime();
                    var d3 = new Date().getTime();
                    if (d2 > d3) {
                        $('#cd' + n.employeeID).timeTo({
                            timeTo: new Date(d2),
                            displayDays: 2,
                            theme: "black",
                            displayCaptions: true,
                            fontSize: 28,
                            captionSize: 12
                        },
                            function () {
                                setTimeout(function () {
                                    $('#cd' + n.employeeID).timeTo(1, {
                                        displayDays: 2,
                                        theme: "black",
                                        displayCaptions: true,
                                        fontSize: 28,
                                        captionSize: 12,
                                        countdown: false,
                                    })
                                }, 1000)
                            });
                    } else if (d2 <= d3) {
                        var plusTime = (d3 - d2) / 1000
                        $('#cd' + n.employeeID).timeTo(plusTime, {
                            displayDays: 2,
                            theme: "black",
                            displayCaptions: true,
                            fontSize: 28,
                            captionSize: 12,
                            countdown: false,
                        });
                    }
                }
            }

            this.container1 = function (n) {
                var gaugeOptions = {
                    chart: {
                        type: 'solidgauge'
                    },

                    title: null,

                    pane: {
                        center: ['50%', '65%'],
                        size: '120%',
                        startAngle: -90,
                        endAngle: 90,
                        background: {
                            backgroundColor:
                                Highcharts.defaultOptions.legend.backgroundColor || '#EEE',
                            innerRadius: '60%',
                            outerRadius: '100%',
                            shape: 'arc'
                        }
                    },

                    exporting: {
                        enabled: false
                    },

                    tooltip: {
                        enabled: false
                    },

                    // the value axis
                    yAxis: {
                        stops: [
                            [0, '#DF5353'], // green
                            [0.55, '#DF5353'], // green
                            [0.56, '#DDDF0D'], // yellow
                            [0.85, '#DDDF0D'], // yellow
                            [0.86, '#55BF3B'], // red
                            [1, '#55BF3B']  // red
                        ],
                        lineWidth: 0,
                        tickWidth: 0,
                        minorTickInterval: null,
                        tickAmount: 2,
                        title: {
                            y: -70
                        },
                        labels: {
                            y: 16
                        }
                    },

                    plotOptions: {
                        solidgauge: {
                            dataLabels: {
                                y: 5,
                                borderWidth: 0,
                                useHTML: true
                            }
                        }
                    }
                };

                Highcharts.chart('container1_' + n.employeeID, Highcharts.merge(gaugeOptions, {
                    chart: {
                        height: 125,
                        width: 137,
                    },
                    title: {
                        text: '<div><b>' + returnNumber(n.percent_Availability, 1) + '%</b></div><br><br><div>Availability<dvi>',
                        align: 'center',
                        verticalAlign: 'middle',
                        y: 45,
                        style: {
                            fontSize: '14px'
                        }
                    },
                    yAxis: {
                        min: 0,
                        max: 100,
                        title: {
                            text: null
                        }
                    },
                    credits: {
                        enabled: false
                    },
                    series: [{
                        name: 'Speed',
                        data: [returnNumber(returnNumber(n.percent_Availability, 1), 3)],
                        dataLabels: {
                            format: ''
                        },
                    }]

                }));
            }

            this.container2 = function (n) {
                var gaugeOptions = {
                    chart: {
                        type: 'solidgauge'
                    },

                    title: null,

                    pane: {
                        center: ['50%', '65%'],
                        size: '120%',
                        startAngle: -90,
                        endAngle: 90,
                        background: {
                            backgroundColor:
                                Highcharts.defaultOptions.legend.backgroundColor || '#EEE',
                            innerRadius: '60%',
                            outerRadius: '100%',
                            shape: 'arc'
                        }
                    },

                    exporting: {
                        enabled: false
                    },

                    tooltip: {
                        enabled: false
                    },

                    // the value axis
                    yAxis: {
                        stops: [
                            [0, '#DF5353'], // green
                            [0.55, '#DF5353'], // green
                            [0.56, '#DDDF0D'], // yellow
                            [0.85, '#DDDF0D'], // yellow
                            [0.86, '#55BF3B'], // red
                            [1, '#55BF3B']  // red
                        ],
                        lineWidth: 0,
                        tickWidth: 0,
                        minorTickInterval: null,
                        tickAmount: 2,
                        title: {
                            y: -70
                        },
                        labels: {
                            y: 16
                        }
                    },

                    plotOptions: {
                        solidgauge: {
                            dataLabels: {
                                y: 5,
                                borderWidth: 0,
                                useHTML: true
                            }
                        }
                    }
                };

                Highcharts.chart('container2_' + n.employeeID, Highcharts.merge(gaugeOptions, {
                    chart: {
                        height: 125,
                        width: 137,
                    },
                    title: {
                        text: '<div><b>' + returnNumber(n.percent_Performance, 1) + '%</b></div><br><br><div>Performance<dvi>',
                        align: 'center',
                        verticalAlign: 'middle',
                        y: 45,
                        style: {
                            fontSize: '14px'
                        }
                    },
                    yAxis: {
                        min: 0,
                        max: 100,
                        title: {
                            text: null
                        }
                    },
                    credits: {
                        enabled: false
                    },
                    series: [{
                        name: 'Speed',
                        data: [returnNumber(returnNumber(n.percent_Performance, 1), 3)],
                        dataLabels: {
                            format: ''
                        },
                    }]

                }));
            }

            //this.sliding = function () {
            //    screenHeightNumber = Math.ceil(window.innerHeight / 157);
            //    var whereData = [];
            //    whereData = _.where(self.dataShow, { operation: "Free" });
            //    var numberData = (self.dataShow.length - whereData.length) - screenHeightNumber;
            //    if (numberNext <= numberData) {
            //        numberTopNext += 157
            //        numberNext++;
            //        stopTime = setTimeout(function () {
            //            window.scrollTo({
            //                top: numberTopNext,
            //                left: 0,
            //                behavior: 'smooth'
            //            });
            //            //self.sliding();
            //        }, 30 * 1000);
            //    } else {
            //        numberNext = 0
            //        numberTopNext = 0
            //        stopTime = setTimeout(function () {
            //            window.scrollTo({
            //                top: numberTopNext,
            //                left: 0,
            //                behavior: 'smooth'
            //            });
            //            //self.sliding();
            //        }, 30 * 1000);
            //    }
            //}

            this.returnNumberData = function (i) {
                return returnNumber(i, 0);
            }

            self.getUrl();

        }]);