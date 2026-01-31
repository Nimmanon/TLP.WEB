// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;

            var data = [];

            var table1 = $("#table1").DataTable({
                "pageLength": 10,
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [5, 6], "visible": false },
                ],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table2 = $("#table2").DataTable({
                "pageLength": 10,
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [5, 6], "visible": false },
                ],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table3 = $("#table3").DataTable({
                "pageLength": 10,
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [5, 6], "visible": false },
                ],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table4 = $("#table4").DataTable({
                "pageLength": 10,
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [5, 6], "visible": false },
                ],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table5 = $("#table5").DataTable({
                "pageLength": 10,
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [5, 6], "visible": false },
                ],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table6 = $("#table6").DataTable({
                "pageLength": 10,
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [5, 6], "visible": false },
                ],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table7 = $("#table7").DataTable({
                "pageLength": 10,
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [5, 6], "visible": false },
                ],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table8 = $("#table8").DataTable({
                "pageLength": 10,
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [5, 6], "visible": false },
                ],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table9 = $("#table9").DataTable({
                "pageLength": 10,
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [5, 6], "visible": false },
                ],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table10 = $("#table10").DataTable({
                "pageLength": 10,
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [5, 6], "visible": false },
                ],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table11 = $("#table11").DataTable({
                "pageLength": 10,
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [5, 6], "visible": false },
                ],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table12 = $("#table12").DataTable({
                "pageLength": 10,
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [5, 6], "visible": false },
                ],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            this.modalMessage =  {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickCloseTable1 = function () {
                table1.clear().draw();
            }

            this.clickCloseTable2 = function () {
                table2.clear().draw();
            }

            this.clickCloseTable3 = function () {
                table3.clear().draw();
            }

            this.clickCloseTable4 = function () {
                table4.clear().draw();
            }

            this.clickCloseTable5 = function () {
                table5.clear().draw();
            }

            this.clickCloseTable6 = function () {
                table6.clear().draw();
            }

            this.clickCloseTable7 = function () {
                table7.clear().draw();
            }

            this.clickCloseTable8 = function () {
                table8.clear().draw();
            }

            this.clickCloseTable9 = function () {
                table9.clear().draw();
            }

            this.clickCloseTable10 = function () {
                table10.clear().draw();
            }

            this.clickCloseTable11 = function () {
                table11.clear().draw();
            }

            this.clickCloseTable12 = function () {
                table12.clear().draw();
            }

            this.clickModalSaveData = function () {
                document.getElementById("divLoading").style.display = "block";

                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Location'
                }).then(function successCallback(response) {
                    //1 โรงอาหาร
                    //2 ห้อง Crimping
                    //3 ออฟฟิศ
                    //4 ไลน์ประกอบ
                    //5 ลานอเนกประสงค์
                    //6 หลัง Stock จัดซื้อ
                    data = [];

                    if (table1.data().length != 0) {
                        for (var i = 0; i < table1.data().length; i++) {
                            var d = {
                                "id": 0,
                                "exT_DoorScannerLock_LocationId": 1,
                                "empId": table1.data()[i][1],
                                "iomd": table1.data()[i][5],
                                "useLogDatetime": table1.data()[i][6],
                            }
                            data[data.length] = d;
                        }
                    }

                    if (table2.data().length != 0) {
                        for (var i = 0; i < table2.data().length; i++) {
                            var d = {
                                "id": 0,
                                "exT_DoorScannerLock_LocationId": 1,
                                "empId": table2.data()[i][1],
                                "iomd": table2.data()[i][5],
                                "useLogDatetime": table2.data()[i][6],
                            }
                            data[data.length] = d;
                        }
                    }

                    if (table3.data().length != 0) {
                        for (var i = 0; i < table3.data().length; i++) {
                            var d = {
                                "id": 0,
                                "exT_DoorScannerLock_LocationId": 2,
                                "empId": table3.data()[i][1],
                                "iomd": table3.data()[i][5],
                                "useLogDatetime": table3.data()[i][6],
                            }
                            data[data.length] = d;
                        }
                    }

                    if (table4.data().length != 0) {
                        for (var i = 0; i < table4.data().length; i++) {
                            var d = {
                                "id": 0,
                                "exT_DoorScannerLock_LocationId": 2,
                                "empId": table4.data()[i][1],
                                "iomd": table4.data()[i][5],
                                "useLogDatetime": table4.data()[i][6],
                            }
                            data[data.length] = d;
                        }
                    }

                    if (table5.data().length != 0) {
                        for (var i = 0; i < table5.data().length; i++) {
                            var d = {
                                "id": 0,
                                "exT_DoorScannerLock_LocationId": 6,
                                "empId": table5.data()[i][1],
                                "iomd": table5.data()[i][5],
                                "useLogDatetime": table5.data()[i][6],
                            }
                            data[data.length] = d;
                        }
                    }

                    if (table6.data().length != 0) {
                        for (var i = 0; i < table6.data().length; i++) {
                            var d = {
                                "id": 0,
                                "exT_DoorScannerLock_LocationId": 6,
                                "empId": table6.data()[i][1],
                                "iomd": table6.data()[i][5],
                                "useLogDatetime": table6.data()[i][6],
                            }
                            data[data.length] = d;
                        }
                    }

                    if (table7.data().length != 0) {
                        for (var i = 0; i < table7.data().length; i++) {
                            var d = {
                                "id": 0,
                                "exT_DoorScannerLock_LocationId": 4,
                                "empId": table7.data()[i][1],
                                "iomd": table7.data()[i][5],
                                "useLogDatetime": table7.data()[i][6],
                            }
                            data[data.length] = d;
                        }
                    }

                    if (table8.data().length != 0) {
                        for (var i = 0; i < table8.data().length; i++) {
                            var d = {
                                "id": 0,
                                "exT_DoorScannerLock_LocationId": 4,
                                "empId": table8.data()[i][1],
                                "iomd": table8.data()[i][5],
                                "useLogDatetime": table8.data()[i][6],
                            }
                            data[data.length] = d;
                        }
                    }

                    if (table9.data().length != 0) {
                        for (var i = 0; i < table9.data().length; i++) {
                            var d = {
                                "id": 0,
                                "exT_DoorScannerLock_LocationId": 3,
                                "empId": table9.data()[i][1],
                                "iomd": table9.data()[i][5],
                                "useLogDatetime": table9.data()[i][6],
                            }
                            data[data.length] = d;
                        }
                    }

                    if (table10.data().length != 0) {
                        for (var i = 0; i < table10.data().length; i++) {
                            var d = {
                                "id": 0,
                                "exT_DoorScannerLock_LocationId": 3,
                                "empId": table10.data()[i][1],
                                "iomd": table10.data()[i][5],
                                "useLogDatetime": table10.data()[i][6],
                            }
                            data[data.length] = d;
                        }
                    }

                    if (table11.data().length != 0) {
                        for (var i = 0; i < table11.data().length; i++) {
                            var d = {
                                "id": 0,
                                "exT_DoorScannerLock_LocationId": 5,
                                "empId": table11.data()[i][1],
                                "iomd": table11.data()[i][5],
                                "useLogDatetime": table11.data()[i][6],
                            }
                            data[data.length] = d;
                        }
                    }

                    if (table12.data().length != 0) {
                        for (var i = 0; i < table12.data().length; i++) {
                            var d = {
                                "id": 0,
                                "exT_DoorScannerLock_LocationId": 5,
                                "empId": table12.data()[i][1],
                                "iomd": table12.data()[i][5],
                                "useLogDatetime": table12.data()[i][6],
                            }
                            data[data.length] = d;
                        }
                    }

                    if (data.length != 0) {
                        $('#modalSave').modal('show');
                    }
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

            this.clickSaveData = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalSave').modal('hide');
                var json = JSON.stringify(data);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: json,
                    url: linkAPI() + '/apiTLP/UserLog'
                }).then(function (response) {
                    $('#modalSaveOK').modal('show');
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

            this.clickCal = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/UserLog/fxCal_ScanDoorLock_Summarize/'
                }).then(function (response) {
                    $('#modalSaveOK').modal('show');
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

            this.returnDataTableAll = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data == 2305) {
                            r = 'เข้า';
                        }
                        if (data == 2306) {
                            r = 'ออก';
                        }
                        break;
                }
                return r;
            }

            $('#customFileTab11').on('change', '', function (evt) {
                var files = evt.target.files;
                if (this.files && this.files[0]) {
                    var myFile = this.files[0];
                    var reader = new FileReader();
                    reader.addEventListener('load', function (e) {
                        var a = e.target.result;
                        var cells = a.split('\n').map(function (el) { return el.split(/\s+/); });
                        document.getElementById('textTab11').innerHTML = files[0].name;
                        table1.clear().draw();
                        var dataTable1 = [];
                        for (var i = 2; i < cells.length - 1; i++) {
                            var col = [];
                            col[0] = i - 1;
                            col[1] = cells[i][2];
                            if (cells[i].length == 9) {
                                col[2] = cells[i][3];
                                col[3] = self.returnDataTableAll(cells[i][5], i, 0);
                                col[4] = returnDate(cells[i][6] + ' ' + cells[i][7], 4);
                                col[5] = cells[i][5];
                                col[6] = cells[i][6] + 'T' + cells[i][7];
                            } else {
                                col[2] = cells[i][3] + ' ' + cells[i][4];
                                col[3] = self.returnDataTableAll(cells[i][6], i, 0);
                                col[4] = returnDate(cells[i][7] + ' ' + cells[i][8], 4);
                                col[5] = cells[i][6];
                                col[6] = cells[i][7] + 'T' + cells[i][8];
                            }
                            dataTable1[dataTable1.length] = col;
                        }
                        table1.rows.add(dataTable1).draw();
                    });
                    reader.readAsBinaryString(myFile);
                }
            });

            $('#customFileTab12').on('change', '', function (evt) {
                var files = evt.target.files;
                if (this.files && this.files[0]) {
                    var myFile = this.files[0];
                    var reader = new FileReader();
                    reader.addEventListener('load', function (e) {
                        var a = e.target.result;
                        var cells = a.split('\n').map(function (el) { return el.split(/\s+/); });
                        document.getElementById('textTab12').innerHTML = files[0].name;
                        table2.clear().draw();
                        var dataTable2 = [];
                        for (var i = 2; i < cells.length - 1; i++) {
                            var col = [];
                            col[0] = i - 1;
                            col[1] = cells[i][2];
                            if (cells[i].length == 9) {
                                col[2] = cells[i][3];
                                col[3] = self.returnDataTableAll(cells[i][5], i, 0);
                                col[4] = returnDate(cells[i][6] + ' ' + cells[i][7], 4);
                                col[5] = cells[i][5];
                                col[6] = cells[i][6] + 'T' + cells[i][7];
                            } else {
                                col[2] = cells[i][3] + ' ' + cells[i][4];
                                col[3] = self.returnDataTableAll(cells[i][6], i, 0);
                                col[4] = returnDate(cells[i][7] + ' ' + cells[i][8], 4);
                                col[5] = cells[i][6];
                                col[6] = cells[i][7] + 'T' + cells[i][8];
                            }
                            dataTable2[dataTable2.length] = col;
                        }
                        table2.rows.add(dataTable2).draw();
                    });
                    reader.readAsBinaryString(myFile);
                }
            });

            $('#customFileTab21').on('change', '', function (evt) {
                var files = evt.target.files;
                if (this.files && this.files[0]) {
                    var myFile = this.files[0];
                    var reader = new FileReader();
                    reader.addEventListener('load', function (e) {
                        var a = e.target.result;
                        var cells = a.split('\n').map(function (el) { return el.split(/\s+/); });
                        document.getElementById('textTab21').innerHTML = files[0].name;
                        table3.clear().draw();
                        var dataTable3 = [];
                        for (var i = 2; i < cells.length - 1; i++) {
                            var col = [];
                            col[0] = i - 1;
                            col[1] = cells[i][2];
                            if (cells[i].length == 9) {
                                col[2] = cells[i][3];
                                col[3] = self.returnDataTableAll(cells[i][5], i, 0);
                                col[4] = returnDate(cells[i][6] + ' ' + cells[i][7], 4);
                                col[5] = cells[i][5];
                                col[6] = cells[i][6] + 'T' + cells[i][7];
                            } else {
                                col[2] = cells[i][3] + ' ' + cells[i][4];
                                col[3] = self.returnDataTableAll(cells[i][6], i, 0);
                                col[4] = returnDate(cells[i][7] + ' ' + cells[i][8], 4);
                                col[5] = cells[i][6];
                                col[6] = cells[i][7] + 'T' + cells[i][8];
                            }
                            dataTable3[dataTable3.length] = col;
                        }
                        table3.rows.add(dataTable3).draw();
                    });
                    reader.readAsBinaryString(myFile);
                }
            });

            $('#customFileTab22').on('change', '', function (evt) {
                var files = evt.target.files;
                if (this.files && this.files[0]) {
                    var myFile = this.files[0];
                    var reader = new FileReader();
                    reader.addEventListener('load', function (e) {
                        var a = e.target.result;
                        var cells = a.split('\n').map(function (el) { return el.split(/\s+/); });
                        document.getElementById('textTab22').innerHTML = files[0].name;
                        table4.clear().draw();
                        var dataTable4 = [];
                        for (var i = 2; i < cells.length - 1; i++) {
                            var col = [];
                            col[0] = i - 1;
                            col[1] = cells[i][2];
                            if (cells[i].length == 9) {
                                col[2] = cells[i][3];
                                col[3] = self.returnDataTableAll(cells[i][5], i, 0);
                                col[4] = returnDate(cells[i][6] + ' ' + cells[i][7], 4);
                                col[5] = cells[i][5];
                                col[6] = cells[i][6] + 'T' + cells[i][7];
                            } else {
                                col[2] = cells[i][3] + ' ' + cells[i][4];
                                col[3] = self.returnDataTableAll(cells[i][6], i, 0);
                                col[4] = returnDate(cells[i][7] + ' ' + cells[i][8], 4);
                                col[5] = cells[i][6];
                                col[6] = cells[i][7] + 'T' + cells[i][8];
                            }
                            dataTable4[dataTable4.length] = col;
                        }
                        table4.rows.add(dataTable4).draw();
                    });
                    reader.readAsBinaryString(myFile);
                }
            });

            $('#customFileTab31').on('change', '', function (evt) {
                var files = evt.target.files;
                if (this.files && this.files[0]) {
                    var myFile = this.files[0];
                    var reader = new FileReader();
                    reader.addEventListener('load', function (e) {
                        var a = e.target.result;
                        var cells = a.split('\n').map(function (el) { return el.split(/\s+/); });
                        document.getElementById('textTab31').innerHTML = files[0].name;
                        table5.clear().draw();
                        var dataTable5 = [];
                        for (var i = 2; i < cells.length - 1; i++) {
                            var col = [];
                            col[0] = i - 1;
                            col[1] = cells[i][2];
                            if (cells[i].length == 9) {
                                col[2] = cells[i][3];
                                col[3] = self.returnDataTableAll(cells[i][5], i, 0);
                                col[4] = returnDate(cells[i][6] + ' ' + cells[i][7], 4);
                                col[5] = cells[i][5];
                                col[6] = cells[i][6] + 'T' + cells[i][7];
                            } else {
                                col[2] = cells[i][3] + ' ' + cells[i][4];
                                col[3] = self.returnDataTableAll(cells[i][6], i, 0);
                                col[4] = returnDate(cells[i][7] + ' ' + cells[i][8], 4);
                                col[5] = cells[i][6];
                                col[6] = cells[i][7] + 'T' + cells[i][8];
                            }
                            dataTable5[dataTable5.length] = col;
                        }
                        table5.rows.add(dataTable5).draw();
                    });
                    reader.readAsBinaryString(myFile);
                }
            });

            $('#customFileTab32').on('change', '', function (evt) {
                var files = evt.target.files;
                if (this.files && this.files[0]) {
                    var myFile = this.files[0];
                    var reader = new FileReader();
                    reader.addEventListener('load', function (e) {
                        var a = e.target.result;
                        var cells = a.split('\n').map(function (el) { return el.split(/\s+/); });
                        document.getElementById('textTab32').innerHTML = files[0].name;
                        table6.clear().draw();
                        var dataTable6 = [];
                        for (var i = 2; i < cells.length - 1; i++) {
                            var col = [];
                            col[0] = i - 1;
                            col[1] = cells[i][2];
                            if (cells[i].length == 9) {
                                col[2] = cells[i][3];
                                col[3] = self.returnDataTableAll(cells[i][5], i, 0);
                                col[4] = returnDate(cells[i][6] + ' ' + cells[i][7], 4);
                                col[5] = cells[i][5];
                                col[6] = cells[i][6] + 'T' + cells[i][7];
                            } else {
                                col[2] = cells[i][3] + ' ' + cells[i][4];
                                col[3] = self.returnDataTableAll(cells[i][6], i, 0);
                                col[4] = returnDate(cells[i][7] + ' ' + cells[i][8], 4);
                                col[5] = cells[i][6];
                                col[6] = cells[i][7] + 'T' + cells[i][8];
                            }
                            dataTable6[dataTable6.length] = col;
                        }
                        table6.rows.add(dataTable6).draw();
                    });
                    reader.readAsBinaryString(myFile);
                }
            });

            $('#customFileTab41').on('change', '', function (evt) {
                var files = evt.target.files;
                if (this.files && this.files[0]) {
                    var myFile = this.files[0];
                    var reader = new FileReader();
                    reader.addEventListener('load', function (e) {
                        var a = e.target.result;
                        var cells = a.split('\n').map(function (el) { return el.split(/\s+/); });
                        document.getElementById('textTab41').innerHTML = files[0].name;
                        table7.clear().draw();
                        var dataTable7 = [];
                        for (var i = 2; i < cells.length - 1; i++) {
                            var col = [];
                            col[0] = i - 1;
                            col[1] = cells[i][2];
                            if (cells[i].length == 9) {
                                col[2] = cells[i][3];
                                col[3] = self.returnDataTableAll(cells[i][5], i, 0);
                                col[4] = returnDate(cells[i][6] + ' ' + cells[i][7], 4);
                                col[5] = cells[i][5];
                                col[6] = cells[i][6] + 'T' + cells[i][7];
                            } else {
                                col[2] = cells[i][3] + ' ' + cells[i][4];
                                col[3] = self.returnDataTableAll(cells[i][6], i, 0);
                                col[4] = returnDate(cells[i][7] + ' ' + cells[i][8], 4);
                                col[5] = cells[i][6];
                                col[6] = cells[i][7] + 'T' + cells[i][8];
                            }
                            dataTable7[dataTable7.length] = col;
                        }
                        table7.rows.add(dataTable7).draw();
                    });
                    reader.readAsBinaryString(myFile);
                }
            });

            $('#customFileTab42').on('change', '', function (evt) {
                var files = evt.target.files;
                if (this.files && this.files[0]) {
                    var myFile = this.files[0];
                    var reader = new FileReader();
                    reader.addEventListener('load', function (e) {
                        var a = e.target.result;
                        var cells = a.split('\n').map(function (el) { return el.split(/\s+/); });
                        document.getElementById('textTab42').innerHTML = files[0].name;
                        table8.clear().draw();
                        var dataTable8 = [];
                        for (var i = 2; i < cells.length - 1; i++) {
                            var col = [];
                            col[0] = i - 1;
                            col[1] = cells[i][2];
                            if (cells[i].length == 9) {
                                col[2] = cells[i][3];
                                col[3] = self.returnDataTableAll(cells[i][5], i, 0);
                                col[4] = returnDate(cells[i][6] + ' ' + cells[i][7], 4);
                                col[5] = cells[i][5];
                                col[6] = cells[i][6] + 'T' + cells[i][7];
                            } else {
                                col[2] = cells[i][3] + ' ' + cells[i][4];
                                col[3] = self.returnDataTableAll(cells[i][6], i, 0);
                                col[4] = returnDate(cells[i][7] + ' ' + cells[i][8], 4);
                                col[5] = cells[i][6];
                                col[6] = cells[i][7] + 'T' + cells[i][8];
                            }
                            dataTable8[dataTable8.length] = col;
                        }
                        table8.rows.add(dataTable8).draw();
                    });
                    reader.readAsBinaryString(myFile);
                }
            });

            $('#customFileTab51').on('change', '', function (evt) {
                var files = evt.target.files;
                if (this.files && this.files[0]) {
                    var myFile = this.files[0];
                    var reader = new FileReader();
                    reader.addEventListener('load', function (e) {
                        var a = e.target.result;
                        var cells = a.split('\n').map(function (el) { return el.split(/\s+/); });
                        document.getElementById('textTab51').innerHTML = files[0].name;
                        table9.clear().draw();
                        var dataTable9 = [];
                        for (var i = 2; i < cells.length - 1; i++) {
                            var col = [];
                            col[0] = i - 1;
                            col[1] = cells[i][2];
                            if (cells[i].length == 9) {
                                col[2] = cells[i][3];
                                col[3] = self.returnDataTableAll(cells[i][5], i, 0);
                                col[4] = returnDate(cells[i][6] + ' ' + cells[i][7], 4);
                                col[5] = cells[i][5];
                                col[6] = cells[i][6] + 'T' + cells[i][7];
                            } else {
                                col[2] = cells[i][3] + ' ' + cells[i][4];
                                col[3] = self.returnDataTableAll(cells[i][6], i, 0);
                                col[4] = returnDate(cells[i][7] + ' ' + cells[i][8], 4);
                                col[5] = cells[i][6];
                                col[6] = cells[i][7] + 'T' + cells[i][8];
                            }
                            dataTable9[dataTable9.length] = col;
                        }
                        table9.rows.add(dataTable9).draw();
                    });
                    reader.readAsBinaryString(myFile);
                }
            });

            $('#customFileTab52').on('change', '', function (evt) {
                var files = evt.target.files;
                if (this.files && this.files[0]) {
                    var myFile = this.files[0];
                    var reader = new FileReader();
                    reader.addEventListener('load', function (e) {
                        var a = e.target.result;
                        var cells = a.split('\n').map(function (el) { return el.split(/\s+/); });
                        document.getElementById('textTab52').innerHTML = files[0].name;
                        table10.clear().draw();
                        var dataTable10 = [];
                        for (var i = 2; i < cells.length - 1; i++) {
                            var col = [];
                            col[0] = i - 1;
                            col[1] = cells[i][2];
                            if (cells[i].length == 9) {
                                col[2] = cells[i][3];
                                col[3] = self.returnDataTableAll(cells[i][5], i, 0);
                                col[4] = returnDate(cells[i][6] + ' ' + cells[i][7], 4);
                                col[5] = cells[i][5];
                                col[6] = cells[i][6] + 'T' + cells[i][7];
                            } else {
                                col[2] = cells[i][3] + ' ' + cells[i][4];
                                col[3] = self.returnDataTableAll(cells[i][6], i, 0);
                                col[4] = returnDate(cells[i][7] + ' ' + cells[i][8], 4);
                                col[5] = cells[i][6];
                                col[6] = cells[i][7] + 'T' + cells[i][8];
                            }
                            dataTable10[dataTable10.length] = col;
                        }
                        table10.rows.add(dataTable10).draw();
                    });
                    reader.readAsBinaryString(myFile);
                }
            });

            $('#customFileTab61').on('change', '', function (evt) {
                var files = evt.target.files;
                if (this.files && this.files[0]) {
                    var myFile = this.files[0];
                    var reader = new FileReader();
                    reader.addEventListener('load', function (e) {
                        var a = e.target.result;
                        var cells = a.split('\n').map(function (el) { return el.split(/\s+/); });
                        document.getElementById('textTab61').innerHTML = files[0].name;
                        table11.clear().draw();
                        var dataTable11 = [];
                        for (var i = 2; i < cells.length - 1; i++) {
                            var col = [];
                            col[0] = i - 1;
                            col[1] = cells[i][2];
                            if (cells[i].length == 9) {
                                col[2] = cells[i][3];
                                col[3] = self.returnDataTableAll(cells[i][5], i, 0);
                                col[4] = returnDate(cells[i][6] + ' ' + cells[i][7], 4);
                                col[5] = cells[i][5];
                                col[6] = cells[i][6] + 'T' + cells[i][7];
                            } else {
                                col[2] = cells[i][3] + ' ' + cells[i][4];
                                col[3] = self.returnDataTableAll(cells[i][6], i, 0);
                                col[4] = returnDate(cells[i][7] + ' ' + cells[i][8], 4);
                                col[5] = cells[i][6];
                                col[6] = cells[i][7] + 'T' + cells[i][8];
                            }
                            dataTable11[dataTable11.length] = col;
                        }
                        table11.rows.add(dataTable11).draw();
                    });
                    reader.readAsBinaryString(myFile);
                }
            });

            $('#customFileTab62').on('change', '', function (evt) {
                var files = evt.target.files;
                if (this.files && this.files[0]) {
                    var myFile = this.files[0];
                    var reader = new FileReader();
                    reader.addEventListener('load', function (e) {
                        var a = e.target.result;
                        var cells = a.split('\n').map(function (el) { return el.split(/\s+/); });
                        document.getElementById('textTab62').innerHTML = files[0].name;
                        table12.clear().draw();
                        var dataTable12 = [];
                        for (var i = 2; i < cells.length - 1; i++) {
                            var col = [];
                            col[0] = i - 1;
                            col[1] = cells[i][2];
                            if (cells[i].length == 9) {
                                col[2] = cells[i][3];
                                col[3] = self.returnDataTableAll(cells[i][5], i, 0);
                                col[4] = returnDate(cells[i][6] + ' ' + cells[i][7], 4);
                                col[5] = cells[i][5];
                                col[6] = cells[i][6] + 'T' + cells[i][7];
                            } else {
                                col[2] = cells[i][3] + ' ' + cells[i][4];
                                col[3] = self.returnDataTableAll(cells[i][6], i, 0);
                                col[4] = returnDate(cells[i][7] + ' ' + cells[i][8], 4);
                                col[5] = cells[i][6];
                                col[6] = cells[i][7] + 'T' + cells[i][8];
                            }
                            dataTable12[dataTable12.length] = col;
                        }
                        table12.rows.add(dataTable12).draw();
                    });
                    reader.readAsBinaryString(myFile);
                }
            });

            document.getElementById("divLoading").style.display = "none";
        }]);