//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var dataConfirmationDetails = [];
            this.data = {};

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input type="text" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").DataTable({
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
                    });
                },
                'buttons': [
                    {
                        'extend': 'excel',
                        'text': 'Excel',
                        "title": 'Create Route Card',
                        'className': 'btn btn-primary float-left mr-1',
                        "exportOptions": {
                            "columns": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,12]
                        }
                    },
                    {
                        'text': 'Refresh',
                        'className': 'btn btn-info float-left mr-1',
                        'action': function (e, dt, node, config) {
                            //self.getDataTable1()
                            location.reload();
                        }
                    },
                    {
                        'text': '<img src="../Images/470306.png" />',
                        'className': 'btn close-image float-left p-0 mr-1',
                        'action': function (e, dt, node, config) {
                            $('#modalSAP').modal('show');
                        }
                    },
                    {
                        'text': 'Add Conf ID',
                        'className': 'btn btn-warning float-left',
                        'action': function (e, dt, node, config) {
                            //self.getDataTable1();
                            $('#modalInputConfID').modal('show');
                        }
                    },
                    {
                        'text': 'สรุปส่งงาน',
                        'className': 'btn btn-success float-right',
                        'action': function (e, dt, node, config) {
                            self.clickLine()
                        }
                    },
                ],
                'columnDefs': [
                    { 'targets': [0], 'width': "2%", },
                    { 'targets': [1], 'width': "5%", },
                    { 'targets': [2], 'width': "10%", },
                    { 'targets': [3], 'width': "8%", },
                    { 'targets': [4], 'width': "6%", },
                    { 'targets': [5], 'width': "8%", },
                    { 'targets': [6], 'width': "9%", },
                    { 'targets': [7], 'width': "10%", },
                    { 'targets': [8], 'width': "10%", },
                    { 'targets': [9], 'width': "10%", },
                    { 'targets': [10], 'width': "4%", },
                    { 'targets': [11], 'width': "10%", },
                    { 'targets': [12], 'width': "8%", },
                    { 'targets': [0], 'orderable': false, },
                ],
                "order": [
                    [1, "asc"],
                ],
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'ml-2 mr-2 mb-1 w-100'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ConfirmWarehouse/ConfirmWarehouse_GetAll'
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = response.data[i].confID;
                        col[2] = response.data[i].sapProductionOrder;
                        col[3] = returnDate(response.data[i].actualExecutionOnDate, 0)
                        col[4] = response.data[i].confTypeText;
                        col[5] = response.data[i].reversalStatusText;
                        col[6] = response.data[i].logisticsAreaID;
                        col[7] = response.data[i].productCategoryText;
                        col[8] = response.data[i].productID;
                        col[9] = response.data[i].productText;
                        col[10] = response.data[i].custID;
                        col[11] = response.data[i].identifiedStockID;
                        col[12] = returnNumber(response.data[i].confirmedQty, 0);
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

            this.clickPostDataSAP = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalSAP').modal('hide');
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/DUMPDATA_SAP/ProductionConfirmFg_To_WH06'
                }).then(function (response) {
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

            this.clickLine = function () {
                //var t = self.getToKenJWT(document.cookie);
                self.data = {
                    "routeCardID": 0,
                    "production_LineAssembly": "",
                    //"createBy": t.nameidentifier,
                    "createBy": "3506",
                    "createDate": "",
                    "cancel": false,
                    "posted_Transfer_Pass": false,
                    "posted_Transfer_Error": false,
                    "pN_RouteCard_ConfirmationDetails": []
                }
                for (var i = 0; i < dataConfirmationDetails.length; i++) {
                    var d = {
                        "confID": dataConfirmationDetails[i],
                        "cancel": false
                    }
                    self.data.pN_RouteCard_ConfirmationDetails[i] = d
                }
                if (self.data.pN_RouteCard_ConfirmationDetails.length != 0) {
                    $('#modalLine').modal('show');
                }
            }

            this.clickLineNumber = function (n) {
                self.data.production_LineAssembly = n;
                $('#modalMessSave').modal('show');
            }

            this.clickSave = function () {
                self.data.createDate = new Date().toJSON();
                var json = JSON.stringify(self.data);
                document.getElementById("divLoading").style.display = "block";
                $('#modalLine').modal('hide');
                $('#modalMessSave').modal('hide');
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: json,
                    url: linkAPI() + '/apiTLP/RouteCard/Create_RouteCard'
                }).then(function (response) {
                    dataConfirmationDetails = [];
                    //var n = Base64.encode(response.data);
                    //window.open('/viewsReport/R_ConfirmWarehouse.html?' + n, '_blank');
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

            this.getToKenJWT = function (token) {
                var base64Url = token.split('.')[1];
                var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
                var jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
                    return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
                }).join(''));

                jsonPayload = jsonPayload.replace("http://schemas.xmlsoap.org/ws/2005/05/identity/claims/", "").replace("http://schemas.microsoft.com/ws/2008/06/identity/claims/", "").replace("http://schemas.xmlsoap.org/ws/2005/05/identity/claims/", "")

                return JSON.parse(jsonPayload);
            }

            this.clickGetDataInputConfID = function () {
                $('#modalInputConfID').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ConfirmWarehouse/ProductionConfirmFg_To_WH06_ByConfrimID/' + document.getElementById('inputConfID').value,
                }).then(function (response) {
                    document.getElementById("divLoading").style.display = "none";
                    document.getElementById('inputConfID').value = '';
                    self.modalMessage.method = response.config.method;
                    self.modalMessage.url = response.config.method;
                    self.modalMessage.status = response.status;
                    self.modalMessage.statusText = response.statusText;
                    self.modalMessage.xhrStatus = response.xhrStatus;
                    self.modalMessage.data = response.data;
                    $('#modalPrimary').modal('show');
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
                    document.getElementById('inputConfID').value = '';
                });
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;" id="i' + index + '">';
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var temp = table1.row(index).data();
                if (document.getElementById('i' + index).checked == true) {
                    dataConfirmationDetails[dataConfirmationDetails.length] = temp[1];
                } else if (document.getElementById('i' + index).checked == false) {
                    dataConfirmationDetails = _.without(dataConfirmationDetails, temp[1]);
                }
            });

            self.getDataTable1();
        }]);

