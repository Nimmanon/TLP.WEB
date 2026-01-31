//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var countType = '';
            var productType = '';
            var productCategoryType = '';
            var table2Id = '';
            var addData = {};
            var allData = [];
            var deleteID = '';
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var tfootIndex = 0;

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input type="text" id="search' + tfootIndex + '" placeholder="Search" /></div>');
                tfootIndex++;
            });

            var table1 = $("#table1").DataTable({
                "initComplete": function () {
                    this.api().columns().every(function () {
                        var that = this;
                        $('input', this.footer()).on('keyup change clear', function () {
                            if (that.search() !== this.value) {
                                that
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    });
                },
                "columnDefs": [
                    { 'targets': [13], "visible": false },
                ],
                "createdRow": function (row, data, index) {
                    if ((returnNumber(data[11], 3)) > 0) {
                        $('td', row).eq(11).css("color", "#FF0000");
                        $('td', row).eq(11).css("font-weight", "bold");
                    }
                },
                "autoWidth": false,
                "ordering": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            var table2 = $("#table2").DataTable({
                "columnDefs": [
                    { 'targets': [7], "visible": false },
                    { 'targets': [0, 1], 'orderable': false, },
                ],
                "autoWidth": false,
                "ordering": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            var string = window.location.search.replace('?', '');
            document.getElementById('textGUID').value = string;

            this.messError == '';

            this.btnData = [];

            this.calculateDataDelete = [];

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.calculateData = {
                'aC_PhysicalInventory_TaskDetailId': 0,
                'calculatorFuntion': '',
                'packing': 0,
                'countedQuantity': 0,
            };

            this.clickSearch = function () {
                self.getDataAIP()
            }

            this.getDataAIP = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Counter/CounterData_Productcategory/' + document.getElementById('textGUID').value,
                }).then(function successCallback(response) {
                    self.btnData = response.data;
                    document.getElementById('divCol').className = 'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12';
                    document.getElementById('textGUID').disabled = true;
                    document.getElementById('btnGUID').style.display = 'none';
                    document.getElementById('divInput1').className = 'col-6 col-sm-6 col-md-6 col-lg-6 col-xl-6';
                    document.getElementById('divInput2').style.display = 'block';
                    document.getElementById('dataShow').style.display = 'block';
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

            this.clickClass = function (n) {
                for (var i = 0; i < self.btnData.length; i++) {
                    self.btnData[i].classBG = false;
                    document.getElementById(self.btnData[i].productCategoryID).className = 'btn btn-block mt-2 btn-default';
                    if (self.btnData[i].productCategoryID == n) {
                        self.btnData[i].classBG = true;
                        productCategoryType = n;
                        document.getElementById(n).className = 'btn btn-block mt-2 btn-primary';
                    }
                }
                self.changeGetTable1();
            }

            this.changeGetTable1 = function () {
                if (countType != '' && productType != '' && productCategoryType != '') {
                    self.getDataTable1();
                }

                if (productType != '' && productCategoryType != '') {
                    document.getElementById('btnAdd').disabled = false;
                } else {
                    document.getElementById('btnAdd').disabled = true;
                }
            }

            this.getDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Counter/CounterData_Filter/' + document.getElementById('textGUID').value + '/' + productCategoryType + '/' + productType + '/' + countType,
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = response.data[i].taskID;
                        col[2] = response.data[i].itemID;
                        col[3] = response.data[i].identifiedStockID;
                        col[4] = response.data[i].logisticsAreaID;
                        col[5] = response.data[i].productCategoryID;
                        col[6] = response.data[i].productID;
                        col[7] = response.data[i].productDescription;
                        col[8] = self.returnDataTable1(response.data[i], i, 8);
                        col[9] = returnNumber(response.data[i].stdPacking, 7);
                        col[10] = self.returnDataTable1(response.data[i], i, 10);
                        col[11] = returnNumber(response.data[i].countedQuantity, 7);
                        col[12] = response.data[i].unitCode;
                        col[13] = JSON.stringify(response.data[i]);
                        dataTable1[i] = col;
                    }
                    table1.rows.add(dataTable1).draw();
                    setTimeout(function () {
                        document.getElementById('qrCode').value = '';
                        document.getElementById('qrCode').focus();
                    }, 100);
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

            this.clickCalculateSave = function () {
                if (self.calculateData.packing != '') {
                    $('#modalCalculate').modal('hide');
                    document.getElementById("divLoading").style.display = "block";
                    var d = JSON.stringify(self.calculateData);
                    $http({
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json',
                            'x-csrf-token': 'fetch'
                        },
                        data: d,
                        url: linkAPI() + '/apiTLP/PhysicalInventory_Counter/CounterData/' + document.getElementById('textGUID').value
                    }).then(function successCallback(response) {
                        var r = JSON.stringify(response.data);
                        var n = Base64.encode(r);
                        window.open('/viewsReport/R_DetachedLinkGUID.html?' + n, '_blank');
                        self.getDataTable1();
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
            }

            this.getDataTable2 = function (n) {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Counter/CounterData_Log/' + document.getElementById('textGUID').value + '/' + n,
                }).then(function successCallback(response) {
                    table2.clear().draw();
                    var dataTable2 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable2(response.data[i], i, 0);
                        col[1] = self.returnDataTable2(response.data[i], i, 1);
                        col[2] = self.returnDataTable2(response.data[i], i, 2);
                        col[3] = response.data[i].calculatorFuntion;
                        col[4] = returnNumber(response.data[i].packing, 7);
                        col[5] = returnNumber(response.data[i].countedQuantity, 7);
                        col[6] = returnDate(response.data[i].countedDate, 4);
                        col[7] = JSON.stringify(response.data[i]);
                        dataTable2[i] = col;
                    }
                    table2.rows.add(dataTable2).draw();
                    $('#modalCalculateDataDelete').modal('show');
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

            this.clickCalculateDelete = function () {
                $('#modalCalculateDataDelete').modal('hide');
                $('#modalCalculateDelete').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Counter/CounterData_Delete/' + document.getElementById('textGUID').value + '/' + table2Id,
                }).then(function successCallback(response) {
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

            this.getDataProductName = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_AddData/GetMaterialData_ForTask/' + document.getElementById('textGUID').value + '/' + productCategoryType + '/' + productType,
                }).then(function successCallback(response) {
                    allData = response.data;
                    $("#selectProductName").empty();
                    var optionProductName = $('#selectProductName').select2({ 'width': 'calc(100% - 122.08px)' });
                    var d = [];
                    d[0] = {
                        'val': '',
                        'text': '----- กรุณาเลือก Product -----'
                    }
                    for (var i = 0; i < response.data.length; i++) {
                        d[i + 1] = {
                            'val': response.data[i].productID,
                            'text': response.data[i].productDescription,
                        }
                    }
                    var i = 0;
                    $.each(d, function () {
                        optionProductName.append($("<option />").val(d[i].val).text(d[i].text));
                        i++;
                    });
                    self.getDataLogistics();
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

            this.getDataLogistics = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_AddData/GetLocationRelate/' + document.getElementById('textGUID').value,
                }).then(function successCallback(response) {
                    $("#selectLogistics").empty();
                    var optionLogistics = $('#selectLogistics').select2({ 'width': 'calc(100% - 122.08px)' });
                    var d = [];
                    d[0] = {
                        'val': '',
                        'text': '----- กรุณาเลือก Logistics -----'
                    }
                    for (var i = 0; i < response.data.length; i++) {
                        d[i + 1] = {
                            'val': response.data[i].logisticsAreaID,
                            'text': response.data[i].logisticsAreaID,
                        }
                    }
                    var i = 0;
                    $.each(d, function () {
                        optionLogistics.append($("<option />").val(d[i].val).text(d[i].text));
                        i++;
                    });
                    $('#modalAddData').modal('show');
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

            this.clickModalAddData = function () {
                if ($('#selectProductName').val() != '') {
                    addData = _.where(allData, { productID: $('#selectProductName').val() })[0];
                    addData.logisticsAreaID = $('#selectLogistics').val();
                    var r = '';
                    const problem = document.querySelector("#countedQty");
                    if (problem.value != '0' && problem.value != '') {
                        if (eval(problem.value) == 'Infinity') {
                            r = 'ไม่สามารถคำนวณ';
                        } else {
                            addData.aC_PhysicalInventory_Counters[0] = {
                                "calculatorFuntion": problem.value,
                                "packing": document.getElementById('packing').value,
                                "countedQuantity": returnNumber(eval(problem.value), 7),
                            }
                        }
                    }

                    if (addData.logisticsAreaID == '') {
                        r = 'กรูณาเลิอก Logistic'
                    }

                    if (addData.productID == '') {
                        r = 'กรูณาเลิอก Product'
                    }

                    if (addData.aC_PhysicalInventory_Counters.packing == '') {
                        r = 'ใส่จำนวนให้ถูกต้อง'
                    }

                    if (addData.aC_PhysicalInventory_Counters.countedQuantity == '' && addData.aC_PhysicalInventory_Counters.countedQuantity == 0) {
                        r = 'ใส่จำนวนให้ถูกต้อง'
                    }

                    if (r == '') {
                        $('#modalAddSave').modal('show');
                        document.getElementById("btnSave").focus();
                    } else {
                        self.messError = r;
                        $('#modalWarningMessError').modal('show');
                    }
                }
            }

            this.clickAddSave = function () {
                $('#modalAddData').modal('hide');
                $('#modalAddSave').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                delete addData.id;
                delete addData.aC_PhysicalInventory_Period
                var d = JSON.stringify(addData);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: d,
                    url: linkAPI() + '/apiTLP/PhysicalInventory_AddData/AddNew_Task',
                }).then(function successCallback(response) {
                    var rData = {
                        'auditGroupGUID': response.data.auditGroupGUID,
                        'id': response.data.id,
                    }
                    var r = JSON.stringify(rData);
                    var n = Base64.encode(r);
                    window.open('/viewsReport/R_DetachedLinkGUID.html?' + n, '_blank');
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

            this.clickDeleteDataTable1 = function () {
                $('#modalDeleteDataTable1').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_AddData/Delete_AddNew/' + document.getElementById('textGUID').value + '/' + deleteID,
                }).then(function successCallback(response) {
                    self.getDataTable1();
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
                        if (data.addData == true) {
                            r = '<button type="button" class="btn btn-danger" style="padding:0px 5px">Delete</button>';
                        }
                        break;
                    case 8:
                        r = '<i class="fas fa-search" style="font-size:18px;cursor:Pointer;"></i>';
                        break;
                    case 10:
                        r = '<input type="text" id="i' + index + '" class="form-control text-right" onkeypress="return (event.charCode >= 42 && event.charCode <= 57)" value="0" onClick="this.select();" />';
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button type="button" class="btn btn-primary" style="padding: 0px 5px">Print</button>';
                        break;
                    case 1:
                        r = '<button type="button" class="btn btn-danger" style="padding: 0px 5px">Delete</button>';
                        break;
                    case 2:
                        r = data.auditGroupGUID + ' (' + data.id + ')';
                        break;
                }
                return r;
            }

            $('#textGUID').on('keypress', '', function (e) {
                if (e.keyCode == 13) {
                    self.getDataAIP();
                }
            });

            $('#count1').on('change', '', function () {
                countType = 1;
                self.changeGetTable1();
            });

            $('#count2').on('change', '', function () {
                countType = 2;
                self.changeGetTable1();
            });

            $('.btnBN').on('click', '', function () {
                var p = '';
                for (var i = 0; i < document.getElementsByClassName('btnBN').length; i++) {
                    document.getElementsByClassName('btnBN')[i].classList.add('btn-default');
                    if (document.getElementsByClassName('btnBN')[i].innerHTML == this.innerHTML) {
                        p = i;
                        productType = this.innerHTML;
                    }
                }
                document.getElementsByClassName('btnBN')[p].classList.remove('btn-default');
                document.getElementsByClassName('btnBN')[p].classList.add('btn-primary');
                self.changeGetTable1();
            });

            $('#inputPacking').on('keypress', '', function (e) {
                if (e.keyCode == 13 && this.value != '') {
                    self.clickCalculateSave();
                }
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[13]);
                deleteID = d.id;
                $('#modalDeleteDataTable1').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(9) i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[13]);
                self.getDataTable2(d.id);
            });

            $('#table1 tbody').on('keypress', 'tr td:nth-of-type(11) input', function (e) {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[13]);
                const problem = document.querySelector("#i" + index);
                if (e.keyCode == 13) {
                    try {
                        if (problem.value != '0' && problem.value != '') {
                            if (eval(problem.value) == 'Infinity') {
                                $('#modalNotCalculate').modal('show');
                                problem.value = 0;
                            } else {
                                self.calculateData.aC_PhysicalInventory_TaskDetailId = d.id;
                                self.calculateData.calculatorFuntion = problem.value;
                                self.calculateData.packing = d.stdPacking;
                                self.calculateData.countedQuantity = returnNumber(eval(problem.value), 7);
                                problem.value = eval(problem.value);
                                $('#modalCalculate').modal('show');
                                document.getElementById("inputPacking").focus();
                                setTimeout(function () { $scope.$apply(); }, 100);
                                setTimeout(function () { document.getElementById("inputPacking").select(); }, 500);
                            }
                        }
                    }
                    catch (err) {
                        $('#modalNotCalculate').modal('show');
                        problem.value = 0;
                    }
                }
            });

            $('#table1 tfoot').on('click', 'tr td:nth-of-type(1) button', function () {
                document.getElementById('packing').value = 0;
                document.getElementById('countedQty').value = 0;
                self.getDataProductName();
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                var d = JSON.parse(data[7]);
                var rData = {
                    'auditGroupGUID': d.auditGroupGUID,
                    'id': d.id,
                }
                var r = JSON.stringify(rData);
                var n = Base64.encode(r);
                window.open('/viewsReport/R_DetachedLinkGUID.html?' + n, '_blank');
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                var d = JSON.parse(data[7]);
                table2Id = d.id;
                $('#modalCalculateDelete').modal('show');
            });

            $('#countedQty').on('keypress ', '', function (e) {
                if (e.keyCode == 13) {
                    self.clickModalAddData();
                }
            });

            $('#qrCode').on('keypress', '', function (e) {
                if (e.keyCode == 13) {
                    var a = (document.getElementById('qrCode').value).split("|");
                    if (a.length == 3) {
                        document.getElementById('search0').value = '';
                        document.getElementById('search1').value = '';
                        document.getElementById('search2').value = '';
                        document.getElementById('search3').value = a[0];
                        document.getElementById('search4').value = '';
                        $('#table1 tfoot tr th:nth-of-type(1) input').change();
                        $('#table1 tfoot tr th:nth-of-type(2) input').change();
                        $('#table1 tfoot tr th:nth-of-type(3) input').change();
                        $('#table1 tfoot tr th:nth-of-type(4) input').change();
                        $('#table1 tfoot tr th:nth-of-type(5) input').change();
                        document.getElementById('qrCode').value = '';
                        document.getElementById('qrCode').focus();
                    }
                    var b = (document.getElementById('qrCode').value).split(";");
                    if (b.length == 3) {
                        document.getElementById('search0').value = '';
                        document.getElementById('search1').value = '';
                        document.getElementById('search2').value = '';
                        document.getElementById('search3').value = b[0];
                        document.getElementById('search4').value = '';
                        $('#table1 tfoot tr th:nth-of-type(1) input').change();
                        $('#table1 tfoot tr th:nth-of-type(2) input').change();
                        $('#table1 tfoot tr th:nth-of-type(3) input').change();
                        $('#table1 tfoot tr th:nth-of-type(4) input').change();
                        $('#table1 tfoot tr th:nth-of-type(5) input').change();
                        document.getElementById('qrCode').value = '';
                        document.getElementById('qrCode').focus();
                    }
                }
            });

        }]);