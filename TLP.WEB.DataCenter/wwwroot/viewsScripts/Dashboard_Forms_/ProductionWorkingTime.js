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

            var dateStart = new Date();
            dateStart = dateStart.setDate(dateStart.getDate() - 1);
            var dateFrom = new Date();
            dateFrom = dateFrom.setDate(dateFrom.getDate() - 7);

            $('#inputFDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                startDate: returnDate(dateFrom, 0),
                maxDate: returnDate(dateStart, 0),
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputTDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                minDate: returnDate(dateFrom, 0),
                maxDate: returnDate(dateStart, 0),
                startDate: returnDate(dateStart, 0),
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputFDate').on('change', '', function () {
                //var d = returnDate(document.getElementById('inputFDate').value, 9)
                //date = new Date(d)
                //date = date.setDate(date.getDate() + 7);
                //if (date >= dateStart) {
                //    date = dateStart
                //}

                $('#inputTDate').daterangepicker({
                    autoApply: true,
                    singleDatePicker: true,
                    showDropdowns: true,
                    minDate: document.getElementById('inputFDate').value,
                    maxDate: returnDate(dateStart, 0),
                    //maxDate: returnDate(date, 0),
                    //startDate: returnDate(date, 0),
                    locale: {
                        format: 'DD/MM/YYYY'
                    }
                });
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#table3 tfoot th').each(function () {
                $(this).html('<div><input type="text" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").DataTable({
                "ordering": false,
                "autoWidth": false,
                "pageLength": -1,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            var table2 = $("#table2").DataTable({
                "createdRow": function (row, data, index) {
                    var d = data[0].split(' : ');
                    if (d[0] == 'Normal') {
                        $('td', row).eq(0).css("color", "#23CD00");
                    }
                    if (d[0] == 'OT') {
                        $('td', row).eq(0).css("color", "#FF4500");
                    }
                },
                "ordering": false,
                "autoWidth": false,
                "pageLength": -1,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            var table3 = $("#table3").DataTable({
                'initComplete': function () {
                    this.api().columns().every(function () {
                        var that = this;
                        $('input', this.footer()).on('keyup change clear', function () {
                            if (that.search() !== this.value) {
                                that
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    })
                },
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            $('#table1 thead th:nth-of-type(1)').each(function () {
                $(this).html('วันที่');
            });

            this.show = true;

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickGetDataAll = function () {
                table1.clear().draw();
                table2.clear().draw();
                table3.clear().draw();
                $('#table1 thead th:nth-of-type(1)').each(function () {
                    $(this).html('วันที่');
                });
                self.getDataAll();
            }

            this.getDataAll = function () {
                document.getElementById("divLoading").style.display = "block";
                var fDate = document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var d = new Date(returnDate(document.getElementById('inputTDate').value, 2))
                d = d.setDate(d.getDate() + 1);
                var tDate = new Date(d).toLocaleDateString('en-GB').toString().replace('/', '%2F').replace('/', '%2F');

                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionConfirmReport_ViewWorkTime/' + document.getElementById('group').value + '/' + fDate + '/' + tDate,
                }).then(function successCallback(response) {
                    dataAll = [];
                    for (var i = (response.data.length - 1); i >= 0; i--) {
                        dataAll[dataAll.length] = response.data[i];
                    }
                    self.getHighcharts1();
                    self.getHighcharts2();
                    self.getDataTable1(null);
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

            this.getHighcharts1 = function () {

                var d = {
                    text: [],
                    data1: [],
                    data2: [],
                }

                d.text = _.union(_.pluck(dataAll, 'outputDate'));
                for (var i = 0; i < dataAll.length; i++) {
                    d.data1[i] = dataAll[i].summarizeByDate.confirmQty;
                    d.data2[i] = 300000;
                }

                Highcharts.chart('container1', {
                    title: {
                        text: "จำนวนการผลิต (ชุด)"
                    },

                    xAxis: {
                        categories: d.text,
                    },
                    yAxis: [{
                        min: 0,
                        title: {
                            text: "ชุด"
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
                        series: {
                            point: {
                                events: {
                                    click: function (event) {
                                        if (this.y != 0) {
                                            {
                                                self.clickGetDataTableAll(this.category);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    series: [{
                        type: 'column',
                        cursor: 'pointer',
                        name: 'จำนวน',
                        color: 'rgba(124, 181, 236,1)',
                        dataLabels: {
                            enabled: true,
                            format: '{point.y:,.2f}'
                        },
                        data: d.data1,
                    }, {
                        type: 'spline',
                        name: 'จำนวนชุด',
                        color: 'rgba(244, 91, 91,1)',
                        dataLabels: {
                            enabled: false,
                            format: '{point.y:,.2f}'
                        },
                        data: d.data2,
                    }]
                });
            }

            this.getHighcharts2 = function () {

                var d = {
                    text: [],
                    data1: [],
                    data2: [],
                    data3: [],
                }

                d.text = _.union(_.pluck(dataAll, 'outputDate'));
                for (var i = 0; i < dataAll.length; i++) {
                    d.data1[i] = dataAll[i].summarizeByDate.duration_Confirm;
                    d.data2[i] = dataAll[i].summarizeByDate.normalWorkCal;
                    d.data3[i] = dataAll[i].summarizeByDate.normalWorkCal + dataAll[i].summarizeByDate.overtime;
                }

                Highcharts.chart('container2', {
                    title: {
                        text: "เวลาการผลิต (ชั่วโมง)"
                    },
                    xAxis: {
                        categories: d.text,
                    },
                    yAxis: [{
                        min: 0,
                        title: {
                            text: "ชั่วโมง"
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
                        series: {
                            point: {
                                events: {
                                    click: function (event) {
                                        if (this.y != 0) {
                                            {
                                                self.clickGetDataTableAll(this.category);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    series: [{
                        type: 'column',
                        cursor: 'pointer',
                        name: 'เวลาทำงาน',
                        color: 'rgba(144, 237, 125,1)',
                        dataLabels: {
                            enabled: true,
                            format: '{point.y:,.2f}'
                        },
                        data: d.data1,
                    }, {
                        type: 'spline',
                        cursor: 'pointer',
                        name: 'เวลาปกติ+เวลาโอที',
                        color: 'rgba(244, 91, 91,1)',
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[1],
                            fillColor: 'white'
                        },
                        data: d.data3,
                    }, {
                        type: 'spline',
                        cursor: 'pointer',
                        name: 'เวลาปกติ',
                        color: 'rgba(124, 181, 236,1)',
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[1],
                            fillColor: 'white'
                        },
                        data: d.data2,
                    }]
                });
            }

            this.getHighcharts1edit = function (n) {

                var d = {
                    text: [],
                    data1: [],
                    data2: [],
                }

                var r = _.where(dataAll, { outputDate: n });
                r = _.sortBy(r[0].summarizeByLine, 'line');

                d.text = _.union(_.pluck(r, 'line'));

                for (var i = 0; i < r.length; i++) {
                    d.data1[i] = r[i].confirmQty;
                    switch (r[i].line) {
                        case "Line 1": d.data2[i] = 35000; break;
                        case "Line 2": d.data2[i] = 25000; break;
                        case "Line 3": d.data2[i] = 30000; break;
                        case "Line 4": d.data2[i] = 60000; break;
                        case "Line 5": d.data2[i] = 38000; break;
                        case "Line 6": d.data2[i] = 35000; break;
                        case "Line 7": d.data2[i] = 70000; break;
                        case "Line 8": d.data2[i] = 7000; break;
                        default: d.data2[i] = 0;
                    }
                }

                Highcharts.chart('container1', {
                    title: {
                        text: "จำนวนการผลิต (ชุด) ของวันที่ " + n,
                    },

                    xAxis: {
                        categories: d.text,
                    },
                    yAxis: [{
                        min: 0,
                        title: {
                            text: "ชุด"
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
                        enabled: true,
                        buttons: [{
                            text: 'Back',
                            onclick: function () {
                                $('#table1 thead th:nth-of-type(1)').each(function () {
                                    $(this).html('วันที่');
                                });
                                self.getHighcharts1();
                                self.getHighcharts2();
                                self.getDataTable1(null);
                                table2.clear().draw();
                                table3.clear().draw();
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
                        name: 'จำนวน',
                        color: 'rgba(124, 181, 236,1)',
                        dataLabels: {
                            enabled: true,
                            format: '{point.y:,.2f}'
                        },
                        data: d.data1,
                    }, {
                        type: 'spline',
                        name: 'จำนวนชุด',
                        color: 'rgba(244, 91, 91,1)',
                        dataLabels: {
                            enabled: false,
                            format: '{point.y:,.2f}'
                        },
                        data: d.data2,
                    }]
                });
            }

            this.getHighcharts2edit = function (n) {

                var d = {
                    text: [],
                    data1: [],
                    data2: [],
                    data3: [],
                }

                var r = _.where(dataAll, { outputDate: n });
                r = _.sortBy(r[0].summarizeByLine, 'line');

                d.text = _.union(_.pluck(r, 'line'));

                for (var i = 0; i < r.length; i++) {
                    d.data1[i] = r[i].duration_Confirm;
                    d.data2[i] = r[i].normalWorkCal;
                    d.data3[i] = r[i].normalWorkCal + r[i].overtime;
                }

                Highcharts.chart('container2', {
                    title: {
                        text: "เวลาการผลิต (ชั่วโมง) ของวันที่ " + n,
                    },
                    xAxis: {
                        categories: d.text,
                    },
                    yAxis: [{
                        min: 0,
                        title: {
                            text: "ชั่วโมง"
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
                        enabled: true,
                        buttons: [{
                            text: 'Back',
                            onclick: function () {
                                $('#table1 thead th:nth-of-type(1)').each(function () {
                                    $(this).html('วันที่');
                                });
                                self.getHighcharts1();
                                self.getHighcharts2();
                                self.getDataTable1(null);
                                table2.clear().draw();
                                table3.clear().draw();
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
                        type: 'column',
                        name: 'เวลาทำงาน',
                        color: 'rgba(144, 237, 125,1)',
                        dataLabels: {
                            enabled: true,
                            format: '{point.y:,.2f}'
                        },
                        data: d.data1,
                    }, {
                        type: 'spline',
                        name: 'เวลาปกติ+เวลาโอที',
                        color: 'rgba(244, 91, 91,1)',
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[1],
                            fillColor: 'white'
                        },
                        data: d.data3,
                    }, {
                        type: 'spline',
                        name: 'เวลาปกติ',
                        color: 'rgba(124, 181, 236,1)',
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[1],
                            fillColor: 'white'
                        },
                        data: d.data2,
                    }]
                });
            }

            this.clickGetDataTableAll = function (n) {
                var d = _.where(dataAll, { outputDate: n });
                $('#table1 thead th:nth-of-type(1)').each(function () {
                    $(this).html('Line');
                });
                self.getHighcharts1edit(n)
                self.getHighcharts2edit(n)
                self.getDataTable1(d[0].summarizeByLine);
                self.getDataTable2(d[0].outputEveryHour);
                self.getDataTable3(d[0].outputDetail);
            }

            this.getDataTable1 = function (n) {
                var dataTable1 = [];
                table1.clear().draw();
                if (n != null) {
                    for (var i = 0; i < n.length; i++) {
                        var col = [];
                        col[0] = n[i].line;
                        col[1] = returnNumber(n[i].confirmQty, 7);
                        col[2] = returnNumber(n[i].duration_Confirm, 1);
                        col[3] = returnNumber(n[i].total_Employee, 7);
                        col[4] = returnNumber(n[i].working_Employee, 7);
                        col[5] = returnNumber(n[i].normalWorkCal, 7);
                        col[6] = returnNumber(n[i].overtime, 7);
                        dataTable1[dataTable1.length] = col;
                    }
                } else {
                    for (var i = 0; i < dataAll.length; i++) {
                        var col = [];
                        col[0] = dataAll[i].outputDate;
                        col[1] = returnNumber(dataAll[i].summarizeByDate.confirmQty, 7);
                        col[2] = returnNumber(dataAll[i].summarizeByDate.duration_Confirm, 1);
                        col[3] = returnNumber(dataAll[i].summarizeByDate.total_Employee, 7);
                        col[4] = returnNumber(dataAll[i].summarizeByDate.working_Employee, 7);
                        col[5] = returnNumber(dataAll[i].summarizeByDate.normalWorkCal, 7);
                        col[6] = returnNumber(dataAll[i].summarizeByDate.overtime, 7);
                        dataTable1[dataTable1.length] = col;
                    }
                }
                table1.rows.add(dataTable1).draw();
            }

            this.getDataTable2 = function (n) {
                var dataTable2 = [];
                table2.clear().draw();
                for (var i = 0; i < n.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable2(n[i], i, 0);
                    col[1] = self.returnDataTable2(n[i], i, 1);
                    col[2] = returnNumber(n[i].confirmQty, 7);
                    col[3] = returnNumber(n[i].duration_Confirm, 1);
                    dataTable2[dataTable2.length] = col;
                }
                table2.rows.add(dataTable2).draw();
            }

            this.getDataTable3 = function (n) {
                var dataTable3 = [];
                table3.clear().draw();
                for (var i = 0; i < n.length; i++) {
                    var col = [];
                    col[0] = n[i].confID;
                    col[1] = n[i].line;
                    col[2] = returnDate(n[i].outPutDateTime2, 4);
                    col[3] = n[i].productID;
                    col[4] = n[i].productText;
                    col[5] = returnNumber(n[i].confirmQty, 7);
                    col[6] = returnNumber(n[i].duration_Confirm, 1);
                    dataTable3[dataTable3.length] = col;
                }
                table3.rows.add(dataTable3).draw();
            }

            this.clickSumTotal = function () {
                document.getElementById('sumTotal').classList.add('btn-primary');
                document.getElementById('sumTotal').classList.remove('btn-default');

                document.getElementById('detail').classList.remove('btn-primary');
                document.getElementById('detail').classList.add('btn-default');

                self.show = true;
            }

            this.clickDetail = function () {
                document.getElementById('detail').classList.add('btn-primary');
                document.getElementById('detail').classList.remove('btn-default');

                document.getElementById('sumTotal').classList.remove('btn-primary');
                document.getElementById('sumTotal').classList.add('btn-default');

                self.show = false;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        switch (data.hour) {
                            case "00": r = 'Normal : กลางคืน B'; break;
                            case "01": r = 'Normal : กลางคืน B'; break;
                            case "02": r = 'Normal : กลางคืน B'; break;
                            case "03": r = 'Normal : กลางคืน B'; break;
                            case "04": r = 'Normal : กลางคืน B'; break;
                            case "05": r = 'OT : กลางคืน B'; break;
                            case "06": r = 'OT : กลางคืน B'; break;
                            case "07": r = 'OT : กลางคืน B'; break;
                            case "08": r = 'Normal : เช้า A'; break;
                            case "09": r = 'Normal : เช้า A'; break;
                            case "10": r = 'Normal : เช้า A'; break;
                            case "11": r = 'Normal : เช้า A'; break;
                            case "12": r = 'Normal : เช้า A'; break;
                            case "13": r = 'Normal : เช้า A'; break;
                            case "14": r = 'Normal : เช้า A'; break;
                            case "15": r = 'Normal : เช้า A'; break;
                            case "16": r = 'Normal : เช้า A'; break;
                            case "17": r = 'OT : เช้า A'; break;
                            case "18": r = 'OT : เช้า A'; break;
                            case "19": r = 'OT : เช้า A'; break;
                            case "20": r = 'Normal : กลางคืน B'; break;
                            case "21": r = 'Normal : กลางคืน B'; break;
                            case "22": r = 'Normal : กลางคืน B'; break;
                            case "23": r = 'Normal : กลางคืน B'; break;
                        }
                        break;
                    case 1:
                        switch (data.hour) {
                            case "00": r = '00:00:00 - 01:00:00'; break;
                            case "01": r = '01:00:00 - 02:00:00'; break;
                            case "02": r = '02:00:00 - 03:00:00'; break;
                            case "03": r = '03:00:00 - 04:00:00'; break;
                            case "04": r = '04:00:00 - 05:00:00'; break;
                            case "05": r = '05:00:00 - 06:00:00'; break;
                            case "06": r = '06:00:00 - 07:00:00'; break;
                            case "07": r = '07:00:00 - 08:00:00'; break;
                            case "08": r = '08:00:00 - 09:00:00'; break;
                            case "09": r = '09:00:00 - 10:00:00'; break;
                            case "10": r = '10:00:00 - 11:00:00'; break;
                            case "11": r = '11:00:00 - 12:00:00'; break;
                            case "12": r = '12:00:00 - 13:00:00'; break;
                            case "13": r = '13:00:00 - 14:00:00'; break;
                            case "14": r = '14:00:00 - 15:00:00'; break;
                            case "15": r = '15:00:00 - 16:00:00'; break;
                            case "16": r = '16:00:00 - 17:00:00'; break;
                            case "17": r = '17:00:00 - 18:00:00'; break;
                            case "18": r = '18:00:00 - 19:00:00'; break;
                            case "19": r = '19:00:00 - 20:00:00'; break;
                            case "20": r = '20:00:00 - 21:00:00'; break;
                            case "21": r = '21:00:00 - 22:00:00'; break;
                            case "22": r = '22:00:00 - 23:00:00'; break;
                            case "23": r = '23:00:00 - 00:00:00'; break;
                        }
                        break;
                }
                return r;
            }

            this.getFileExcel1 = function () {
                var sheet1 = '';
                var maxCol1 = 8;
                var maxRow1 = 1;
                var dataHeader1 = [
                    ['วันที่', 'Line', 'Confirm Qty(ชุด)', 'Duration Confirm(ชั่วโมง)', 'Total Employee', 'Working Employee', 'Normal Work Cal(ชั่วโมง)', 'Overtime(ชั่วโมง)',]
                ];
                var dataNullHeader1 = [
                    []
                ];//s:0
                var jsonHeader1 = self.headerExcelData(dataHeader1, dataNullHeader1, maxRow1, maxCol1, null);
                var dataBody1 = dataAll;
                var jsonBody1 = self.bodyExcelData(dataBody1, 0);
                var ws1 = _.flatten([jsonHeader1, jsonBody1], 2);
                sheet1 = XLSX.utils.aoa_to_sheet(ws1);
                var wscols1 = [//number 9, Text 50
                    { wch: 11 },
                    { wch: 7 },
                    { wch: 16 },
                    { wch: 24 },
                    { wch: 15 },
                    { wch: 18 },
                    { wch: 24 },
                    { wch: 17 },
                ];
                sheet1['!cols'] = wscols1;
                //---
                var sheet2 = '';
                var maxCol2 = 6;
                var maxRow2 = 1;
                var dataHeader2 = [
                    ['วันที่', 'กลุ่ม', 'กะ', 'ช่วงเวลา', 'Confirm Qty (ชุด)', 'Duration Confirm (ชั่วโมง)',]
                ];
                var dataNullHeader2 = [
                    []
                ];//s:0
                var jsonHeader2 = self.headerExcelData(dataHeader2, dataNullHeader2, maxRow2, maxCol2, null);
                var dataBody2 = dataAll;
                var jsonBody2 = self.bodyExcelData(dataBody2, 1);
                var ws2 = _.flatten([jsonHeader2, jsonBody2], 2);
                sheet2 = XLSX.utils.aoa_to_sheet(ws2);
                var wscols2 = [//number 9, Text 50
                    { wch: 11 },
                    { wch: 5 },
                    { wch: 14 },
                    { wch: 17 },
                    { wch: 17 },
                    { wch: 25 }
                ];
                sheet2['!cols'] = wscols2;
                //---
                var sheet3 = '';
                var maxCol3 = 16;
                var maxRow3 = 1;
                var dataHeader3 = [
                    ['วันที่', 'Conf ID', 'Line', 'Out Put Date Time', 'Product ID', 'Product Name', 'Confirm Qty', 'Duration Confirm',]
                ];
                var dataNullHeader3 = [
                    []
                ];//s:0
                var jsonHeader3 = self.headerExcelData(dataHeader3, dataNullHeader3, maxRow3, maxCol3, null);
                var dataBody3 = dataAll;
                var jsonBody3 = self.bodyExcelData(dataBody3, 2);
                var ws3 = _.flatten([jsonHeader3, jsonBody3], 2);
                sheet3 = XLSX.utils.aoa_to_sheet(ws3);
                var wscols3 = [//number 9, Text 50
                    { wch: 11 },
                    { wch: 8 },
                    { wch: 7 },
                    { wch: 18 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 12 },
                    { wch: 16 },
                ];
                sheet3['!cols'] = wscols3;

                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Total");
                wb.Sheets["Total"] = sheet1;
                wb.SheetNames.push("Time");
                wb.Sheets["Time"] = sheet2;
                wb.SheetNames.push("Detail");
                wb.Sheets["Detail"] = sheet3;

                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ProductionWorkingTime_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.headerExcelData = function (_data, _null, _r, _c, _n) {
                var alignmentStyle1 = {
                    vertical: 'center',
                    horizontal: 'center',
                }//ตรงกลางช่อง 
                var fontStyle1 = {
                    bold: 'true'
                }//ตัวหนา
                var borderStyle1 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "thin", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบ
                var borderStyle2 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "medium", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบล่างหนา
                //-----
                var data = [];
                //-----
                switch (_n) {
                    //case 1: break;
                    default:
                        for (var i = 0; i < _r; i++) {
                            var r = [];
                            var j = 0;
                            for (var l = 0; l < _c; l++) {
                                var n = false;
                                if (_null[i].length != 0) {
                                    n = _.contains(_null[i], l);
                                }
                                if (n) {
                                    if (i == (_r - 1)) {
                                        r[l] = { v: "", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle2, } };
                                    } else {
                                        r[l] = { v: "", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
                                    }
                                } else {
                                    if (i == (_r - 1)) {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle2, } };
                                    } else {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
                                    }
                                    j++
                                }
                            }
                            data[i] = r
                        }
                }
                //-----
                return data;
            }

            this.bodyExcelData = function (_data, _n) {
                var style1 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    },
                }

                var style2 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'left',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    },
                }

                var style3 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'right',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    },
                }

                var style4 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    },
                    fill: {
                        fgColor: {
                            rgb: "C5D9F1"
                        }
                    },
                }

                var style5 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'right',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    },
                    fill: {
                        fgColor: {
                            rgb: "C5D9F1"
                        }
                    },
                }

                var style6 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'left',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    },
                    fill: {
                        fgColor: {
                            rgb: "C5D9F1"
                        }
                    },
                }

                //-----
                var data = [];
                //-----
                switch (_n) {
                    case 0:
                        for (var i = 0; i < _data.length; i++) {
                            var styleColor1 = "";
                            var styleColor2 = "";
                            if (i % 2 == 0) {
                                styleColor1 = style1;
                                styleColor2 = style3;
                            } else {
                                styleColor1 = style4;
                                styleColor2 = style5;
                            }

                            var data1 = _data[i].summarizeByLine;
                            for (var l = 0; l < data1.length; l++) {
                                data[data.length] = [
                                    { v: self.bodyExcelIf(_data[i].outputDate, 1), t: "d", s: styleColor1, z: "dd/mm/yyyy" },
                                    { v: self.bodyExcelIf(data1[l].line, 0), t: "s", s: styleColor1 },
                                    { v: self.bodyExcelIf(data1[l].confirmQty, 0), t: "n", s: styleColor2, z: "#,##0;-#,##0;0" },
                                    { v: self.bodyExcelIf(data1[l].duration_Confirm, 0), t: "n", s: styleColor2, z: "#,##0.00;-#,##0.00;0" },
                                    { v: self.bodyExcelIf(data1[l].total_Employee, 0), t: "n", s: styleColor2, z: "#,##0;-#,##0;0" },
                                    { v: self.bodyExcelIf(data1[l].working_Employee, 0), t: "n", s: styleColor2, z: "#,##0;-#,##0;0" },
                                    { v: self.bodyExcelIf(data1[l].normalWorkCal, 0), t: "n", s: styleColor2, z: "#,##0;-#,##0;0" },
                                    { v: self.bodyExcelIf(data1[l].overtime, 0), t: "n", s: styleColor2, z: "#,##0;-#,##0;0" },
                                ]
                            }
                            var data2 = _data[i].summarizeByDate;
                            data[data.length] = [
                                { v: self.bodyExcelIf(_data[i].outputDate, 1), t: "d", s: styleColor1, z: "dd/mm/yyyy" },
                                { v: "Total", t: "s", s: styleColor1 },
                                { v: self.bodyExcelIf(data2.confirmQty, 0), t: "n", s: styleColor2, z: "#,##0;-#,##0;0" },
                                { v: self.bodyExcelIf(data2.duration_Confirm, 0), t: "n", s: styleColor2, z: "#,##0.00;-#,##0.00;0" },
                                { v: self.bodyExcelIf(data2.total_Employee, 0), t: "n", s: styleColor2, z: "#,##0;-#,##0;0" },
                                { v: self.bodyExcelIf(data2.working_Employee, 0), t: "n", s: styleColor2, z: "#,##0;-#,##0;0" },
                                { v: self.bodyExcelIf(data2.normalWorkCal, 0), t: "n", s: styleColor2, z: "#,##0;-#,##0;0" },
                                { v: self.bodyExcelIf(data2.overtime, 0), t: "n", s: styleColor2, z: "#,##0;-#,##0;0" },
                            ]
                        }
                        break;//Excel1Sheets1
                    case 1:
                        for (var i = 0; i < _data.length; i++) {
                            var styleColor1 = "";
                            var styleColor2 = "";
                            if (i % 2 == 0) {
                                styleColor1 = style1;
                                styleColor2 = style3;
                            } else {
                                styleColor1 = style4;
                                styleColor2 = style5;
                            }
                            var data1 = _data[i].outputEveryHour;
                            var data2 = [
                                ['A', 'Normal : เช้า A', '08:00:00 - 09:00:00', 0, 0],//0
                                ['A', 'Normal : เช้า A', '09:00:00 - 10:00:00', 0, 0],//1
                                ['A', 'Normal : เช้า A', '10:00:00 - 11:00:00', 0, 0],//2
                                ['A', 'Normal : เช้า A', '11:00:00 - 12:00:00', 0, 0],//3
                                ['A', 'Normal : เช้า A', '12:00:00 - 13:00:00', 0, 0],//4
                                ['A', 'Normal : เช้า A', '13:00:00 - 14:00:00', 0, 0],//5
                                ['A', 'Normal : เช้า A', '14:00:00 - 15:00:00', 0, 0],//6
                                ['A', 'Normal : เช้า A', '15:00:00 - 16:00:00', 0, 0],//7
                                ['A', 'Normal : เช้า A', '16:00:00 - 17:00:00', 0, 0],//8
                                ['A', 'OT : เช้า A', '17:00:00 - 18:00:00', 0, 0],//9
                                ['A', 'OT : เช้า A', '18:00:00 - 19:00:00', 0, 0],//10
                                ['A', 'OT : เช้า A', '19:00:00 - 20:00:00', 0, 0],//11
                                ['B', 'Normal : เช้า B', '20:00:00 - 21:00:00', 0, 0],//12
                                ['B', 'Normal : เช้า B', '21:00:00 - 22:00:00', 0, 0],//13
                                ['B', 'Normal : เช้า B', '22:00:00 - 23:00:00', 0, 0],//14
                                ['B', 'Normal : เช้า B', '23:00:00 - 00:00:00', 0, 0],//15
                                ['B', 'Normal : เช้า B', '00:00:00 - 01:00:00', 0, 0],//16
                                ['B', 'Normal : เช้า B', '01:00:00 - 02:00:00', 0, 0],//17
                                ['B', 'Normal : เช้า B', '02:00:00 - 03:00:00', 0, 0],//18
                                ['B', 'Normal : เช้า B', '03:00:00 - 04:00:00', 0, 0],//19
                                ['B', 'Normal : เช้า B', '04:00:00 - 05:00:00', 0, 0],//20
                                ['B', 'OT : เช้า B', '05:00:00 - 06:00:00', 0, 0],//21
                                ['B', 'OT : เช้า B', '06:00:00 - 07:00:00', 0, 0],//22
                                ['B', 'OT : เช้า B', '07:00:00 - 08:00:00', 0, 0],//23
                            ];
                            for (var l = 0; l < data1.length; l++) {
                                switch (data1[l].hour) {
                                    case '00':
                                        data2[16][3] = data1[l].confirmQty;
                                        data2[16][4] = data1[l].duration_Confirm;
                                        break;
                                    case '01':
                                        data2[17][3] = data1[l].confirmQty;
                                        data2[17][4] = data1[l].duration_Confirm;
                                        break;
                                    case '02':
                                        data2[18][3] = data1[l].confirmQty;
                                        data2[18][4] = data1[l].duration_Confirm;
                                        break;
                                    case '03':
                                        data2[19][3] = data1[l].confirmQty;
                                        data2[19][4] = data1[l].duration_Confirm;
                                        break;
                                    case '04':
                                        data2[20][3] = data1[l].confirmQty;
                                        data2[20][4] = data1[l].duration_Confirm;
                                        break;
                                    case '05':
                                        data2[21][3] = data1[l].confirmQty;
                                        data2[21][4] = data1[l].duration_Confirm;
                                        break;
                                    case '06':
                                        data2[22][3] = data1[l].confirmQty;
                                        data2[22][4] = data1[l].duration_Confirm;
                                        break;
                                    case '07':
                                        data2[23][3] = data1[l].confirmQty;
                                        data2[23][4] = data1[l].duration_Confirm;
                                        break;
                                    case '08':
                                        data2[0][3] = data1[l].confirmQty;
                                        data2[0][4] = data1[l].duration_Confirm;
                                        break;
                                    case '09':
                                        data2[1][3] = data1[l].confirmQty;
                                        data2[1][4] = data1[l].duration_Confirm;
                                        break;
                                    case '10':
                                        data2[2][3] = data1[l].confirmQty;
                                        data2[2][4] = data1[l].duration_Confirm;
                                        break;
                                    case '11':
                                        data2[3][3] = data1[l].confirmQty;
                                        data2[3][4] = data1[l].duration_Confirm;
                                        break;
                                    case '12':
                                        data2[4][3] = data1[l].confirmQty;
                                        data2[4][4] = data1[l].duration_Confirm;
                                        break;
                                    case '13':
                                        data2[5][3] = data1[l].confirmQty;
                                        data2[5][4] = data1[l].duration_Confirm;
                                        break;
                                    case '14':
                                        data2[6][3] = data1[l].confirmQty;
                                        data2[6][4] = data1[l].duration_Confirm;
                                        break;
                                    case '15':
                                        data2[7][3] = data1[l].confirmQty;
                                        data2[7][4] = data1[l].duration_Confirm;
                                        break;
                                    case '16':
                                        data2[8][3] = data1[l].confirmQty;
                                        data2[8][4] = data1[l].duration_Confirm;
                                        break;
                                    case '17':
                                        data2[9][3] = data1[l].confirmQty;
                                        data2[9][4] = data1[l].duration_Confirm;
                                        break;
                                    case '18':
                                        data2[10][3] = data1[l].confirmQty;
                                        data2[10][4] = data1[l].duration_Confirm;
                                        break;
                                    case '19':
                                        data2[11][3] = data1[l].confirmQty;
                                        data2[11][4] = data1[l].duration_Confirm;
                                        break;
                                    case '20':
                                        data2[12][3] = data1[l].confirmQty;
                                        data2[12][4] = data1[l].duration_Confirm;
                                        break;
                                    case '21':
                                        data2[13][3] = data1[l].confirmQty;
                                        data2[13][4] = data1[l].duration_Confirm;
                                        break;
                                    case '22':
                                        data2[14][3] = data1[l].confirmQty;
                                        data2[14][4] = data1[l].duration_Confirm;
                                        break;
                                    case '23':
                                        data2[15][3] = data1[l].confirmQty;
                                        data2[15][4] = data1[l].duration_Confirm;
                                        break;
                                }
                            }

                            for (var l = 0; l < data2.length; l++) {
                                data[data.length] = [
                                    { v: self.bodyExcelIf(_data[i].outputDate, 1), t: "d", s: styleColor1, z: "dd/mm/yyyy" },
                                    { v: self.bodyExcelIf(data2[l][0], 0), t: "s", s: styleColor1 },
                                    { v: self.bodyExcelIf(data2[l][1], 0), t: "s", s: styleColor1 },
                                    { v: self.bodyExcelIf(data2[l][2], 0), t: "s", s: styleColor1 },
                                    { v: self.bodyExcelIf(data2[l][3], 0), t: "n", s: styleColor2, z: "#,##0;-#,##0;0" },
                                    { v: self.bodyExcelIf(data2[l][4], 0), t: "n", s: styleColor2, z: "#,##0.00;-#,##0.00;0" },
                                ]
                            }
                        }
                        break;//Excel1Sheets2
                    case 2:
                        for (var i = 0; i < _data.length; i++) {
                            var styleColor1 = "";
                            var styleColor2 = "";
                            var styleColor3 = "";
                            if (i % 2 == 0) {
                                styleColor1 = style1;
                                styleColor2 = style2;
                                styleColor3 = style3;
                            } else {
                                styleColor1 = style4;
                                styleColor2 = style6;
                                styleColor3 = style5;
                            }

                            var data1 = _data[i].outputDetail;
                            for (var l = 0; l < data1.length; l++) {
                                data[data.length] = [
                                    { v: self.bodyExcelIf(_data[i].outputDate, 1), t: "d", s: styleColor1, z: "dd/mm/yyyy" },
                                    { v: self.bodyExcelIf(data1[l].confID, 0), t: "s", s: styleColor1 },
                                    { v: self.bodyExcelIf(data1[l].line, 0), t: "s", s: styleColor1 },
                                    { v: self.bodyExcelIf(data1[l].outPutDateTime2, 2), t: "d", s: styleColor1, z: "dd/mm/yyyy hh:mm:ss" },
                                    { v: self.bodyExcelIf(data1[l].productID, 0), t: "s", s: styleColor1 },
                                    { v: self.bodyExcelIf(data1[l].productText, 0), t: "s", s: styleColor2 },
                                    { v: self.bodyExcelIf(data1[l].confirmQty, 0), t: "n", s: styleColor3, z: "#,##0;-#,##0;0" },
                                    { v: self.bodyExcelIf(data1[l].duration_Confirm, 0), t: "n", s: styleColor3, z: "#,##0.00;-#,##0.00;0" },
                                ]
                            }
                        }
                        break;//Excel1Sheets1
                }
                //-----
                return data;
            }

            this.bodyExcelIf = function (_data, _n) {
                var data;
                //-----
                switch (_n) {
                    case 0:
                        if (_data != null) {
                            data = _data;
                        } else {
                            data = "";
                        }
                        break;//if ? _data : ""
                    case 1:
                        if (_data != "") {
                            var data1 = returnDate(_data.replace('.', '/').replace('.', '/'), 1);
                            var data2 = new Date(data1)
                            data2 = data2.setSeconds(data2.getSeconds() - 25204);
                            data = new Date(data2).toISOString();
                        }
                        break;//show วันที่ ไม่มีเวลา
                    case 2:
                        if (_data != "") {
                            var data2 = new Date(_data)
                            data2 = data2.setSeconds(data2.getSeconds() - 4);
                            data = new Date(data2).toISOString();
                        }
                        break;//show วันที่และเวลา
                    //case : break;
                }
                //-----
                return data;
            }

            function s2ab(s) {
                var buf = new ArrayBuffer(s.length);
                var view = new Uint8Array(buf);
                for (var i = 0; i < s.length; i++) view[i] = s.charCodeAt(i) & 0xFF;
                return buf;
            }

            document.getElementById("divLoading").style.display = "none";
        }]);