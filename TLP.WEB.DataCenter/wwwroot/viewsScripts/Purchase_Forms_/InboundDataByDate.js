// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;

            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }

            var dataReport = {
                'group': '',
                'fDate': '',
                'tDate': '',
            }

            var dataAll1 = [];

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input class="search" type="text" placeholder="Search" style="width: 100%;background:#bdeaff" /></div>');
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
                },
                "createdRow": function (row, data, index) {
                    if (data[16] == 0) {
                        $(row).css("background-color", "#ebebeb");
                    }
                },
                "columnDefs": [
                    { "targets": [16], "visible": false },
                    { "targets": [0], "width": "4.8%", },
                    { "targets": [2], "width": "4.9%", },
                    { "targets": [3], "width": "2.5%", },
                    { "targets": [4], "width": "10%", },
                    { "targets": [6], "width": "6.8%", },
                    { "targets": [7], "width": "4%", },
                    { "targets": [8], "width": "6.2%", },
                    { "targets": [9], "width": "6%", },
                    { "targets": [10], "width": "4.5%", },
                    { "targets": [11], "width": "4%", },
                    { "targets": [12], "width": "6%", },
                    { "targets": [13], "width": "4.5%", },
                    { "targets": [14], "width": "4.5%", },
                    { "targets": [15], "width": "4.5%", },
                ],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary mt-1 mr-1 mb-1',
                        "title": 'Inbound_Data_By_Date_' + returnDate(new Date(), 8),
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15]
                        }
                    },
                    {
                        "text": 'Report',
                        "className": 'btn btn-info mt-1 mr-1 mb-1',
                        "action": function (e, dt, node, config) {
                            self.buttonTable1ClickGetReport();
                        }
                    },
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickSearch = function () {
                self.getDataApi1();
            }

            this.getDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var fDate = "/" + document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var tDate = "/" + document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetInboundByDate/' + document.getElementById('selectProductCat').value + fDate + tDate,
                }).then(function successCallback(response) {
                    dataAll1 = response.data;
                    self.datatable1();
                    document.getElementById("divLoading").style.display = "none";
                }, function errorCallback(response) {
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

            this.datatable1 = function () {
                table1.clear().draw();
                var r = 0;
                var dataTable1 = [];
                for (var i = 0; i < dataAll1.length; i++) {
                    for (var l = 0; l < dataAll1[i].inboundList.length; l++) {
                        if (dataAll1[i].inboundList[l].inboundLine == 1 && r == 1) {
                            r = 0;
                        } else if (dataAll1[i].inboundList[l].inboundLine == 1 && r == 0) {
                            r = 1;
                        }
                        var col = [];
                        col[0] = dataAll1[i].supplierId;
                        col[1] = dataAll1[i].supplierName;
                        col[2] = dataAll1[i].inboundList[l].inboundId;
                        col[3] = dataAll1[i].inboundList[l].inboundLine;
                        col[4] = dataAll1[i].inboundList[l].productId;
                        col[5] = dataAll1[i].inboundList[l].productName;
                        col[6] = dataAll1[i].inboundList[l].identifiedStock;
                        col[7] = dataAll1[i].inboundList[l].po;
                        col[8] = dataAll1[i].inboundList[l].po_AX;
                        col[9] = dataAll1[i].inboundList[l].wo;
                        col[10] = self.returnDataTable1(dataAll1[i].inboundList[l], i, 10);
                        col[11] = dataAll1[i].inboundList[l].unit;
                        col[12] = returnNumber(dataAll1[i].inboundList[l].unitPrice, 1);
                        col[13] = returnNumber(dataAll1[i].inboundList[l].deliveryPrice, 1);
                        col[14] = returnNumber(dataAll1[i].inboundList[l].deliveryTaxAmount, 1);
                        col[15] = dataAll1[i].inboundList[l].curency;
                        col[16] = r;
                        dataTable1[dataTable1.length] = col;
                    }
                }
                table1.rows.add(dataTable1).draw();
            }

            this.buttonTable1ClickGetReport = function () {
                dataReport.group = document.getElementById('selectProductCat').value;
                dataReport.fDate = document.getElementById('inputFDate').value;
                dataReport.tDate = document.getElementById('inputTDate').value

                var json = JSON.stringify(dataReport)
                var n = Base64.encode(json);
                window.open('/viewsReport/R_PurchaseInboundDataByDate.html?' + n, '_blank');
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 10:
                        if (data.unit == 'Piece') {
                            r = returnNumber(data.delivered, 4);
                        } else {
                            r = returnNumber(data.delivered, 1);
                        }
                        break;
                }
                return r;
            }

            $('#inputFDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputTDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                minDate: document.getElementById('inputFDate').value,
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
                    locale: {
                        format: 'DD/MM/YYYY'
                    }
                });
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            document.getElementById("divLoading").style.display = "none";

        }]);
