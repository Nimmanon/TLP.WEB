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
            var dataAll1 = [];
            var dataAll2 = [];
            var dataPost1 = [];
            var date = new Date();
            date.setDate(date.getDate() - 1);

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input type="text" class="search" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").DataTable({
                'initComplete': function () {
                    this.api().columns().every(function () {
                        var that = this;
                        $('input.search', this.footer()).on('keyup change clear', function () {
                            if (that.search() !== this.value) {
                                that
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    });
                    $("th").removeClass('sorting_asc');
                },
                "columnDefs": [
                    { "targets": [0], "width": "10%", "type": "date-uk", },
                    { "targets": [1], "width": "8%", },
                    { "targets": [2], "width": "10%", },
                    { "targets": [3], "width": "6%", },
                    { "targets": [4], "width": "6%", },
                    { "targets": [5], "width": "6%", },
                    { "targets": [6], "width": "12%", },//
                    { "targets": [7], "width": "6%", },
                    { "targets": [8], "width": "6%", },
                    { "targets": [9], "width": "12%", },//
                    { "targets": [10], "width": "6%", },
                    { "targets": [11], "width": "6%", },
                    { "targets": [12], "width": "6%", },
                    { 'targets': [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 'orderable': false, },
                ],
                "buttons": [
                    {
                        'extend': 'excel',
                        'text': 'Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        "title": 'Machine_Data_By_Date_' + returnDate(new Date(), 8),
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
                        }
                    },
                ],
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            jQuery.extend(jQuery.fn.dataTableExt.oSort, {
                "date-uk-pre": function (a) {
                    var ukDatea = a.split("/");
                    return (ukDatea[2] + ukDatea[1] + ukDatea[0]) * 1;
                },

                "date-uk-asc": function (a, b) {
                    return a < b ? -1 : a > b ? 1 : 0;
                },

                "date-uk-desc": function (a, b) {
                    return a < b ? 1 : a > b ? -1 : 0;
                }
            });

            this.dataShow1 = [];

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataAip1 = function () {

                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPIMobile() + '/MachineData/MachineList',
                }).then(function successCallback(response) {
                    dataAll1 = [];
                    dataAll1 = response.data;
                    self.getDataShow1();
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

            this.getDataAip2 = function () {
                var data = JSON.stringify(dataPost1);
                var fDate = document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var tDate = document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                $http({
                    method: 'Post',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPIMobile() +'/MachineData/MachineCurrentEvent/List/ByDate?fDate=' + fDate + '&tDate=' + tDate,
                    data: data
                }).then(function successCallback(response) {
                    dataAll2 = [];
                    dataAll2 = response.data;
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

            this.clickCheckedMachine1 = function (n1) {
                if (document.getElementById(n1).checked == true) {
                    var d1 = document.getElementsByName(n1)
                    for (var i = 0; i < d1.length; i++) {
                        d1[i].checked = true
                    }
                } else if (document.getElementById(n1).checked == false) {
                    var d1 = document.getElementsByName(n1)
                    for (var i = 0; i < d1.length; i++) {
                        d1[i].checked = false
                    }
                }
            }

            this.clickCheckedMachine2 = function (n1) {
                var d1 = document.getElementsByName(n1)
                var d2 = true;
                for (var i = 0; i < d1.length; i++) {
                    if (d1[i].checked == false) {
                        d2 = false
                    }
                }
                document.getElementById(n1).checked = d2;
            }

            this.clickDataMachine = function () {
                $('#modalMachineList').modal('show');
            }

            this.getDataShow1 = function () {
                for (var i = 0; i < dataAll1.length; i++) {
                    var d1 = {
                        'id': 'm' + i,
                        'macGroup': dataAll1[i].macGroup,
                        'mac': dataAll1[i].mac,
                    }
                    self.dataShow1[i] = d1;
                }
            }

            this.clickGetDataApi2 = function () {
                document.getElementById("divLoading").style.display = "block";
                var data = [];
                var d1 = [];
                for (var i = 0; i < self.dataShow1.length; i++) {
                    d1 = [];
                    d1 = document.getElementsByName(self.dataShow1[i].id)
                    for (var l = 0; l < d1.length; l++) {
                        if (d1[l].checked == true) {
                            data[data.length] = {
                                "machineId": d1[l].value
                            }
                        }
                    }
                }
                dataPost1 = data;
                $('#modalMachineList').modal('hide');
                self.getDataAip2();
            }

            this.getHighcharts1 = function () {
                var data = {
                    text: [],
                    data1: [],//A
                    data2: [],//B
                    data3: [],//B
                }

                for (var i = (dataAll2.summarize.length - 1); i >= 0; i--) {
                    data.text[data.text.length] = returnDate(dataAll2.summarize[i].workDate, 0);
                    data.data1[data.data1.length] = {
                        y: returnNumber(returnNumber(dataAll2.summarize[i].a_OEE, 1), 3),
                        dataLabels: {
                            enabled: true,
                            format: '{point.y:.2f}%',
                            color: self.colorCss(returnNumber(returnNumber(dataAll2.summarize[i].a_OEE, 1), 3)),
                            textOutline: 'none'
                        }
                    }
                    data.data2[data.data2.length] = {
                        y: returnNumber(returnNumber(dataAll2.summarize[i].b_OEE, 1), 3),
                        dataLabels: {
                            enabled: true,
                            format: '{point.y:.2f}%',
                            color: self.colorCss(returnNumber(returnNumber(dataAll2.summarize[i].b_OEE, 1), 3)),
                            textOutline: 'none'
                        }
                    }
                    data.data3[data.data3.length] = 100;
                }

                self.highcharts1(data);
            }

            this.getHighcharts2 = function () {
                var data = {
                    text: [],
                    data1: [],
                }
                var text = _.union(_.pluck(dataAll2.detail, 'workDate'));

                for (var i = (text.length - 1); i >= 0; i--) {
                    data.text[data.text.length] = text[i];
                }

                for (var i = 0; i < data.text.length; i++) {
                    var d = _.where(dataAll2.detail, { workDate: data.text[i] });
                    data.data1[i] = _.reduce(_.flatten([_.pluck(d, 'a_MaxActual'), _.pluck(d, 'b_MaxActual')]), function (memo, num) { return memo + num; }, 0);
                    data.text[i] = returnDate(data.text[i], 0)
                }

                self.highcharts2(data);
            }

            this.highcharts1 = function (n) {
                Highcharts.chart('container1', {
                    title: {
                        text: null
                    },
                    xAxis: {
                        categories: n.text
                    },
                    yAxis: {
                        min: 0,
                        title: {
                            text: null
                        },
                    },
                    legend: {
                        shadow: false
                    },
                    tooltip: {
                        shared: true,
                        valueSuffix: '%'
                    },
                    plotOptions: {
                        column: {
                            grouping: false,
                            shadow: false,
                            borderWidth: 0
                        },
                        series: {
                            borderWidth: 0,
                            dataLabels: {
                                enabled: false,
                            },
                            point: {
                                events: {
                                    click: function (event) {
                                        var d = returnDate(this.category, 2);
                                        self.getHighcharts1Edit(d);
                                        self.getDataTable1(d);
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
                        type: 'column',
                        name: 'กะ A',
                        data: n.data1,
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                        cursor: 'pointer',
                    }, {
                        type: 'column',
                        name: 'กะ B',
                        data: n.data2,
                        pointPadding: 0.3,
                        pointPlacement: 0.2,
                        cursor: 'pointer',
                    }, {
                        type: 'spline',
                        name: '%',
                        data: n.data3,
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[3],
                            fillColor: 'white'
                        }
                    }]
                });
                setTimeout(function () { $scope.$apply(); }, 100);
            }

            this.highcharts2 = function (n) {
                Highcharts.chart('container2', {
                    chart: {
                        type: 'column'
                    },

                    title: {
                        text: null
                    },

                    xAxis: {
                        categories: n.text
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    yAxis: {
                        allowDecimals: false,
                        min: 0,
                        title: {
                            text: null
                        },
                        stackLabels: {
                            enabled: true,
                        }
                    },

                    tooltip: {
                        formatter: function () {
                            return '<b>' + this.x + '</b><br/>' +
                                this.series.name + ': ' + this.y + '<br/>' +
                                'Total: ' + this.point.stackTotal;
                        }
                    },

                    plotOptions: {
                        column: {
                            stacking: 'normal'
                        }
                    },

                    series: [{
                        name: 'Actual',
                        data: n.data1,
                    }]
                });
                setTimeout(function () { $scope.$apply(); }, 100);
            }

            this.getHighcharts1Edit = function (n) {
                var data = {
                    text: [],
                    data1: [],//A
                    data2: [],//B
                    data3: [],//B
                }
                var dataWhere = _.where(dataAll2.detail, { workDate: n });

                data.text = _.pluck(dataWhere, 'machineId');

                for (var i = 0; i < data.text.length; i++) {
                    data.data1[i] = {
                        y: returnNumber(returnNumber(dataWhere[i].a_OEE, 1), 3),
                        dataLabels: {
                            enabled: true,
                            format: '{point.y:.2f}%',
                            color: self.colorCss(returnNumber(returnNumber(dataWhere[i].a_OEE, 1), 3)),
                            textOutline: 'none'
                        }
                    }
                    data.data2[i] = {
                        y: returnNumber(returnNumber(dataWhere[i].b_OEE, 1), 3),
                        dataLabels: {
                            enabled: true,
                            format: '{point.y:.2f}%',
                            color: self.colorCss(returnNumber(returnNumber(dataWhere[i].b_OEE, 1), 3)),
                            textOutline: 'none'
                        }
                    }
                    data.data3[i] = 100;
                }

                self.highcharts1Edit(data, n);
            }

            this.highcharts1Edit = function (n, m) {
                Highcharts.chart('container1', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: returnDate(m, 0)
                    },
                    xAxis: {
                        categories: n.text
                    },
                    yAxis: {
                        min: 0,
                        title: {
                            text: null
                        },
                    },
                    legend: {
                        shadow: false
                    },
                    tooltip: {
                        shared: true,
                        valueSuffix: '%'
                    },
                    plotOptions: {
                        column: {
                            grouping: false,
                            shadow: false,
                            borderWidth: 0
                        },
                        series: {
                            borderWidth: 0,
                            dataLabels: {
                                enabled: false,
                            }
                        }
                    },
                    exporting: {
                        enabled: true,
                        buttons: [{
                            text: 'Back',
                            onclick: function () {
                                self.getHighcharts1();
                                self.getDataTable1(null);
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
                    series: [{
                        name: 'กะ A',
                        data: n.data1,
                        pointPadding: 0.3,
                        pointPlacement: -0.2,
                        dataLabels: {
                            rotation: -90,
                            y: -20,
                            enabled: true,
                            format: '{point.y:.2f}%'
                        }
                    }, {
                        name: 'กะ B',
                        data: n.data2,
                        pointPadding: 0.3,
                        pointPlacement: 0.2,
                        dataLabels: {
                            rotation: -90,
                            y: -20,
                            enabled: true,
                            format: '{point.y:.2f}%'
                        }
                    }, {
                        type: 'spline',
                        name: '%',
                        data: n.data3,
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[3],
                            fillColor: 'white'
                        },
                    }]
                });
                setTimeout(function () { $scope.$apply(); }, 100);
            }

            this.getDataTable1 = function (n) {
                if (n != null) {
                    var dataWhere = _.where(dataAll2.detail, { workDate: n });
                    self.dataTable1(dataWhere);
                } else {
                    self.dataTable1(dataAll2.detail);
                }

            }

            this.dataTable1 = function (n) {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < n.length; i++) {
                    var col = [];
                    col[0] = returnDate(n[i].workDate, 0);
                    col[1] = n[i].machineId;
                    col[2] = n[i].machineName;
                    col[3] = returnNumber(n[i].stdPerHour, 0);
                    col[4] = returnNumber(n[i].a_Target, 0);
                    col[5] = returnNumber(n[i].a_MaxActual, 0);
                    col[6] = self.returnDataTable1(n[i], i, 5);
                    col[7] = returnNumber(n[i].b_Target, 0);
                    col[8] = returnNumber(n[i].b_MaxActual, 0);
                    col[9] = self.returnDataTable1(n[i], i, 8);
                    col[10] = returnNumber(n[i].appSlot_MC, 0);
                    col[11] = returnNumber(n[i].appSlot_AF, 0);
                    col[12] = returnNumber(n[i].appSlot_AR, 0);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
                $('.sorting_asc').removeClass('sorting_asc');
            }

            this.colorCss = function (n) {
                var r = {};
                if (n <= 25) { r = '#FF2A2A' }
                else if (n <= 40) { r = '#fed36d' }
                else if (n <= 55) { r = '#f5a707' }
                else if (n <= 70) { r = '#4FACFF' }
                else if (n <= 85) { r = '#a3d872' }
                else if (n > 85) { r = '#55BF3B' }
                else { r = '#e9ecef' }
                return r;
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 5:
                        r = '<div class="progress progress1 position-relative rounded-0">' +
                            '<div class="progress-bar" role= "progressbar" aria-valuenow="' + data.a_OEE + '" aria-valuemin="0" aria-valuemax="100" style="width:' + data.a_OEE + '%;background-color:' + self.colorCss(data.a_OEE) + '">' +
                            '<span class="justify-content-center d-flex position-absolute w-100 text-dark font-weight-bold">' + data.a_OEE + '%</span>' +
                            '</div>' +
                            '</div>';
                        break;
                    case 8:
                        r = '<div class="progress progress1 position-relative rounded-0">' +
                            '<div class="progress-bar" role= "progressbar" aria-valuenow="' + data.b_OEE + '" aria-valuemin="0" aria-valuemax="100" style="width:' + data.b_OEE + '%;background-color:' + self.colorCss(data.b_OEE) + '">' +
                            '<span class="justify-content-center d-flex position-absolute w-100 text-dark font-weight-bold">' + data.b_OEE + '%</span>' +
                            '</div>' +
                            '</div>';
                        break;
                }
                return r;
            }

            $('#inputFDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                maxDate: returnDate(date, 0),
                startDate: returnDate(date, 0),
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputTDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                minDate: document.getElementById('inputFDate').value,
                maxDate: returnDate(date, 0),
                startDate: returnDate(date, 0),
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputFDate').on('change', '', function () {
                $('#inputTDate').daterangepicker({
                    autoApply: true,
                    singleDatePicker: true,
                    showDropdowns: true,
                    minDate: document.getElementById('inputFDate').value,
                    maxDate: returnDate(date, 0),
                    startDate: returnDate(date, 0),
                    locale: {
                        format: 'DD/MM/YYYY'
                    }
                });
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            self.getDataAip1();

            document.getElementById("divLoading").style.display = "none";
        }]);