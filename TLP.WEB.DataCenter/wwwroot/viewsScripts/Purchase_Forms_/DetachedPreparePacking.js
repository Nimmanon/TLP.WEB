// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;
            var IdDelete = '';
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var dataTable2All = [];

            var table1 = $("#table1").DataTable({
                "columnDefs": [
                    { 'targets': [7], "visible": false },
                ],
                "autoWidth": false,
                "pageLength": -1,
                "ordering": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>"
            });

            var table2 = $("#table2").DataTable({
                "autoWidth": false,
                "pageLength": 10,
                "ordering": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>"
            });

            this.menuHead = '';
            this.divShelf = false;
            this.divTagQR = false;
            this.table1 = false;
            this.table2 = false;
            this.dataTable1 = [];
            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickNextBackDiv = function (m, n) {
                self.divShelf = false;
                self.divTagQR = false;
                self.table1 = false;
                document.getElementById('inputID').value = '';
                document.getElementById('inputShelf').value = '';
                document.getElementById('inputTagQR').value = '';
                document.getElementById('inputID').disabled = false;
                if (n == 1) {
                    self.menuHead = m;
                    document.getElementById('divButtonNext').style.display = 'none';
                    document.getElementById('divInputData').style.display = 'block';
                    document.getElementById('inputID').focus();
                } else if (n == 0) {
                    self.menuHead = m;
                    document.getElementById('divButtonNext').style.display = 'block';
                    document.getElementById('divInputData').style.display = 'none';
                }
            }

            this.clickKeyUpID = function (n) {
                if (n.keyCode == 13) {
                    self.getDataID();
                }
            }

            this.getDataID = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QueryBiosoft/FindEmployee/' + document.getElementById('inputID').value,
                }).then(function successCallback(response) {
                    if (response.data != "") {
                        document.getElementById('inputID').disabled = true;
                        if (self.menuHead == 'เริ่มการจัด Mat') {
                            self.divShelf = true;
                            setTimeout(function () { $scope.$apply(document.getElementById('inputShelf').focus()); }, 100);
                            self.getAIPInProcessDataTable1();
                        } else if (self.menuHead == 'จบการจัด Mat') {
                            self.divTagQR = true;
                            setTimeout(function () { $scope.$apply(document.getElementById('inputTagQR').focus()); }, 100);
                            self.getAIPInProcessDataTable1();
                        } else if (self.menuHead == 'จ่ายออกไป PP') {
                            self.divTagQR = true;
                            setTimeout(function () { $scope.$apply(document.getElementById('inputTagQR').focus()); }, 100);
                        }
                    } else {
                        setTimeout(function () { $scope.$apply(document.getElementById('inputID').value = '', document.getElementById('inputID').focus()); }, 100);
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

            this.getAIPInProcessDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PreparePackingToShelfs/ScanTag_InProcessByUser/' + document.getElementById('inputID').value,
                }).then(function successCallback(response) {
                    self.dataTable1 = response.data;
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

            this.clickKeyUpShelf = function (n) {
                if (n.keyCode == 13) {
                    self.getDataShelf();
                }
            }

            this.getDataShelf = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PreparePackingToShelfs/CheckShelfUseStatus_PC/' + document.getElementById('inputShelf').value,
                }).then(function successCallback(response) {
                    if (response.data != null) {
                        self.divTagQR = true;
                        setTimeout(function () { $scope.$apply(document.getElementById('inputTagQR').value = '', document.getElementById('inputTagQR').focus()); }, 100);
                    } else {
                        setTimeout(function () { $scope.$apply(document.getElementById('inputShelf').value = '', document.getElementById('inputShelf').focus()); }, 100);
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

            this.clickKeyUpTagQR = function (n) {
                if (n.keyCode == 13) {
                    self.getDataTagQR();
                }
            }

            this.getDataTagQR = function () {
                if (self.menuHead == 'เริ่มการจัด Mat') {
                    self.getAIPStartDataTable1();
                } else if (self.menuHead == 'จบการจัด Mat') {
                    self.getAIPEndDataTable1();
                } else if (self.menuHead == 'จ่ายออกไป PP') {
                    self.getAIPIssueDataTable1();
                }
                setTimeout(function () { $scope.$apply(document.getElementById('inputTagQR').focus(), document.getElementById('inputTagQR').value = ''); }, 100);
            }

            this.getAIPStartDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var b = Base64.encode(document.getElementById('inputTagQR').value);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PreparePackingToShelfs/ScanTag_Start/' + b + '/' + document.getElementById('inputShelf').value + '/' + document.getElementById('inputID').value,
                }).then(function successCallback(response) {
                    self.dataTable1 = response.data;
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

            this.getAIPEndDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var b = Base64.encode(document.getElementById('inputTagQR').value);
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PreparePackingToShelfs/ScanTag_End/' + b + '/' + document.getElementById('inputID').value,
                }).then(function successCallback(response) {
                    self.dataTable1 = response.data;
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

            this.getAIPIssueDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var b = Base64.encode(document.getElementById('inputTagQR').value);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PreparePackingToShelfs/SupplyPacking_Issue/' + b + '/' + document.getElementById('inputID').value,
                }).then(function successCallback(response) {
                    self.table2 = true;
                    table2.clear().draw();
                    var dataTable2 = [];
                    var col = [];
                    col[0] = response.data.productionOrderID;
                    col[1] = response.data.productID;
                    col[2] = response.data.productText;
                    col[3] = returnNumber(response.data.planedQty, 7);
                    col[4] = returnDate(response.data.productionOrderRequestedStartDate, 4);
                    col[5] = returnDate(response.data.pC_IssueDateTime, 4);
                    dataTable2[0] = col;
                    if (dataTable2All.length != 0) {
                        for (var i = 0; i < dataTable2All.length;i++) {
                            dataTable2[dataTable2.length] = dataTable2All[i]
                        }
                    }
                    table2.rows.add(dataTable2).draw();
                    dataTable2All = table2.data();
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

            this.getDataTable1 = function () {
                self.table1 = true;
                table1.clear().draw();
                if (self.dataTable1.length != 0) {
                    var dataTable1 = [];
                    for (var i = 0; i < self.dataTable1.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(self.dataTable1[i], i, 0);
                        col[1] = self.dataTable1[i].productionOrderID;
                        col[2] = self.dataTable1[i].inputProduct;
                        col[3] = self.dataTable1[i].inputProductName;
                        col[4] = self.dataTable1[i].toShelf;
                        col[5] = returnNumber(self.dataTable1[i].packingQty, 7);
                        col[6] = returnDate(self.dataTable1[i].startDateTime, 4);
                        col[7] = self.dataTable1[i].id;
                        dataTable1[i] = col;
                    }
                    table1.rows.add(dataTable1).draw();
                }
            }

            this.clickDelete = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PreparePackingToShelfs/DeleteLine/' + IdDelete + '/' + document.getElementById('inputID').value,
                }).then(function successCallback(response) {
                    $('#modalMessDelete').modal('hide');
                    self.dataTable1 = response.data;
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

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button type="button" class="btn btn-danger" style="padding:0px 5px">Delete</button>';
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                IdDelete = data[7];
                $('#modalMessDelete').modal('show');
            });

            document.getElementById('divLoading').style.display = 'none';
        }]);
