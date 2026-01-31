// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var data = [];

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input type="text" placeholder="Search" /></div>');
            });

            var table1 = table1 = $("#table1").DataTable({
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
                "columnDefs": [
                    { 'targets': [0, 1], 'orderable': false, },
                    { "targets": [8], "visible": false },
                ],
                "order": [[2, "asc"]],
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            this.showData = [];
            this.r = 0;
            this.messageWarning = '';

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataTable1 = function () {
                var fDate = "/" + document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var tDate = "/" + document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Receipt/Get_ReceiptByDate' + fDate + tDate
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = self.returnDataTable1(response.data[i], i, 0);
                            col[1] = self.returnDataTable1(response.data[i], i, 1);
                            col[2] = response.data[i].docId;
                            col[3] = response.data[i].h_AccountId;
                            col[4] = response.data[i].h_AccountName;
                            col[5] = response.data[i].h_DocId;
                            col[6] = returnDate(response.data[i].receiptDate, 0);
                            col[7] = returnNumber(response.data[i].h_Amount, 1);
                            col[8] = response.data[i].id;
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

            this.buttonClickGetDataTable1 = function () {
                self.getDataTable1();
            }

            this.getPopUpEditReceipt = function (n) {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Receipt/Get_ReceiptById/' + n
                }).then(function successCallback(response) {
                    self.showData = response.data[0]
                    document.getElementById('inputDateEditReceipt').value = returnDate(self.showData.receiptDate, 0)
                    document.getElementById('inputPopUpEditReceiptRadio1').checked = false;
                    document.getElementById('inputPopUpEditReceiptRadio2').checked = false;
                    document.getElementById('inputPopUpEditReceiptRadio3').checked = false;
                    if (self.showData.selectCheque == true) {
                        document.getElementById('inputPopUpEditReceiptRadio1').checked = true;
                    }
                    if (self.showData.selectTransfer == true) {
                        document.getElementById('inputPopUpEditReceiptRadio2').checked = true;
                    }
                    if (self.showData.selectCash == true) {
                        document.getElementById('inputPopUpEditReceiptRadio3').checked = true;
                    }
                    document.getElementById('inputDateEditReceiptCheque').value = '';
                    if (self.showData.chequeDate != null) {
                        document.getElementById('inputDateEditReceiptCheque').value = returnDate(self.showData.chequeDate, 0)
                    }
                    self.showData.h_Amount = returnNumber(self.showData.h_Amount,1)
                    $('#modalPopUpEditReceipt').modal('show');
                    document.getElementById("divLoading").style.display = "none";
                    setTimeout(function () { $scope.$apply(); }, 100);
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

            this.buttonClickPopUpEditReceiptMessageUpDate = function () {
                data = [];
                data = {
                    'id': self.showData.id,
                    "aC_BillingNote_DocHeaderId": self.showData.aC_BillingNote_DocHeaderId,
                    "docId": self.showData.docId,
                    "receiptDate": returnDate(document.getElementById('inputDateEditReceipt').value, 2),
                    "selectCheque": false,
                    "bankCheque": "",
                    "chequeNo": "",
                    "chequeDate": "",
                    "selectTransfer": false,
                    "bankTransfer": "",
                    "selectCash": false,
                    'forPaymentOf': self.showData.forPaymentOf,
                }
                if (document.getElementById('inputPopUpEditReceiptRadio1').checked == true) {
                    data.selectCheque = true;
                    data.bankCheque = self.showData.bankCheque;
                    data.chequeNo = self.showData.chequeNo;
                    data.chequeDate = returnDate(document.getElementById('inputDateEditReceiptCheque').value, 2);
                }
                if (document.getElementById('inputPopUpEditReceiptRadio2').checked == true) {
                    data.selectTransfer = true;
                    data.bankTransfer = self.showData.bankTransfer;
                }
                if (document.getElementById('inputPopUpEditReceiptRadio3').checked == true) {
                    data.selectCash = true
                }
                var r = ''

                if (data.selectCheque == false && data.selectTransfer == false && data.selectCash == false) {
                    r = 'กรุณาวิธีจ่ายเงิน';
                }
                if (data.docId == '') {
                    r = 'กรุณาระบุเลขที่';
                }

                if (r == '') {
                    $('#modalPopUpEditReceiptMessageUpDate').modal('show');
                } else {
                    self.messageWarning = r;
                    $('#modalMessageWarning').modal('show');
                }
            }

            this.buttonClickPopUpEditReceiptUpDate = function () {
                $('#modalPopUpEditReceipt').modal('hide');
                $('#modalPopUpEditReceiptMessageUpDate').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                var d = JSON.stringify(data);
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Receipt/Update',
                    data: d,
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

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button type="button" class="btn btn-primary" style="padding:0px 5px">Edit</button>';
                        break;
                    case 1:
                        r = '<button type="button" class="btn btn-info" style="padding:0px 5px">Print</button>';
                        break
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button.btn-primary', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.getPopUpEditReceipt(data[8]);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button.btn-info', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var n = Base64.encode(data[8].toString());
                window.open('/viewsReport/R_AccountReceipt.html?' + n, '_blank');
            });

            $('#inputFDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputFDate').on('change', '', function () {
                table1.clear().draw();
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

            $('#inputTDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                minDate: document.getElementById('inputFDate').value,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputTDate').on('change', '', function () {
                table1.clear().draw();
            });

            $('#inputPopUpEditReceiptRadio1').on('change', '', function () {
                self.r = 1;
                self.showData.bankTransfer = '';
                $('#inputDateEditReceiptCheque').daterangepicker({
                    autoApply: true,
                    singleDatePicker: true,
                    showDropdowns: true,
                    locale: {
                        format: 'DD/MM/YYYY'
                    }
                });
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#inputPopUpEditReceiptRadio2').on('change', '', function () {
                self.r = 2;
                self.showData.bankCheque = '';
                self.showData.chequeNo = '';
                document.getElementById('inputDateEditReceiptCheque').value = '';
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#inputPopUpEditReceiptRadio3').on('change', '', function () {
                self.r = 3;
                self.showData.bankCheque = '';
                self.showData.chequeNo = '';
                self.showData.bankTransfer = '';
                document.getElementById('inputDateEditReceiptCheque').value = '';
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#inputDateEditReceipt').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            document.getElementById("divLoading").style.display = "none";
        }]);