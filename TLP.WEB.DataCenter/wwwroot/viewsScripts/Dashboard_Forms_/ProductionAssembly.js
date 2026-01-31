//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            //[#7CB5EC,#434348,#90ED7D,#F7A35C,#8085E9,#F15C80,#E4D354,#2B908F,#F45B5B,#91E8E1]
            Highcharts.setOptions({
                lang: {
                    thousandsSep: ','
                }
            });

            var getDataApi1 = [];
            var getDataApi2 = [];
            var getDataApi3 = [];
            var passGetDataApi1 = false;
            var passGetDataApi2 = false;
            var passGetDataApi3 = false;
            var sendDataSet1 = ['', null, ''];//string = '', number = null,[] = array
            var sendDataSet2 = [''];//string = '', number = null,[] = array
            var dataApi1 = [[], []];//string = '', number = null,[] = array
            var dataApi2_1 = [[], []];//string = '', number = null,[] = array
            var dataApi2_2 = [[], [], []];//string = '', number = null,[] = array
            var dataApi3 = [[], [], [], []];//string = '', number = null,[] = array

            var self = this;
            var startDate = new Date();
            startDate = startDate.setDate(startDate.getDate() + 1);
            var fDate = returnDate(startDate, 0);
            startDate = new Date(startDate);
            startDate = startDate.setDate(startDate.getDate() - 10);
            var tDate = returnDate(startDate, 0);
            tDate = tDate.toString().replace('/', '%2F').replace('/', '%2F');
            fDate = fDate.toString().replace('/', '%2F').replace('/', '%2F');

            this.showDiv1 = true;

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataApiAll = function () {
                if (passGetDataApi1 && passGetDataApi2 && passGetDataApi3) {
                    self.highcharts1_1();
                    self.highcharts2();
                    self.getHighcharts3();
                    self.getHighcharts4_1();
                    document.getElementById("divLoading").style.display = "none";
                    setTimeout(function () {
                        passGetDataApi1 = false;
                        passGetDataApi2 = false;
                        passGetDataApi3 = false;
                        self.getDataApi1();
                        self.getDataApi2();
                        self.getDataApi3();
                    }, (5 * 60) * 1000);
                }
            }

            this.getDataApi1 = function () {
                //document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionAssemblyPlan',
                }).then(function successCallback(response) {
                    getDataApi1 = [];
                    getDataApi1 = response.data;
                    passGetDataApi1 = true;
                    self.getDataApiAll();
                }, function (response) {
                    console.log(response);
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

            this.getDataApi2 = function () {
                //document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionConfirmReport_ViewCust/ALL/FG/' + tDate + '/' + fDate,
                }).then(function successCallback(response) {
                    getDataApi2 = [];
                    getDataApi2 = response.data;
                    passGetDataApi2 = true;
                    self.getDataApiAll();
                }, function (response) {
                    console.log(response);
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

            this.getDataApi3 = function () {
                //document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionConfirmReport_ViewWorkTime_10Days?ProductCat=FG',
                }).then(function successCallback(response) {
                    getDataApi3 = [];
                    getDataApi3 = response.data;
                    passGetDataApi3 = true;
                    self.getDataApiAll();
                }, function (response) {
                    console.log(response);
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

            this.highcharts1_1 = function () {
                Highcharts.chart('container1', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: 'Assembly Plan',
                    },
                    xAxis: {
                        categories: ['Plan']
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 0)
                                if (this.value >= 1000) {
                                    r = returnNumber(this.value / 1000, 7) + 'k'
                                }
                                if (this.value >= 1000000) {
                                    r = returnNumber(this.value / 1000000, 7) + 'm'
                                }
                                return r;
                            }
                        }
                    },
                    legend: {
                        shadow: false
                    },
                    exporting: {
                        enabled: false
                    },
                    tooltip: {
                        enabled: true
                    },
                    credits: {
                        enabled: false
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

                                        if (this.series.name == 'Greater Plan') {
                                            sendDataSet1[0] = 'Greater Plan';
                                            sendDataSet1[1] = 2;
                                            sendDataSet1[2] = '#7CB5EC';
                                        }
                                        if (this.series.name == 'Plan Full Fill Qty' || this.series.name == 'Planed Qty') {
                                            sendDataSet1[0] = 'Plan Full Fill Qty & Planed Qty';
                                            sendDataSet1[1] = 1;
                                            sendDataSet1[2] = '#A5AAD9';
                                        }
                                        if (this.series.name == 'Less Plan') {
                                            sendDataSet1[0] = 'Less Plan';
                                            sendDataSet1[1] = 0;
                                            sendDataSet1[2] = '#BA3C3D';
                                        }
                                        self.getHighcharts1_2();
                                    }
                                }
                            }
                        }
                    },
                    series: [{
                        name: 'Greater Plan',
                        cursor: 'pointer',
                        color: '#7CB5EC',
                        data: [getDataApi1.greaterPlan],
                        pointPadding: 0.3,
                        pointPlacement: -0.3,
                        dataLabels: {
                            enabled: true
                        }
                    }, {
                        name: 'Planed Qty',
                        cursor: 'pointer',
                        color: '#A5AAD9',
                        data: [getDataApi1.inPlan_PlanedQty],
                        pointPadding: 0.3,
                        pointPlacement: 0,
                        dataLabels: {
                            enabled: true
                        }
                    }, {
                        name: 'Plan Full Fill Qty',
                        cursor: 'pointer',
                        color: '#7E5686',
                        data: [getDataApi1.inPlan_FullfillQty],
                        pointPadding: 0.4,
                        pointPlacement: 0,
                        dataLabels: {
                            enabled: true
                        }
                    }, {
                        name: 'Less Plan',
                        cursor: 'pointer',
                        color: '#BA3C3D',
                        data: [getDataApi1.lessPlan],
                        pointPadding: 0.3,
                        pointPlacement: 0.3,
                        dataLabels: {
                            enabled: true
                        }
                    }]
                });
            }

            this.getHighcharts1_2 = function () {
                dataApi1 = [[], []]
                var d1 = _.where(getDataApi1.planDetail, { 'duePlan': sendDataSet1[1] })
                dataApi1[0] = _.sortBy(_.union(_.pluck(d1, 'yearMonth')), function (num) {
                    var r = num.split(".");
                    var n = parseInt(r[1] + r[0]);
                    return n;
                });
                for (var i = 0; i < dataApi1[0].length; i++) {
                    dataApi1[1][i] = _.reduce(_.pluck(_.where(getDataApi1.planDetail, { 'yearMonth': dataApi1[0][i] }), 'openQty'), function (memo, num) { return memo + num; }, 0);
                }
                self.highcharts1_2();
            }

            this.highcharts1_2 = function () {
                Highcharts.chart('container1', {
                    title: {
                        text: 'Assembly Plan - ' + sendDataSet1[0],
                    },
                    xAxis: {
                        categories: dataApi1[0],
                    },
                    credits: {
                        enabled: false
                    },
                    exporting: {
                        enabled: true,
                        buttons: [{
                            text: 'Back',
                            onclick: function () {
                                self.highcharts1_1();
                            },
                            theme: {
                                'stroke-width': 1,
                                stroke: 'silver',
                                r: 0,
                                states: {
                                    select: {
                                        stroke: '#039',
                                        fill: '#a4edba'
                                    }
                                }
                            }
                        }]
                    },
                    tooltip: {
                        formatter: function () {
                            var r = ''
                            r = '<b>' + this.key + '</b> : ' + returnNumber(this.y, 7) + ' จำนวน';
                            return r;
                        }
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 0)
                                if (this.value >= 1000) {
                                    r = returnNumber(this.value / 1000, 7) + 'k'
                                }
                                if (this.value >= 1000000) {
                                    r = returnNumber(this.value / 1000000, 7) + 'm'
                                }
                                return r;
                            }
                        }
                    },
                    series: [
                        {
                            type: 'column',
                            name: 'Open Qty',
                            color: sendDataSet1[2],
                            data: dataApi1[1],
                            dataLabels: {
                                enabled: true
                            }
                        }
                    ]
                });
            }

            this.highcharts2 = function () {
                Highcharts.chart('container2', {
                    title: {
                        text: null,
                    },
                    xAxis: {
                        categories: ['Plan']
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 0)
                                if (this.value >= 1000) {
                                    r = returnNumber(this.value / 1000, 7) + 'k'
                                }
                                if (this.value >= 1000000) {
                                    r = returnNumber(this.value / 1000000, 7) + 'm'
                                }
                                return r;
                            }
                        }
                    },
                    legend: {
                        shadow: false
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
                    plotOptions: {
                        column: {
                            grouping: false,
                            shadow: false,
                            borderWidth: 0
                        },
                    },
                    series: [{
                        type: 'column',
                        name: 'Before Due Stock 1Day Planed Qty',
                        data: [getDataApi1.beforeDueStock_1Day_PlanedQty],
                        pointPadding: 0.3,
                        color: '#FFCD77',
                        dataLabels: {
                            enabled: true
                        }
                    }, {
                        type: 'column',
                        name: 'Before Due Stock 1Day Full Fill Qty',
                        data: [getDataApi1.beforeDueStock_1Day_FullfillQty],
                        pointPadding: 0.4,
                        color: '#C58249',
                        dataLabels: {
                            enabled: true
                        }
                    }]
                });
            }

            this.getHighcharts3 = function () {
                dataApi2_1 = [[], []];
                dataApi2_1[0] = _.pluck(getDataApi2.reverse(), 'outputDate');
                dataApi2_1[1] = _.pluck(getDataApi2, 'outputQty');
                self.highcharts3();
            }

            this.highcharts3 = function () {
                Highcharts.chart('container3', {
                    title: {
                        text: 'Assembly Reprot 10 Day',
                    },
                    xAxis: {
                        categories: dataApi2_1[0],
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 0)
                                if (this.value >= 1000) {
                                    r = returnNumber(this.value / 1000, 7) + 'k'
                                }
                                if (this.value >= 1000000) {
                                    r = returnNumber(this.value / 1000000, 7) + 'm'
                                }
                                return r;
                            }
                        }
                    },
                    legend: {
                        shadow: false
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
                                        if (this.series.name == 'Circuit') {
                                            sendDataSet2[0] = this.category
                                            self.showDiv1 = false;
                                            self.getHighcharts5();
                                            setTimeout(function () { $scope.$apply(); }, 10);
                                        }
                                    }
                                }
                            }
                        }
                    },
                    series: [{
                        type: 'column',
                        name: 'Plan',
                        color: '#A5AAD9',
                        data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                        pointPadding: 0,
                        pointPlacement: 0
                    }, {
                        type: 'column',
                        name: 'Circuit',
                        color: '#7E5686',
                        data: dataApi2_1[1],
                        cursor: 'pointer',
                        pointPadding: 0.2,
                        pointPlacement: 0,
                        dataLabels: {
                            enabled: true
                        }
                    }, {
                        type: 'spline',
                        name: 'Target',
                        data: [300000, 300000, 300000, 300000, 300000, 300000, 300000, 300000, 300000, 300000],
                        color: '#FF0000',
                        marker: {
                            lineWidth: 3,
                            lineColor: Highcharts.getOptions().colors[3],
                            fillColor: 'white'
                        }
                    }]
                });
            }

            this.getHighcharts4_1 = function () {
                dataApi3 = [[], [], [], []];
                var d1 = getDataApi3.reverse()
                dataApi3[0] = _.pluck(d1, 'outputDate');
                for (var i = 0; i < d1.length; i++) {
                    dataApi3[1][i] = d1[i].summarizeByDate.duration_Confirm;
                    dataApi3[2][i] = d1[i].summarizeByDate.normalWorkCal;
                    dataApi3[3][i] = d1[i].summarizeByDate.overtime + d1[i].summarizeByDate.normalWorkCal;
                }
                self.highcharts4_1();
            }

            this.highcharts4_1 = function () {
                Highcharts.chart('container4', {
                    title: {
                        text: 'เวลาการผลิต (ชั่วโมง)',
                    },
                    xAxis: {
                        categories: dataApi3[0],
                    },
                    yAxis: {
                        min: 0,
                        title: {
                            text: "ชั่วโมง"
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 0)
                                if (this.value >= 1000) {
                                    r = returnNumber(this.value / 1000, 7) + 'k'
                                }
                                if (this.value >= 1000000) {
                                    r = returnNumber(this.value / 1000000, 7) + 'm'
                                }
                                return r;
                            }
                        }
                    },
                    legend: {
                        shadow: false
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
                    plotOptions: {
                        column: {
                            grouping: false,
                            shadow: false,
                            borderWidth: 0
                        },
                    },
                    series: [{
                        type: 'column',
                        name: 'เวลาทำงาน',
                        color: '#90ED7D',
                        dataLabels: {
                            enabled: true,
                            format: '{point.y:,.2f}'
                        },
                        data: dataApi3[1],
                    }, {
                        type: 'spline',
                        name: 'เวลาปกติ+เวลาโอที',
                        color: '#F45B5B',
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[1],
                            fillColor: 'white'
                        },
                        data: dataApi3[3],
                    }, {
                        type: 'spline',
                        name: 'เวลาปกติ',
                        color: '#7CB5EC',
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[1],
                            fillColor: 'white'
                        },
                        data: dataApi3[2],
                    }]
                });
            }

            this.getHighcharts5 = function () {
                dataApi2_2 = [[], [], []];
                var d1 = _.where(getDataApi2, { 'outputDate': sendDataSet2[0] });
                d1[0].outputCustomer = _.sortBy(d1[0].outputCustomer, 'confirmQty').reverse();
                dataApi2_2[0] = _.pluck(d1[0].outputCustomer, 'cust');
                dataApi2_2[1] = _.pluck(d1[0].outputCustomer, 'confirmQty');
                var sum = _.reduce(_.pluck(d1[0].outputCustomer, 'confirmQty'), function (memo, num) { return memo + num; }, 0);
                var s = [];
                for (var i = 0; i < d1[0].outputCustomer.length; i++) {
                    s[i] = {
                        'name': d1[0].outputCustomer[i].cust,
                        'y': returnNumber(returnNumber(d1[0].outputCustomer[i].confirmQty / sum * 100, 1), 3),
                    }
                }
                dataApi2_2[2] = s;
                self.highcharts5();
            }

            this.highcharts5 = function () {
                Highcharts.chart('container5', {
                    title: {
                        text: sendDataSet2[0],
                    },
                    xAxis: {
                        categories: dataApi2_2[0],
                    },
                    credits: {
                        enabled: false
                    },
                    exporting: {
                        enabled: true,
                        buttons: [{
                            text: 'Back',
                            onclick: function () {
                                self.showDiv1 = true;
                                setTimeout(function () { $scope.$apply(); }, 10);
                            },
                            theme: {
                                'stroke-width': 1,
                                stroke: 'silver',
                                r: 0,
                                states: {
                                    select: {
                                        stroke: '#039',
                                        fill: '#a4edba'
                                    }
                                }
                            }
                        }]
                    },
                    tooltip: {
                        formatter: function () {
                            var r = ''
                            if (this.x) {
                                r = '<b>' + this.key + '</b> : ' + returnNumber(this.y, 7) + ' จำนวน';
                            } else {
                                r = '<b>' + this.key + '</b> : ' + returnNumber(this.y, 7) + ' %';
                            }
                            return r;
                        }
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 0)
                                if (this.value >= 1000) {
                                    r = returnNumber(this.value / 1000, 7) + 'k'
                                }
                                if (this.value >= 1000000) {
                                    r = returnNumber(this.value / 1000000, 7) + 'm'
                                }
                                return r;
                            }
                        }
                    },
                    series: [
                        {
                            type: 'column',
                            name: 'Confirm',
                            showInLegend: false,
                            colorByPoint: true,
                            data: dataApi2_2[1],
                            dataLabels: {
                                enabled: true
                            }
                        }, {
                            type: 'pie',
                            name: '%',
                            data: dataApi2_2[2],
                            center: ['90%', 50],
                            size: 100,
                            showInLegend: false,
                            dataLabels: {
                                enabled: false
                            },
                        }
                    ]
                });
            }

            self.getDataApi1();
            self.getDataApi2();
            self.getDataApi3();
        }]);