//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {

            
            Highcharts.setOptions({
                lang: {
                    thousandsSep: ','
                }
            });

            var self = this;
            var getDataApi1 = [];
            var getDataApi2 = [];
            var getDataApi3 = [];
            var getDataApi4 = [];
            var passGetDataApi1 = false;
            var passGetDataApi2 = false;
            var passGetDataApi3 = true;
            var passGetDataApi4 = false;
            var sendDataSet1 = [''];//string = '', number = null,[] = array
            var sendDataSet2 = [''];//string = '', number = null,[] = array
            var dataApi1_1 = [[], []];//string = '', number = null,[] = array
            var dataApi1_2 = [];//string = '', number = null,[] = array
            var dataApi2 = [[], [], [], []];//string = '', number = null,[] = array
            var dataApi3_1 = [[], [], [], []];//string = '', number = null,[] = array
            var dataApi3_2 = [[], [], []];//string = '', number = null,[] = array
            var startDate = new Date();
            startDate = returnDate(startDate.setDate(startDate.getDate() - 9), 0);
            var endDate = new Date();
            endDate = returnDate(endDate.setDate(endDate.getDate() + 1), 0);
            startDate = startDate.toString().replace('/', '%2F').replace('/', '%2F');
            endDate = endDate.toString().replace('/', '%2F').replace('/', '%2F');

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" />');
                    $('input.search', this).on('keyup change clear', function () {
                        if (table1.column(i).search() !== this.value) {
                            table1
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
            });

            var table1 = $("#table1").DataTable({
                "ordering": false,
                "orderCellsTop": true,
                "pageLength": 10,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.dataDivShow1 = ['', '', '', '', ''];

            this.getDataApiAll = function () {
                if (passGetDataApi1 && passGetDataApi2 && passGetDataApi3 && passGetDataApi4) {
                    self.dataDivShow1 = ['', '', '', '', ''];
                    passGetDataApi1 = false;
                    passGetDataApi2 = false;
                    passGetDataApi3 = true;
                    passGetDataApi4 = false;
                    startDate = new Date();
                    startDate = returnDate(startDate.setDate(startDate.getDate() - 9), 0);
                    endDate = new Date();
                    endDate = returnDate(endDate.setDate(endDate.getDate() + 1), 0);
                    startDate = startDate.toString().replace('/', '%2F').replace('/', '%2F');
                    endDate = endDate.toString().replace('/', '%2F').replace('/', '%2F');
                    self.highcharts1_1();
                    self.dataTable1_1();
                    self.getHighcharts2();
                    self.divShow1();
                    self.getHighcharts3_1();
                    self.dataDivShow1[4] = returnDate(new Date(), 4);
                    document.getElementById("divLoading").style.display = "none";
                    setTimeout(function () {
                        self.getDataApi1();
                        self.getDataApi2();
                        //self.getDataApi3();
                        self.getDataApi4();
                    }, (5 * 60) * 1000);
                }
            }

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionCrimpingPlan',
                }).then(function successCallback(response) {
                    getDataApi1 = [];
                    getDataApi1 = response.data;
                    getDataApi1.planDetail = _.sortBy(response.data.planDetail, function (d) {
                        var b = d.yearMonth.split('.');
                        var t = parseInt(b[1] + b[0])
                        return t;
                    });
                    passGetDataApi1 = true;
                    self.getDataApiAll();
                }, function (response) {
                    console.log(response);
                    setTimeout(function () {
                        self.getDataApi1();
                    }, (30 * 1000));
                });
            }

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionConfirmReport_ViewCust/ALL/SM/' + startDate + '/' + endDate,
                }).then(function successCallback(response) {
                    getDataApi2 = [];
                    getDataApi2 = response.data.reverse();
                    passGetDataApi2 = true;
                    self.getDataApiAll();
                }, function (response) {
                    console.log(response);
                    setTimeout(function () {
                        self.getDataApi2();
                    }, (30 * 1000));
                });
            }

            this.getDataApi3 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPIMobile() + '/MachineData/MachineCurrentEvent',
                }).then(function successCallback(response) {
                    getDataApi3 = [];
                    getDataApi3 = response.data;
                    passGetDataApi3 = true;
                    self.getDataApiAll();
                }, function (response) {
                    console.log(response);
                    setTimeout(function () {
                        //self.getDataApi3();
                    }, (30 * 1000));
                });
            }

            this.getDataApi4 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionConfirmReport_ViewWorkTime_10Days?ProductCat=SM',
                }).then(function successCallback(response) {
                    getDataApi4 = [];
                    getDataApi4 = response.data.reverse();
                    passGetDataApi4 = true;
                    self.getDataApiAll();
                }, function (response) {
                    console.log(response);
                    setTimeout(function () {
                        self.getDataApi4();
                    }, (30 * 1000));
                });
            }

            this.highcharts1_1 = function () {
                Highcharts.chart('container1', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: 'Actual Daily & Remain Total',
                        style: { "font-size": "170%" }
                    },
                    xAxis: {
                        categories: ['แผนการผลิต'],
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 7)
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
                                        if (this.series.name == 'ยังไม่ถึงแผนประเมิน') {
                                            sendDataSet1[0] = 2;
                                        }
                                        if (this.series.name == 'Total' || this.series.name == 'Actual') {
                                            sendDataSet1[0] = 1;
                                        }
                                        if (this.series.name == 'ยอดงานค้างก่อนหน้า') {
                                            sendDataSet1[0] = 0;
                                        }
                                        self.getHighcharts1DataTable1_2();
                                    }
                                }
                            }
                        }
                    },
                    series: [
                        {
                            name: 'ยังไม่ถึงแผนประเมิน',
                            data: [getDataApi1.greaterPlan],
                            pointPadding: 0.3,
                            pointPlacement: -0.3,
                            cursor: 'pointer',
                            color: '#7CB5EC',
                            dataLabels: {
                                enabled: true
                            }
                        }, {
                            name: 'Total',
                            color: '#A5AAD9',
                            data: [getDataApi1.inPlan_PlanedQty],
                            pointPadding: 0.3,
                            pointPlacement: 0,
                            cursor: 'pointer',
                            dataLabels: {
                                enabled: true
                            }
                        }, {
                            name: 'Actual',
                            color: '#7E5686',
                            data: [getDataApi1.inPlan_FullfillQty],
                            pointPadding: 0.4,
                            pointPlacement: 0,
                            cursor: 'pointer',
                            dataLabels: {
                                enabled: true
                            }
                        }, {
                            name: 'ยอดงานค้างก่อนหน้า',
                            color: '#BA3C3D',
                            data: [getDataApi1.lessPlan],
                            pointPadding: 0.3,
                            pointPlacement: 0.3,
                            cursor: 'pointer',
                            dataLabels: {
                                enabled: true
                            }
                        }
                    ]
                });
            }

            this.dataTable1_1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < getDataApi1.planDetail.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable1(getDataApi1.planDetail[i], i, 0);
                    col[1] = getDataApi1.planDetail[i].yearMonth;
                    col[2] = self.returnDataTable1(getDataApi1.planDetail[i].requiredDate, i, 2);
                    col[3] = self.returnDataTable1(getDataApi1.planDetail[i], i, 3);
                    col[4] = returnNumber(getDataApi1.planDetail[i].planedQty, 7);
                    col[5] = returnNumber(getDataApi1.planDetail[i].fullfillQty, 7);
                    col[6] = returnNumber(getDataApi1.planDetail[i].openQty, 7);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.getHighcharts1DataTable1_2 = function () {
                dataApi1_1 = [[], []];
                dataApi1_2 = []
                var data1 = _.where(getDataApi1.planDetail, { 'duePlan': sendDataSet1[0] })
                var data2 = _.union(_.pluck(data1, 'yearMonth'));

                for (var i = 0; i < data2.length; i++) {
                    dataApi1_1[0][i] = data2[i];
                    dataApi1_1[1][i] = _.reduce(_.pluck(_.where(data1, { 'yearMonth': data2[i] }), 'openQty'), function (memo, num) { return memo + num; }, 0);

                    var data3 = _.where(data1, { 'yearMonth': data2[i], 'spec': true })
                    if (data3.length != 0) {
                        var r = {
                            'duePlan': sendDataSet1[0],
                            'yearMonth': data2[i],
                            'requiredDate': data3[0].requiredDate,
                            'spec': true,
                            'planedQty': _.reduce(_.pluck(data3, 'planedQty'), function (memo, num) { return memo + num; }, 0),
                            'fullfillQty': _.reduce(_.pluck(data3, 'fullfillQty'), function (memo, num) { return memo + num; }, 0),
                            'openQty': _.reduce(_.pluck(data3, 'openQty'), function (memo, num) { return memo + num; }, 0),
                        }
                        dataApi1_2[dataApi1_2.length] = r
                    }
                    data3 = _.where(data1, { 'yearMonth': data2[i], 'spec': false })
                    if (data3.length != 0) {
                        r = {
                            'duePlan': sendDataSet1[0],
                            'yearMonth': data2[i],
                            'requiredDate': data3[0].requiredDate,
                            'spec': false,
                            'planedQty': _.reduce(_.pluck(data3, 'planedQty'), function (memo, num) { return memo + num; }, 0),
                            'fullfillQty': _.reduce(_.pluck(data3, 'fullfillQty'), function (memo, num) { return memo + num; }, 0),
                            'openQty': _.reduce(_.pluck(data3, 'openQty'), function (memo, num) { return memo + num; }, 0),
                        }
                        dataApi1_2[dataApi1_2.length] = r
                    }
                }
                self.highcharts1_2();
                self.dataTable1_2();
            }

            this.highcharts1_2 = function () {
                Highcharts.chart('container1', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: 'Actual Daily & Remain Total',
                        style: { "font-size": "170%" }
                    },
                    xAxis: {
                        categories: dataApi1_1[0],
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 7)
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
                    credits: {
                        enabled: false
                    },
                    legend: {
                        shadow: false
                    },
                    exporting: {
                        enabled: true,
                        buttons: [{
                            text: 'Back',
                            onclick: function () {
                                self.highcharts1_1();
                                self.dataTable1_1();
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
                    series: [
                        {
                            type: 'column',
                            name: 'Confirm',
                            showInLegend: false,
                            colorByPoint: true,
                            data: dataApi1_1[1],
                            dataLabels: {
                                enabled: true
                            }
                        }
                    ]
                });
            }

            this.dataTable1_2 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataApi1_2.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable1(dataApi1_2[i], i, 0);
                    col[1] = dataApi1_2[i].yearMonth;
                    col[2] = self.returnDataTable1(dataApi1_2[i].requiredDate, i, 2);
                    col[3] = self.returnDataTable1(dataApi1_2[i], i, 3);
                    col[4] = returnNumber(dataApi1_2[i].planedQty, 7);
                    col[5] = returnNumber(dataApi1_2[i].fullfillQty, 7);
                    col[6] = returnNumber(dataApi1_2[i].openQty, 7);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.getHighcharts2 = function () {
                dataApi2 = [[], [], [], []];//string = '', number = null,[] = array
                dataApi2[0] = _.pluck(getDataApi2, 'outputDate');
                dataApi2[1] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
                dataApi2[2] = _.pluck(getDataApi2, 'outputQty');
                dataApi2[3] = [300000, 300000, 300000, 300000, 300000, 300000, 300000, 300000, 300000, 300000]
                self.highcharts2();
            }

            this.highcharts2 = function () {
                Highcharts.chart('container2', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: 'Actual Reprot 10 Day',
                        style: { "font-size": "170%" }
                    },
                    xAxis: {
                        categories: dataApi2[0],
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
                                            self.getHighcharts3_2();
                                        }
                                    }
                                }
                            }
                        }
                    },
                    series: [
                        {
                            name: 'Plan',
                            color: 'rgba(165,170,217, 1)',
                            data: dataApi2[1],
                            pointPadding: 0,
                            pointPlacement: 0
                        }, {
                            name: 'Circuit',
                            color: 'rgba(126,86,134, 1)',
                            data: dataApi2[2],
                            cursor: 'pointer',
                            pointPadding: 0.2,
                            pointPlacement: 0,
                            dataLabels: {
                                enabled: true
                            }
                        }, {
                            type: 'spline',
                            name: 'Target',
                            data: dataApi2[3],
                            color: '#FF0000',
                            marker: {
                                lineWidth: 3,
                                lineColor: Highcharts.getOptions().colors[3],
                                fillColor: 'white'
                            }
                        }]
                });
            }

            this.getHighcharts3_1 = function () {
                dataApi3_1 = [[], [], [], []];
                dataApi3_1[0] = _.pluck(getDataApi4, 'outputDate');
                for (var i = 0; i < dataApi3_1[0].length; i++) {
                    dataApi3_1[1][i] = getDataApi4[i].summarizeByDate.duration_Confirm;
                    dataApi3_1[2][i] = getDataApi4[i].summarizeByDate.overtime + getDataApi4[i].summarizeByDate.normalWorkCal;
                    dataApi3_1[3][i] = getDataApi4[i].summarizeByDate.normalWorkCal;
                }
                self.highcharts3_1();
            }

            this.highcharts3_1 = function () {
                Highcharts.chart('container3', {
                    title: {
                        text: "เวลาการผลิต (ชั่วโมง)"
                    },
                    xAxis: {
                        categories: dataApi3_1[0],
                    },
                    yAxis: [{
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
                    }],
                    legend: {
                        shadow: false
                    },
                    tooltip: {
                        shared: true,
                        valueDecimals: 2,
                    },
                    exporting: {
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
                        color: 'rgba(144, 237, 125,1)',
                        dataLabels: {
                            enabled: true,
                            format: '{point.y:,.2f}'
                        },
                        data: dataApi3_1[1],
                    }, {
                        type: 'spline',
                        name: 'เวลาปกติ+เวลาโอที',
                        color: 'rgba(244, 91, 91,1)',
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[1],
                            fillColor: 'white'
                        },
                        data: dataApi3_1[2],
                    }, {
                        type: 'spline',
                        name: 'เวลาปกติ',
                        color: 'rgba(124, 181, 236,1)',
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[1],
                            fillColor: 'white'
                        },
                        data: dataApi3_1[3],
                    }]
                });
            }

            this.getHighcharts3_2 = function () {
                dataApi3_2 = [[], [], []];
                var data1 = _.where(getDataApi2, { 'outputDate': sendDataSet2[0] });
                var data2 = _.sortBy(data1[0].outputCustomer, 'confirmQty').reverse();
                dataApi3_2[0] = _.pluck(data2, 'cust');
                dataApi3_2[1] = _.pluck(data2, 'confirmQty');

                var sum = _.reduce(dataApi3_2[1], function (memo, num) { return memo + num; }, 0);
                var s = [];
                for (var i = 0; i < data2.length; i++) {
                    s[i] = {
                        'name': data2[i].cust,
                        'y': returnNumber(returnNumber(data2[i].confirmQty / sum * 100, 1), 3),
                    }
                }
                dataApi3_2[2] = s;

                self.highcharts3_2();
            }

            this.highcharts3_2 = function () {
                Highcharts.chart('container3', {
                    title: {
                        text: sendDataSet2[0],
                    },
                    xAxis: {
                        categories: dataApi3_2[0],
                    },
                    yAxis: {
                        title: {
                            text: null
                        }
                    },
                    credits: {
                        enabled: false
                    },
                    exporting: {
                        enabled: true,
                        buttons: [{
                            text: 'Back',
                            onclick: function () {
                                self.getHighcharts3_1();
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
                    series: [
                        {
                            type: 'column',
                            name: 'Confirm',
                            showInLegend: false,
                            colorByPoint: true,
                            data: dataApi3_2[1],
                            dataLabels: {
                                enabled: true
                            }
                        }, {
                            type: 'pie',
                            name: '%',
                            data: dataApi3_2[2],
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

            this.divShow1 = function () {
                self.dataDivShow1[0] = getDataApi3.eventType1_Count;
                self.dataDivShow1[1] = getDataApi3.eventType2_Count;
                self.dataDivShow1[2] = getDataApi3.eventType3_Count;
                self.dataDivShow1[3] = getDataApi3.eventType4_Count;
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.duePlan == 0) {
                            r = '0.ตก Due';
                        } else if (data.duePlan == 1) {
                            r = '1.อยู่ในแผนประเมิน';
                        } else if (data.duePlan == 2) {
                            r = '2.ยังไม่ถึงแผนประเมิน';
                        }
                        break;
                    case 2:
                        r = returnDate(data, 4);
                        break;
                    case 3:
                        if (data.spec == true) {
                            r = 'มี Spec';
                        } else {
                            r = 'ไม่มี Spec (SO)';
                        }
                        break;
                }
                return r;
            }

            self.getDataApi1();
            self.getDataApi2();
            //self.getDataApi3();
            self.getDataApi4();
        }]);