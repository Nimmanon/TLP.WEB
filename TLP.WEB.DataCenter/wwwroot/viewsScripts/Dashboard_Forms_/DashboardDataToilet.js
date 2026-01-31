// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            this.items = [];
            this.selectItem = '';
            var dataGraph3 = [0, 0, 0, 0, 0, 0];
            var dataGraph5 = [0, 0, 0, 0, 0, 0];
            var m = [0, 0, 0, 0];
            var w = [0, 0, 0, 0];
            var v = [];
            var y = 0;
            var c1 = "";
            var c2 = "";
            var dataSex = [];
            this.modalUserToilet = { "Id": "", "Name": "", "P": 0, "NP": 0, "Sex": "" };
            this.modalMessage = "";

            $('#dateTimeToilet').daterangepicker({
                autoApply: true,
                timePicker: false,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            var dd = new Date();
            var currentDate = dd.getDate().toString().padStart(2, '0') + "/" + (dd.getMonth() + 1).toString().padStart(2, '0') + "/" + dd.getFullYear().toString();

            var table1 = $("#table1").DataTable({
                "autoWidth": false,
                "columns": [
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    { "width": "10%" },
                ],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            var table2 = $("#table2").DataTable({
                "autoWidth": false,
                "scrollY": 422,
                "createdRow": function (row, data, index) {
                    if (data[1] == "" || data[2] == "") {
                        $('td', row).css('background-color', 'red');
                        $('td', row).css('color', 'white');
                    }
                },
                "order": [
                    [1, "asc"],
                ],
                "dom": "<'row'<'btn mb-1'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
                buttons: [
                    {
                        extend: 'excel',
                        text: 'Excel',
                        className: 'btn btn-primary'
                    }
                ],
            });

            this.listDepartment = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QueryBiosoft/GetDepartment'

                }).then(function successCallback(response) {
                    for (var i = 0; i < response.data.length; i++) {
                        self.items[i] = { text: response.data[i].departmentName, value: response.data[i].departmentId };
                    }
                    self.selectItem = self.items[0];
                    document.getElementById("loading").style.display = "none";
                }, function (response) {
                    document.getElementById("loading").style.display = "none";
                    $('#modal-Error').modal('show');
                    self.modalMessage = response.data;
                });
            }

            this.getDataDashboardDataToilet = function () {
                document.getElementById("loading").style.display = "block";
                var d = document.getElementById("dateTimeToilet").value;
                v = d.split(" - ");
                v[0] = "/" + (v[0] == "" ? currentDate : v[0].toString().replace('/', '%2F').replace('/', '%2F'));
                v[1] = "/" + (v[1] == "" ? currentDate : v[1].toString().replace('/', '%2F').replace('/', '%2F'));

                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Report/GetScanDoorLock_Summarize' + v[0] + '' + v[1] + '/' + self.selectItem.value + '/' + document.getElementById("percent").value

                }).then(function successCallback(response) {
                    document.getElementById("loading").style.display = "none";
                    c1 = "";
                    c2 = "";
                    table1.clear().draw();
                    dataSex = [];
                    dataSex = response.data;
                    m = [0, 0, 0, 0];
                    w = [0, 0, 0, 0];
                    dataGraph3 = [0, 0, 0, 0, 0, 0];
                    for (var i = 0; i < response.data.length; i++) {
                        response.data[i].count_Error = response.data[i].count_Error == null ? 0 : response.data[i].count_Error;
                        response.data[i].count_Use = response.data[i].count_Use == null ? 0 : response.data[i].count_Use;
                        response.data[i].percent_Use_Time = response.data[i].percent_Use_Time == null ? 0 : response.data[i].percent_Use_Time;
                        var str = response.data[i].divisionName;
                        response.data[i].divisionName = str == null ? "" : str.trim();
                        str = response.data[i].unitName;
                        response.data[i].unitName = str == null ? "" : str.trim();
                        dataGraph3[0] = dataGraph3[0] + response.data[i].locat_1;
                        dataGraph3[1] = dataGraph3[1] + response.data[i].locat_2;
                        dataGraph3[2] = dataGraph3[2] + response.data[i].locat_3;
                        dataGraph3[3] = dataGraph3[3] + response.data[i].locat_4;
                        dataGraph3[4] = dataGraph3[4] + response.data[i].locat_5;
                        dataGraph3[5] = dataGraph3[5] + response.data[i].locat_6;

                        if (response.data[i].sex == "ชาย") {
                            m[0] = m[0] + 1;
                            m[1] = m[1] + (100 - response.data[i].percent_Use_Time);
                            m[2] = m[2] + response.data[i].percent_Use_Time;
                            if (response.data[i].total_Minute != 0) {
                                m[3] = m[3] + 1;
                            }
                        }

                        if (response.data[i].sex == "หญิง") {
                            w[0] = w[0] + 1;
                            w[1] = w[1] + (100 - response.data[i].percent_Use_Time);
                            w[2] = w[2] + response.data[i].percent_Use_Time;
                            if (response.data[i].total_Minute != 0) {
                                w[3] = w[3] + 1;
                            }
                        }
                    }

                    for (var i = 0; i < response.data.length; i++) {
                        var v = "";
                        if (response.data[i].percent_Use_Time >= 100) {
                            v = "<div class=\"progress progress active bg-success\" style=\"height: 1.5rem;\"><div class=\"progress-bar bg-danger \" role=\"progressbar\" aria-valuenow=\"20\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: " + response.data[i].percent_Use_Time + "%\"></div><div style =\"position: absolute;text-align: center;width: 100%;color:#ffffff;font-size: 16px; font-weight: bold;\">" + response.data[i].percent_Use_Time + "%</div></div>";
                        } else {
                            v = "<div class=\"progress progress active bg-success\" style=\"height: 1.5rem;\"><div class=\"progress-bar bg-dark \" role=\"progressbar\" aria-valuenow=\"20\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: " + response.data[i].percent_Use_Time + "%\"></div><div style =\"position: absolute;text-align: center;width: 100%;color:#ffffff;font-size: 16px; font-weight: bold;\">" + response.data[i].percent_Use_Time + "%</div></div>";
                        }

                        table1.row.add([
                            "<button type=\"button\" class=\"btn btn-primary\">View</button>",
                            response.data[i].employee,
                            response.data[i].name,
                            response.data[i].divisionName,
                            response.data[i].unitName,
                            self.HTime(response.data[i].total_Minute),
                            document.getElementById('percent').value,
                            self.HTime(response.data[i].use_Time),
                            response.data[i].count_Error + "/" + response.data[i].count_Use + "/" + response.data[i].percent_Use_Time + "%",
                            v
                        ]).draw(false);
                    }

                    table1.destroy();
                    y = 0;

                    table1 = $("#table1").DataTable({
                        "autoWidth": false,
                        "columns": [
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            null,
                            { "width": "10%" },
                        ],
                        "dom": "<'row'<'btn mb-1'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                            "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
                        initComplete: function () {
                            this.api().columns().every(function () {
                                var column = this;
                                if (y == 3 || y == 4) {
                                    var select = $('<select class="form-control"><option value="">ดูทั้งหมด</option></select>')
                                        .appendTo($(column.footer()).empty())
                                        .on('change', function () {
                                            var val = $.fn.dataTable.util.escapeRegex(
                                                $(this).val()
                                            );
                                            if (val == "0") {
                                                column
                                                    .search('^$', true, false)
                                                    .draw();

                                            } else {
                                                column
                                                    .search(val ? '^' + val + '$' : '', true, false)
                                                    .draw();
                                            }
                                            if (column[0][0] == 3) {
                                                c1 = val.replace(/[\\]/g, '');
                                            } else if (column[0][0] == 4) {
                                                c2 = val.replace(/[\\]/g, '');
                                            }
                                           
                                            self.selectGetData(response.data, c1, c2)
                                        });

                                    column.data().unique().sort().each(function (d, j) {
                                        var d1 = d;
                                        var d2 = d;
                                        if (d == "") {
                                            d1 = '0';
                                            d2 = '';
                                        }
                                        select.append('<option value="' + d1 + '">' + d2 + '</option>')
                                    });
                                }
                                y++;
                            });
                        },
                        buttons: [
                            {
                                extend: 'excel',
                                text: 'Excel',
                                className: 'btn btn-primary'
                            }
                        ],
                    });

                    self.graph3();
                    self.graph1();
                    self.graph2();
                }, function (response) {
                    document.getElementById("loading").style.display = "none";
                    $('#modal-Error').modal('show');
                    self.modalMessage = response.data;
                });
            }

            this.selectGetData = function (nn, mm1, mm2) {
                m = [0, 0, 0, 0];
                w = [0, 0, 0, 0];
                dataGraph3 = [0, 0, 0, 0, 0, 0];
                var d1 = '';
                var d2 = '';
                if (mm1 == "") {
                    d1 = nn;
                } else {
                    if (mm1 == 0) {
                        mm1 = "";
                    }
                    d1 = nn.filter(x => x.divisionName == mm1);
                }

                if (mm2 == "") {
                    d2 = d1;
                } else {
                    if (mm2 == 0) {
                        mm2 = "";
                    }
                    d2 = d1.filter(x => x.unitName == mm2);
                }
                for (var l = 0; l < d2.length; l++) {
                    dataGraph3[0] = dataGraph3[0] + d2[l].locat_1;
                    dataGraph3[1] = dataGraph3[1] + d2[l].locat_2;
                    dataGraph3[2] = dataGraph3[2] + d2[l].locat_3;
                    dataGraph3[3] = dataGraph3[3] + d2[l].locat_4;
                    dataGraph3[4] = dataGraph3[4] + d2[l].locat_5;
                    dataGraph3[5] = dataGraph3[5] + d2[l].locat_6;
                    if (d2[l].sex == "ชาย") {
                        m[0] = m[0] + 1;
                        m[1] = m[1] + (100 - d2[l].percent_Use_Time);
                        m[2] = m[2] + d2[l].percent_Use_Time;
                        if (d2[l].total_Minute != 0) {
                            m[3] = m[3] + 1;
                        }
                    }
                    if (d2[l].sex == "หญิง") {
                        w[0] = w[0] + 1;
                        w[1] = w[1] + (100 - d2[l].percent_Use_Time);
                        w[2] = w[2] + d2[l].percent_Use_Time;
                        if (d2[l].total_Minute != 0) {
                            w[3] = w[3] + 1;
                        }
                    }
                }
                self.graph3();
                self.graph1();
                self.graph2();
            }

            this.HTime = function (n) {
                var r = "";
                var h = parseInt(n / 60);
                var m = n - (h * 60);
                var mm = m < 10 ? "0" + m : m;
                r = h + ":" + mm;
                return r;
            }

            $('#table1 tbody').on('click', 'button', function () {
                var data = table1.row($(this).parents('tr')).data();
                self.modalUserToilet.Id = data[1];
                self.modalUserToilet.Name = data[2];
                var a = data[8].split("/");
                self.modalUserToilet.P = Number(a[2].substring(0, a[2].length - 1));
                self.modalUserToilet.NP = self.modalUserToilet.P > 100 ? 0 : 100 - self.modalUserToilet.P;
                self.modalUserToilet.Sex = dataSex.find(x => x.employee == self.modalUserToilet.Id).sex;
                self.listUserToile(data[1]);
            });

            this.listUserToile = function (n) {
                document.getElementById("loading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Report/GetScanWorkingTime_ByDate' + v[0] + '' + v[1] + '/' + n

                }).then(function successCallback(response) {
                    document.getElementById("loading").style.display = "none";
                    $('#modal-xl').css('display', 'block');
                    table2.columns.adjust().draw();
                    table2.clear().draw();
                    dataGraph5 = [0, 0, 0, 0, 0, 0];
                    for (var i = 0; i < response.data.length; i++) {
                        dataGraph5[response.data[i].locationId - 1] = dataGraph5[response.data[i].locationId - 1] + 1;
                        table2.row.add([
                            response.data[i].locationName,
                            response.data[i].startDate == null ? "" : new Date(response.data[i].startDate).toLocaleString('pt-BR'),
                            response.data[i].endDate == null ? "" : new Date(response.data[i].endDate).toLocaleString('pt-BR'),
                            response.data[i].startDate == null || response.data[i].endDate == null ? "<div style=\"font-weight: bold; color: white\">" + response.data[i].difftime_Total_Minute + "</div>" : "<div style=\"font-weight: bold; color: red\">" + response.data[i].difftime_Total_Minute + "</div>",
                            response.data[i].breaktime_Total_Minute,
                            ""
                        ]).draw(false);
                    }

                    self.graph4();
                    self.graph5();
                    $('#modal-xl').modal('show');
                }, function (response) {

                    document.getElementById("loading").style.display = "none";
                    $('#modal-Error').modal('show');
                    self.modalMessage = response.data;
                });
            }

            this.graph1 = function () {
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    },
                    colors: ['#000000', '#7CB5EC']
                });
                Highcharts.chart('container1', {
                    title: {
                        text: 'ผู้ชายจำนวน ' + m[0],
                        align: 'center',
                        verticalAlign: 'middle',
                    },
                    tooltip: {
                        pointFormat: '<b>{point.y:.2f} %</b>',

                    },
                    credits: {
                        enabled: false
                    },
                    plotOptions: {
                        pie: {
                            dataLabels: {
                                enabled: true,
                                distance: -50,
                                style: {
                                    fontWeight: 'bold',
                                    color: 'white'
                                }
                            },
                        }
                    },
                    series: [{
                        type: 'pie',
                        innerSize: '50%',
                        data: [
                            ['เข้าห้องน้ำ', m[2] / m[3]],
                            ['ทำงาน', m[1] / m[3]]
                        ]
                    }]
                });
            }

            this.graph2 = function () {
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    },
                    colors: ['#000000', '#ff56ff']
                });
                Highcharts.chart('container2', {
                    title: {
                        text: 'ผู้หญิงจำนวน ' + w[0],
                        align: 'center',
                        verticalAlign: 'middle',
                    },
                    tooltip: {
                        pointFormat: '<b>{point.y:.2f} %</b>',

                    },
                    credits: {
                        enabled: false
                    },
                    plotOptions: {
                        pie: {
                            dataLabels: {
                                enabled: true,
                                distance: -50,
                                style: {
                                    fontWeight: 'bold',
                                    color: 'white'
                                }
                            },
                        }
                    },
                    series: [{
                        type: 'pie',
                        innerSize: '50%',
                        data: [
                            ['เข้าห้องน้ำ', w[2] / w[3]],
                            ['ทำงาน', w[1] / w[3]],
                        ]
                    }]
                });
            }

            this.graph3 = function () {
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    },
                    colors: ['#7CB5EC']
                });
                Highcharts.chart('container3', {

                    chart: {
                        polar: true,
                        type: 'line'
                    },
                    title: {
                        text: '',
                    },

                    pane: {
                        size: '80%'
                    },
                    credits: {
                        enabled: false
                    },
                    xAxis: {
                        categories: ['โรง1 ชั้น1 โรงอาหาร', 'โรง1 ชั้น1 ห้อง Crimpping', 'โรง1 ชั้น2 ออฟฟิศ', 'โรง1 ชั้น2 ไลน์ประกอบ', 'โรง1 ชั้น3 ลานอเนกประสงค์', 'โรง2 หลัง Stock จัดซื้อ'],
                        tickmarkPlacement: 'on',
                        lineWidth: 0
                    },

                    yAxis: {
                        gridLineInterpolation: 'polygon',
                        lineWidth: 0,
                        min: 0
                    },

                    tooltip: {
                        shared: true,
                        pointFormat: '<span">จำนวนเข้า: {point.y:,.0f} ครั้ง<br/>'
                    },

                    legend: {
                        align: 'right',
                        verticalAlign: 'middle',
                        layout: 'vertical'
                    },

                    series: [{
                        showInLegend: false,
                        type: 'area',
                        data: dataGraph3,
                        pointPlacement: 'on'
                    }]
                });

            }

            this.graph4 = function () {
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    },
                    colors: ['#000000', self.modalUserToilet.Sex == "ชาย" ? '#7CB5EC' : '#ff56ff']
                });
                Highcharts.chart('container4', {
                    title: {
                        text: '',
                        align: 'center',
                        verticalAlign: 'middle',
                    },
                    tooltip: {
                        pointFormat: '<b>{point.y:,.2f} %</b>',

                    },
                    credits: {
                        enabled: false
                    },
                    plotOptions: {
                        pie: {
                            dataLabels: {
                                enabled: true,
                                distance: -50,
                                style: {
                                    fontWeight: 'bold',
                                    color: 'white'
                                }
                            },
                        }
                    },
                    series: [{
                        type: 'pie',
                        innerSize: '50%',
                        data: [
                            ['เข้าห้องน้ำ', self.modalUserToilet.P],
                            ['ทำงาน', self.modalUserToilet.NP],
                        ]
                    }]
                });
            }

            this.graph5 = function () {
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    },
                    colors: ['#7CB5EC']
                });
                Highcharts.chart('container5', {

                    chart: {
                        polar: true,
                        type: 'line'
                    },
                    title: {
                        text: '',
                    },

                    pane: {
                        size: '80%'
                    },
                    credits: {
                        enabled: false
                    },
                    xAxis: {
                        categories: ['โรง1 ชั้น1 โรงอาหาร', 'โรง1 ชั้น1 ห้อง Crimpping', 'โรง1 ชั้น2 ออฟฟิศ', 'โรง1 ชั้น2 ไลน์ประกอบ', 'โรง1 ชั้น3 ลานอเนกประสงค์', 'โรง2 หลัง Stock จัดซื้อ'],
                        tickmarkPlacement: 'on',
                        lineWidth: 0
                    },

                    yAxis: {
                        gridLineInterpolation: 'polygon',
                        lineWidth: 0,
                        min: 0
                    },

                    tooltip: {
                        shared: true,
                        pointFormat: '<span">จำนวนเข้า: {point.y:,.0f} ครั้ง<br/>'
                    },

                    legend: {
                        align: 'right',
                        verticalAlign: 'middle',
                        layout: 'vertical'
                    },

                    series: [{
                        showInLegend: false,
                        type: 'area',
                        data: dataGraph5,
                        pointPlacement: 'on'
                    }]
                });

            }

            self.listDepartment();
        }]);