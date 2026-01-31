// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var dataList = [];
            var numberList = 0;

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input type="text" placeholder="Search" /></div>');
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
                "autoWidth": false,
                "pageLength": 25,
                "columnDefs": [
                    { 'targets': [0], 'width': "2%", },
                    { 'targets': [1], 'width': "2%", },
                    { 'targets': [2], 'width': "4%", },
                    { 'targets': [3], 'width': "4%", },
                    { 'targets': [4], 'width': "5%", },
                    { 'targets': [5], 'width': "10%", },//
                    { 'targets': [6], 'width': "8%", },
                    { 'targets': [7], 'width': "21%", },
                    { 'targets': [8], 'width': "8%", },
                    { 'targets': [9], 'width': "8%", },
                    { 'targets': [10], 'width': "7%", },
                    { 'targets': [11], 'width': "8%", },
                    { 'targets': [12], 'width': "7%", },
                    { 'targets': [13], 'width': "6%", },
                    { 'targets': [0, 1, 2], 'orderable': false, },
                ],
                'order': [[4, 'asc']],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Product Cost Estimutes',
                        "exportOptions": {
                            "columns": [4, 5, 6, 7, 8, 9, 10, 11, 12,13],
                            "format": {
                                "body": function (data, row, column, node) {
                                    var r = data;
                                    if (column == 4 || column == 5 || column == 6 || column == 7 || column == 8 || column == 9) {
                                        var s = data.split('</span>');
                                        r = s[1].substring(26) + ' ' + s[2].substring(7)
                                    }
                                    return r;
                                }
                            }
                        }
                    },
                    {
                        "text": 'Refresh',
                        "className": 'btn btn-info',
                        "action": function (e, dt, node, config) {
                            self.getDataTable1();
                        }
                    },
                ],
                "dom": "<'row'<'mb-1 ml-2'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table2 = $("#table2").DataTable({
                "autoWidth": false,
                "ordering": false,
                "columnDefs": [
                    { 'targets': [0], 'width': "5%", },
                    { 'targets': [1], 'width': "8%", },
                    { 'targets': [2], 'width': "11%", },
                    { 'targets': [3], 'width': "10%", },
                    { 'targets': [4], 'width': "18%", },
                    { 'targets': [5], 'width': "6%", },
                    { 'targets': [6], 'width': "9%", },
                    { 'targets': [7], 'width': "8%", },
                    { 'targets': [8], 'width': "10%", },
                    { 'targets': [9], 'width': "8%", },
                    { 'targets': [10], 'width': "7%", },
                ],
                "lengthMenu": [[-1]],
                "buttons": [
                    {
                        "text": 'Excel',
                        "className": 'btn btn-info',
                        "action": function (e, dt, node, config) {
                            self.buttonClickExportExcel(this);
                        }
                    },
                ],
                "dom": "<'row'<'mb-1 ml-2'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>"
            });

            var table3 = $("#table3").DataTable({
                "autoWidth": false,
                "ordering": false,
                "columnDefs": [
                    { "targets": [10], "visible": false },
                ],
                "lengthMenu": [[-1]],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>"
            });

            var table4 = $("#table4").DataTable({
                "autoWidth": false,
                "ordering": false,
                "columnDefs": [
                    { 'targets': [0], 'width': "5%", },
                    { 'targets': [1], 'width': "15%", },
                    { 'targets': [2], 'width': "11%", },
                    { 'targets': [3], 'width': "26%", },
                    { 'targets': [4], 'width': "9%", },
                    { 'targets': [5], 'width': "8%", },
                    { 'targets': [6], 'width': "10%", },
                    { 'targets': [7], 'width': "8%", },
                    { 'targets': [8], 'width': "8%", },
                ],
                "lengthMenu": [[-1]],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>"
            });

            var table5 = $("#table5").DataTable({
                "autoWidth": false,
                "ordering": false,
                "columnDefs": [
                    { 'targets': [0], 'width': "5%", },
                    { 'targets': [1], 'width': "8%", },
                    { 'targets': [2], 'width': "14%", },
                    { 'targets': [3], 'width': "10%", },
                    { 'targets': [4], 'width': "20%", },
                    { 'targets': [5], 'width': "9%", },
                    { 'targets': [6], 'width': "8%", },
                    { 'targets': [7], 'width': "10%", },
                    { 'targets': [8], 'width': "8%", },
                    { 'targets': [9], 'width': "8%", },
                ],
                "lengthMenu": [[-1]],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>"
            });

            var table6 = $("#table6").DataTable({
                "autoWidth": false,
                "ordering": false,
                "columnDefs": [
                    { "targets": [10], "visible": false },
                ],
                "lengthMenu": [[-1]],
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>"
            });

            this.dataList = [];

            this.selectGetDataTable456 = {
                'data': [
                    {
                        'value': '0',
                        'text': 'ทั้งหมด'
                    },
                    {
                        'value': '1',
                        'text': 'แยกย่อย'
                    }
                ],
                'index': {
                    'value': '0',
                    'text': 'ทั้งหมด'
                }
            }

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getCustomer = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductCost/GetCust'
                }).then(function successCallback(response) {
                    var optionCustomer = $('#selectCustomer').select2({ 'width': 'calc(100% - 62.98px)' });
                    var d = [];
                    for (var i = 0; i < response.data.length; i++) {
                        d[i] = {
                            'val': response.data[i].accountId,
                            'text': response.data[i].shortName + ' - ' + response.data[i].accountName,
                        }
                    }
                    var i = 0;
                    $.each(d, function () {
                        optionCustomer.append($("<option />").val(d[i].val).text(d[i].text));
                        i++;
                    });
                    document.getElementById("selectCustomer").selectedIndex = "26";
                    document.getElementById("divLoading").style.display = "none";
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

            this.getDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductCost/GetProductCost/' + $('#selectCustomer').val()
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = self.returnDataTable1(response.data[i], i, 1);
                        col[2] = self.returnDataTable1(response.data[i], i, 2);
                        col[3] = self.returnDataTable1(response.data[i], i, 3);
                        col[4] = response.data[i].custID;
                        col[5] = response.data[i].productId;
                        col[6] = response.data[i].productName;
                        col[7] = response.data[i].productDetail;
                        col[8] = self.returnDataTable1(response.data[i], i, 8);
                        col[9] = self.returnDataTable1(response.data[i], i, 9);
                        col[10] = self.returnDataTable1(response.data[i], i, 10);
                        col[11] = self.returnDataTable1(response.data[i], i, 11);
                        col[12] = self.returnDataTable1(response.data[i], i, 12);
                        col[13] = self.returnDataTable1(response.data[i], i, 13);
                        dataTable1[i] = col;
                    }
                    table1.rows.add(dataTable1).draw();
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

            this.getDataTable23 = function (n) {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductCost/GetProductCostDetail/' + n
                }).then(function successCallback(response) {
                    table2.clear().draw();
                    table3.clear().draw();
                    var dataTable2 = [];
                    var dataTable3 = [];
                    var col2 = [];
                    col2[0] = response.data[0].custID;
                    col2[1] = response.data[0].productCust;
                    col2[2] = response.data[0].productId;
                    col2[3] = response.data[0].productName;
                    col2[4] = response.data[0].productDetail;
                    col2[5] = self.returnDataTable2(response.data[0], 0, 5);
                    col2[6] = self.returnDataTable2(response.data[0], 0, 6);
                    col2[7] = self.returnDataTable2(response.data[0], 0, 7);
                    col2[8] = self.returnDataTable2(response.data[0], 0, 8);
                    col2[9] = self.returnDataTable2(response.data[0], 0, 9);
                    col2[10] = self.returnDataTable2(response.data[0], 0, 10);
                    dataTable2[0] = col2;
                    table2.rows.add(dataTable2).draw();

                    for (var i = 0; i < response.data[0].costEstimateDetail.length; i++) {
                        var col3 = [];
                        col3[0] = self.returnDataTable3(response.data[0].costEstimateDetail[i], i, 0);
                        col3[1] = response.data[0].costEstimateDetail[i].costTypeName;
                        col3[2] = response.data[0].costEstimateDetail[i].originalGLID;
                        col3[3] = response.data[0].costEstimateDetail[i].materialID;
                        col3[4] = response.data[0].costEstimateDetail[i].materialName;
                        col3[5] = response.data[0].costEstimateDetail[i].valueQty
                        col3[6] = self.returnDataTable3(response.data[0].costEstimateDetail[i], i, 6);
                        col3[7] = self.returnDataTable3(response.data[0].costEstimateDetail[i], i, 7);
                        col3[8] = self.returnDataTable3(response.data[0].costEstimateDetail[i], i, 8);
                        col3[9] = self.returnDataTable3(response.data[0].costEstimateDetail[i], i, 9);
                        col3[10] = JSON.stringify(response.data[0].costEstimateDetail[i].costEstimateSubDetail)
                        dataTable3[i] = col3;
                    }
                    table3.rows.add(dataTable3).draw();
                    $('#modalPopUpDataTable23').modal('show');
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

            this.buttonClickModalInputLink = function () {
                $('#modalInputLink').modal({
                    backdrop: 'static',
                    keyboard: false
                });
            }

            this.buttonClickBtnSync = function () {
                var t = document.getElementById('ipBarCode').value
                if (t != "") {
                    document.getElementById('mLinkLoad').classList.add("overlay", "d-flex", "justify-content-center", "align-items-center");
                    self.postCheckData(t);
                }
            }

            this.postCheckData = function (n) {
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/DUMPDATA_SAP/CostEstimates/' + n
                }).then(function successCallback(response) {
                    if (response.data != "") {
                        self.postCheckData(response.data);
                    } else {
                        document.getElementById('ipBarCode').value = "";
                        document.getElementById('mLinkLoad').classList.remove("overlay", "d-flex", "justify-content-center", "align-items-center");
                        $('#modalInputLink').modal();
                        $('#modalInputLink').modal('hide');
                    }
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

            this.buttonClickClearList = function () {
                self.dataList = [];
                self.getDataTable1();
                setTimeout(function () { $scope.$apply(); }, 100);
            }

            this.aClickDataList = function () {
                if (self.dataList.length != 0) {
                    var dl = JSON.stringify(self.dataList)
                    self.postCheckDataList(dl);
                }
            }

            this.postCheckDataList = function (n) {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: n,
                    url: linkAPI() + '/apiTLP/ProductCost/GetProductCostCompareList'
                }).then(function successCallback(response) {
                    dataList = [];
                    dataList = response.data;
                    self.getDataTable456(dataList);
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

            this.getDataTable456 = function (n) {
                table4.clear().draw();
                if (self.selectGetDataTable456.index.value == 0) {
                    $('#table5').hide();
                    $('#table6').hide();
                    $('#divButton').hide();
                    var dataTable4 = [];
                    for (var i = 0; i < n.length; i++) {
                        var col = [];
                        col[0] = n[i].custID;
                        col[1] = n[i].productId;
                        col[2] = n[i].productName;
                        col[3] = n[i].productDetail;
                        col[4] = self.returnDataTable4(n[i], i, 4);
                        col[5] = self.returnDataTable4(n[i], i, 5);
                        col[6] = self.returnDataTable4(n[i], i, 6);
                        col[7] = self.returnDataTable4(n[i], i, 7);
                        col[8] = self.returnDataTable4(n[i], i, 8);
                        dataTable4[i] = col;
                    }
                    table4.rows.add(dataTable4).draw();
                    $('#table4').show();
                } else {
                    $('#table4').hide();
                    numberList = 0;
                    self.getDatatable56(numberList);
                    $('#table5').show();
                    $('#table6').show();
                    $('#divButton').show();
                }
                $('#modalTableList').modal('show');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getDatatable56 = function (n) {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductCost/GetProductCostDetail/' + self.dataList[n]
                }).then(function successCallback(response) {
                    table5.clear().draw();
                    table6.clear().draw();
                    var dataTable5 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = response.data[i].custID;
                        col[1] = response.data[i].productCust;
                        col[2] = response.data[i].productId;
                        col[3] = response.data[i].productName;
                        col[4] = response.data[i].productDetail;
                        col[5] = self.returnDataTable5(response.data[i], i, 5);
                        col[6] = self.returnDataTable5(response.data[i], i, 6);
                        col[7] = self.returnDataTable5(response.data[i], i, 7);
                        col[8] = self.returnDataTable5(response.data[i], i, 8);
                        col[9] = self.returnDataTable5(response.data[i], i, 9);
                        dataTable5[i] = col;
                        var dataTable6 = [];
                        for (var l = 0; l < response.data[i].costEstimateDetail.length; l++) {
                            var col1 = [];
                            col1[0] = self.returnDataTable6(response.data[i].costEstimateDetail[l], l, 0);
                            col1[1] = response.data[i].costEstimateDetail[l].costTypeName;
                            col1[2] = response.data[i].costEstimateDetail[l].originalGLID;
                            col1[3] = response.data[i].costEstimateDetail[l].materialID;
                            col1[4] = response.data[i].costEstimateDetail[l].materialName;
                            col1[5] = self.returnDataTable6(response.data[i].costEstimateDetail[l], l, 5);
                            col1[6] = self.returnDataTable6(response.data[i].costEstimateDetail[l], l, 6);
                            col1[7] = self.returnDataTable6(response.data[i].costEstimateDetail[l], l, 7);
                            col1[8] = self.returnDataTable6(response.data[i].costEstimateDetail[l], l, 8);
                            col1[9] = self.returnDataTable6(response.data[i].costEstimateDetail[l], l, 9);
                            col1[10] = JSON.stringify(response.data[i].costEstimateDetail[l].costEstimateSubDetail)
                            dataTable6[l] = col1;
                        }
                        table6.rows.add(dataTable6).draw();
                    }
                    table5.rows.add(dataTable5).draw();

                    table6.rows().every(function () {
                        if (this.data()[0] != "") {
                            this.child(formatTable7(this.data())).show();
                            $(this.node()).addClass('shown');
                        }
                    });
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

            this.buttonChangeSelectTable456 = function () {
                self.getDataTable456(dataList);
            }

            this.buttonClickBack = function () {
                --numberList;
                if (numberList < 0) {
                    numberList = (self.dataList.length - 1);
                }
                self.getDatatable56(numberList);
            }

            this.buttonClickNext = function () {
                numberList++;
                if (numberList > (self.dataList.length - 1)) {
                    numberList = 0;
                }
                self.getDatatable56(numberList);
            }

            this.buttonClickReport = function () {
                var n = Base64.encode(self.dataList.toString());
                window.open('/viewsReport/R_MarketingProductCostEstimates.html?' + n, '_blank');
            }

            this.buttonClickExportExcel = function (that) {
                var tab_text = '<table border="1"><thead><tr>' +
                    '<th>Cust ID</th>' +
                    '<th>Product Cust</th>' +
                    '<th>Product Detail</th>' +
                    '<th>Product Id</th>' +
                    '<th>Product Name</th>' +
                    '<th>Product Weight</th>' +
                    '<th>Material Cost</th>' +
                    '<th>Over Head Cost</th>' +
                    '<th>Service Cost</th>' +
                    '<th>Total Cost</th>' +
                    '</tr></thead><tbody><tr>';
                var t2 = table2.data();
                for (var i = 0; i < t2.length; i++) {
                    tab_text += '<td style="text-align:center;vertical-align:middle;">' + t2[i][0] + '</td>' +
                        '<td style="text-align:center;vertical-align:middle;">' + t2[i][1] + '</td>' +
                        '<td style="text-align:center;vertical-align:middle;">' + t2[i][2] + '</td>' +
                        '<td style="text-align:center;vertical-align:middle;">' + t2[i][3] + '</td>' +
                        '<td style="text-align:left;vertical-align:middle;">' + t2[i][4] + '</td>' +
                        '<td style="text-align:right;vertical-align:middle;">' + self.splitText(t2[i][5]) + '</td>' +
                        '<td style="text-align:right;vertical-align:middle;">' + self.splitText(t2[i][6]) + '</td>' +
                        '<td style="text-align:right;vertical-align:middle;">' + self.splitText(t2[i][7]) + '</td>' +
                        '<td style="text-align:right;vertical-align:middle;">' + self.splitText(t2[i][8]) + '</td>' +
                        '<td style="text-align:right;vertical-align:middle;">' + self.splitText(t2[i][9]) + '</td>';
                }
                tab_text += '</tr></tbody></table>';
                tab_text += '<table border="0"><thead><tr><th style="font-size:14px;"></th></tr></thead></table>';
                tab_text += '<table border="1"><thead><tr>' +
                    '<th>#</th>' +
                    '<th>Cost Type Name</th>' +
                    '<th>Original GL ID</th>' +
                    '<th>Material ID</th>' +
                    '<th>Material Name</th>' +
                    '<th>Value Qty</th>' +
                    '<th>Material Cost</th>' +
                    '<th>OverHead Cost</th>' +
                    '<th>Service Cost</th>' +
                    '<th>Total Cost</th>' +
                    '</tr></thead><tbody>';
                var t3 = table3.data();
                for (var i = 0; i < t3.length; i++) {
                    tab_text += '<tr><td style="text-align:center;vertical-align:middle;"></td>' +
                        '<td style="text-align:center;vertical-align:middle;">' + t3[i][1] + '</td>' +
                        '<td style="text-align:center;vertical-align:middle;">' + t3[i][2] + '</td>' +
                        '<td style="text-align:center;vertical-align:middle;">' + t3[i][3] + '</td>' +
                        '<td style="text-align:left;vertical-align:middle;">' + t3[i][4] + '</td>' +
                        '<td style="text-align:right;vertical-align:middle;">' + t3[i][5] + '</td>' +
                        '<td style="text-align:right;vertical-align:middle;">' + self.splitText(t3[i][6]) + '</td>' +
                        '<td style="text-align:right;vertical-align:middle;">' + self.splitText(t3[i][7]) + '</td>' +
                        '<td style="text-align:right;vertical-align:middle;">' + self.splitText(t3[i][8]) + '</td>' +
                        '<td style="text-align:right;vertical-align:middle;">' + self.splitText(t3[i][9]) + '</td></tr>';
                    var list = JSON.parse(t3[i][10]);
                    for (var l = 0; l < list.length; l++) {
                        tab_text += '<tr><td style="text-align:center;vertical-align:middle;">SM</td>' +
                            '<td style="text-align:center;vertical-align:middle;">' + list[l].costTypeName + '</td>' +
                            '<td style="text-align:center;vertical-align:middle;">' + list[l].originalGLID + '</td>' +
                            '<td style="text-align:center;vertical-align:middle;">' + list[l].materialID + '</td>' +
                            '<td style="text-align:left;vertical-align:middle;">' + list[l].materialName + '</td>';
                        if (list[l].valueQty != 0) {
                            tab_text += '<td style="text-align:right;vertical-align:middle;">' + list[l].valueQty + '</td>';
                        } else {
                            tab_text += '<td></td>';
                        }
                        if (list[l].materialCost != 0) {
                            tab_text += '<td style="text-align:right;vertical-align:middle;">' + list[l].materialCost + ' ' + list[l].materialCostCurrency + '</td>';
                        } else {
                            tab_text += '<td></td>';
                        }
                        if (list[l].overHeadCost != 0) {
                            tab_text += '<td style="text-align:right;vertical-align:middle;">' + list[l].overHeadCost + ' ' + list[l].overHeadCostCurrency + '</td>';
                        } else {
                            tab_text += '<td></td>';
                        }
                        if (list[l].serviceCost != 0) {
                            tab_text += '<td style="text-align:right;vertical-align:middle;">' + list[l].serviceCost + ' ' + list[l].serviceCostCurrency + '</td>';
                        } else {
                            tab_text += '<td></td>';
                        }
                        if (list[l].totalCost != 0) {
                            tab_text += '<td style="text-align:right;vertical-align:middle;">' + list[l].totalCost + ' ' + list[l].totalCostCurrency + '</td></tr>';
                        } else {
                            tab_text += '<td></td></tr>';
                        }
                    }
                }
                tab_text += '</tbody></table>';
                var a = document.createElement('a');
                var data_type = 'data:application/vnd.ms-excel';
                a.href = data_type + ', ' + encodeURIComponent(tab_text);
                a.download = 'Product Cost Estimutes.xls';
                a.click();
                return (a);
            }

            this.splitText = function (n) {
                if (n != '') {
                    var a = (n).split('</span> <span>');
                    var b1 = a[0].substr(27, a[1].length);
                    var b2 = a[1].substr(0, (a[1].length - 7));
                    return b1 + ' ' + b2;
                } else {
                    return n;
                }
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<i class="fas fa-search" style="font-size:18px;cursor:Pointer;"></i>';
                        break
                    case 1:
                        var remove = _.contains(self.dataList, data.productId);
                        if (remove == false) {
                            r = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;" id="inputCheck' + index + '">';
                        }
                        else {
                            r = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;" id="inputCheck' + index + '" checked>';
                        }
                        break
                    case 2:
                        r = '<button class="btn btn-success" style="padding:0px 5px">Print</button>';
                        break;
                    case 2:
                        r = '<button class="btn btn-success" style="padding:0px 5px">Print</button>';
                        break;
                    case 3:
                        r = '<button class="btn btn-primary" style="padding:0px 5px">Image</button>';
                        break;
                    case 8:
                        r = '<span class="dn">' + returnNumber(returnNumber(data.productWeight, 6), 9) + '</span><span style="color:blue;">' + returnNumber(data.productWeight, 6) + '</span> <span>' + data.weightScale + '</span>';
                        break;
                    case 9:
                        r = '<span class="dn">' + returnNumber(returnNumber(data.outsourceCost, 1), 9) + '</span><span style="color:blue;">' + returnNumber(data.outsourceCost, 1) + '</span> <span>' + data.outsourceCostCurrency + '</span>';
                        break;
                    case 10:
                        r = '<span class="dn">' + returnNumber(returnNumber(data.materialCost, 1), 9) + '</span><span style="color:blue;">' + returnNumber(data.materialCost, 1) + '</span> <span>' + data.materialCostCurrency + '</span>';
                        break;
                    case 11:
                        r = '<span class="dn">' + returnNumber(returnNumber(data.overHeadCost, 1), 9) + '</span><span style="color:blue;">' + returnNumber(data.overHeadCost, 1) + '</span> <span>' + data.overHeadCostCurrency + '</span>';
                        break;
                    case 12:
                        r = '<span class="dn">' + returnNumber(returnNumber(data.serviceCost, 1), 9) + '</span><span style="color:blue;">' + returnNumber(data.serviceCost, 1) + '</span> <span>' + data.serviceCostCurrency + '</span>';
                        break;
                    case 13:
                        r = '<span class="dn">' + returnNumber(returnNumber(data.totalCost, 1), 9) + '</span><span style="color:blue;">' + returnNumber(data.totalCost, 1) + '</span> <span>' + data.totalCostCurrency + '</span>';
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 5:
                        if (data.productWeight != 0) {
                            r = '<span style="color:blue;">' + returnNumber(data.productWeight, 6) + '</span> <span>' + data.weightScale + '</span>';
                        }
                        break;
                    case 6:
                        if (data.outsourceCost != 0) {
                            r = '<span style="color:blue;">' + returnNumber(data.outsourceCost, 1) + '</span> <span>' + data.outsourceCostCurrency + '</span>';
                        }
                        break;
                    case 7:
                        if (data.materialCost != 0) {
                            r = '<span style="color:blue;">' + returnNumber(data.materialCost, 1) + '</span> <span>' + data.materialCostCurrency + '</span>';
                        }
                        break;
                    case 8:
                        if (data.overHeadCost != 0) {
                            r = '<span style="color:blue;">' + returnNumber(data.overHeadCost, 1) + '</span> <span>' + data.overHeadCostCurrency + '</span>';
                        }
                        break;
                    case 9:
                        if (data.serviceCost != 0) {
                            r = '<span style="color:blue;">' + returnNumber(data.serviceCost, 1) + '</span> <span>' + data.serviceCostCurrency + '</span>';
                        }
                        break;
                    case 10:
                        if (data.totalCost != 0) {
                            r = '<span style="color:blue;">' + returnNumber(data.totalCost, 1) + '</span> <span>' + data.totalCostCurrency + '</span>';
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable3 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.costEstimateSubDetail.length != 0) {
                            r = '<img class="o" id="divImgTable3' + index + '" style="padding-bottom:1px;cursor:Pointer;" src="../../Images/details_open.png" />';
                        }
                        break;
                    case 6:
                        if (data.materialCost.length != 0) {
                            r = '<span style="color:blue;">' + returnNumber(data.materialCost, 1) + '</span> <span>' + data.materialCostCurrency + '</span>'
                        }
                        break;
                    case 7:
                        if (data.overHeadCost.length != 0) {
                            r = '<span style="color:blue;">' + returnNumber(data.overHeadCost, 1) + '</span> <span>' + data.overHeadCostCurrency + '</span>'
                        }
                        break;
                    case 8:
                        if (data.serviceCost.length != 0) {
                            r = '<span style="color:blue;">' + returnNumber(data.serviceCost, 1) + '</span> <span>' + data.serviceCostCurrency + '</span>'
                        }
                        break;
                    case 9:
                        if (data.totalCost.length != 0) {
                            r = '<span style="color:blue;">' + returnNumber(data.totalCost, 1) + '</span> <span>' + data.totalCostCurrency + '</span>'
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable4 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 4:
                        if (data.outsourceCost != 0) {
                            r = '<span style="color:blue;">' + data.outsourceCost.toLocaleString() + '</span> <span>' + data.outsourceCostCurrency + '</span>'
                        }
                        break;
                    case 5:
                        if (data.materialCost != 0) {
                            r = '<span style="color:blue;">' + data.materialCost.toLocaleString() + '</span> <span>' + data.materialCostCurrency + '</span>'
                        }
                        break;
                    case 6:
                        if (data.overHeadCost != 0) {
                            r = '<span style="color:blue;">' + data.overHeadCost.toLocaleString() + '</span> <span>' + data.overHeadCostCurrency + '</span>'
                        }
                        break;
                    case 7:
                        if (data.serviceCost != 0) {
                            r = '<span style="color:blue;">' + data.serviceCost.toLocaleString() + '</span> <span>' + data.serviceCostCurrency + '</span>'
                        }
                        break;
                    case 8:
                        if (data.totalCost != 0) {
                            r = '<span style="color:blue;">' + data.totalCost.toLocaleString() + '</span> <span>' + data.totalCostCurrency + '</span>'
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable5 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 5:
                        if (data.outsourceCost != 0) {
                            r = '<span style="color:blue;">' + data.outsourceCost.toLocaleString() + '</span> <span>' + data.outsourceCostCurrency + '</span>'
                        }
                        break;
                    case 6:
                        if (data.materialCost != 0) {
                            r = '<span style="color:blue;">' + data.materialCost.toLocaleString() + '</span> <span>' + data.materialCostCurrency + '</span>'
                        }
                        break;
                    case 7:
                        if (data.overHeadCost != 0) {
                            r = '<span style="color:blue;">' + data.overHeadCost.toLocaleString() + '</span> <span>' + data.overHeadCostCurrency + '</span>'
                        }
                        break;
                    case 8:
                        if (data.serviceCost != 0) {
                            r = '<span style="color:blue;">' + data.serviceCost.toLocaleString() + '</span> <span>' + data.serviceCostCurrency + '</span>'
                        }
                        break;
                    case 9:
                        if (data.totalCost != 0) {
                            r = '<span style="color:blue;">' + data.totalCost.toLocaleString() + '</span> <span>' + data.totalCostCurrency + '</span>'
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable6 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.costEstimateSubDetail.length != 0) {
                            r = '<button class="btn c" id="t6btn' + index + '" style="padding: 0rem"><img id="t6img' + index + '" src="../../Images/details_close.png" /></button>';
                        }
                        break;
                    case 5:
                        if (data.valueQty != 0) {
                            r = data.valueQty
                        }
                        break;
                    case 6:
                        if (data.matmaterialCosterialCost != 0) {
                            r = '<span style="color:blue;">' + data.materialCost.toLocaleString() + '</span> <span>' + data.materialCostCurrency + '</span>'
                        }
                        break;
                    case 7:
                        if (data.overHeadCost != 0) {
                            r = '<span style="color:blue;">' + data.overHeadCost.toLocaleString() + '</span> <span>' + data.overHeadCostCurrency + '</span>'
                        }
                        break;
                    case 8:
                        if (data.serviceCost != 0) {
                            r = '<span style="color:blue;">' + data.serviceCost.toLocaleString() + '</span> <span>' + data.serviceCostCurrency + '</span>'
                        }
                        break;
                    case 9:
                        if (data.totalCost != 0) {
                            r = '<span style="color:blue;">' + data.totalCost.toLocaleString() + '</span> <span>' + data.totalCostCurrency + '</span>'
                        }
                        break;
                }
                return r;
            }

            $('#selectCustomer').on('change', '', function () {
                self.getDataTable1()
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.getDataTable23(data[5]);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var remove = _.contains(self.dataList, data[5])
                if (remove == true) {
                    self.dataList = self.dataList.filter(e => e !== data[5])
                } else {
                    self.dataList[self.dataList.length] = data[5];
                }
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(3) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var n = Base64.encode(data[5]);
                window.open('/viewsReport/R_MarketingProductCostEstimates.html?' + n, '_blank');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(4) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var n = data[5]
                window.open('/QualityAssurance_Forms_/InspectionImage?' + n, '_blank');
            });

            $('#table3 tbody').on('click', 'tr td:nth-of-type(1) img', function () {
                var index = table3.row($(this).parents('tr')).index();
                var data = table3.row(index).data();
                var tr = $(this).closest('tr');
                var row = table3.row(tr);
                if (document.getElementById('divImgTable3' + index).className == "o") {
                    document.getElementById('divImgTable3' + index).src = "../../Images/details_close.png";
                    document.getElementById('divImgTable3' + index).className = "c";
                    row.child(formatTable7(data)).show();
                } else {
                    document.getElementById('divImgTable3' + index).src = "../../Images/details_open.png"
                    document.getElementById('divImgTable3' + index).className = "o"
                    row.child.hide();
                }
            });

            $('#table6 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table6.row($(this).parents('tr')).index();
                var data = table6.row(index).data();
                var tr = $(this).closest('tr');
                var row = table6.row(tr);
                if (document.getElementById("t6btn" + index).className == "btn o") {
                    document.getElementById("t6btn" + index).className = "btn c"
                    document.getElementById('t6img' + index).src = "../../Images/details_close.png"
                    row.child(formatTable7(data)).show();
                } else {
                    document.getElementById("t6btn" + index).className = "btn o"
                    document.getElementById('t6img' + index).src = "../../Images/details_open.png"
                    row.child.hide();
                }
            });

            function formatTable7(d) {
                var d = JSON.parse(d[10]);
                var r = '<div class="row mt-3 mr-1 mb-3 ml-1" >' +
                    '<div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">' +
                    '<table id="table7" border="0" style="width: 100%;padding: 2px 2px 2px 2px;"><thead>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;">Cost Type</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;">Original GL ID</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;">Material ID</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;">Material Name</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;">Value Qty</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;">Material Cost</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;">OverHead Cost</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;">Service Cost</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;">Total Cost</th>' +
                    '</tr></thead><tbody>';
                for (var i = 0; i < d.length; i++) {
                    r += '<tr >' +
                        '<td style="text-align:center;">' + d[i].costTypeName + '</td>' +
                        '<td style="text-align:center;">' + d[i].originalGLID + '</td>' +
                        '<td style="padding: 2px 0px 2px 5px;text-align:left;">' + d[i].materialID + '</td>' +
                        '<td style="padding: 2px 0px 2px 5px;text-align:left;">' + d[i].materialName + '</td>' +
                        '<td style="padding: 2px 5px 2px 0px;text-align:right;">' + d[i].valueQty + '</td>';
                    if (d[i].materialCost != 0) {
                        r += '<td style="padding: 2px 5px 2px 0px;text-align:right;background-color:#b5f7b5;"><span style="color: blue;">' + returnNumber(d[i].materialCost, 1) + '</span> <span>' + d[i].materialCostCurrency + '</span></td>';
                    } else {
                        r += '<td style="text-align:center;background-color:#b5f7b5;"></td>';
                    }
                    if (d[i].overHeadCost != 0) {
                        r += '<td style="padding: 2px 5px 2px 0px;text-align:right;background-color:#b5f7b5;"><span style="color: blue;">' + returnNumber(d[i].overHeadCost, 1) + '</span> <span>' + d[i].overHeadCostCurrency + '</span></td>';
                    } else {
                        r += '<td style="text-align:center;background-color:#b5f7b5;"></td>';
                    }
                    if (d[i].serviceCost != 0) {
                        r += '<td style="padding: 2px 5px 2px 0px;text-align:right;background-color:#b5f7b5;"><span style="color: blue;">' + returnNumber(d[i].serviceCost, 1) + '</span> <span>' + d[i].serviceCostCurrency + '</span></td>';
                    } else {
                        r += '<td style="text-align:center;background-color:#b5f7b5;"></td>';
                    }
                    if (d[i].totalCost != 0) {
                        r += '<td style="padding: 2px 5px 2px 0px;text-align:right;background-color:#58ff58;"><span style="color: blue;">' + returnNumber(d[i].totalCost, 1) + '</span> <span>' + d[i].totalCostCurrency + '</span></td >';
                    } else {
                        r += '<td style="text-align:center;background-color:#58ff58;"></td>';
                    }
                    r += '</tr>';
                }
                r += '</tbody></table>' +
                    '</div>' +
                    '</div>';
                return r
            }

            self.getCustomer();

        }]);
