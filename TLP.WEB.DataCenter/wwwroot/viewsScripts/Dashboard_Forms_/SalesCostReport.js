//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var dataAll = [];

            var table1 = $("#table1").DataTable({
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Sales Cost Report',
                        "exportOptions": {
                            "columns": [0, 2, 3, 5, 6, 8, 9, 11, 12, 14, 15, 17, 18, 20, 21, 23, 24, 26, 27, 29, 30, 32, 33, 35, 36]
                        },
                    }
                ],
                "columnDefs": [
                    { 'targets': [0], 'width': "100", },
                    { 'targets': [1], 'width': "50", },
                    { 'targets': [2], 'width': "100", },
                    { 'targets': [3], 'width': "100", },
                    { 'targets': [4], 'width': "50", },
                    { 'targets': [5], 'width': "100", },
                    { 'targets': [6], 'width': "100", },
                    { 'targets': [7], 'width': "50", },
                    { 'targets': [8], 'width': "100", },
                    { 'targets': [9], 'width': "100", },
                    { 'targets': [10], 'width': "50", },
                    { 'targets': [11], 'width': "100", },
                    { 'targets': [12], 'width': "100", },
                    { 'targets': [13], 'width': "50", },
                    { 'targets': [14], 'width': "100", },
                    { 'targets': [15], 'width': "100", },
                    { 'targets': [16], 'width': "50", },
                    { 'targets': [17], 'width': "100", },
                    { 'targets': [18], 'width': "100", },
                    { 'targets': [19], 'width': "50", },
                    { 'targets': [20], 'width': "100", },
                    { 'targets': [21], 'width': "100", },
                    { 'targets': [22], 'width': "50", },
                    { 'targets': [23], 'width': "100", },
                    { 'targets': [24], 'width': "100", },
                    { 'targets': [25], 'width': "50", },
                    { 'targets': [26], 'width': "100", },
                    { 'targets': [27], 'width': "100", },
                    { 'targets': [28], 'width': "50", },
                    { 'targets': [29], 'width': "100", },
                    { 'targets': [30], 'width': "100", },
                    { 'targets': [31], 'width': "50", },
                    { 'targets': [32], 'width': "100", },
                    { 'targets': [33], 'width': "100", },
                    { 'targets': [34], 'width': "50", },
                    { 'targets': [35], 'width': "100", },
                    { 'targets': [36], 'width': "100", },
                ],
                "fnDrawCallback": function () {
                    $('[data-toggle="popover"]').popover();
                },
                "ordering": false,
                "pageLength": -1,
                "scrollX": true,
                "scrollY": '500px',
                "scrollCollapse": true,
                "dom": "<'row'<'mb-1 ml-2'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            var highcharts1 = {
                'text': [],
                'data': [],
                'dataNetAmount': {},
                'dataCleared': {},
            }

            var highcharts2 = {
                'text': [],
                'data': [],
            }

            var dataTableList1 = {
                'text': [],
                'dataMNet1': [], 'dataMCost1': [],
                'dataMNet2': [], 'dataMCost2': [],
                'dataMNet3': [], 'dataMCost3': [],
                'dataMNet4': [], 'dataMCost4': [],
                'dataMNet5': [], 'dataMCost5': [],
                'dataMNet6': [], 'dataMCost6': [],
                'dataMNet7': [], 'dataMCost7': [],
                'dataMNet8': [], 'dataMCost8': [],
                'dataMNet9': [], 'dataMCost9': [],
                'dataMNet10': [], 'dataMCost10': [],
                'dataMNet11': [], 'dataMCost11': [],
                'dataMNet12': [], 'dataMCost12': [],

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
                    url: linkAPI() + '/apiTLP/Dashboard_Costing/SalesCostReport/' + self.optionYear.select.value,
                }).then(function successCallback(response) {
                    dataAll = response.data;
                    self.getDataHighcharts1();
                    self.getDataHighcharts2();
                    self.getDataTable1();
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
                    'dataNetAmount': {},
                    'dataCleared': {
                        'January': {
                            name: 'Cleared',
                            pointPadding: 0.3,
                            pointPlacement: 0.2,
                            color: 'rgba(126,86,134,.9)',
                            data: []
                        },
                        'February': {
                            name: 'Cleared',
                            pointPadding: 0.3,
                            pointPlacement: 0.2,
                            color: 'rgba(126,86,134,.9)',
                            data: []
                        },
                        'March': {
                            name: 'Cleared',
                            pointPadding: 0.3,
                            pointPlacement: 0.2,
                            color: 'rgba(126,86,134,.9)',
                            data: []
                        },
                        'April': {
                            name: 'Cleared',
                            pointPadding: 0.3,
                            pointPlacement: 0.2,
                            color: 'rgba(126,86,134,.9)',
                            data: []
                        },
                        'May': {
                            name: 'Cleared',
                            pointPadding: 0.3,
                            pointPlacement: 0.2,
                            color: 'rgba(126,86,134,.9)',
                            data: []
                        },
                        'June': {
                            name: 'Cleared',
                            pointPadding: 0.3,
                            pointPlacement: 0.2,
                            color: 'rgba(126,86,134,.9)',
                            data: []
                        },
                        'July': {
                            name: 'Cleared',
                            pointPadding: 0.3,
                            pointPlacement: 0.2,
                            color: 'rgba(126,86,134,.9)',
                            data: []
                        },
                        'August': {
                            name: 'Cleared',
                            pointPadding: 0.3,
                            pointPlacement: 0.2,
                            color: 'rgba(126,86,134,.9)',
                            data: []
                        },
                        'September': {
                            name: 'Cleared',
                            pointPadding: 0.3,
                            pointPlacement: 0.2,
                            color: 'rgba(126,86,134,.9)',
                            data: []
                        },
                        'October': {
                            name: 'Cleared',
                            pointPadding: 0.3,
                            pointPlacement: 0.2,
                            color: 'rgba(126,86,134,.9)',
                            data: []
                        },
                        'November': {
                            name: 'Cleared',
                            pointPadding: 0.3,
                            pointPlacement: 0.2,
                            color: 'rgba(126,86,134,.9)',
                            data: []
                        },
                        'December': {
                            name: 'Cleared',
                            pointPadding: 0.3,
                            pointPlacement: 0.2,
                            color: 'rgba(126,86,134,.9)',
                            data: []
                        },
                    },
                }

                highcharts1.text = _.pluck(dataAll.invoicePeriod, 'calendarYearMonth_Text');

                var data3 = []
                var month = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August ', 'September', 'October', 'November', 'December']
                var y = _.pluck(dataAll.invoicePeriod, 'sumCost');

                for (var i = 0; i < 12; i++) {
                    var d = {
                        name: month[i],
                        y: y[i],
                        drilldown: true
                    }
                    data3[i] = d
                }

                highcharts1.data = [{
                    type: 'area',
                    name: 'Plan Budget',
                    color: 'rgba(254, 243, 230,1)',
                    data: _.pluck(dataAll.invoicePeriod, 'planBudget'),
                }, {
                    type: 'column',
                    name: 'Sum Net Amount',
                    color: 'rgba(165,170,217,1)',
                    data: _.pluck(dataAll.invoicePeriod, 'sumNetAmount'),
                    pointPadding: 0.3,
                    pointPlacement: -0.2,
                    dataLabels: {
                        enabled: true,
                    }
                }, {
                    type: 'column',
                    name: 'Sum Cleared',
                    color: 'rgba(126,86,134,.9)',
                    data: _.pluck(dataAll.invoicePeriod, 'sumCleared'),
                    pointPadding: 0.4,
                    pointPlacement: -0.2,
                }, {
                    type: 'column',
                    name: 'Sum Cost',
                    color: 'rgba(144,237,125,.9)',
                    data: data3,
                    pointPadding: 0.3,
                    pointPlacement: 0.2,
                    dataLabels: {
                        enabled: true,
                    }
                }]

                highcharts1.dataNetAmount = {
                    'January': {
                        type: 'column',
                        name: 'Net Amount',
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                        color: 'rgba(165,170,217,1)',
                        data: self.getDataHighcharts1DrilldownNetAmount(0),
                    },
                    'February': {
                        type: 'column',
                        name: 'Net Amount',
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                        color: 'rgba(165,170,217,1)',
                        data: self.getDataHighcharts1DrilldownNetAmount(1),
                    },
                    'March': {
                        type: 'column',
                        name: 'Net Amount',
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                        color: 'rgba(165,170,217,1)',
                        data: self.getDataHighcharts1DrilldownNetAmount(2),
                    },
                    'April': {
                        type: 'column',
                        name: 'Net Amount',
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                        color: 'rgba(165,170,217,1)',
                        data: self.getDataHighcharts1DrilldownNetAmount(3),
                    },
                    'May': {
                        type: 'column',
                        name: 'Net Amount',
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                        color: 'rgba(165,170,217,1)',
                        data: self.getDataHighcharts1DrilldownNetAmount(4),
                    },
                    'June': {
                        type: 'column',
                        name: 'Net Amount',
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                        color: 'rgba(165,170,217,1)',
                        data: self.getDataHighcharts1DrilldownNetAmount(5),
                    },
                    'July': {
                        type: 'column',
                        name: 'Net Amount',
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                        color: 'rgba(165,170,217,1)',
                        data: self.getDataHighcharts1DrilldownNetAmount(6),
                    },
                    'August': {
                        type: 'column',
                        name: 'Net Amount',
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                        color: 'rgba(165,170,217,1)',
                        data: self.getDataHighcharts1DrilldownNetAmount(7),
                    },
                    'September': {
                        type: 'column',
                        name: 'Net Amount',
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                        color: 'rgba(165,170,217,1)',
                        data: self.getDataHighcharts1DrilldownNetAmount(8),
                    },
                    'October': {
                        type: 'column',
                        name: 'Net Amount',
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                        color: 'rgba(165,170,217,1)',
                        data: self.getDataHighcharts1DrilldownNetAmount(9),
                    },
                    'November': {
                        type: 'column',
                        name: 'Net Amount',
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                        color: 'rgba(165,170,217,1)',
                        data: self.getDataHighcharts1DrilldownNetAmount(10),
                    },
                    'December': {
                        type: 'column',
                        name: 'Net Amount',
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                        color: 'rgba(165,170,217,1)',
                        data: self.getDataHighcharts1DrilldownNetAmount(11),
                    },
                }

                highcharts1.dataCleared = {
                    'January': {
                        type: 'column',
                        name: 'Cost',
                        pointPadding: 0.3,
                        pointPlacement: 0.2,
                        color: 'rgba(144,237,125,.9)',
                        data: self.getDataHighcharts1DrilldownCleared(0),
                    },
                    'February': {
                        type: 'column',
                        name: 'Cost',
                        pointPadding: 0.3,
                        pointPlacement: 0.2,
                        color: 'rgba(144,237,125,.9)',
                        data: self.getDataHighcharts1DrilldownCleared(1),
                    },
                    'March': {
                        type: 'column',
                        name: 'Cost',
                        pointPadding: 0.3,
                        pointPlacement: 0.2,
                        color: 'rgba(144,237,125,.9)',
                        data: self.getDataHighcharts1DrilldownCleared(2),
                    },
                    'April': {
                        type: 'column',
                        name: 'Cost',
                        pointPadding: 0.3,
                        pointPlacement: 0.2,
                        color: 'rgba(144,237,125,.9)',
                        data: self.getDataHighcharts1DrilldownCleared(3),
                    },
                    'May': {
                        type: 'column',
                        name: 'Cost',
                        pointPadding: 0.3,
                        pointPlacement: 0.2,
                        color: 'rgba(144,237,125,.9)',
                        data: self.getDataHighcharts1DrilldownCleared(4),
                    },
                    'June': {
                        type: 'column',
                        name: 'Cost',
                        pointPadding: 0.3,
                        pointPlacement: 0.2,
                        color: 'rgba(144,237,125,.9)',
                        data: self.getDataHighcharts1DrilldownCleared(5),
                    },
                    'July': {
                        type: 'column',
                        name: 'Cost',
                        pointPadding: 0.3,
                        pointPlacement: 0.2,
                        color: 'rgba(144,237,125,.9)',
                        data: self.getDataHighcharts1DrilldownCleared(6),
                    },
                    'August': {
                        type: 'column',
                        name: 'Cost',
                        pointPadding: 0.3,
                        pointPlacement: 0.2,
                        color: 'rgba(144,237,125,.9)',
                        data: self.getDataHighcharts1DrilldownCleared(7),
                    },
                    'September': {
                        type: 'column',
                        name: 'Cost',
                        pointPadding: 0.3,
                        pointPlacement: 0.2,
                        color: 'rgba(144,237,125,.9)',
                        data: self.getDataHighcharts1DrilldownCleared(8),
                    },
                    'October': {
                        type: 'column',
                        name: 'Cost',
                        pointPadding: 0.3,
                        pointPlacement: 0.2,
                        color: 'rgba(144,237,125,.9)',
                        data: self.getDataHighcharts1DrilldownCleared(9),
                    },
                    'November': {
                        type: 'column',
                        name: 'Cost',
                        pointPadding: 0.3,
                        pointPlacement: 0.2,
                        color: 'rgba(144,237,125,.9)',
                        data: self.getDataHighcharts1DrilldownCleared(10),
                    },
                    'December': {
                        type: 'column',
                        name: 'Cost',
                        pointPadding: 0.3,
                        pointPlacement: 0.2,
                        color: 'rgba(144,237,125,.9)',
                        data: self.getDataHighcharts1DrilldownCleared(11),
                    },
                }

                self.highcharts1();
            }

            this.getDataHighcharts2 = function () {
                highcharts2 = {
                    'text': [],
                    'data': [],
                }

                highcharts2.text = ["Plan"];

                highcharts2.data = [
                    {
                        name: 'Plan Budget',
                        color: 'rgba(254, 162, 52,1)',
                        data: [dataAll.invoiceVsPlan.planBudget],
                        pointPadding: 0.3,
                        pointPlacement: -0.3,
                        dataLabels: {
                            enabled: true,
                        }
                    }, {
                        name: 'Sum Net Amount',
                        color: 'rgba(165,170,217,1)',
                        data: [dataAll.invoiceVsPlan.sumNetAmount],
                        pointPadding: 0.3,
                        pointPlacement: 0,
                        dataLabels: {
                            enabled: true,
                        }
                    }, {
                        name: 'Sum Cleared',
                        color: 'rgba(126,86,134,.9)',
                        data: [dataAll.invoiceVsPlan.sumCleared],
                        pointPadding: 0.4,
                        pointPlacement: 0,
                        dataLabels: {
                            enabled: true,
                        }
                    }, {
                        name: 'Sum Cost',
                        color: 'rgba(144,237,125,.9)',
                        data: [dataAll.invoiceVsPlan.sumCost],
                        pointPadding: 0.3,
                        pointPlacement: 0.3,
                        dataLabels: {
                            enabled: true,
                        }
                    }];

                self.highcharts2();
            }

            this.highcharts1 = function () {
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    }
                });
                Highcharts.chart('container1', {
                    chart: {
                        events: {
                            drilldown: function (e) {
                                if (!e.seriesOptions) {
                                    var chart = this,
                                        NetAmount = highcharts1.dataNetAmount,
                                        Cleared = highcharts1.dataCleared,
                                        series1 = NetAmount[e.point.name];
                                    series2 = Cleared[e.point.name];
                                    chart.addSingleSeriesAsDrilldown(e.point, series1);
                                    chart.addSingleSeriesAsDrilldown(e.point, series2);

                                    chart.applyDrilldown();
                                }
                            },
                        }
                    },
                    title: {
                        text: 'ต้นทุนยอดขาย'
                    },
                    xAxis: {
                        type: 'category'
                    },
                    yAxis: {
                        title: {
                            text: null
                        }
                    },
                    plotOptions: {
                        series: {
                            borderWidth: 0,
                            dataLabels: {
                                enabled: true
                            }
                        },
                        column: {
                            grouping: false,
                            shadow: false,
                            borderWidth: 0
                        }
                    },
                    legend: {
                        enabled: true,
                        shadow: false
                    },
                    tooltip: {
                        shared: true,
                        headerFormat: '<span style="font-size:11px">{point.name}</span><br>',
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    series: highcharts1.data,
                });
            }

            this.highcharts2 = function () {
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    }
                });
                Highcharts.chart('container2', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: 'รวมต้นทุนยอดขาย'
                    },
                    xAxis: {
                        categories: highcharts2.text,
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
                    series: highcharts2.data,
                });
            }

            this.getDataTable1 = function () {
                dataTableList1
                self.dataTable1();
            }

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataAll.custInvoice.length; i++) {
                    var col = [];
                    col[0] = dataAll.custInvoice[i].account
                    col[1] = self.returnDataTable1(dataAll.invoicePeriod, 0, 0, dataAll.custInvoice[i].account);
                    col[2] = self.returnDataTable1(dataAll.invoicePeriod, 0, 1, dataAll.custInvoice[i].account);
                    col[3] = self.returnDataTable1(dataAll.invoicePeriod, 0, 2, dataAll.custInvoice[i].account);
                    col[4] = self.returnDataTable1(dataAll.invoicePeriod, 1, 0, dataAll.custInvoice[i].account);
                    col[5] = self.returnDataTable1(dataAll.invoicePeriod, 1, 1, dataAll.custInvoice[i].account);
                    col[6] = self.returnDataTable1(dataAll.invoicePeriod, 1, 2, dataAll.custInvoice[i].account);
                    col[7] = self.returnDataTable1(dataAll.invoicePeriod, 2, 0, dataAll.custInvoice[i].account);
                    col[8] = self.returnDataTable1(dataAll.invoicePeriod, 2, 1, dataAll.custInvoice[i].account);
                    col[9] = self.returnDataTable1(dataAll.invoicePeriod, 2, 2, dataAll.custInvoice[i].account);
                    col[10] = self.returnDataTable1(dataAll.invoicePeriod, 3, 0, dataAll.custInvoice[i].account);
                    col[11] = self.returnDataTable1(dataAll.invoicePeriod, 3, 1, dataAll.custInvoice[i].account);
                    col[12] = self.returnDataTable1(dataAll.invoicePeriod, 3, 2, dataAll.custInvoice[i].account);
                    col[13] = self.returnDataTable1(dataAll.invoicePeriod, 4, 0, dataAll.custInvoice[i].account);
                    col[14] = self.returnDataTable1(dataAll.invoicePeriod, 4, 1, dataAll.custInvoice[i].account);
                    col[15] = self.returnDataTable1(dataAll.invoicePeriod, 4, 2, dataAll.custInvoice[i].account);
                    col[16] = self.returnDataTable1(dataAll.invoicePeriod, 5, 0, dataAll.custInvoice[i].account);
                    col[17] = self.returnDataTable1(dataAll.invoicePeriod, 5, 1, dataAll.custInvoice[i].account);
                    col[18] = self.returnDataTable1(dataAll.invoicePeriod, 5, 2, dataAll.custInvoice[i].account);
                    col[19] = self.returnDataTable1(dataAll.invoicePeriod, 6, 0, dataAll.custInvoice[i].account);
                    col[20] = self.returnDataTable1(dataAll.invoicePeriod, 6, 1, dataAll.custInvoice[i].account);
                    col[21] = self.returnDataTable1(dataAll.invoicePeriod, 6, 2, dataAll.custInvoice[i].account);
                    col[22] = self.returnDataTable1(dataAll.invoicePeriod, 7, 0, dataAll.custInvoice[i].account);
                    col[23] = self.returnDataTable1(dataAll.invoicePeriod, 7, 1, dataAll.custInvoice[i].account);
                    col[24] = self.returnDataTable1(dataAll.invoicePeriod, 7, 2, dataAll.custInvoice[i].account);
                    col[25] = self.returnDataTable1(dataAll.invoicePeriod, 8, 0, dataAll.custInvoice[i].account);
                    col[26] = self.returnDataTable1(dataAll.invoicePeriod, 8, 1, dataAll.custInvoice[i].account);
                    col[27] = self.returnDataTable1(dataAll.invoicePeriod, 8, 2, dataAll.custInvoice[i].account);
                    col[28] = self.returnDataTable1(dataAll.invoicePeriod, 9, 0, dataAll.custInvoice[i].account);
                    col[29] = self.returnDataTable1(dataAll.invoicePeriod, 9, 1, dataAll.custInvoice[i].account);
                    col[30] = self.returnDataTable1(dataAll.invoicePeriod, 9, 2, dataAll.custInvoice[i].account);
                    col[31] = self.returnDataTable1(dataAll.invoicePeriod, 10, 0, dataAll.custInvoice[i].account);
                    col[32] = self.returnDataTable1(dataAll.invoicePeriod, 10, 1, dataAll.custInvoice[i].account);
                    col[33] = self.returnDataTable1(dataAll.invoicePeriod, 10, 2, dataAll.custInvoice[i].account);
                    col[34] = self.returnDataTable1(dataAll.invoicePeriod, 11, 0, dataAll.custInvoice[i].account);
                    col[35] = self.returnDataTable1(dataAll.invoicePeriod, 11, 1, dataAll.custInvoice[i].account);
                    col[36] = self.returnDataTable1(dataAll.invoicePeriod, 11, 2, dataAll.custInvoice[i].account);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.getDataHighcharts1DrilldownNetAmount = function (n) {
                var r = [];
                for (var i = 0; i < dataAll.custInvoice.length; i++) {
                    var d = []
                    d[0] = dataAll.custInvoice[i].account;
                    var dataList = _.where(dataAll.invoicePeriod[n].periodDetail, { account: d[0] });
                    d[1] = dataList[0].sumNetAmount;
                    r[i] = d;
                }
                return r;
            }

            this.getDataHighcharts1DrilldownCleared = function (n) {
                var r = [];
                for (var i = 0; i < dataAll.custInvoice.length; i++) {
                    var d = []
                    d[0] = dataAll.custInvoice[i].account;
                    var dataList = _.where(dataAll.invoicePeriod[n].periodDetail, { account: d[0] });
                    d[1] = dataList[0].sumCost;
                    r[i] = d;
                }
                return r;
            }

            this.returnDataTable1 = function (data, index, col, cus) {
                var r = '';
                switch (col) {
                    case 0:
                        var d = _.where(data[index].periodDetail, { account: cus });
                        if (d[0].sumNetAmount > d[0].sumCost) {
                            var i = d[0].sumNetAmount - d[0].sumCost;
                            r = '<i class="fas fa-arrow-alt-circle-up text-success" data-toggle="popover" data-content="' + returnNumber(i, 1) + '" data-trigger="hover"></i>';
                        } else if (d[0].sumNetAmount < d[0].sumCost) {
                            var i = d[0].sumNetAmount - d[0].sumCost;
                            r = '<i class="fas fa-arrow-alt-circle-down text-danger" data-toggle="popover" data-content="' + returnNumber(i, 1) + '" data-trigger="hover"></i>';
                        } else {
                            r = '<i class="fas fa-minus-circle" data-toggle="popover" data-content="0" data-trigger="hover"></i>';
                        }

                        break;
                    case 1:
                        var d = _.where(data[index].periodDetail, { account: cus });
                        r = returnNumber(d[0].sumNetAmount, 7);
                        break;
                    case 2:
                        var d = _.where(data[index].periodDetail, { account: cus });
                        r = returnNumber(d[0].sumCost, 7);
                        break;
                }
                return r;
            }

            self.getYear();

            document.getElementById("divLoading").style.display = "none";
        }]);