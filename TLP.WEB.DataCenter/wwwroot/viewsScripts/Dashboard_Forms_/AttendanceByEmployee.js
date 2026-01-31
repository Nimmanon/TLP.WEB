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
            var dataAll = [];

            var table1 = $("#table1").DataTable({
                "ordering": false,
                "pageLength": -1,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            this.optionYear = {
                'options': [],
                'select': {}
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
                    url: linkAPI() + '/apiTLP/Dashboard_HumanResource/AttendanceByEmployeeType/' + self.optionYear.select.value,
                }).then(function successCallback(response) {
                    dataAll = response.data;
                    self.getDataTableHighchartsAll();
                    document.getElementById("divLoading").style.display = "none";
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

            this.clickGetDataAll = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi1();
            }

            this.getDataTableHighchartsAll = function () {
                var dataHighcharts1 = {
                    'text': _.pluck(dataAll[0], 'monthName'),
                    'data1': _.pluck(_.pluck(dataAll[0], 'daily_Normal'), 'value'),
                    'data2': _.pluck(_.pluck(dataAll[0], 'daily_Ot'), 'value'),
                    'data3': _.pluck(_.pluck(dataAll[0], 'monthly_Normal'), 'value'),
                    'data4': _.pluck(_.pluck(dataAll[0], 'monthly_Ot'), 'value'),
                }

                var dataHighcharts2 = {
                    'text': dataAll[1].year,
                    'data1': [
                        {
                            name: 'Daily Normal',
                            color: 'rgb(46,117,181)',
                            y: dataAll[1].daily_Normal.percent,
                        },
                        {
                            name: 'Daily OT',
                            color: 'rgb(189,215,238)',
                            y: dataAll[1].daily_Ot.percent,
                        },
                        {
                            name: 'Monthly Normal',
                            color: 'rgb(83,130,52)',
                            y: dataAll[1].monthly_Normal.percent,
                        },
                        {
                            name: 'Monthly OT',
                            color: 'rgb(168,209,141)',
                            y: dataAll[1].monthly_Ot.percent,
                        },
                    ]
                }

                self.highcharts1(dataHighcharts1);
                self.highcharts2(dataHighcharts2);
                self.dataTable1();
            }

            this.highcharts1 = function (n) {
                Highcharts.chart('container1', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: 'ชั่วโมงการทำงาน',
                    },
                    xAxis: {
                        categories: n.text
                    },
                    yAxis: {
                        allowDecimals: false,
                        min: 0,
                        title: {
                            text: null
                        }
                    },
                    tooltip: {
                        shared: true
                    },
                    plotOptions: {
                        column: {
                            stacking: 'normal'
                        },
                        series: {
                            point: {
                                events: {
                                    mouseOver: function () {
                                        if (this.options.y != 0) {
                                            self.getOver(this.category);
                                        }
                                    },
                                    mouseOut: function () {
                                        if (this.options.y != 0) {
                                            self.getOut();
                                        }
                                    }
                                }
                            }
                        }
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    series: [{
                        name: 'Daily OT',
                        data: n.data2,
                        color: 'rgb(189,215,238)',
                        stack: 'column1'
                    }, {
                        name: 'Daily Normal',
                        data: n.data1,
                        color: 'rgb(46,117,181)',
                        stack: 'column1'
                    }, {
                        name: 'Monthly OT',
                        data: n.data4,
                        color: 'rgb(168,209,141)',
                        stack: 'column2'
                    }, {
                        name: 'Monthly Normal',
                        data: n.data3,
                        color: 'rgb(83,130,52)',
                        stack: 'column2'
                    }]
                });

            }

            this.highcharts2 = function (n) {
                Highcharts.chart('container2', {
                    chart: {
                        type: 'pie'
                    },
                    title: {
                        text: 'สัดส่วนการทำงาน',
                    },
                    subtitle: {
                        text: n.text,
                    },
                    tooltip: {
                        formatter: function () {
                            return this.series.name + '<br/>' + this.key + ' : ' + returnNumber(this.percentage, 1) + '%';
                        }
                    },
                    accessibility: {
                        point: {
                            valueSuffix: '%'
                        }
                    },
                    plotOptions: {
                        pie: {
                            dataLabels: {
                                enabled: true,
                                format: '<b>{point.name}</b>: {point.percentage:.2f} %'
                            }
                        }
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    series: [{
                        name: n.text,
                        colorByPoint: true,
                        data: n.data1,
                    }]
                });
            }

            this.getOver = function (n) {
                var d = _.where(dataAll[0], { monthName: n });
                var dataHighcharts2 = {
                    'text': d[0].monthName,
                    'data1': [
                        {
                            name: 'Daily Normal',
                            color: 'rgb(46,117,181)',
                            y: d[0].daily_Normal.percent,
                        },
                        {
                            name: 'Daily OT',
                            color: 'rgb(189,215,238)',
                            y: d[0].daily_Ot.percent,
                        },
                        {
                            name: 'Monthly Normal',
                            color: 'rgb(83,130,52)',
                            y: d[0].monthly_Normal.percent,
                        },
                        {
                            name: 'Monthly OT',
                            color: 'rgb(168,209,141)',
                            y: d[0].monthly_Ot.percent,
                        },
                    ]
                }

                self.highcharts2(dataHighcharts2);
            }

            this.getOut = function () {
                var dataHighcharts2 = {
                    'text': dataAll[1].year,
                    'data1': [
                        {
                            name: 'Daily Normal',
                            color: 'rgb(46,117,181)',
                            y: dataAll[1].daily_Normal.percent,
                        },
                        {
                            name: 'Daily OT',
                            color: 'rgb(189,215,238)',
                            y: dataAll[1].daily_Ot.percent,
                        },
                        {
                            name: 'Monthly Normal',
                            color: 'rgb(83,130,52)',
                            y: dataAll[1].monthly_Normal.percent,
                        },
                        {
                            name: 'Monthly OT',
                            color: 'rgb(168,209,141)',
                            y: dataAll[1].monthly_Ot.percent,
                        },
                    ]
                }

                self.highcharts2(dataHighcharts2);
            }

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < 4; i++) {
                    var col = [];
                    col[0] = self.returnDataTable1(dataAll[0], i, "text")
                    col[1] = self.returnDataTable1(dataAll[1], i, "year")
                    col[2] = self.returnDataTable1(dataAll[0], i, 0)
                    col[3] = self.returnDataTable1(dataAll[0], i, 1)
                    col[4] = self.returnDataTable1(dataAll[0], i, 2)
                    col[5] = self.returnDataTable1(dataAll[0], i, 3)
                    col[6] = self.returnDataTable1(dataAll[0], i, 4)
                    col[7] = self.returnDataTable1(dataAll[0], i, 5)
                    col[8] = self.returnDataTable1(dataAll[0], i, 6)
                    col[9] = self.returnDataTable1(dataAll[0], i, 7)
                    col[10] = self.returnDataTable1(dataAll[0], i, 8)
                    col[11] = self.returnDataTable1(dataAll[0], i, 9)
                    col[12] = self.returnDataTable1(dataAll[0], i, 10)
                    col[13] = self.returnDataTable1(dataAll[0], i, 11)
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case "text":
                        switch (index) {
                            case 0:
                                r = "Daily Normal";
                                break;
                            case 1:
                                r = "Daily OT";
                                break;
                            case 2:
                                r = "Monthly Normal";
                                break;
                            case 3:
                                r = "Monthly OT";
                                break;
                        }
                        break;
                    case "year":
                        switch (index) {
                            case 0:
                                r = returnNumber(data.daily_Normal.value, 7);
                                break;
                            case 1:
                                r = returnNumber(data.daily_Ot.value, 7);
                                break;
                            case 2:
                                r = returnNumber(data.monthly_Normal.value, 7);
                                break;
                            case 3:
                                r = returnNumber(data.monthly_Ot.value, 7);
                                break;
                        }
                        break;
                    case 0:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].daily_Normal.value, 7);
                                break;
                            case 1:
                                r = returnNumber(data[col].daily_Ot.value, 7);
                                break;
                            case 2:
                                r = returnNumber(data[col].monthly_Normal.value, 7);
                                break;
                            case 3:
                                r = returnNumber(data[col].monthly_Ot.value, 7);
                                break;
                        }
                        break;
                    case 1:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].daily_Normal.value, 7);
                                break;
                            case 1:
                                r = returnNumber(data[col].daily_Ot.value, 7);
                                break;
                            case 2:
                                r = returnNumber(data[col].monthly_Normal.value, 7);
                                break;
                            case 3:
                                r = returnNumber(data[col].monthly_Ot.value, 7);
                                break;
                        }
                        break;
                    case 2:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].daily_Normal.value, 7);
                                break;
                            case 1:
                                r = returnNumber(data[col].daily_Ot.value, 7);
                                break;
                            case 2:
                                r = returnNumber(data[col].monthly_Normal.value, 7);
                                break;
                            case 3:
                                r = returnNumber(data[col].monthly_Ot.value, 7);
                                break;
                        }
                        break;
                    case 3:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].daily_Normal.value, 7);
                                break;
                            case 1:
                                r = returnNumber(data[col].daily_Ot.value, 7);
                                break;
                            case 2:
                                r = returnNumber(data[col].monthly_Normal.value, 7);
                                break;
                            case 3:
                                r = returnNumber(data[col].monthly_Ot.value, 7);
                                break;
                        }
                        break;
                    case 4:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].daily_Normal.value, 7);
                                break;
                            case 1:
                                r = returnNumber(data[col].daily_Ot.value, 7);
                                break;
                            case 2:
                                r = returnNumber(data[col].monthly_Normal.value, 7);
                                break;
                            case 3:
                                r = returnNumber(data[col].monthly_Ot.value, 7);
                                break;
                        }
                        break;
                    case 5:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].daily_Normal.value, 7);
                                break;
                            case 1:
                                r = returnNumber(data[col].daily_Ot.value, 7);
                                break;
                            case 2:
                                r = returnNumber(data[col].monthly_Normal.value, 7);
                                break;
                            case 3:
                                r = returnNumber(data[col].monthly_Ot.value, 7);
                                break;
                        }
                        break;
                    case 6:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].daily_Normal.value, 7);
                                break;
                            case 1:
                                r = returnNumber(data[col].daily_Ot.value, 7);
                                break;
                            case 2:
                                r = returnNumber(data[col].monthly_Normal.value, 7);
                                break;
                            case 3:
                                r = returnNumber(data[col].monthly_Ot.value, 7);
                                break;
                        }
                        break;
                    case 7:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].daily_Normal.value, 7);
                                break;
                            case 1:
                                r = returnNumber(data[col].daily_Ot.value, 7);
                                break;
                            case 2:
                                r = returnNumber(data[col].monthly_Normal.value, 7);
                                break;
                            case 3:
                                r = returnNumber(data[col].monthly_Ot.value, 7);
                                break;
                        }
                        break;
                    case 8:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].daily_Normal.value, 7);
                                break;
                            case 1:
                                r = returnNumber(data[col].daily_Ot.value, 7);
                                break;
                            case 2:
                                r = returnNumber(data[col].monthly_Normal.value, 7);
                                break;
                            case 3:
                                r = returnNumber(data[col].monthly_Ot.value, 7);
                                break;
                        }
                        break;
                    case 9:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].daily_Normal.value, 7);
                                break;
                            case 1:
                                r = returnNumber(data[col].daily_Ot.value, 7);
                                break;
                            case 2:
                                r = returnNumber(data[col].monthly_Normal.value, 7);
                                break;
                            case 3:
                                r = returnNumber(data[col].monthly_Ot.value, 7);
                                break;
                        }
                        break;
                    case 10:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].daily_Normal.value, 7);
                                break;
                            case 1:
                                r = returnNumber(data[col].daily_Ot.value, 7);
                                break;
                            case 2:
                                r = returnNumber(data[col].monthly_Normal.value, 7);
                                break;
                            case 3:
                                r = returnNumber(data[col].monthly_Ot.value, 7);
                                break;
                        }
                        break;
                    case 11:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].daily_Normal.value, 7);
                                break;
                            case 1:
                                r = returnNumber(data[col].daily_Ot.value, 7);
                                break;
                            case 2:
                                r = returnNumber(data[col].monthly_Normal.value, 7);
                                break;
                            case 3:
                                r = returnNumber(data[col].monthly_Ot.value, 7);
                                break;
                        }
                        break;
                }
                return r;
            }

            $('#selectYear').on('change', '', function () {
                document.getElementById('container1').innerHTML = '';
                document.getElementById('container2').innerHTML = '';
                table1.clear().draw();
            });

            self.getYear();

        }]);