//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var dataAll = [];

            var highcharts1 = {
                'text': [],
                'data': [],
            }

            var highcharts2 = {
                'text': [],
                'data1': [],
                'data2': [],
            }

            var highcharts3 = {
                'text': [],
                'data1': [],
            }

            var highcharts4 = {
                'text': ['ภาพรวมยอดขาย'],
                'data1': [],
                'data2': [],
                'data3': [],
            }

            this.highchartsShow = {
                's1': true,
                's2': false,
            }

            this.optionYear = {
                'options': [],
                'select': {}
            };

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getYear = function () {
                var d = new Date();
                var y = 2021;
                do {
                    var r = {
                        'value': y,
                        'text': y
                    }
                    self.optionYear.options[self.optionYear.options.length] = r
                    y++;
                    if ((d.getMonth() + 1) == 12 && y == d.getFullYear()) {
                        self.optionYear.options[self.optionYear.options.length] = r
                    }
                } while (y <= d.getFullYear());
                if ((d.getMonth() + 1) == 12) {
                    self.optionYear.select = self.optionYear.options[self.optionYear.options.length - 2];
                } else {
                    self.optionYear.select = self.optionYear.options[self.optionYear.options.length - 1];
                }
                //self.getDataAll();
            }

            this.clickGetDataAll = function () {
                self.getDataAll();
            }

            this.getDataAll = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Planning/InvoiceReport/' + self.optionYear.select.value,
                }).then(function successCallback(response) {
                    dataAll = response.data;
                    self.getDataHighcharts1();
                    self.getDataHighcharts3();
                    self.getDataHighcharts4();
                    document.getElementById("divLoading").style.display = "none";
                }, function (response) {
                    if (response.status == 400) {
                        self.modalMessage.method = response.config.method;
                        self.modalMessage.url = response.config.method;
                        self.modalMessage.status = response.status;
                        self.modalMessage.statusText = response.statusText;
                        self.modalMessage.xhrStatus = response.xhrStatus;
                        self.modalMessage.data = response.data;
                        $('#modalWarning').modal('show');
                    } else {
                        self.modalMessage.method = response.config.method;
                        self.modalMessage.url = response.config.method;
                        self.modalMessage.status = response.status;
                        self.modalMessage.statusText = response.statusText;
                        self.modalMessage.xhrStatus = response.xhrStatus;
                        self.modalMessage.data = response.data;
                        $('#modalError').modal('show');
                    }
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.getDataHighcharts1 = function () {
                highcharts1 = {
                    'text': [],
                    'data': [],
                }
                var d = {}
                highcharts1.text = _.pluck(dataAll.invoicePeriod, 'calendarYearMonth_Text');
                d = {
                    type: 'areaspline',
                    color: 'rgba(254, 233, 211,1)',
                    name: 'Plan Budget',
                    data: _.pluck(dataAll.invoicePeriod, 'planBudget'),
                    cursor: 'pointer',
                    marker: {
                        lineWidth: 2,
                        lineColor: 'rgba(248,161,63,1)',
                        fillColor: 'white'
                    },
                    dataLabels: {
                        enabled: true,
                    }
                }
                highcharts1.data[0] = d
                d = {
                    type: 'column',
                    name: 'Sum Net Amount',
                    data: _.pluck(dataAll.invoicePeriod, 'sumNetAmount'),
                    pointPadding: 0.3,
                    color: 'rgba(165,170,217,1)',
                    cursor: 'pointer',
                    dataLabels: {
                        enabled: true,
                    }
                }
                highcharts1.data[1] = d
                d = {
                    type: 'column',
                    name: 'Sum Cleared',
                    data: _.pluck(dataAll.invoicePeriod, 'sumCleared'),
                    pointPadding: 0.4,
                    color: 'rgba(126,86,134,.9)',
                    cursor: 'pointer',
                    dataLabels: {
                        enabled: true,
                    }
                }
                highcharts1.data[2] = d
                
                var color = ['rgba(67,67,72,1)','rgba(244,91,91,1)','rgba(43,144,143,1)','rgba(241,92,128,1)','rgba(124,181,236,1)']
                var listDataName = [];
                for (var i = 0; i < dataAll.invoicePeriod.length; i++) {
                    listDataName = _.union(listDataName, _.pluck(dataAll.invoicePeriod[i].sumNetAmountLog, '_year'));
                }

                for (var i = 0; i < listDataName.length; i++) {
                    d = {
                        type: 'spline',
                        color: color[i],
                        name: 'ยอดขาย '+listDataName[i],
                        data: [],
                        cursor: 'pointer',
                        marker: {
                            lineWidth: 2,
                            lineColor: color[i],
                            fillColor: 'white'
                        }
                    }
                    for (var r = 0; r < dataAll.invoicePeriod.length; r++) {
                        for (var l = 0; l < dataAll.invoicePeriod[r].sumNetAmountLog.length; l++) {
                            if (listDataName[i] == dataAll.invoicePeriod[r].sumNetAmountLog[l]._year) {
                                d.data[r] = dataAll.invoicePeriod[r].sumNetAmountLog[l].sumNetAmount
                            }
                        }
                    }

                    highcharts1.data[3 + i] = d
                }
                self.highcharts1();
            }

            this.getDataHighcharts2 = function (n) {
                highcharts2 = {
                    'text': [],
                    'data1': [],
                    'data2': [],
                }
                self.highchartsShow.s1 = false;
                self.highchartsShow.s2 = true;
                var d = _.where(dataAll.invoicePeriod, { calendarYearMonth_Text: n });
                for (var i = 0; i < d[0].periodDetail.length; i++) {
                    highcharts2.text[i] = d[0].periodDetail[i].account;
                    var r1 = {
                        'name': d[0].periodDetail[i].account,
                        'y': d[0].periodDetail[i].sumNetAmount,
                        'color': Highcharts.getOptions().colors[i % 10],
                    }
                    highcharts2.data1[i] = r1;
                    var r2 = {
                        'name': d[0].periodDetail[i].account,
                        'y': d[0].periodDetail[i].sumNetAmount,
                    }
                    highcharts2.data2[i] = r2;
                }
                self.highcharts2(n);
                setTimeout(function () { $scope.$apply(); }, 100);
            }

            this.getDataHighcharts3 = function () {
                highcharts3 = {
                    'text': [],
                    'data1': [],
                }
                for (var i = 0; i < dataAll.custInvoice.length; i++) {
                    highcharts3.text[i] = dataAll.custInvoice[i].account;
                    var r1 = {
                        'name': dataAll.custInvoice[i].account,
                        'y': dataAll.custInvoice[i].sumNetAmount,
                        'color': Highcharts.getOptions().colors[i % 10],
                    }
                    highcharts3.data1[i] = r1;
                }
                self.highcharts3();
            }

            this.getDataHighcharts4 = function () {
                highcharts4 = {
                    'text': ['ภาพรวมยอดขาย'],
                    'data1': [],
                    'data2': [],
                    'data3': [],
                }
                highcharts4.data1 = dataAll.invoiceVsPlan.planBudget
                highcharts4.data2 = dataAll.invoiceVsPlan.sumNetAmount
                highcharts4.data3 = dataAll.invoiceVsPlan.sumCleared
                self.highcharts4();
            }

            this.highcharts1 = function () {
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    }
                });
                Highcharts.chart('container1', {
                    title: {
                        text: 'Sales Invoice'
                    },
                    xAxis: {
                        categories: highcharts1.text,
                    },
                    legend: {
                        shadow: false
                    },
                    tooltip: {
                        shared: true
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    yAxis: {
                        title: {
                            text: null
                        }
                    },
                    plotOptions: {
                        column: {
                            grouping: false,
                            shadow: false,
                            borderWidth: 0
                        },
                        series: {
                            point: {
                                events: {
                                    click: function (event) {
                                        self.getDataHighcharts2(this.category);
                                    }
                                }
                            }
                        }
                    },
                    series: highcharts1.data
                    //series: [


                    //    {
                    //    type: 'column',
                    //    name: 'Sum Net Amount',
                    //    data: highcharts1.data1,
                    //    pointPadding: 0.3,
                    //    color: 'rgba(165,170,217,1)',
                    //    cursor: 'pointer',
                    //    dataLabels: {
                    //        enabled: true,
                    //    }
                    //}, {
                    //    type: 'column',
                    //    name: 'Sum Cleared',
                    //    data: highcharts1.data2,
                    //    pointPadding: 0.4,
                    //    color: 'rgba(126,86,134,.9)',
                    //    cursor: 'pointer',
                    //    dataLabels: {
                    //        enabled: true,
                    //    }
                    //}, {
                    //    type: 'spline',
                    //    //color: 'rgba(248,161,63,1)',
                    //    //color: 'rgba(67,67,72,1)',
                    //    //color: 'rgba(244,91,91,1)',
                    //    //color: 'rgba(43,144,143,1)',
                    //    //color: 'rgba(241,92,128,1)',
                    //    color: 'rgba(124,181,236,1)',
                    //    name: 'Plan Budget',
                    //    data: highcharts1.data3,
                    //    cursor: 'pointer',
                    //    marker: {
                    //        lineWidth: 2,
                    //        lineColor: 'rgba(248,161,63,1)',
                    //        fillColor: 'white'
                    //    },
                    //    dataLabels: {
                    //        enabled: true,
                    //    }
                    //},

                    //    {
                    //    type: 'spline',
                    //    color: 'rgba(67, 67, 72,1)',
                    //    name: highcharts1.text2[0],
                    //    data: highcharts1.data4,
                    //    cursor: 'pointer',
                    //    marker: {
                    //        lineWidth: 2,
                    //        lineColor: Highcharts.getOptions().colors[3],
                    //        fillColor: 'white'
                    //    }
                    //}, {
                    //    type: 'spline',
                    //    color: 'rgba(244,91,91,1)',
                    //    name: highcharts1.text2[1],
                    //    data: highcharts1.data5,
                    //    cursor: 'pointer',
                    //    marker: {
                    //        lineWidth: 2,
                    //        lineColor: Highcharts.getOptions().colors[3],
                    //        fillColor: 'white'
                    //    }
                    //}, {
                    //    type: 'spline',
                    //    color: 'rgba(43,144,143,1)',
                    //    name: highcharts1.text2[2],
                    //    data: highcharts1.data6,
                    //    cursor: 'pointer',
                    //    marker: {
                    //        lineWidth: 2,
                    //        lineColor: Highcharts.getOptions().colors[3],
                    //        fillColor: 'white'
                    //    }
                    //}, {
                    //    type: 'spline',
                    //    color: 'rgba(241,92,128,1)',
                    //    name: highcharts1.text2[3],
                    //    data: highcharts1.data7,
                    //    cursor: 'pointer',
                    //    marker: {
                    //        lineWidth: 2,
                    //        lineColor: Highcharts.getOptions().colors[3],
                    //        fillColor: 'white'
                    //    }
                    //    }
                    //]
                });

            }

            this.highcharts2 = function (n) {
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    },
                    colors: ["#7cb5ec", "#434348", "#90ed7d", "#f7a35c", "#8085e9", "#f15c80", "#e4d354", "#2b908f", "#f45b5b", "#91e8e1"]
                });

                Highcharts.chart('container2', {
                    title: {
                        text: n
                    },
                    xAxis: {
                        categories: highcharts2.text
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    yAxis: {
                        title: {
                            text: null
                        }
                    },
                    legend: {
                        enabled: false
                    },
                    tooltip: {
                        headerFormat: null,
                        pointFormat: '<span>{point.name}</span>: <b>{point.y:,.2f}<br/>'
                    },
                    exporting: {
                        buttons: [{
                            text: 'Back',
                            onclick: function () {
                                self.highchartsShow.s1 = true;
                                self.highchartsShow.s2 = false;
                                self.highcharts1();
                                setTimeout(function () { $scope.$apply(); }, 100);
                            },
                            theme: {
                                'stroke-width': 1,
                                stroke: 'silver',
                                r: 0,
                            }
                        }]
                    },
                    plotOptions: {
                        series: {
                            dataLabels: {
                                enabled: true,
                            }
                        },
                    },
                    series: [{
                        type: 'column',
                        data: highcharts2.data1
                    }, {
                        type: 'pie',
                        data: highcharts2.data2,
                        center: ["90%", "12%"],
                        size: "50%",
                        showInLegend: false,
                        dataLabels: {
                            enabled: false
                        },
                    }]
                });
            }

            this.highcharts3 = function () {
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    },
                    colors: ["#7cb5ec", "#434348", "#90ed7d", "#f7a35c", "#8085e9", "#f15c80", "#e4d354", "#2b908f", "#f45b5b", "#91e8e1"]
                });
                Highcharts.chart('container3', {
                    chart: {
                        type: 'bar'
                    },
                    title: {
                        text: 'ลำดับยอดขายตาม Invoice ทั้งหมด'
                    },
                    subtitle: {
                        text: null
                    },
                    xAxis: {
                        categories: highcharts3.text,
                        title: {
                            text: null
                        }
                    },
                    plotOptions: {
                        bar: {
                            dataLabels: {
                                enabled: true
                            }
                        }
                    },
                    yAxis: {
                        title: {
                            text: null
                        }
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false,
                    },
                    legend: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    tooltip: {
                        headerFormat: null,
                        pointFormat: '<span>ยอดขาย {point.name}</span>: <b>{point.y:,.2f}<br/>'
                    },
                    series: [{
                        data: highcharts3.data1
                    }]
                });
            }

            this.highcharts4 = function () {
                Highcharts.chart('container4', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: 'สรุปยอดขาย ต่อ Budget'
                    },
                    xAxis: {
                        categories: highcharts4.text,
                    },
                    yAxis: {
                        title: {
                            text: null
                        }
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    legend: {
                        shadow: false
                    },
                    tooltip: {
                        shared: true
                    },
                    plotOptions: {
                        series: {
                            dataLabels: {
                                enabled: true,
                            }
                        },
                        column: {
                            grouping: false,
                            shadow: false,
                            borderWidth: 0
                        }
                    },
                    series: [{
                        name: 'Plan Budget',
                        color: 'rgba(248,161,63,1)',
                        data: [highcharts4.data1],
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                    }, {
                        name: 'Sum Net Amount',
                        color: 'rgba(165,170,217,1)',
                        data: [highcharts4.data2],
                        pointPadding: 0.3,
                        pointPlacement: 0.2
                    }, {
                        name: 'Sum Cleared',
                        color: 'rgba(126,86,134,.9)',
                        data: [highcharts4.data3],
                        pointPadding: 0.4,
                        pointPlacement: 0.2
                    }]
                });
            }

            self.getYear();

            document.getElementById("divLoading").style.display = "none";
        }]);