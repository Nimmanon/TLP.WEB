//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {

            Highcharts.setOptions({
                lang: {
                    decimalPoint: '.',
                    thousandsSep: ','
                }
            });

            var self = this;
            var dataApi1 = [];
            var sendData1 = 1;
            var sendData2 = [];
            var sendData3 = [];
            let timeloop1;
            let timeloop2;
            var sunmoon;

            let controller1 = new AbortController();
            let signal1 = controller1.signal;
            let controller2 = new AbortController();
            let signal2 = controller2.signal;
            let controller3 = new AbortController();
            let signal3 = controller3.signal;

            this.showData1 = {}
            this.showData2 = []
            this.showData3 = []
            this.showData4 = {}

            this.getDataApi1 = function () {
                fetch(linkAPIMobile() +'/MachineData/MachineCurrentEvent', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal1,
                }).then((response) => response.json())
                    .then((data) => {
                        dataApi1 = data;
                        self.showData1 = {
                            type1: returnNumber(dataApi1.eventType1_Count, 0),
                            type2: returnNumber(dataApi1.eventType2_Count, 0),
                            type3: returnNumber(dataApi1.eventType3_Count, 0),
                            type4: returnNumber(dataApi1.eventType4_Count, 0),
                        }
                        self.editTypeCount();
                        timeloop1 = setTimeout(function () {
                            self.getDataApi1();
                        }, (5 * 60) * 1000);
                    }).catch(function (err) {
                        console.log(err);
                        document.getElementById("divLoading").style.display = "none";
                    });
            }

            this.editTypeCount = function () {
                switch (sendData1) {
                    case 1: sendData2 = dataApi1.eventType1_Mac; break;
                    case 2: sendData2 = dataApi1.eventType2_Mac; break;
                    case 3: sendData2 = dataApi1.eventType3_Mac; break;
                    case 4: sendData2 = dataApi1.eventType4_Mac; break;
                }
                controller2.abort();
                clearTimeout(timeloop2);
                self.postDataApi1();
            }

            this.clickPostDataApi1 = function (data1) {
                document.getElementById("divLoading").style.display = "block";
                sendData1 = data1;
                self.editTypeCount();
            }

            this.postDataApi1 = function () {
                controller2 = new AbortController();
                signal2 = controller2.signal;
                var data = JSON.stringify(sendData2);
                fetch(linkAPIMobile() +'/MachineData/MachineCurrentEvent/List', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal2,
                    body: data,
                }).then((response) => response.json())
                    .then((data) => {
                        self.showData2 = data
                        $scope.$apply();
                        timeloop2 = setTimeout(function () {
                            self.postDataApi1();
                        }, (1 * 60) * 1000);
                        document.getElementById("divLoading").style.display = "none";
                    }).catch(function (err) {
                        console.log(err);
                        document.getElementById("divLoading").style.display = "none";
                    });
            }

            this.getImage = function (data1) {
                try {
                    return '../../Images/' + data1 + '.png'
                } catch (e) {
                    return '';
                }
            }

            this.editNumber = function (data1, index) {
                return returnNumber(data1, index);
            }

            this.cssStyle1 = function (data1) {
                var r;
                switch (data1) {
                    case 0: r = { 'background-color': 'forestgreen', 'color': 'white' }; break
                    case 1: r = { 'background-color': '#ed8540' }; break
                    case 2: r = { 'background-color': '#f7e474' }; break
                    case 3: r = { 'background-color': '#ed3e44' }; break
                    default: r = {};
                }
                return r;
            }

            this.cssStyle2 = function (data1) {
                var r; switch (data1) {
                    case 0: r = { 'background-color': '#d2f9d2' }; break
                    case 1: r = { 'background-color': '#ed8540' }; break
                    case 2: r = { 'background-color': '#f7e474' }; break
                    case 3: r = { 'background-color': '#ed3e44' }; break
                    default: r = {};
                }
                return r;
            }

            this.cssStyle3 = function (data1) {
                var r;
                switch (data1) {
                    case 1: r = { 'background-color': '#f5c19f' }; break
                    case 2: r = { 'background-color': '#faf7cf' }; break
                    case 3: r = { 'background-color': '#f0adaf' }; break
                    default: r = { 'background-color': 'white' };
                }
                return r;
            }

            this.cssStyle4 = function (data1) {
                var r;
                if (returnNumber(data1, 3) <= 25) {
                    r = { 'width': returnNumber(data1, 3) + '%', 'background-color': '#FF2A2A' };
                } else if (returnNumber(data1, 3) <= 40) {
                    r = { 'width': returnNumber(data1, 3) + '%', 'background-color': '#fed36d' };
                } else if (returnNumber(data1, 3) <= 55) {
                    r = { 'width': returnNumber(data1, 3) + '%', 'background-color': '#f5a707' };
                } else if (returnNumber(data1, 3) <= 70) {
                    r = { 'width': returnNumber(data1, 3) + '%', 'background-color': '#4FACFF' };
                } else if (returnNumber(data1, 3) <= 85) {
                    r = { 'width': returnNumber(data1, 3) + '%', 'background-color': '#a3d872' };
                } else if (returnNumber(data1, 3) > 85) {
                    r = { 'width': returnNumber(data1, 3) + '%', 'background-color': '#55BF3B' };
                } else {
                    r = { 'width': returnNumber(data1, 3) + '%', 'background-color': '#e9ecef' };
                }
                return r;
            }

            this.cssStyle5 = function (data1) {
                var r = '';
                if (data1 >= 100) {
                    r = '#55BF3B';
                } else {
                    r = '#FF2A2A';
                }
                return r;
            }

            this.cssStyle6 = function (data1) {
                var r = '';
                if (data1 <= 25) {
                    r = '#FF2A2A';
                } else if (data1 <= 40) {
                    r = '#fed36d';
                } else if (data1 <= 55) {
                    r = '#f5a707';
                } else if (data1 <= 70) {
                    r = '#4FACFF';
                } else if (data1 <= 85) {
                    r = '#a3d872';
                } else if (data1 > 85) {
                    r = '#55BF3B';
                }
                return r;
            }

            this.cssStyle7 = function (data1) {
                var r;
                if (returnNumber(data1, 3) <= 50) {
                    r = '#FF2A2A';
                } else if (returnNumber(data1, 3) <= 85) {
                    r = '#f5a707';
                } else if (returnNumber(data1, 3) > 85) {
                    r = '#55BF3B';
                }
                return r;
            }

            this.clickShowModal = function (data1) {
                document.getElementById("divLoading").style.display = "block";
                sendData3 = [{ "machineId": data1 }];
                self.postDataApi2();
            }

            this.postDataApi2 = function () {
                var data = JSON.stringify(sendData3);
                fetch(linkAPIMobile() +'/MachineData/MachineCurrentEvent/Machine', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal3,
                    body: data,
                }).then((response) => response.json())
                    .then((data) => {
                        self.showData3 = data[0]
                        self.clickSunMoon(0)
                        $scope.$apply();
                        $('#modalData1').modal('show');
                        document.getElementById("divLoading").style.display = "none";
                    }).catch(function (err) {
                        console.log(err);
                        document.getElementById("divLoading").style.display = "none";
                    });
            }

            this.clickSunMoon = function (data1) {
                var btn1 = document.getElementsByName('btn1')
                if (data1 == 0) {
                    btn1[0].classList.remove('btn-default')
                    btn1[0].classList.add('btn-primary')
                    btn1[1].classList.remove('btn-primary')
                    btn1[1].classList.add('btn-default')
                    sunmoon = 0;
                } else if (data1 == 1) {
                    btn1[0].classList.remove('btn-primary')
                    btn1[0].classList.add('btn-default')
                    btn1[1].classList.remove('btn-default')
                    btn1[1].classList.add('btn-primary')
                    sunmoon = 1;
                }
                self.getDataSumMoon();
            }

            this.getDataSumMoon = function () {
                self.showData4.n_Target = returnNumber(self.returnEditApi1(self.showData3.detail, sunmoon, 0), 1);
                self.showData4.n_Actual = returnNumber(self.returnEditApi1(self.showData3.detail, sunmoon, 1), 1);
                self.showData4.ot_Target = returnNumber(self.returnEditApi1(self.showData3.detail, sunmoon, 2), 1);
                self.showData4.ot_Actual = returnNumber(self.returnEditApi1(self.showData3.detail, sunmoon, 3), 1);
                self.showData4.performance_Oee = self.returnEditApi1(self.showData3.detail, sunmoon, 4);
                self.showData4.performance_Availability = self.returnEditApi1(self.showData3.performance[0], sunmoon, 5);
                self.showData4.performance_Efficiency = self.returnEditApi1(self.showData3.performance[0], sunmoon, 6);
                self.showData4.performance_Quality = self.returnEditApi1(self.showData3.performance[0], sunmoon, 7);
                self.showData4.periodCount = {}
                self.showData4.periodCount.name = self.returnEditApi1(self.showData3.periodCount, sunmoon, 8);
                self.showData4.periodCount.mc = self.returnEditApi1(self.showData3.periodCount, sunmoon, 9);
                self.showData4.periodCount.af = self.returnEditApi1(self.showData3.periodCount, sunmoon, 10);
                self.showData4.periodCount.ar = self.returnEditApi1(self.showData3.periodCount, sunmoon, 11);
                self.showData4.periodCount.target = self.returnEditApi1(self.showData3.periodCount, sunmoon, 12);
                self.showData4.timeLine = self.returnEditApi1(self.showData3.timeLine, sunmoon, 13);
                self.highcharts1();
                self.highcharts2();
                self.highcharts3();
                self.highcharts4();
                self.highcharts5();
                self.highcharts6();
            }

            this.highcharts1 = function () {
                Highcharts.chart('container1', {
                    chart: {
                        type: 'solidgauge',
                    },
                    title: {
                        text: 'OEE'
                    },
                    pane: {
                        size: '100%',
                        startAngle: 0,
                        endAngle: 360,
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
                    credits: {
                        enabled: false
                    },
                    yAxis: {
                        stops: [
                            [0.0, '#FF2A2A'],
                            [0.25, '#FF2A2A'],
                            [0.251, '#fed36d'],
                            [0.40, '#fed36d'],
                            [0.401, '#f5a707'],
                            [0.55, '#f5a707'],
                            [0.551, '#4FACFF'],
                            [0.70, '#4FACFF'],
                            [0.701, '#a3d872'],
                            [0.85, '#a3d872'],
                            [0.851, '#55BF3B'],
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
                        },
                        min: 0,
                        max: 100,
                    },
                    plotOptions: {
                        solidgauge: {
                            dataLabels: {
                                borderWidth: 0,
                                useHTML: true,
                                padding: 0,
                                align: 'center',
                                verticalAlign: 'middle',
                            }
                        }
                    },
                    series: [
                        {
                            name: 'Speed',
                            data: [self.showData4.performance_Oee],
                            dataLabels: {
                                format:
                                    '<div style="text-align:center;color:' + self.cssStyle6(self.showData4.performance_Oee) + '">' +
                                    '<span style="font-size:18px">{y} %</span><br/>' +
                                    '<span style="font-size:16px;">OEE</span>' +
                                    '</div>'
                            }
                        }
                    ]
                })
            }

            this.highcharts2 = function () {
                Highcharts.chart('container2', {
                    chart: {
                        type: 'solidgauge',
                        height: 250
                    },
                    title: {
                        text: 'Availability'
                    },
                    pane: {
                        center: ['50%', '90%'],
                        size: '180%',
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
                    credits: {
                        enabled: false
                    },
                    yAxis: {
                        stops: [
                            [0.0, '#FF2A2A'],
                            [0.55, '#FF2A2A'],
                            [0.551, '#f5a707'],
                            [0.85, '#f5a707'],
                            [0.851, '#55BF3B'],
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
                        },
                        min: 0,
                        max: 100,
                    },
                    plotOptions: {
                        solidgauge: {
                            dataLabels: {
                                borderWidth: 0,
                                useHTML: true,
                                padding: 0,
                                align: 'center',
                                verticalAlign: 'middle',
                            }
                        }
                    },
                    series: [
                        {
                            name: 'Speed',
                            data: [self.showData4.performance_Availability],
                            dataLabels: {
                                format:
                                    '<div style="text-align:center;color:' + self.cssStyle7(self.showData4.performance_Availability) + '">' +
                                    '<span style="font-size:18px">{y} %</span><br/>' +
                                    '<span style="font-size:16px;">AVA</span>' +
                                    '</div>'
                            }
                        }
                    ]
                })
            }

            this.highcharts3 = function () {
                Highcharts.chart('container3', {
                    chart: {
                        type: 'solidgauge',
                        height: 250
                    },
                    title: {
                        text: 'Performance'
                    },
                    pane: {
                        center: ['50%', '90%'],
                        size: '180%',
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
                    credits: {
                        enabled: false
                    },
                    yAxis: {
                        stops: [
                            [0.0, '#FF2A2A'],
                            [0.55, '#FF2A2A'],
                            [0.551, '#f5a707'],
                            [0.85, '#f5a707'],
                            [0.851, '#55BF3B'],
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
                        },
                        min: 0,
                        max: 100,
                    },
                    plotOptions: {
                        solidgauge: {
                            dataLabels: {
                                borderWidth: 0,
                                useHTML: true,
                                padding: 0,
                                align: 'center',
                                verticalAlign: 'middle',
                            }
                        }
                    },
                    series: [
                        {
                            name: 'Speed',
                            data: [self.showData4.performance_Efficiency],
                            dataLabels: {
                                format:
                                    '<div style="text-align:center;color:' + self.cssStyle7(self.showData4.performance_Efficiency) + '">' +
                                    '<span style="font-size:18px">{y} %</span><br/>' +
                                    '<span style="font-size:16px;">PER</span>' +
                                    '</div>'
                            }
                        }
                    ]
                })
            }

            this.highcharts4 = function () {
                Highcharts.chart('container4', {
                    chart: {
                        type: 'solidgauge',
                        height: 250
                    },
                    title: {
                        text: 'Quality'
                    },
                    pane: {
                        center: ['50%', '90%'],
                        size: '180%',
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
                    credits: {
                        enabled: false
                    },
                    yAxis: {
                        stops: [
                            [0.0, '#FF2A2A'],
                            [0.999999, '#FF2A2A'],
                            [1, '#55BF3B'],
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
                        },
                        min: 0,
                        max: 100,
                    },
                    plotOptions: {
                        solidgauge: {
                            dataLabels: {
                                borderWidth: 0,
                                useHTML: true,
                                padding: 0,
                                align: 'center',
                                verticalAlign: 'middle',
                            }
                        }
                    },
                    series: [
                        {
                            name: 'Speed',
                            data: [self.showData4.performance_Quality],
                            dataLabels: {
                                format:
                                    '<div style="text-align:center;color:' + self.cssStyle5(self.showData4.performance_Quality) + '">' +
                                    '<span style="font-size:18px">{y} %</span><br/>' +
                                    '<span style="font-size:16px;">QUA</span>' +
                                    '</div>'
                            }
                        }
                    ]
                })
            }

            this.highcharts5 = function () {
                Highcharts.chart('container5', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: null
                    },
                    xAxis: {
                        categories: self.showData4.periodCount.name,
                        crosshair: true
                    },
                    yAxis: {
                        allowDecimals: false,
                        min: 0,
                        title: {
                            text: 'จำนวนการทำงาน'
                        }
                    },
                    exporting: {
                        enabled: false
                    },
                    legend: {
                        align: 'right',
                        x: -30,
                        verticalAlign: 'top',
                        y: 0,
                        floating: true,
                        backgroundColor:
                            Highcharts.defaultOptions.legend.backgroundColor || 'white',
                        borderColor: '#CCC',
                        borderWidth: 1,
                        shadow: false
                    },
                    tooltip: {
                        headerFormat: '<span style="font-size:10px">{point.key}</span><table>',
                        pointFormat: '<tr><td style="color:{series.color};padding:0">{series.name}: </td>' +
                            '<td style="padding: 0"><b>{point.y:,.0f} ครั้ง</b></td></tr>',
                        footerFormat: '</table>',
                        shared: true,
                        useHTML: true
                    },
                    plotOptions: {
                        column: {
                            pointPadding: 0.2,
                            borderWidth: 0,
                        }
                    },
                    credits: {
                        enabled: false
                    },
                    series: [{
                        name: 'MC',
                        data: self.showData4.periodCount.mc,
                        color: '#55BF3B'
                    }, {
                        name: 'AF',
                        data: self.showData4.periodCount.af,
                        color: '#c7c7c7'
                    }, {
                        name: 'AR',
                        data: self.showData4.periodCount.ar,
                        color: '#c7c7c7'
                    }, {
                        type: 'spline',
                        name: 'Target',
                        data: self.showData4.periodCount.target,
                        color: '#55BF3B',//'#d2f9d2',
                    }]
                })
            }

            this.highcharts6 = function () {
                Highcharts.chart('container6', {
                    chart: {
                        type: 'bar',
                        height: 145,
                        animation: false
                    },
                    title: {
                        text: null
                    },
                    xAxis: {
                        categories: ['Time Line']
                    },
                    yAxis: {
                        min: 0,
                        max: 43200,
                        tickInterval: 1800,
                        title: { text: null },
                        labels: {
                            enabled: false
                        }
                    },
                    legend: {
                        enabled: false,
                        reversed: true
                    },
                    exporting: {
                        enabled: false
                    },
                    plotOptions: {
                        series: {
                            stacking: 'normal',
                            animation: false,
                            pointWidth: 100
                        },
                        bar: {
                            animation: false,
                            borderWidth: 0
                        },
                        column: {
                            stacking: 'percent'
                        }
                    },
                    credits: {
                        enabled: false
                    },
                    tooltip: {
                        pointFormat: '<span>{series.name}</span><br/>'
                    },
                    series: self.showData4.timeLine,
                })
            }

            this.returnEditApi1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (index == 0) {
                            r = data.a_N_Target;
                        } else if (index == 1) {
                            r = data.b_N_Target;
                        }
                        break;
                    case 1:
                        if (index == 0) {
                            r = data.a_N_MaxActual;
                        } else if (index == 1) {
                            r = data.b_N_MaxActual;
                        }
                        break;
                    case 2:
                        if (index == 0) {
                            r = data.a_OT_Target;
                        } else if (index == 1) {
                            r = data.b_OT_Target;
                        }
                        break;
                    case 3:
                        if (index == 0) {
                            r = data.a_OT_MaxActual;
                        } else if (index == 1) {
                            r = data.b_OT_MaxActual;
                        }
                        break;
                    case 4:
                        if (index == 0) {
                            r = data.a_OEE;
                        } else if (index == 1) {
                            r = data.b_OEE;
                        }
                        break;
                    case 5:
                        if (index == 0) {
                            r = data.a_Availability;
                        } else if (index == 1) {
                            r = data.b_Availability;
                        }
                        break;
                    case 6:
                        if (index == 0) {
                            r = data.a_Efficiency;
                        } else if (index == 1) {
                            r = data.b_Efficiency;
                        }
                        break;
                    case 7:
                        if (index == 0) {
                            r = data.a_Quality;
                        } else if (index == 1) {
                            r = data.b_Quality;
                        }
                        break;
                    case 8:
                        if (index == 0) {
                            r = _.pluck(_.where(data, { timeType: 'A' }), 'timeRang');
                        } else if (index == 1) {
                            r = _.pluck(_.where(data, { timeType: 'B' }), 'timeRang');
                        }
                        break;
                    case 9:
                        if (index == 0) {
                            r = _.pluck(_.where(data, { timeType: 'A' }), 'appSlot_MC');
                        } else if (index == 1) {
                            r = _.pluck(_.where(data, { timeType: 'B' }), 'appSlot_MC');
                        }
                        break;
                    case 10:
                        if (index == 0) {
                            r = _.pluck(_.where(data, { timeType: 'A' }), 'appSlot_AF');
                        } else if (index == 1) {
                            r = _.pluck(_.where(data, { timeType: 'B' }), 'appSlot_AF');
                        }
                        break;
                    case 11:
                        if (index == 0) {
                            r = _.pluck(_.where(data, { timeType: 'A' }), 'appSlot_AR');
                        } else if (index == 1) {
                            r = _.pluck(_.where(data, { timeType: 'B' }), 'appSlot_AR');
                        }
                        break;
                    case 12:
                        if (index == 0) {
                            r = _.pluck(_.where(data, { timeType: 'A' }), 'targetShot');
                        } else if (index == 1) {
                            r = _.pluck(_.where(data, { timeType: 'B' }), 'targetShot');
                        }
                        break;
                    case 13:
                        var data1 = [];
                        if (index == 0) {
                            data1 = _.where(data, { timeType: 'A' });
                        } else if (index == 1) {
                            data1 = _.where(data, { timeType: 'B' });
                        }
                        var data2 = [];
                        for (var i = 0; i < data1.length; i++) {
                            var data3 = {
                                color: '',
                                data: [],
                                name: '',
                            }
                            if (data1[i].status == "Stop") {
                                data3.color = "RED"
                            } else if (data1[i].status == "Running") {
                                data3.color = "Green"
                            } else if (data1[i].status == "NotYet") {
                                data3.color = "Gray"
                            }
                            data3.data[0] = parseInt((new Date(data1[i].timeEnd).getTime() - new Date(data1[i].timeFrom).getTime()) / 1000);
                            data3.name = data1[i].remark;
                            data2[i] = data3;
                        }
                        r = data2.reverse();
                        break;
                }
                return r;
            }

            self.getDataApi1();
        }]);