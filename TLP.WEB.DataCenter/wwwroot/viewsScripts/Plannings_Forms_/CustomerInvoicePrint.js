// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var dataApi1 = [];
            var dataApi2 = [];
            var dataApi3 = [];
            var dataReport = [];

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([2, 5, 11, 12, 13, 14, 15], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: fit-content;" />');
                    $('input.search', this).on('keyup change clear', function () {
                        if (table1.column(i).search() !== this.value) {
                            table1
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
            });

            var table1 = $("#table1").DataTable({
                "columnDefs": [
                    { 'targets': [0, 3, 4, 6, 7, 8, 9, 10], 'orderable': false, },
                    { 'targets': [16], "visible": false },
                ],
                "orderCellsTop": true,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductData/GetCust'
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
                    self.select2Data1();
                    document.getElementById("divLoading").style.display = "none";
                }, function (response) {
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

            this.select2Data1 = function () {
                var select2Option1 = $('#select2Data1').select2({ 'width': '500px' });
                var d = [];
                d[0] = {
                    'val': '',
                    'text': '----- เลือกทั้งหมด -----'
                }
                for (var i = 0; i < dataApi1.length; i++) {
                    d[i + 1] = {
                        'val': dataApi1[i].accountId,
                        'text': dataApi1[i].accountId + ' - ' + dataApi1[i].accountName,
                    }
                }
                var i = 0;
                $.each(d, function () {
                    select2Option1.append($("<option />").val(d[i].val).text(d[i].text));
                    i++;
                });
            }

            this.clickGetDataApi2 = function () {
                if ($('#select2Data1').val() != "") {
                    document.getElementById("divLoading").style.display = "block";
                    self.getDataApi2();
                }
            }

            this.getDataApi2 = function () {
                var fDate = "/" + document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var tDate = "/" + document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CustomerInvoice_SAP/Get_CustomerInvoice_Header/' + $('#select2Data1').val() + fDate + tDate
                }).then(function successCallback(response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
                    self.hideShowTable1();
                    self.dataTable1();
                    document.getElementById("divLoading").style.display = "none";
                }, function (response) {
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

            this.hideShowTable1 = function () {
                if ($('#select2Data1').val() == 'C10002' || $('#select2Data1').val() == 'C10029' || $('#select2Data1').val() == 'C10008' || $('#select2Data1').val() == 'C10039' || $('#select2Data1').val() == 'C10067') {
                    table1.column(0).visible(false);
                    table1.column(1).visible(true);
                    table1.column(8).visible(true);
                    table1.column(9).visible(true);
                } else {
                    table1.column(0).visible(true);
                    table1.column(1).visible(false);
                    table1.column(8).visible(false);
                    table1.column(9).visible(false);
                }

            }

            this.dataTable1 = function () {
                table1.clear().draw();
                if (dataApi2 != null) {
                    var dataTable1 = [];
                    for (var i = 0; i < dataApi2.length; i++) {
                        var col = [];
                        col[0] = dataApi2[i].accountName;
                        col[1] = dataApi2[i].accountName;
                        col[2] = dataApi2[i].invoiceID;
                        col[3] = self.returnDataTable1(dataApi2[i], i, 0);
                        col[4] = self.returnDataTable1(dataApi2[i], i, 0);
                        col[5] = dataApi2[i].invoiceGroup;
                        col[6] = self.returnDataTable1(dataApi2[i], i, 1);
                        col[7] = self.returnDataTable1(dataApi2[i], i, 1);
                        col[8] = self.returnDataTable1(dataApi2[i], i, 2);
                        col[9] = self.returnDataTable1(dataApi2[i], i, 1);
                        col[10] = self.returnDataTable1(dataApi2[i], i, 3);
                        col[11] = returnDate(dataApi2[i].invoiceDate, 0);
                        col[12] = returnDate(dataApi2[i].dueDate, 0);
                        col[13] = dataApi2[i].accountID;
                        col[14] = dataApi2[i].showText;
                        col[15] = dataApi2[i].paymentTerms;
                        col[16] = JSON.stringify(dataApi2[i]);
                        dataTable1[i] = col;
                    }
                    table1.rows.add(dataTable1).draw();
                }
            }

            this.reportPrint = function (_n) {
                var jsomData = JSON.stringify(dataReport)
                var base64Data = Base64.encode(jsomData);
                switch (_n) {
                    case 1: window.open('/viewsReport/R_PlanningsCustomerInvoicePrintForm1.html?' + base64Data, '_blank'); break;
                    case 2: window.open('/viewsReport/R_PlanningsCustomerInvoicePrintForm2.html?' + base64Data, '_blank'); break;
                    case 3: window.open('/viewsReport/R_PlanningsCustomerInvoicePrintForm3.html?' + base64Data, '_blank'); break;
                    case 4: window.open('/viewsReport/R_PlanningsCustomerInvoicePrintForm4.html?' + base64Data, '_blank'); break;
                    case 5: window.open('/viewsReport/R_PlanningsCustomerInvoicePrintForm5.html?' + base64Data, '_blank'); break;
                    case 6: window.open('/viewsReport/R_PlanningsCustomerInvoicePrintForm6.html?' + base64Data, '_blank'); break;
                    case 7: window.open('/viewsReport/R_PlanningsCustomerInvoicePrintForm7.html?' + base64Data, '_blank'); break;
                    case 8: self.postDataApi1(); break;
                }
            }

            this.postDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var jsonData = JSON.stringify(dataReport)
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CustomerInvoice_SAP/Get_CustomerInvoice_ByLineItem_ReportGroup_FreeZone',
                    data: jsonData,
                }).then(function successCallback(response) {
                    dataApi3 = [];
                    dataApi3 = response.data;
                    self.getFileExcel1();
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
                        if (data.dueDate != null && data.paymentTerms != null) {
                            r = '<button type="button" class="btn btn-success" style="padding: 0px 5px">Print</button>';
                        }
                        break;
                    case 1:
                        if (data.invoiceID == data.invoiceGroup) {
                            r = '<button type="button" class="btn btn-success" style="padding: 0px 5px">Print</button>';
                        }
                        break;
                    case 2:
                        if (data.invoiceID == data.invoiceGroup) {
                            r = '<button type="button" class="btn btn-success mr-1" style="padding: 0px 5px">Print</button> <button type="button" class="btn btn-primary" style="padding: 0px 5px">Excel</button>';
                        }
                        break;
                    case 3:
                        if (data.dueDate != null && data.paymentTerms != null) {
                            r = '<button type="button" class="btn btn-danger" style="padding: 0px 5px">Print</button>';
                        }
                        break;
                }
                return r;
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 9;
                var maxRow = 1;
                var dataHeader = [
                    ['Invoice ID', 'PART NO.', 'P/O NO.', 'REF NO.', 'QTY(Set)', 'UNIT PRICE(B)', 'Net Price', 'Tax Price', 'AMOUNT(B)',],
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = dataApi3;
                var jsonBody = self.bodyExcelData(dataBody, 0);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [
                    { wch: 15 },
                    { wch: 50 },
                    { wch: 50 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Invoice");
                wb.Sheets["Invoice"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'Invoice_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.headerExcelData = function (_data, _null, _r, _c, _n) {
                var alignmentStyle1 = {
                    vertical: 'center',
                    horizontal: 'center',
                }//ตรงกลางช่อง 
                var fontStyle1 = {
                    bold: 'true'
                }//ตัวหนา
                var borderStyle1 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "thin", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบ
                var borderStyle2 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "medium", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบล่างหนา
                //-----
                var data = [];
                //-----
                switch (_n) {
                    //case 1: break;
                    default:
                        for (var i = 0; i < _r; i++) {
                            var r = [];
                            var j = 0;
                            for (var l = 0; l < _c; l++) {
                                var n = false;
                                if (_null[i].length != 0) {
                                    n = _.contains(_null[i], l);
                                }
                                if (n) {
                                    if (i == (_r - 1)) {
                                        r[l] = { v: "", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle2, } };
                                    } else {
                                        r[l] = { v: "", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
                                    }
                                } else {
                                    if (i == (_r - 1)) {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle2, } };
                                    } else {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
                                    }
                                    j++
                                }
                            }
                            data[i] = r
                        }
                }
                //-----
                return data;
            }

            this.bodyExcelData = function (_data, _n) {
                var alignmentStyle1 = {
                    vertical: 'center',
                    horizontal: 'center',
                }//ตรงกลางช่อง
                var alignmentStyle2 = {
                    vertical: 'center',
                    horizontal: 'left',
                }//ตรงกลางซ้าย
                var alignmentStyle3 = {
                    vertical: 'center',
                    horizontal: 'right',
                }//ตรงกลางขวา
                var borderStyle1 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "thin", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบ
                //-----
                var data = [];
                //-----
                switch (_n) {
                    case 0:
                        for (var i = 0; i < _data[0].invoiceItem.length; i++) {
                            data[i] = [
                                { v: _data[0].invoiceItem[i].invoiceID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[0].invoiceItem[i].productName, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[0].invoiceItem[i].custPO, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: _data[0].invoiceItem[i].orderItem, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[0].invoiceItem[i].qty, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "#,##0" },
                                { v: _data[0].invoiceItem[i].unitPrice, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "#,###.00" },
                                { v: _data[0].invoiceItem[i].netPrice, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "#,###.00" },
                                { v: _data[0].invoiceItem[i].taxPrice, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "#,##0" },
                                { v: _data[0].invoiceItem[i].totalPrice, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "#,###.00" },
                            ]
                        }
                        break;//Excel1Sheets1
                }
                //-----
                return data;
            }

            function s2ab(s) {
                var buf = new ArrayBuffer(s.length);
                var view = new Uint8Array(buf);
                for (var i = 0; i < s.length; i++) view[i] = s.charCodeAt(i) & 0xFF;
                return buf;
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
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(3) button.btn-success', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[16]);
                dataReport = [];
                dataReport[0] = d;
                self.reportPrint(1);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(4) button.btn-success', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[16]);
                dataReport = [];
                dataReport[0] = d;
                self.reportPrint(2);
            });

            //----- Invoice Group -----

            $('#table1 tbody').on('click', 'tr td:nth-of-type(6) button.btn-success', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[16]);
                dataReport = [];
                dataReport[0] = d;
                self.reportPrint(3);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(7) button.btn-success', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[16]);
                dataReport = [];
                dataReport[0] = d;
                self.reportPrint(4);
            });

            //----- Form 7 -----

            $('#table1 tbody').on('click', 'tr td:nth-of-type(8) button.btn-danger', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[16]);
                dataReport = [];
                dataReport[0] = d;
                self.reportPrint(7);
            });

            //----- Form 5 Form 5 Form 7

            $('#table1 tbody').on('click', 'tr td:nth-of-type(8) button.btn-success', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[16]);
                dataReport = [];
                dataReport[0] = d;
                self.reportPrint(5);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(8) button.btn-primary', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[16]);
                dataReport = [];
                dataReport[0] = d;
                self.reportPrint(8);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(9) button.btn-success', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[16]);
                dataReport = [];
                dataReport[0] = d;
                self.reportPrint(6);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(10) button.btn-danger', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var d = JSON.parse(data[16]);
                dataReport = [];
                dataReport[0] = d;
                self.reportPrint(7);
            });

            table1.column(0).visible(true);
            table1.column(1).visible(false);
            table1.column(8).visible(false);
            table1.column(9).visible(false);

            self.getDataApi1();

        }]);