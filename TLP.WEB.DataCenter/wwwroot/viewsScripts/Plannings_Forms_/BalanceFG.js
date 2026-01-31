// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }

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
                "columnDefs": [
                    { 'targets': [14], "visible": false },
                    { 'targets': [0], 'orderable': false, },
                ],
                'buttons': [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Balance FG',
                        "exportOptions": {
                            "columns": [1, 2, 14, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
                        }
                    }, {
                        'text': 'ดึงข้อมูล',
                        'className': 'btn btn-info',
                        'action': function (e, dt, node, config) {
                            self.getDataTable1();
                        }
                    },

                ],
                "order": [
                    [1, "asc"]
                ],
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'btn btnLeft'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            this.getDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/BalanceStockFG'
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = response.data[i].productCategory;
                        col[2] = response.data[i].productID;
                        col[3] = self.returnDataTable1(response.data[i], i, 3);
                        col[4] = response.data[i].account_ShotName;
                        col[5] = response.data[i].model;
                        col[6] = self.returnDataTable1(response.data[i], i, 6);
                        col[7] = self.returnDataTable1(response.data[i], i, 7);
                        col[8] = self.returnDataTable1(response.data[i], i, 8);
                        col[9] = self.returnDataTable1(response.data[i], i, 9);
                        col[10] = self.returnDataTable1(response.data[i], i, 10);
                        col[11] = self.returnDataTable1(response.data[i], i, 11);
                        col[12] = self.returnDataTable1(response.data[i], i, 12);
                        col[13] = self.returnDataTable1(response.data[i], i, 13);
                        col[14] = response.data[i].productName;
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

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button class="btn btn-primary" style="padding:0px 5px"> Image</button>';
                        break;
                    case 3:
                        r = '<span style="cursor:pointer;">' + data.productName + '</span>';
                        break;
                    case 6:
                        if (data.demandRemain != 0) {
                            r = returnNumber(data.demandRemain, 7);
                        }
                        break;
                    case 7:
                        if (data.openOrder_SM != 0) {
                            r = returnNumber(data.openOrder_SM, 7);
                        }
                        break;
                    case 8:
                        if (data.openOrder_FG != 0) {
                            r = returnNumber(data.openOrder_FG, 7);
                        }
                        break;
                    case 9:
                        if (data.osRemainSum != 0) {
                            r = returnNumber(data.osRemainSum, 7);
                        }
                        break;
                    case 10:
                        if (data.beforeWeight != 0) {
                            r = returnNumber(data.beforeWeight, 7);
                        }
                        break;
                    case 11:
                        if (data.stockPD != 0) {
                            r = returnNumber(data.stockPD, 7);
                        }
                        break;
                    case 12:
                        if (data.inLine != 0) {
                            r = returnNumber(data.inLine, 7);
                        }
                        break;
                    case 13:
                        if (data.stockOnHand != 0) {
                            r = returnNumber(data.stockOnHand, 7);
                        }
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var n = data[2];
                window.open('/QualityAssurance_Forms_/InspectionImage?' + n, '_blank');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(4) span', function () {
                var index = table1.row($(this).parents('tr')).index();
                var temp = table1.row(index).data();
                localStorage.setItem("dataPage1", temp[14]);
                window.open('/Production_Forms_/ProcessTracking', '_blank');
            });

            //self.getDataTable1();

            document.getElementById("divLoading").style.display = "none";

        }]);