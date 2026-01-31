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
            var timeStop = null;
            var date = new Date();
            var dataT = date.getTime();
            var dataF = date.setDate(date.getDate() - 6);
            date = date.setDate(date.getDate() + 6);
            var sendDataSet1 = [''];//string = '', number = null,[] = array
            var sendDataSet2 = ['N/A'];//string = '', number = null,[] = array
            var getDataApi1 = [];
            var dataApi1_1 = [[], [], []];
            var dataApi1_2 = [[], [], []];
            var dataApi1_3 = [];

            var table1 = $("#table1").DataTable({
                "createdRow": function (row, data, index) {
                    if (data[3] == 'N') {
                        $('td', row).eq(0).css("color", "#23CD00");
                    }
                    if (data[3] == 'O') {
                        $('td', row).eq(0).css("color", "#FF4500");
                    }
                },
                "columnDefs": [
                    { "targets": [3], "visible": false },
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": -1,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>"
            });

            this.dataGetDataTable1 = '';

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataApi1 = function () {
                var fDate = document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var t = new Date(returnDate(document.getElementById('inputTDate').value, 2));
                t = t.setDate(t.getDate() + 1);
                var tDate = returnDate(t, 0).toString().replace('/', '%2F').replace('/', '%2F');
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionConfirmReport_ViewLine/' + fDate + '/' + tDate,
                }).then(function successCallback(response) {
                    getDataApi1 = [];
                    getDataApi1 = response.data;
                    self.getHighcharts1();
                    document.getElementById("divLoading").style.display = "none";
                    timeStop = setTimeout(function () { self.getDataApi1(); }, (10 * 60) * 1000);
                }, function (response) {
                    console.log(response);
                    setTimeout(function () {
                        self.getDataApi1();
                    }, (30 * 1000));
                });
            }

            this.getHighcharts1 = function () {
                dataApi1_1 = [[], [], []];
                var da = getDataApi1.reverse();
                dataApi1_1[0] = _.pluck(da, 'outputDate');
                dataApi1_1[1] = _.pluck(da, 'outputQty');
                for (var i = 0; i < da.length; i++) {
                    dataApi1_1[2][i] = 300000;
                }
                sendDataSet1[0] = da[0].outputDate;
                self.highcharts1();
                self.getHighcharts2();
                self.getDataTable1();
            }

            this.highcharts1 = function () {
                Highcharts.chart('container1', {
                    title: {
                        text: null
                    },
                    xAxis: {
                        categories: dataApi1_1[0],
                    },
                    legend: {
                        enabled: true,
                        align: 'right',
                    },
                    credits: {
                        enabled: false
                    },
                    exporting: {
                        enabled: true
                    },
                    tooltip: {
                        enabled: true
                    },
                    yAxis: {
                        title: {
                            text: null
                        }
                    },
                    plotOptions: {
                        series: {
                            point: {
                                events: {
                                    click: function (event) {
                                        if (this.y != 0) {
                                            {
                                                sendDataSet1[0] = this.category;
                                                self.getHighcharts2();
                                                self.getDataTable1();
                                            }
                                        }
                                    }
                                }
                            },
                            states: {
                                inactive: {
                                    opacity: 1
                                }
                            }
                        },
                    },
                    series: [
                        {
                            type: 'column',
                            name: 'Qty',
                            cursor: 'pointer',
                            data: dataApi1_1[1],
                            dataLabels: {
                                enabled: true
                            },
                        }, {
                            type: 'spline',
                            name: 'จำนวนชุด',
                            color: '#F45B5B',
                            data: dataApi1_1[2],
                            dataLabels: {
                                enabled: false,
                                format: '{point.y:,.2f}'
                            },
                        }
                    ]
                });
            }

            this.getHighcharts2 = function () {
                var da = _.where(getDataApi1, { 'outputDate': sendDataSet1[0] })
                if (da.length != 0) {
                    dataApi1_2 = [[], [], []];
                    var sb = _.sortBy(da[0].outputLine, 'line');
                    for (var i = 0; i < sb.length; i++) {
                        dataApi1_2[0][i] = sb[i].line;
                        dataApi1_2[1][i] = sb[i].confirmQty;
                        dataApi1_2[2][i] = self.returnHighcharts2('', '', sb[i].line);
                    }
                    self.highcharts2();
                }
            }

            this.highcharts2 = function () {
                Highcharts.chart('container2', {
                    title: {
                        text: sendDataSet1[0]
                    },
                    subtitle: {
                        text: null
                    },
                    credits: {
                        enabled: false
                    },
                    exporting: {
                        enabled: true
                    },
                    tooltip: {
                        enabled: true
                    },
                    xAxis: {
                        categories: dataApi1_2[0],
                    },
                    yAxis: {
                        title: {
                            text: null
                        }
                    },
                    plotOptions: {
                        series: {
                            point: {
                                events: {
                                    click: function (event) {
                                        if (this.y != 0) {
                                            {
                                                sendDataSet2[0] = this.category;
                                                self.getDataTable1();
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    series: [{
                        type: 'column',
                        name: 'QTY',
                        colorByPoint: true,
                        data: dataApi1_2[1],
                        cursor: 'pointer',
                        dataLabels: {
                            enabled: true
                        }
                    }, {
                        type: 'spline',
                        name: 'จำนวนชุด',
                        color: '#F45B5B',
                        dataLabels: {
                            enabled: false,
                            format: '{point.y:,.2f}'
                        },
                        data: dataApi1_2[2],
                    }]
                });
            }

            this.getDataTable1 = function () {
                var da = _.where(getDataApi1, { 'outputDate': sendDataSet1[0] });
                if (da.length != 0) {
                    dataApi1_3 = [];
                    var w = _.where(da[0].outputLine, { 'line': sendDataSet2[0] });
                    self.dataGetDataTable1 = sendDataSet2[0];
                    if (w.length != 0) {
                        dataApi1_3 = w[0].outputEveryHour;
                    }
                }
                self.dataTable1();
            }

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                if (selectShift.value == "daytime") {
                    for (var i = 8; i < 20; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(dataApi1_3, i, 0);
                        col[1] = self.returnDataTable1(dataApi1_3, i, 1);
                        col[2] = self.returnDataTable1(dataApi1_3, i, 2);
                        col[3] = self.returnDataTable1(dataApi1_3, i, 3);
                        dataTable1[dataTable1.length] = col;
                    }
                } else if (selectShift.value == "nighttime") {
                    for (var i = 20; i < 24; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(dataApi1_3, i, 0);
                        col[1] = self.returnDataTable1(dataApi1_3, i, 1);
                        col[2] = self.returnDataTable1(dataApi1_3, i, 2);
                        col[3] = self.returnDataTable1(dataApi1_3, i, 3);
                        dataTable1[dataTable1.length] = col;
                    }
                    for (var i = 0; i < 8; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(dataApi1_3, i, 0);
                        col[1] = self.returnDataTable1(dataApi1_3, i, 1);
                        col[2] = self.returnDataTable1(dataApi1_3, i, 2);
                        col[3] = self.returnDataTable1(dataApi1_3, i, 3);
                        dataTable1[dataTable1.length] = col;
                    }
                } else if (selectShift.value == "all") {
                    for (var i = 8; i < 24; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(dataApi1_3, i, 0);
                        col[1] = self.returnDataTable1(dataApi1_3, i, 1);
                        col[2] = self.returnDataTable1(dataApi1_3, i, 2);
                        col[3] = self.returnDataTable1(dataApi1_3, i, 3);
                        dataTable1[dataTable1.length] = col;
                    }
                    for (var i = 0; i < 8; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(dataApi1_3, i, 0);
                        col[1] = self.returnDataTable1(dataApi1_3, i, 1);
                        col[2] = self.returnDataTable1(dataApi1_3, i, 2);
                        col[3] = self.returnDataTable1(dataApi1_3, i, 3);
                        dataTable1[dataTable1.length] = col;
                    }
                }
                table1.rows.add(dataTable1).draw();
                setTimeout(function () { $scope.$apply(); }, 100);
            }

            this.clickGetDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                clearTimeout(timeStop);
                self.getDataApi1();
            }

            this.returnHighcharts2 = function (data, index, col) {
                var r = ''
                switch (col) {
                    case "LINE 1": r = 35000; break;
                    case "LINE 2": r = 25000; break;
                    case "LINE 3": r = 30000; break;
                    case "LINE 4": r = 60000; break;
                    case "LINE 5": r = 38000; break;
                    case "LINE 6": r = 35000; break;
                    case "LINE 7": r = 70000; break;
                    case "LINE 8": r = 7000; break;
                    default: r = 0;
                }
                return r;
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        switch (index) {
                            case 0: r = 'Normal : กลางคืน B'; break;
                            case 1: r = 'Normal : กลางคืน B'; break;
                            case 2: r = 'Normal : กลางคืน B'; break;
                            case 3: r = 'Normal : กลางคืน B'; break;
                            case 4: r = 'Normal : กลางคืน B'; break;
                            case 5: r = 'OT : กลางคืน B'; break;
                            case 6: r = 'OT : กลางคืน B'; break;
                            case 7: r = 'OT : กลางคืน B'; break;
                            case 8: r = 'Normal : เช้า A'; break;
                            case 9: r = 'Normal : เช้า A'; break;
                            case 10: r = 'Normal : เช้า A'; break;
                            case 11: r = 'Normal : เช้า A'; break;
                            case 12: r = 'Normal : เช้า A'; break;
                            case 13: r = 'Normal : เช้า A'; break;
                            case 14: r = 'Normal : เช้า A'; break;
                            case 15: r = 'Normal : เช้า A'; break;
                            case 16: r = 'Normal : เช้า A'; break;
                            case 17: r = 'OT : เช้า A'; break;
                            case 18: r = 'OT : เช้า A'; break;
                            case 19: r = 'OT : เช้า A'; break;
                            case 20: r = 'Normal : กลางคืน B'; break;
                            case 21: r = 'Normal : กลางคืน B'; break;
                            case 22: r = 'Normal : กลางคืน B'; break;
                            case 23: r = 'Normal : กลางคืน B'; break;
                        }
                        break;
                    case 1:
                        switch (index) {
                            case 0: r = '00:00:00 - 01:00:00'; break;
                            case 1: r = '01:00:00 - 02:00:00'; break;
                            case 2: r = '02:00:00 - 03:00:00'; break;
                            case 3: r = '03:00:00 - 04:00:00'; break;
                            case 4: r = '04:00:00 - 05:00:00'; break;
                            case 5: r = '05:00:00 - 06:00:00'; break;
                            case 6: r = '06:00:00 - 07:00:00'; break;
                            case 7: r = '07:00:00 - 08:00:00'; break;
                            case 8: r = '08:00:00 - 09:00:00'; break;
                            case 9: r = '09:00:00 - 10:00:00'; break;
                            case 10: r = '10:00:00 - 11:00:00'; break;
                            case 11: r = '11:00:00 - 12:00:00'; break;
                            case 12: r = '12:00:00 - 13:00:00'; break;
                            case 13: r = '13:00:00 - 14:00:00'; break;
                            case 14: r = '14:00:00 - 15:00:00'; break;
                            case 15: r = '15:00:00 - 16:00:00'; break;
                            case 16: r = '16:00:00 - 17:00:00'; break;
                            case 17: r = '17:00:00 - 18:00:00'; break;
                            case 18: r = '18:00:00 - 19:00:00'; break;
                            case 19: r = '19:00:00 - 20:00:00'; break;
                            case 20: r = '20:00:00 - 21:00:00'; break;
                            case 21: r = '21:00:00 - 22:00:00'; break;
                            case 22: r = '22:00:00 - 23:00:00'; break;
                            case 23: r = '23:00:00 - 00:00:00'; break;
                        }
                        break;
                    case 2:
                        var i = '';
                        if (index < 10) {
                            i = "0" + index.toString();
                        } else {
                            i = index.toString();
                        }

                        var t = _.where(data, { hour: i });

                        if (t.length != 0) {
                            r = returnNumber(t[0].confirmQty, 7);
                        } else {
                            r = '0';
                        }
                        break;
                    case 3:
                        switch (index) {
                            case 0: r = 'N'; break;
                            case 1: r = 'N'; break;
                            case 2: r = 'N'; break;
                            case 3: r = 'N'; break;
                            case 4: r = 'N'; break;
                            case 5: r = 'O'; break;
                            case 6: r = 'O'; break;
                            case 7: r = 'O'; break;
                            case 8: r = 'N'; break;
                            case 9: r = 'N'; break;
                            case 10: r = 'N'; break;
                            case 11: r = 'N'; break;
                            case 12: r = 'N'; break;
                            case 13: r = 'N'; break;
                            case 14: r = 'N'; break;
                            case 15: r = 'N'; break;
                            case 16: r = 'N'; break;
                            case 17: r = 'O'; break;
                            case 18: r = 'O'; break;
                            case 19: r = 'O'; break;
                            case 20: r = 'N'; break;
                            case 21: r = 'N'; break;
                            case 22: r = 'N'; break;
                            case 23: r = 'N'; break;
                        }
                        break;
                }
                return r;
            }

            $('#inputFDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                startDate: returnDate(dataF, 0),
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputTDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                minDate: returnDate(dataF, 0),
                maxDate: returnDate(dataT, 0),
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputFDate').on('change', '', function () {
                var t = new Date(returnDate(document.getElementById('inputFDate').value, 2));
                t = t.setDate(t.getDate() + 6);
                $('#inputTDate').daterangepicker({
                    autoApply: true,
                    singleDatePicker: true,
                    showDropdowns: true,
                    minDate: document.getElementById('inputFDate').value,
                    maxDate: returnDate(t, 0),
                    locale: {
                        format: 'DD/MM/YYYY'
                    }
                });
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#selectShift').on('change', '', function () {
                self.dataTable1();
            });

            self.getDataApi1();

            setInterval(function () {
                var d = new Date();
                if (returnDate(date, 0) != returnDate(d, 0)) {
                    date = d.getTime();
                    dataT = d.getTime();
                    dataF = d.setDate(d.getDate() - 6);
                    document.getElementById('inputFDate').value = returnDate(dataF, 0);
                    document.getElementById('inputTDate').value = returnDate(dataT, 0);
                    clearTimeout(timeStop);
                    self.getDataApi1();
                    $scope.$apply();
                }
            }, 1000);

        }]);