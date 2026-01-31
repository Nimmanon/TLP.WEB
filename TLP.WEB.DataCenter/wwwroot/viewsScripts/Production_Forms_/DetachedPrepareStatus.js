// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;
            var IdDelete = '';
            var base64PUT = '';
            var ToLinePUT = '';
            var IssueStatusPUT = '';
            var dataTable1All = [];
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }

            var table1 = $("#table1").DataTable({
                "autoWidth": false,
                "pageLength": 20,
                "ordering": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>"
            });

            this.menuHead = '';
            this.divShelf = false;
            this.divTagQR = false;
            this.divCheck = false;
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
                self.divCheck = false;
                self.table1 = false;
                self.table2 = false;
                document.getElementById('inputID').value = '';
                document.getElementById('inputShelf').value = '';
                document.getElementById('inputTagQR').value = '';
                document.getElementById('inputTaskID').value = '';
                document.getElementById('inputOrderID').value = '';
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
                        if (self.menuHead == 'เริ่มรับเข้า Mat') {
                            self.divShelf = true;
                            setTimeout(function () { $scope.$apply(document.getElementById('inputShelf').focus()); }, 100);
                        } else if (self.menuHead == 'จ่ายออก Mat') {
                            self.divCheck = true;
                            setTimeout(function () { $scope.$apply(document.getElementById('inputDateRadio2').checked = true, document.getElementById('inputOrderID').disabled = false, document.getElementById('inputTaskID').disabled = true, document.getElementById('inputOrderID').focus()); }, 0);
                            //self.divTagQR = true;
                            //setTimeout(function () { $scope.$apply(document.getElementById('inputTagQR').focus()); }, 100);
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
                    url: linkAPI() + '/apiTLP/PrepareStockProduction/CheckShelfUseStatus_PP/' + document.getElementById('inputShelf').value,
                }).then(function successCallback(response) {
                    if (response.data != null) {
                        self.divTagQR = true;
                        setTimeout(function () { $scope.$apply(document.getElementById('inputTagQR').value, document.getElementById('inputTagQR').focus()); }, 100);
                    } else {
                        setTimeout(function () { $scope.$apply(document.getElementById('inputShelf').value, document.getElementById('inputShelf').focus()); }, 100);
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
                self.getAIPStartDataTable1();
                setTimeout(function () { $scope.$apply(document.getElementById('inputTagQR').focus(), document.getElementById('inputTagQR').value = ''); }, 100);
            }

            this.getAIPStartDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var b = Base64.encode(document.getElementById('inputTagQR').value);
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PrepareStockProduction/ScanTag_Start/' + b + '/' + document.getElementById('inputShelf').value + '/' + document.getElementById('inputID').value,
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

            this.clickKeyUpCheck = function (n) {
                if (n.keyCode == 13) {
                    self.getDataCheck();
                }
            }

            this.getDataCheck = function () {
                //if (self.menuHead == 'เริ่มรับเข้า Mat') {
                //self.getAIPStartDataTable1();
                //} else if (self.menuHead == 'จ่ายออก Mat') {
                if (document.getElementById('inputDateRadio1').checked == true) {
                    self.getAIPEndTaskIDDataTable1();
                } else if (document.getElementById('inputDateRadio2').checked == true) {
                    self.getAIPEndOrderIDDataTable1();
                }
                //}
                //setTimeout(function () { $scope.$apply(document.getElementById('inputTagQR').focus(), document.getElementById('inputTagQR').value = ''); }, 100);
            }

            this.getAIPEndTaskIDDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var b = Base64.encode(document.getElementById('inputTaskID').value);
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PrepareStockProduction/CheckTagTaskID_BeforeEND/' + b,
                }).then(function successCallback(response) {
                    base64PUT = response.data;
                    
                    if (ToLinePUT != '') {
                        self.clickSave();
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

            this.getAIPEndOrderIDDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var b = Base64.encode(document.getElementById('inputOrderID').value);
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PrepareStockProduction/CheckTagOrderID_BeforeEND/' + b,
                }).then(function successCallback(response) {
                    base64PUT = response.data;
                    if (ToLinePUT != '') {
                        self.clickSave();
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

            this.clickScanTag = function (n, m, id) {
                ToLinePUT = n;
                IssueStatusPUT = m;
                var d = document.getElementsByClassName('btn-sm');
                for (var i = 0; i < d.length; i++) {
                    document.getElementById(d[i].id).classList.remove('btn-success');
                    document.getElementById(d[i].id).classList.add('btn-default');
                }
                document.getElementById(id).classList.remove('btn-default');
                document.getElementById(id).classList.add('btn-success');
                if (document.getElementById('inputDateRadio1').checked == true) {
                    setTimeout(function () { $scope.$apply(document.getElementById('inputTaskID').value = '', document.getElementById('inputTaskID').focus()); }, 100);
                } else if (document.getElementById('inputDateRadio2').checked == true) {
                    setTimeout(function () { $scope.$apply(document.getElementById('inputOrderID').value = '', document.getElementById('inputOrderID').focus()); }, 100);
                }
            }

            this.clickSave = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PrepareStockProduction/ScanTag_End/' + base64PUT + '/' + document.getElementById('inputID').value + '/' + ToLinePUT + '/' + IssueStatusPUT,
                }).then(function successCallback(response) {
                    self.dataTable1 = response.data;
                    self.getDataTable1();
                    if (document.getElementById('inputDateRadio1').checked == true) {
                        setTimeout(function () { $scope.$apply(document.getElementById('inputTaskID').value = '', document.getElementById('inputTaskID').focus()); }, 100);
                    } else if (document.getElementById('inputDateRadio2').checked == true) {
                        setTimeout(function () { $scope.$apply(document.getElementById('inputOrderID').value = '', document.getElementById('inputOrderID').focus()); }, 100);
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

            this.getDataTable1 = function () {
                self.table1 = true;
                table1.clear().draw();
                var dataTable1 = [];
                var col = [];
                col[0] = self.dataTable1.productionOrderID;
                col[1] = returnDate(self.dataTable1.productionOrderRequestedStartDate, 4);
                col[2] = self.dataTable1.productID;
                col[3] = self.dataTable1.productText;
                col[4] = returnNumber(self.dataTable1.planedQty, 7);
                col[5] = returnDate(self.dataTable1.pC_IssueDateTime, 4);
                col[6] = returnDate(self.dataTable1.pP_ReceiveDateTime, 4);
                col[7] = returnDate(self.dataTable1.pP_IssueDateTime, 4);
                col[8] = self.dataTable1.pP_ReceiveToShelf;
                dataTable1[0] = col;
                if (dataTable1All.length != 0) {
                    for (var i = 0; i < dataTable1All.length; i++) {
                        dataTable1[dataTable1.length] = dataTable1All[i]
                    }
                }
                table1.rows.add(dataTable1).draw();
                dataTable1All = table1.data();
                //table1.clear().draw();
                //if (self.dataTable1.length != 0) {
                //    var dataTable1 = [];
                //    for (var i = 0; i < self.dataTable1.length; i++) {
                //        var col = [];
                //        col[0] = self.dataTable1[i].productionOrderID;
                //        col[1] = returnDate(self.dataTable1[i].productionOrderRequestedStartDate, 4);
                //        col[2] = self.dataTable1[i].productID;
                //        col[3] = self.dataTable1[i].productText;
                //        col[4] = returnNumber(self.dataTable1[i].planedQty, 7);
                //        col[5] = returnDate(self.dataTable1[i].pC_IssueDateTime, 4);
                //        col[6] = returnDate(self.dataTable1[i].pP_ReceiveDateTime, 4);
                //        col[7] = returnDate(self.dataTable1[i].pP_IssueDateTime, 4);
                //        col[8] = self.dataTable1[i].pP_ReceiveToShelf;
                //        dataTable1[i] = col;
                //    }
                //    table1.rows.add(dataTable1).draw();
                //}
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

            $('#inputDateRadio1').on('change', '', function () {
                if (this.checked == true) {
                    document.getElementById('inputTaskID').disabled = false
                    document.getElementById('inputOrderID').disabled = true
                    document.getElementById('inputTaskID').value = '';
                    document.getElementById('inputOrderID').value = '';
                    document.getElementById('inputTaskID').focus();
                }
            });

            $('#inputDateRadio2').on('change', '', function () {
                if (this.checked == true) {
                    document.getElementById('inputTaskID').disabled = true
                    document.getElementById('inputOrderID').disabled = false
                    document.getElementById('inputTaskID').value = '';
                    document.getElementById('inputOrderID').value = '';
                    document.getElementById('inputOrderID').focus();
                }
            });

            document.getElementById('divLoading').style.display = 'none';
        }]);
