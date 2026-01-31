// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var idDelete = '';
            var data = [];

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
                "columnDefs": [
                    { 'targets': [0, 1, 11, 12], 'orderable': false, },
                    { "targets": [13, 14, 15], "visible": false },
                    { "targets": [0, 1, 11], "width": "3.5%", },
                    { "targets": [2, 5, 8, 9, 10], "width": "6%", },
                    { "targets": [4, 7, 12], "width": "7%", },
                    { "targets": [6, 11], "width": "8%", },
                    { "targets": [13, 14, 15], "width": "0%", },
                ],
                "order": [[2, "asc"]],
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            this.showData = [];
            this.messageWarning = '';
            this.dataViewReceiptId = '';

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
                    url: linkAPI() + '/apiTLP/BillingNote/Get_BillingNoteByDate' + fDate + tDate
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    if (response.data != null) {
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = self.returnDataTable1(response.data[i], i, 0);
                            col[1] = self.returnDataTable1(response.data[i], i, 1);
                            col[2] = response.data[i].accountId;
                            col[3] = response.data[i].accountName;
                            col[4] = response.data[i].docId;
                            col[5] = returnDate(response.data[i].billDate, 0);
                            col[6] = returnNumber(response.data[i].paymentTerms, 0) + ' D';
                            col[7] = returnDate(response.data[i].dueDate, 0);
                            col[8] = returnNumber(response.data[i].totalNetPrice, 1);
                            col[9] = returnNumber(response.data[i].totalVatPrice, 1);
                            col[10] = returnNumber(response.data[i].totalGrossPrice, 1);
                            col[11] = self.returnDataTable1(response.data[i], i, 11);
                            col[12] = self.returnDataTable1(response.data[i], i, 12);
                            col[13] = response.data[i].id;
                            col[14] = response.data[i].receiptDocId;
                            col[15] = response.data[i].receiptId;
                            dataTable1[i] = col;
                        }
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

            this.getPopUpViewTable2 = function (n) {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/BillingNote/Get_BillingNoteById/' + n
                }).then(function successCallback(response) {
                    self.showData = [];
                    self.showData = response.data[0];
                    self.showData.billDate = returnDate(self.showData.billDate, 0);
                    self.showData.dueDate = returnDate(self.showData.dueDate, 0);
                    self.showData.totalNetPrice = returnNumber(self.showData.totalNetPrice, 1);
                    self.showData.totalVatPrice = returnNumber(self.showData.totalVatPrice, 1);
                    self.showData.totalGrossPrice = returnNumber(self.showData.totalGrossPrice, 1);

                    for (var i = 0; i < self.showData.aC_BillingNote_DocLines.length; i++) {
                        self.showData.aC_BillingNote_DocLines[i].invoiceDate = returnDate(self.showData.aC_BillingNote_DocLines[i].invoiceDate, 0);
                        self.showData.aC_BillingNote_DocLines[i].netPrice = returnNumber(self.showData.aC_BillingNote_DocLines[i].netPrice, 0);
                        self.showData.aC_BillingNote_DocLines[i].vatPrice = returnNumber(self.showData.aC_BillingNote_DocLines[i].vatPrice, 0);
                        self.showData.aC_BillingNote_DocLines[i].grossPrice = returnNumber(self.showData.aC_BillingNote_DocLines[i].grossPrice, 0);
                    }
                    if (self.showData.aC_BillingNote_DocLines.length < 10) {
                        document.getElementById('divTable2').style.height = 26 + (self.showData.aC_BillingNote_DocLines.length * 31) + 2 + 'px'
                    } else {
                        document.getElementById('divTable2').style.height = '337px'
                    }

                    //self.showData.aC_BillingNote_DocLines.sort(function (a, b) {
                    //    var keyA = new Date(returnDate(a.invoiceDate, 2)),
                    //        keyB = new Date(returnDate(b.invoiceDate, 2));
                    //    if (keyA < keyB) return -1;
                    //    if (keyA > keyB) return 1;
                    //    return 0;
                    //});

                    document.getElementById('inputPopUPTable2BillDate').value = self.showData.billDate
                    var n = returnNumber(self.showData.paymentTerms, 2);
                    var dateBillDate = new Date(returnDate(document.getElementById('inputPopUPTable2BillDate').value, 1));
                    dateBillDate.setDate(dateBillDate.getDate() + n);
                    document.getElementById('inputPopUPTable2DueDate').value = self.showData.dueDate


                    $('#inputPopUPTable2BillDate').daterangepicker({
                        autoApply: true,
                        singleDatePicker: true,
                        showDropdowns: true,
                        locale: {
                            format: 'DD/MM/YYYY'
                        }
                    });

                    $('#inputPopUPTable2DueDate').daterangepicker({
                        autoApply: true,
                        singleDatePicker: true,
                        showDropdowns: true,
                        minDate: dateBillDate,
                        locale: {
                            format: 'DD/MM/YYYY'
                        }
                    });

                    $('#modalPopUpTable2').modal('show');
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

            this.blurPaymentTerms = function (n) {
                if (n == '' || n == 0) {
                    n = 0;
                    self.showData.paymentTerms = n;
                    var dateBillDate = new Date(returnDate(document.getElementById('inputPopUPTable2BillDate').value, 1));
                    dateBillDate.setDate(dateBillDate.getDate() + n);
                    $('#inputPopUPTable2DueDate').daterangepicker({
                        autoApply: true,
                        singleDatePicker: true,
                        showDropdowns: true,
                        minDate: dateBillDate,
                        locale: {
                            format: 'DD/MM/YYYY'
                        }
                    });
                }
            }

            this.changePaymentTerms = function (n) {
                if (n != '') {
                    n = returnNumber(n, 2);
                    if (n == 0) {
                        n = '';
                    }
                    self.showData.paymentTerms = n;
                    var dateBillDate = new Date(returnDate(document.getElementById('inputPopUPTable2BillDate').value, 1));
                    dateBillDate.setDate(dateBillDate.getDate() + n);
                    $('#inputPopUPTable2DueDate').daterangepicker({
                        autoApply: true,
                        singleDatePicker: true,
                        showDropdowns: true,
                        minDate: dateBillDate,
                        locale: {
                            format: 'DD/MM/YYYY'
                        }
                    });
                }
            }

            this.buttonClickTable2MessageDelete = function (n) {
                idDelete = n;
                $('#modalPopUpTable2MessageDelete').modal('show');
            };

            this.buttonClickTable2Delete = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalPopUpTable2MessageDelete').modal('hide');
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/BillingNote/DeleteLine/' + idDelete,
                }).then(function successCallback(response) {
                    self.showData = [];
                    self.showData = response.data[0];
                    self.showData.billDate = returnDate(self.showData.billDate, 0);
                    self.showData.dueDate = returnDate(self.showData.dueDate, 0);
                    self.showData.totalNetPrice = returnNumber(self.showData.totalNetPrice, 1);
                    self.showData.totalVatPrice = returnNumber(self.showData.totalVatPrice, 1);
                    self.showData.totalGrossPrice = returnNumber(self.showData.totalGrossPrice, 1);

                    for (var i = 0; i < self.showData.aC_BillingNote_DocLines.length; i++) {
                        self.showData.aC_BillingNote_DocLines[i].invoiceDate = returnDate(self.showData.aC_BillingNote_DocLines[i].invoiceDate, 0);
                        self.showData.aC_BillingNote_DocLines[i].netPrice = returnNumber(self.showData.aC_BillingNote_DocLines[i].netPrice, 0);
                        self.showData.aC_BillingNote_DocLines[i].vatPrice = returnNumber(self.showData.aC_BillingNote_DocLines[i].vatPrice, 0);
                        self.showData.aC_BillingNote_DocLines[i].grossPrice = returnNumber(self.showData.aC_BillingNote_DocLines[i].grossPrice, 0);
                    }
                    if (self.showData.aC_BillingNote_DocLines.length < 10) {
                        document.getElementById('divTable2').style.height = 26 + (self.showData.aC_BillingNote_DocLines.length * 31) + 2 + 'px'
                    } else {
                        document.getElementById('divTable2').style.height = '337px'
                    }

                    self.showData.aC_BillingNote_DocLines.sort(function (a, b) {
                        var keyA = new Date(returnDate(a.invoiceDate, 2)),
                            keyB = new Date(returnDate(b.invoiceDate, 2));
                        if (keyA < keyB) return -1;
                        if (keyA > keyB) return 1;
                        return 0;
                    });

                    document.getElementById('inputPopUPTable2BillDate').value = self.showData.billDate
                    var n = returnNumber(self.showData.paymentTerms, 2);
                    var dateBillDate = new Date(returnDate(document.getElementById('inputPopUPTable2BillDate').value, 1));
                    dateBillDate.setDate(dateBillDate.getDate() + n);
                    document.getElementById('inputPopUPTable2DueDate').value = self.showData.dueDate


                    $('#inputPopUPTable2BillDate').daterangepicker({
                        autoApply: true,
                        singleDatePicker: true,
                        showDropdowns: true,
                        locale: {
                            format: 'DD/MM/YYYY'
                        }
                    });

                    $('#inputPopUPTable2DueDate').daterangepicker({
                        autoApply: true,
                        singleDatePicker: true,
                        showDropdowns: true,
                        minDate: dateBillDate,
                        locale: {
                            format: 'DD/MM/YYYY'
                        }
                    });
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

            this.buttonClickTable2MessageSave = function () {
                data = {
                    "accountId": self.showData.accountId,
                    "accountName": self.showData.accountName,
                    "address": self.showData.address,
                    "billDate": returnDate(document.getElementById('inputPopUPTable2BillDate').value, 2),
                    "createDate": self.showData.createDate,
                    "docId": self.showData.docId,
                    "dueDate": returnDate(document.getElementById('inputPopUPTable2DueDate').value, 2),
                    "id": self.showData.id,
                    "paymentTerms": self.showData.paymentTerms,
                    "reffNo": self.showData.reffNo,
                    "remark": self.showData.remark,
                    "shortName": self.showData.shortName,
                    "thaiBahtText": '-',
                }
                var r = ''
                if (data.accountId == '') {
                    r = 'กรุณาระบุเลขที่';
                }

                if (r == '') {
                    $('#modalPopUpTable2MessageSave').modal('show');
                } else {
                    self.messageWarning = r;
                    $('#modalMessageWarning').modal('show');
                }
            }

            this.buttonClickPopUpTable2Save = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalPopUpTable2MessageSave').modal('hide');
                var d = JSON.stringify(data);
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/BillingNote/UpdateBillingNote',
                    data: d,
                }).then(function successCallback(response) {
                    self.showData = [];
                    self.showData = response.data[0];
                    self.showData.billDate = returnDate(self.showData.billDate, 0);
                    self.showData.dueDate = returnDate(self.showData.dueDate, 0);
                    self.showData.totalNetPrice = returnNumber(self.showData.totalNetPrice, 1);
                    self.showData.totalVatPrice = returnNumber(self.showData.totalVatPrice, 1);
                    self.showData.totalGrossPrice = returnNumber(self.showData.totalGrossPrice, 1);

                    for (var i = 0; i < self.showData.aC_BillingNote_DocLines.length; i++) {
                        self.showData.aC_BillingNote_DocLines[i].invoiceDate = returnDate(self.showData.aC_BillingNote_DocLines[i].invoiceDate, 0);
                        self.showData.aC_BillingNote_DocLines[i].netPrice = returnNumber(self.showData.aC_BillingNote_DocLines[i].netPrice, 0);
                        self.showData.aC_BillingNote_DocLines[i].vatPrice = returnNumber(self.showData.aC_BillingNote_DocLines[i].vatPrice, 0);
                        self.showData.aC_BillingNote_DocLines[i].grossPrice = returnNumber(self.showData.aC_BillingNote_DocLines[i].grossPrice, 0);
                    }
                    if (self.showData.aC_BillingNote_DocLines.length < 10) {
                        document.getElementById('divTable2').style.height = 26 + (self.showData.aC_BillingNote_DocLines.length * 31) + 2 + 'px'
                    } else {
                        document.getElementById('divTable2').style.height = '337px'
                    }

                    self.showData.aC_BillingNote_DocLines.sort(function (a, b) {
                        var keyA = new Date(returnDate(a.invoiceDate, 2)),
                            keyB = new Date(returnDate(b.invoiceDate, 2));
                        if (keyA < keyB) return -1;
                        if (keyA > keyB) return 1;
                        return 0;
                    });

                    document.getElementById('inputPopUPTable2BillDate').value = self.showData.billDate
                    var n = returnNumber(self.showData.paymentTerms, 2);
                    var dateBillDate = new Date(returnDate(document.getElementById('inputPopUPTable2BillDate').value, 1));
                    dateBillDate.setDate(dateBillDate.getDate() + n);
                    document.getElementById('inputPopUPTable2DueDate').value = self.showData.dueDate


                    $('#inputPopUPTable2BillDate').daterangepicker({
                        autoApply: true,
                        singleDatePicker: true,
                        showDropdowns: true,
                        locale: {
                            format: 'DD/MM/YYYY'
                        }
                    });

                    $('#inputPopUPTable2DueDate').daterangepicker({
                        autoApply: true,
                        singleDatePicker: true,
                        showDropdowns: true,
                        minDate: dateBillDate,
                        locale: {
                            format: 'DD/MM/YYYY'
                        }
                    });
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

            this.getPopUpCreateReceipt = function (n) {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/BillingNote/Get_BillingNoteById/' + n
                }).then(function successCallback(response) {
                    self.showData = [];
                    self.showData = {
                        "aC_BillingNote_DocHeaderId": response.data[0].id,
                        "docId": "",
                        "receiptDate": "",
                        "selectCheque": false,
                        "bankCheque": "",
                        "chequeNo": "",
                        "chequeDate": "",
                        "selectTransfer": false,
                        "bankTransfer": "",
                        "selectCash": false,
                        "accountName": response.data[0].accountName,
                        "payment": response.data[0].docId,
                        "totalGrossPrice": response.data[0].totalGrossPrice,
                        "thaiBahtText": response.data[0].thaiBahtText,
                        'forPaymentOf': '' + response.data[0].docId,
                    }
                    $('#modalPopUpCreateReceipt').modal('show');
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

            this.buttonClickPopUpCreateReceiptMessageSave = function () {
                data = [];
                data = {
                    "aC_BillingNote_DocHeaderId": self.showData.aC_BillingNote_DocHeaderId,
                    "docId": self.showData.docId,
                    "receiptDate": returnDate(document.getElementById('inputDateCreateReceipt').value, 2),
                    "selectCheque": false,
                    "bankCheque": "",
                    "chequeNo": "",
                    "chequeDate": "",
                    "selectTransfer": false,
                    "bankTransfer": "",
                    "selectCash": false,
                    'forPaymentOf': self.showData.forPaymentOf,
                }
                if (document.getElementById('inputPopUpCreateReceiptRadio1').checked == true) {
                    data.selectCheque = true;
                    data.bankCheque = self.showData.bankCheque;
                    data.chequeNo = self.showData.chequeNo;
                    data.chequeDate = returnDate(document.getElementById('inputDateCreateReceiptCheque').value, 2);
                }
                if (document.getElementById('inputPopUpCreateReceiptRadio2').checked == true) {
                    data.selectTransfer = true;
                    data.bankTransfer = self.showData.bankTransfer;
                }
                if (document.getElementById('inputPopUpCreateReceiptRadio3').checked == true) {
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
                    $('#modalPopUpCreateReceiptMessageSave').modal('show');
                } else {
                    self.messageWarning = r;
                    $('#modalMessageWarning').modal('show');
                }
            }

            this.buttonClickPopUpCreateReceiptSave = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalPopUpCreateReceiptMessageSave').modal('hide');
                $('#modalPopUpCreateReceipt').modal('hide');
                var d = JSON.stringify(data);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Receipt/Create',
                    data: d,
                }).then(function successCallback(response) {
                    self.dataViewReceiptId = response.data
                    $('#modalPopUpCreateReceiptMessagReTable1').modal({
                        backdrop: 'static',
                        keyboard: false,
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

            this.buttonClickPopUpCreateReceiptReTable1 = function () {
                $('#modalPopUpCreateReceiptMessagReTable1').modal('hide');
                self.getDataTable1();
            }

            this.getPopUpViewReceipt = function (n) {
                var n = Base64.encode(n.toString());
                window.open('/viewsReport/R_AccountReceipt.html?' + n, '_blank');
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button type="button" class="btn btn-warning" style="padding:0px 5px">Edit</button>';
                        break;
                    case 1:
                        r = '<button type="button" class="btn btn-info" style="padding:0px 5px">Print</button>';
                        break
                    case 11:
                        if (data.receiptDocId == null) {
                            r = '<button type="button" class="btn btn-success" style="padding: 0px 5px">Create</button>';
                        }
                        break
                    case 12:
                        if (data.receiptDocId != null) {
                            r = '<button type="button" class="btn btn-success" style="padding: 0px 5px">' + data.receiptDocId + '</button>';
                        }
                        break
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button.btn-warning', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.getPopUpViewTable2(data[13]);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button.btn-info', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var n = Base64.encode(data[13].toString());
                window.open('/viewsReport/R_AccountDocBilling.html?' + n, '_blank');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(12) button.btn-success', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.getPopUpCreateReceipt(data[13]);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(13) button.btn-success', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.getPopUpViewReceipt(data[15]);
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

            $('#inputPopUPTable2BillDate').on('change', '', function () {
                var n = returnNumber(self.showData.paymentTerms, 2);
                var dateBillDate = new Date(returnDate(document.getElementById('inputPopUPTable2BillDate').value, 1));
                dateBillDate.setDate(dateBillDate.getDate() + n);

                $('#inputPopUPTable2DueDate').daterangepicker({
                    autoApply: true,
                    singleDatePicker: true,
                    showDropdowns: true,
                    minDate: dateBillDate,
                    locale: {
                        format: 'DD/MM/YYYY'
                    }
                });
            });

            $('#inputDateCreateReceipt').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputDateCreateReceiptCheque').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputPopUpCreateReceiptRadio1').on('change', '', function () {
                self.showData.bankTransfer = '';
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#inputPopUpCreateReceiptRadio2').on('change', '', function () {
                self.showData.bankCheque = '';
                self.showData.chequeNo = '';
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#inputPopUpCreateReceiptRadio3').on('change', '', function () {
                self.showData.bankCheque = '';
                self.showData.chequeNo = '';
                self.showData.bankTransfer = '';
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            this.exceller = function() {
                var uri = 'data:application/vnd.ms-excel;base64,',
                    template = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40"><head><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>{worksheet}</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head><body><table>{table}</table></body></html>',
                    base64 = function (s) {
                        return window.btoa(unescape(encodeURIComponent(s)))
                    },
                    format = function (s, c) {
                        return s.replace(/{(\w+)}/g, function (m, p) {
                            return c[p];
                        })
                    }
                var toExcel = document.getElementById("table2").innerHTML;
                var ctx = {
                    worksheet: name || '',
                    table: toExcel
                };
                var link = document.createElement("a");
                link.download = "export.xls";
                link.href = uri + base64(format(template, ctx))
                link.click();
            }

            document.getElementById("divLoading").style.display = "none";
        }]);