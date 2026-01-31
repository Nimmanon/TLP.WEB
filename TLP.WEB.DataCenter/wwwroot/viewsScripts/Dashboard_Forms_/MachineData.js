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
            var dataAll1 = null;
            var dataAll2 = null;
            var dataAll3 = null;
            var timeOut1GetDataAip2 = null;
            var timeOutLoopTime = null;
            var setIntErval = true;
            var screenHeight = 107;
            var setIntErvalTime = null;
            var screenHeightNumber = Math.ceil((window.innerHeight - 107 - 139) / 74);

            var dataPost1 = [];

            this.oeeShow1 = 0;

            this.colorCss7 = function (n) {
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

            $('#table1 thead td').each(function () {
                $(this).html('<div class="progress progress1 position-relative rounded-0">' +
                    '<div class="progress-bar" role="progressbar" aria-valuenow="' + self.oeeShow1 + '" aria-valuemin="0" aria-valuemax="100" style="width:' + self.oeeShow1 + '%;background-color:' + self.colorCss7(self.oeeShow1) + '">' +
                    '<span class="justify-content-center d-flex position-absolute w-100 text-dark font-weight-bold">' + self.oeeShow1 + '%</span>' +
                    '</div>' +
                    '</div>');
            });

            var table1 = $("#table1").DataTable({
                "columnDefs": [
                    { "targets": [0], "width": "19%", },
                    { "targets": [1], "width": "19%", },
                    { "targets": [2], "width": "14%", },
                    { "targets": [3], "width": "12%", },
                    { "targets": [4], "width": "12%", },
                    { "targets": [5], "width": "12%", },
                    { "targets": [6], "width": "12%", },
                    { 'targets': [7], "visible": false },
                ],
                "createdRow": function (row, data, index) {
                    if (data[7] == 0) {
                        $(row).css("background-color", "#ffffff");
                    } else if (data[7] == 1) {
                        $(row).css("background-color", "#f5c19f");//ส้ม
                    } else if (data[7] == 2) {
                        $(row).css("background-color", "#faf7cf");//เหลือง
                    } else if (data[7] == 3) {
                        $(row).css("background-color", "#f0adaf");//แดง
                    }

                    if (data[4] != '-') {
                        $('td', row).eq(4).css("color", "blue");
                        $('td', row).eq(4).css("font-weight", "bold");
                    }
                },
                "ordering": false,
                "autoWidth": false,
                "pageLength": -1,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            this.dataShow1 = [];
            this.dataShow2 = [];
            this.selectDataShow1 = true;
            this.divDataShow1 = true;
            this.sunMoon = true;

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
                $http({
                    method: 'Post',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPIMobile() + '/MachineData/MachineCurrentEvent/List',
                    data: data
                }).then(function successCallback(response) {
                    dataAll2 = response.data;
                    self.getDataShow2();
                    self.dataTable1();
                    if (setIntErval) {
                        setIntErvalTime = setInterval(function () {
                            window.scrollTo(0, screenHeight);
                            screenHeight += 74;
                            screenHeightNumber++;
                            if (screenHeightNumber > self.dataShow2.length) {
                                screenHeightNumber = Math.ceil((window.innerHeight - 107 - 139) / 74);
                                screenHeight = 107;
                            }
                        }, 30 * 1000);
                        setIntErval = false;
                    }
                    document.getElementById("divLoading").style.display = "none";
                    timeOut1GetDataAip2 = setTimeout(function () {
                        self.getDataAip2();
                    }, ((5 * 60) * 1000));
                }, function (response) {
                    console.log(response);
                    setTimeout(function () {
                        self.getDataAip2();
                    }, (30 * 1000));
                    //if (response.status == 400) {
                    //    self.modalMessage.method = response.config.method;
                    //    self.modalMessage.url = response.config.method;
                    //    self.modalMessage.status = response.status;
                    //    self.modalMessage.statusText = response.statusText;
                    //    self.modalMessage.xhrStatus = response.xhrStatus;
                    //    self.modalMessage.data = response.data;
                    //    $('#modalWarning').modal('show');
                    //} else {
                    //    self.modalMessage.method = response.config.method;
                    //    self.modalMessage.url = response.config.method;
                    //    self.modalMessage.status = response.status;
                    //    self.modalMessage.statusText = response.statusText;
                    //    self.modalMessage.xhrStatus = response.xhrStatus;
                    //    self.modalMessage.data = response.data;
                    //    $('#modalError').modal('show');
                    //}
                    //document.getElementById("divLoading").style.display = "none";
                });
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
                var url = window.location.search.replace('?', '');

                var data = [];

                for (var i = 0; i < url.length; i++) {
                    var d = _.where(self.dataShow1, { id: 'm' + url[i] })
                    if (d.length != 0) {
                        for (var l = 0; l < d[0].mac.length; l++) {
                            data[data.length] = d[0].mac[l]
                        }
                    }
                }

                if (url == '') {
                    $('#modalMachineList').modal('show');
                } else {
                    clearTimeout(setIntErvalTime);
                    setIntErval = true;
                    screenHeight = 107;
                    dataPost1 = data;
                    self.getDataAip2();
                }
            }

            this.getDataShow2 = function () {
                self.dataShow2 = [];

                for (var i = 0; i < dataAll2.length; i++) {
                    var d1 = {
                        'machineId': dataAll2[i].machineId,
                        'machineName': dataAll2[i].machineName,
                        'stdPerHour': returnNumber(dataAll2[i].stdPerHour, 7),
                        'appSlot_MC': returnNumber(dataAll2[i].appSlot_MC, 7),
                        'appSlot_AF': returnNumber(dataAll2[i].appSlot_AF, 7),
                        'appSlot_AR': returnNumber(dataAll2[i].appSlot_AR, 7),
                        'plcConnectText': dataAll2[i].plcConnectText,
                        'outOfService': dataAll2[i].outOfService,
                        'N_Target': 0,
                        'N_Actual': 0,
                        'O_Target': 0,
                        'O_Actual': 0,
                        'Oee': 0,
                    }
                    if (document.getElementById('sun').classList.contains('btn-primary')) {
                        d1.N_Target = returnNumber(dataAll2[i].detail.a_N_Target, 7);
                        d1.N_Actual = returnNumber(dataAll2[i].detail.a_N_MaxActual, 7);
                        d1.O_Target = returnNumber(dataAll2[i].detail.a_OT_Target, 7);
                        d1.O_Actual = returnNumber(dataAll2[i].detail.a_OT_MaxActual, 7);
                        d1.Oee = dataAll2[i].detail.a_OEE;
                    }

                    if (document.getElementById('moon').classList.contains('btn-primary')) {
                        d1.N_Target = returnNumber(dataAll2[i].detail.b_N_Target, 7);
                        d1.N_Actual = returnNumber(dataAll2[i].detail.b_N_MaxActual, 7);
                        d1.O_Target = returnNumber(dataAll2[i].detail.b_OT_Target, 7);
                        d1.O_Actual = returnNumber(dataAll2[i].detail.b_OT_MaxActual, 7);
                        d1.Oee = dataAll2[i].detail.b_OEE;
                    }

                    self.dataShow2[i] = d1;
                }


            }

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                var oee = 0;
                for (var i = 0; i < self.dataShow2.length; i++) {
                    var col = [];
                    col[0] = self.dataShow2[i].machineId;
                    col[1] = self.returnDataTable1(self.dataShow2[i], i, 1);
                    col[2] = returnNumber(self.dataShow2[i].stdPerHour, 7);
                    col[3] = returnNumber(self.dataShow2[i].N_Target, 7);
                    col[4] = self.returnDataTable1(self.dataShow2[i], i, 4);
                    col[5] = returnNumber(self.dataShow2[i].O_Target, 7);
                    col[6] = self.returnDataTable1(self.dataShow2[i], i, 6);
                    col[7] = self.dataShow2[i].outOfService;
                    dataTable1[i] = col;
                    oee += self.dataShow2[i].Oee;
                }
                table1.rows.add(dataTable1).draw();
                self.oeeShow1 = oee / self.dataShow2.length;
                $('#table1 thead td').each(function () {
                    $(this).html('<div class="progress progress1 position-relative rounded-0">' +
                        '<div class="progress-bar" role="progressbar" aria-valuenow="' + self.oeeShow1.toFixed(2) + '" aria-valuemin="0" aria-valuemax="100" style="width:' + self.oeeShow1.toFixed(2) + '%;background-color:' + self.colorCss7(self.oeeShow1.toFixed(2)) + '">' +
                        '<span class="justify-content-center d-flex position-absolute w-100 text-dark font-weight-bold">' + self.oeeShow1.toFixed(2) + '%</span>' +
                        '</div>' +
                        '</div>');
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
                clearTimeout(timeOut1GetDataAip2);
                dataPost1 = data;
                clearTimeout(setIntErvalTime);
                setIntErval = true;
                screenHeight = 107;
                $('#modalMachineList').modal('hide');
                self.getDataAip2();
            }

            this.colorCss1 = function (n) {
                var r = {};
                if (n == 0) {
                    r = { 'background-color': 'forestgreen', color: 'white', width: '40%', fontWeight: 'bolder', position: 'relative', display: 'inline-block' };
                } else if (n == 1) {
                    r = { 'background-color': '#ed8540', color: 'black', width: '40%', fontWeight: 'bolder', position: 'relative', display: 'inline-block' };
                } else if (n == 2) {
                    r = { 'background-color': '#f7e474', color: 'black', width: '40%', fontWeight: 'bolder', position: 'relative', display: 'inline-block' };
                } else if (n == 3) {
                    r = { 'background-color': '#ed3e44', color: 'black', width: '40%', fontWeight: 'bolder', position: 'relative', display: 'inline-block' };
                } else {
                    r = { width: '40%', fontWeight: 'bolder', position: 'relative', display: 'inline-block' };
                }
                return r;
            }

            this.colorCss2 = function (n) {
                var r = {};
                if (n == 0) {
                    r = { 'background-color': '#d2f9d2', color: 'black', width: '60%', fontWeight: 'bolder', position: 'relative', display: 'inline-block' };
                } else if (n == 1) {
                    r = { 'background-color': '#ed8540', color: 'black', width: '60%', fontWeight: 'bolder', position: 'relative', display: 'inline-block' };
                } else if (n == 2) {
                    r = { 'background-color': '#f7e474', color: 'black', width: '60%', fontWeight: 'bolder', position: 'relative', display: 'inline-block' };
                } else if (n == 3) {
                    r = { 'background-color': '#ed3e44', color: 'black', width: '60%', fontWeight: 'bolder', position: 'relative', display: 'inline-block' };
                } else {
                    r = { width: '60%', fontWeight: 'bolder', position: 'relative', display: 'inline-block' };
                }
                return r;
            }

            this.colorCss3 = function (n) {
                var r = {};
                if (n == 0) {
                    r = { width: '40%', position: 'relative', display: 'inline-block' };
                } else if (n == 1) {
                    r = { width: '40%', 'background-color': '#f5c19f', position: 'relative', display: 'inline-block' };
                } else if (n == 2) {
                    r = { width: '40%', 'background-color': '#faf7cf', position: 'relative', display: 'inline-block' };
                } else if (n == 3) {
                    r = { width: '40%', 'background-color': '#f0adaf', position: 'relative', display: 'inline-block' };
                } else {
                    r = { width: '40%', position: 'relative', display: 'inline-block' };
                }
                return r;
            }

            this.colorCss4 = function (n) {
                var r = {};
                if (n == 0) {
                    r = { width: '60%', position: 'relative', display: 'inline-block' };
                } else if (n == 1) {
                    r = { width: '60%', 'background-color': '#f5c19f', position: 'relative', display: 'inline-block' };
                } else if (n == 2) {
                    r = { width: '60%', 'background-color': '#faf7cf', position: 'relative', display: 'inline-block' };
                } else if (n == 3) {
                    r = { width: '60%', 'background-color': '#f0adaf', position: 'relative', display: 'inline-block' };
                } else {
                    r = { width: '60%', position: 'relative', display: 'inline-block' };
                }
                return r;
            }

            this.colorCss5 = function (n) {
                var r = {};
                if (n == 0) {
                    r = { width: '100%', position: 'relative', display: 'inline-block' };
                } else if (n == 1) {
                    r = { width: '100%', 'background-color': '#f5c19f', position: 'relative', display: 'inline-block' };
                } else if (n == 2) {
                    r = { width: '100%', 'background-color': '#faf7cf', position: 'relative', display: 'inline-block' };
                } else if (n == 3) {
                    r = { width: '100%', 'background-color': '#f0adaf', position: 'relative', display: 'inline-block' };
                } else {
                    r = { width: '100%', position: 'relative', display: 'inline-block' };
                }
                return r;
            }

            this.clickSunMoon = function (n) {
                if (n == 'sun') {
                    document.getElementById('sun').classList.add('btn-primary');
                    document.getElementById('sun').classList.remove('btn-default');

                    document.getElementById('moon').classList.add('btn-default');
                    document.getElementById('moon').classList.remove('btn-primary');
                    self.sunMoon = true;
                } else if (n == 'moon') {
                    document.getElementById('moon').classList.add('btn-primary');
                    document.getElementById('moon').classList.remove('btn-default');

                    document.getElementById('sun').classList.add('btn-default');
                    document.getElementById('sun').classList.remove('btn-primary');
                    self.sunMoon = false;
                }

                if (dataAll2 != null || dataAll2 != []) {
                    if (document.getElementById('sun').classList.contains('btn-primary')) {
                        for (var i = 0; i < dataAll2.length; i++) {
                            self.dataShow2[i].N_Target = returnNumber(dataAll2[i].detail.a_N_Target, 7);
                            self.dataShow2[i].N_Actual = returnNumber(dataAll2[i].detail.a_N_MaxActual, 7);
                            self.dataShow2[i].O_Target = returnNumber(dataAll2[i].detail.a_OT_Target, 7);
                            self.dataShow2[i].O_Actual = returnNumber(dataAll2[i].detail.a_OT_MaxActual, 7);
                            self.dataShow2[i].Oee = dataAll2[i].detail.a_OEE;
                        }
                    }

                    if (document.getElementById('moon').classList.contains('btn-primary')) {
                        for (var i = 0; i < dataAll2.length; i++) {
                            self.dataShow2[i].N_Target = returnNumber(dataAll2[i].detail.b_N_Target, 7);
                            self.dataShow2[i].N_Actual = returnNumber(dataAll2[i].detail.b_N_MaxActual, 7);
                            self.dataShow2[i].O_Target = returnNumber(dataAll2[i].detail.b_OT_Target, 7);
                            self.dataShow2[i].O_Actual = returnNumber(dataAll2[i].detail.b_OT_MaxActual, 7);
                            self.dataShow2[i].Oee = dataAll2[i].detail.b_OEE;
                        }
                    }
                    self.dataTable1();
                }
            }

            this.colorCss6 = function (n) {
                var r = {};
                if (n <= 25) {
                    r = { width: n + '%', 'background-color': '#FF2A2A' };
                } else if (n <= 40) {
                    r = { width: n + '%', 'background-color': '#fed36d' };
                } else if (n <= 55) {
                    r = { width: n + '%', 'background-color': '#f5a707' };
                } else if (n <= 70) {
                    r = { width: n + '%', 'background-color': '#4FACFF' };
                } else if (n <= 85) {
                    r = { width: n + '%', 'background-color': '#a3d872' };
                } else if (n > 85) {
                    r = { width: n + '%', 'background-color': '#55BF3B' };
                } else {
                    r = { width: n + '%', 'background-color': '#e9ecef' };
                }
                return r;
            }

            this.loopTimeSunMoon = function () {

                if (new Date().getHours() >= 8 && new Date().getHours() < 20) {
                    if ((timeOutLoopTime == null || timeOutLoopTime == true) && dataAll2 != null) {
                        self.clickSunMoon('sun');
                        timeOutLoopTime = false;
                    }
                } else if ((new Date().getHours() < 8 || new Date().getHours() >= 20)) {
                    if ((timeOutLoopTime == null || timeOutLoopTime == false) && dataAll2 != null) {
                        self.clickSunMoon('moon');
                        timeOutLoopTime = true;
                    }
                }

                setTimeout(function () {
                    self.loopTimeSunMoon();
                }, (1000));
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 1:
                        r = '<div class="progress progress1 position-relative rounded-0">' +
                            '<div class="progress-bar" role= "progressbar" aria-valuenow="' + data.Oee + '" aria-valuemin="0" aria-valuemax="100" style="width:' + data.Oee + '%;background-color:' + self.colorCss7(data.Oee) + '">' +
                            '<span class="justify-content-center d-flex position-absolute w-100 text-dark font-weight-bold">' + data.Oee + '%</span>' +
                            '</div>' +
                            '</div>';
                        break;
                    case 4:
                        if (data.N_Actual == 0) {
                            r = '-';
                        } else {
                            r = returnNumber(data.N_Actual, 7);
                        }
                        break;
                    case 6:
                        if (data.O_Actual == 0) {
                            r = '-';
                        } else {
                            r = returnNumber(data.O_Actual, 7);
                        }
                        break;
                }
                return r;
            }

            $('#selectData').on('change', '', function () {
                if (this.value == 0) {
                    self.selectDataShow1 = true;
                } else if (this.value == 1) {
                    self.selectDataShow1 = false;
                }
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            self.getDataAip1();

            self.loopTimeSunMoon();
        }]);