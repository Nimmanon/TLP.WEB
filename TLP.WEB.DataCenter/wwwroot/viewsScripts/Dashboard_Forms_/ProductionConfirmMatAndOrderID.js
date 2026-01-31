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
            var pass = false;
            var dataAll = [];
            var dataSortBy = [];
            var dataHide = ['', '', '', ''];

            var table1 = $("#table1").DataTable({
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.divTable1 = true;
            this.sampText1_1 = false;
            this.sampText1_2 = false;
            this.sampText2_1 = false;
            this.sampText2_2 = false;
            this.show = false;

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickGetDataApi1 = function () {
                self.getDataApi1();
            }

            this.getDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionConfirmMatAndTimeByOrderID/' + document.getElementById('inputOrderID').value + '/' + document.getElementById('group').value,
                }).then(function successCallback(response) {
                    self.show = true;
                    dataAll = response.data;
                    self.getHighcharts1();
                    self.getHighcharts2();
                    self.getHighcharts3();
                    self.getHighcharts4();
                    self.getDataTable1();
                    document.getElementById("divLoading").style.display = "none";
                }, function (response) {
                    console.log(response)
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

            this.getHighcharts1 = function () {
                var a = ((_.reduce(_.pluck(dataAll.summarize, 'timeActual'), function (memo, num) { return memo + num; }, 0) / _.reduce(_.pluck(dataAll.summarize, 'timePlanned'), function (memo, num) { return memo + num; }, 0)) * 100) - 100;
                self.sampText1_1 = false;
                self.sampText1_2 = false;
                if (a <= -10) {
                    self.sampText1_1 = true;
                } else if (a >= 10) {
                    self.sampText1_2 = true;
                }
                setTimeout(function () { $scope.$apply(); }, 100);
                Highcharts.chart('container1', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: null
                    },
                    xAxis: {
                        categories: ['Full Time']
                    },
                    yAxis: [{
                        min: 0,
                        title: {
                            text: null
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
                        }
                    },
                    series: [{
                        name: 'Planned',
                        color: 'rgba(165,170,217,1)',
                        data: [_.reduce(_.pluck(dataAll.summarize, 'timePlanned'), function (memo, num) { return memo + num; }, 0)],
                        pointPadding: 0.3,
                    }, {
                        name: 'Actual',
                        color: 'rgba(126,86,134,.9)',
                        data: [_.reduce(_.pluck(dataAll.summarize, 'timeActual'), function (memo, num) { return memo + num; }, 0)],
                        pointPadding: 0.4,
                    }]
                });
            }

            this.getHighcharts2 = function () {

                var d = {
                    text: [],
                    data1: [],
                    data2: [],
                }
                d.text = _.union(_.pluck(dataAll.summarize, 'operationKey'));

                for (var i = 0; i < d.text.length; i++) {
                    var dl = _.where(dataAll.summarize, { operationKey: d.text[i] });
                    d.data1[i] = _.reduce(_.pluck(dl, 'timePlanned'), function (memo, num) { return memo + num; }, 0)
                    d.data2[i] = _.reduce(_.pluck(dl, 'timeActual'), function (memo, num) { return memo + num; }, 0)
                }

                Highcharts.chart('container2', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: null
                    },
                    xAxis: {
                        categories: d.text
                    },
                    yAxis: [{
                        min: 0,
                        title: {
                            text: null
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
                        }
                    },
                    series: [{
                        name: 'Planned',
                        color: 'rgba(165,170,217,1)',
                        data: d.data1,
                        pointPadding: 0.3,
                    }, {
                        name: 'Actual',
                        color: 'rgba(126,86,134,.9)',
                        data: d.data2,
                        pointPadding: 0.4,
                    }]
                });
            }

            this.getHighcharts3 = function () {
                var a = ((_.reduce(_.pluck(dataAll.summarize, 'confirmedTotal'), function (memo, num) { return memo + num; }, 0) / _.reduce(_.pluck(dataAll.summarize, 'confirmedPlanned'), function (memo, num) { return memo + num; }, 0)) * 100) - 100;
                self.sampText2_1 = false;
                self.sampText2_2 = false;
                if (a <= -10) {
                    self.sampText2_1 = true;
                } else if (a >= 10) {
                    self.sampText2_2 = true;
                }
                setTimeout(function () { $scope.$apply(); }, 100);
                Highcharts.chart('container3', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: null
                    },
                    xAxis: {
                        categories: ['Full Confirmed']
                    },
                    yAxis: [{
                        min: 0,
                        title: {
                            text: null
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
                        }
                    },
                    series: [{
                        name: 'Planned',
                        color: 'rgba(165,170,217,1)',
                        data: [_.reduce(_.pluck(dataAll.summarize, 'confirmedPlanned'), function (memo, num) { return memo + num; }, 0)],
                        pointPadding: 0.3,
                    }, {
                        name: 'Total',
                        color: 'rgba(126,86,134,.9)',
                        data: [_.reduce(_.pluck(dataAll.summarize, 'confirmedTotal'), function (memo, num) { return memo + num; }, 0)],
                        pointPadding: 0.4,
                    }]
                });
            }

            this.getHighcharts4 = function () {

                var d = {
                    text: [],
                    data1: [],
                    data2: [],
                }
                d.text = _.union(_.pluck(dataAll.summarize, 'operationKey'));

                for (var i = 0; i < d.text.length; i++) {
                    var dl = _.where(dataAll.summarize, { operationKey: d.text[i] });
                    d.data1[i] = _.reduce(_.pluck(dl, 'confirmedTotal'), function (memo, num) { return memo + num; }, 0)
                    d.data2[i] = _.reduce(_.pluck(dl, 'confirmedPlanned'), function (memo, num) { return memo + num; }, 0)
                }

                Highcharts.chart('container4', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: null
                    },
                    xAxis: {
                        categories: d.text
                    },
                    yAxis: [{
                        min: 0,
                        title: {
                            text: null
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
                        }
                    },
                    series: [{
                        name: 'Planned',
                        color: 'rgba(165,170,217,1)',
                        data: d.data2,
                        pointPadding: 0.3,
                    }, {
                        name: 'Total',
                        color: 'rgba(126,86,134,.9)',
                        data: d.data1,
                        pointPadding: 0.4,
                    }]
                });
            }

            this.getDataTable1 = function () {
                var dataTable1 = [];
                dataSortBy = _.sortBy(dataAll.detail, 'productionOrderID', 'taskID');

                table1.clear().draw();
                for (var i = 0; i < dataSortBy.length; i++) {
                    var col = [];
                    pass = false;
                    col[0] = self.returnDataTable1(dataSortBy[i], i, 0);
                    col[1] = self.returnDataTable1(dataSortBy[i], i, 1);
                    col[2] = self.returnDataTable1(dataSortBy[i], i, 2);
                    col[3] = self.returnDataTable1(dataSortBy[i], i, 3);
                    col[4] = dataSortBy[i].inputProductID;
                    col[5] = dataSortBy[i].inputProductText;
                    col[6] = returnNumber(dataSortBy[i].ordersPlanned, 7);
                    col[7] = returnNumber(dataSortBy[i].ordersFulfilled, 7);
                    col[8] = returnNumber(dataSortBy[i].ordersOpen, 7);
                    col[9] = returnNumber(dataSortBy[i].timePlanned, 7);
                    col[10] = returnNumber(dataSortBy[i].timeActual, 7);
                    col[11] = returnNumber(dataSortBy[i].confirmedPlanned, 7);
                    col[12] = returnNumber(dataSortBy[i].confirmedTotal, 7);
                    col[13] = returnNumber(dataSortBy[i].confirmedOpen, 7);
                    col[14] = returnNumber(dataSortBy[i].confirmedDiff, 7);
                    dataTable1[dataTable1.length] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (dataHide[0] != data.productionOrderID || pass == true) {
                            dataHide[0] = data.productionOrderID;
                            r = data.productionOrderID;
                            pass = true;
                        }
                        break;
                    case 1:
                        if (dataHide[1] != data.productionStatusText || pass == true) {
                            dataHide[1] = data.productionStatusText;
                            r = data.productionStatusText;
                            pass = true;
                        }
                        break;
                    case 2:
                        if (dataHide[2] != data.taskID || pass == true) {
                            dataHide[2] = data.taskID;
                            r = data.taskID;
                            pass = true;
                        }
                        break;
                    case 3:
                        if (dataHide[3] != data.operationKey || pass == true) {
                            dataHide[3] = data.operationKey;
                            r = data.operationKey;
                            pass = true;
                        }
                        break;
                }
                return r;
            }

            document.getElementById("divLoading").style.display = "none";

        }]);
