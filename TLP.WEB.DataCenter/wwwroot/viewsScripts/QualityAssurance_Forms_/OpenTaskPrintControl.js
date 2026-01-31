//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var dataApi1 = [];
            var sendChecked = [];
            var sendbutton = [];
            var sendDocLine = [];

            this.searchTable1 = function () {
                $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([3, 4, 5, 6, 7, 8], i);
                    if (r) {
                        table1.column(i).search('').draw();
                        switch (i) {
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:150px" />');
                        }

                        $('input.search', this).on('keyup change clear', function () {
                            if (table1.column(i).search() !== this.value) {
                                table1.column(i).search(this.value).draw();
                            }
                        });
                    }
                });
            }

            var table1 = $("#table1").DataTable({
                'columnDefs': [
                    { 'targets': [9], "visible": false },
                ],
                "buttons": [
                    {
                        'text': 'Excel',
                        'className': 'btn btn-info mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.getFileExcel1();
                        }
                    }, {
                        'text': '<i class="fa-solid fa-arrows-rotate"></i> Refresh',
                        'className': 'btn btn-info mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            self.searchTable1();
                            self.getDataApi1();
                        }
                    }, {
                        'text': '<img src="../Images/470306.png" />',
                        'className': 'btn close-image mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            $('#modalSAP').modal('show');
                        }
                    }, {
                        'text': 'Print',
                        'className': 'btn btn-info mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.clickPrint();
                        }
                    }
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            self.searchTable1();

            var table2 = $("#table2").DataTable({
                'columnDefs': [
                    { 'targets': [8], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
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
                    url: linkAPI() + '/apiTLP/OS_PrintToPC/PrintToPC_GetAll/QA'
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
                    self.dataTable1();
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

            this.dataTable1 = function () {
                var info1 = table1.page.info();
                table1.clear().draw();
                var dataTable1 = [];
                sendChecked = [];
                sendbutton = [];
                for (var i = 0; i < dataApi1.length; i++) {
                    sendChecked[i] = false;
                    sendbutton[i] = 0;
                    var col = [];
                    col[0] = self.returnDataTable1(dataApi1[i], i, 0);
                    col[1] = self.returnDataTable1(dataApi1[i], i, 1);
                    col[2] = self.returnDataTable1(dataApi1[i], i, 2);
                    col[3] = dataApi1[i].shortName;
                    col[4] = dataApi1[i].accountId;
                    col[5] = dataApi1[i].docId;
                    col[6] = self.returnDataTable1(dataApi1[i], i, 3);
                    col[7] = self.returnDataTable1(dataApi1[i], i, 4);
                    col[8] = returnDate(dataApi1[i].confirmProcessDate, 4);
                    col[9] = JSON.stringify(dataApi1[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw(false);
                var info2 = table1.page.info();
                if (info1.page > (info2.pages - 1)) {
                    table1.page(info2.pages - 1).draw(false);
                } else {
                    table1.page(info1.page).draw(false);
                }
            }

            this.clickPrint = function () {
                var data1 = table1.data();
                var data2 = [];
                for (var i = 0; i < sendChecked.length; i++) {
                    var data3 = [];
                    if (sendChecked[i]) {
                        var data4 = JSON.parse(data1[i][9]);
                        data3[0] = data4.id;
                        data3[1] = sendbutton[i].toString();
                        data2[data2.length] = data3;
                    }
                }
                if (data2.length != 0) {
                    var jsonText = Base64.encode(data2.toString());
                    window.open('/viewsReport/R_OpenTaskPrintControlQA.html?' + jsonText, '_blank');
                }
            }

            this.clickSap = function () {
                self.postDataApi1();
            }

            this.postDataApi1 = function () {
                $('#modalSAP').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/DUMPDATA_SAP/NotificationNotReleased'
                }).then(function successCallback(response) {
                    self.searchTable1();
                    self.getDataApi1();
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

            this.dataTable2 = function () {
                $('#modalGetTable2').modal('show');
                var data1 = sendDocLine;
                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < data1.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable2(data1[i], i, 0);
                    col[1] = data1[i].docId
                    col[2] = self.returnDataTable2(data1[i], i, 1);
                    col[3] = data1[i].purchaseOrderId;
                    col[4] = data1[i].ext_ProductionOrder;
                    col[5] = data1[i].itemId;
                    col[6] = data1[i].itemDescription;
                    col[7] = data1[i].itemForCustomer;
                    col[8] = JSON.stringify(data1[i]);
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw();
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<i class="fas fa-search" style="font-size: 18px;cursor:Pointer;"></i>';
                        break;
                    case 1:
                        if (data.docStatus == 2 || data.docStatus == 3 || data.docStatus == 4 || data.docStatus == 6) {
                            r = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;">';
                        }
                        break;
                    case 2:
                        r = '<button class="btn btn-success" style="padding:0px 5px">เคยแจ้งแล้ว</button>';
                        break;
                    case 3:
                        if (data.docType == 1) {
                            r = '<span class="badge badge-success" style="font-size:14px">' + data.docTypeName + '</span>';
                        }
                        if (data.docType == 2) {
                            r = '<span class="badge badge-info" style="font-size:14px">' + data.docTypeName + '</span>';
                        }
                        if (data.docType == 3) {
                            r = '<span class="badge badge-danger" style="font-size:14px">' + data.docTypeName + '</span>';
                        }
                        break;
                    case 4:
                        r = data.docStatusName;
                        if (data.docStatus == 1 || data.docStatus == 5) {
                            r = '<span class="badge" style="background-color:#FFEA00;color:#000;font-size:14px">' + data.docStatusName + '</span>';
                        }
                        if (data.docStatus == 2) {
                            r = '<span class="badge" style="background-color:#304FFE;color:#fff;font-size:14px">' + data.docStatusName + '</span>';
                        }
                        if (data.docStatus == 3 || data.docStatus == 6 || data.docStatus == 4) {
                            r = '<span class="badge" style="background-color:#AA00FF;color:#fff;font-size:14px">' + data.docStatusName + '</span>';
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<i class="fa-solid fa-circle-plus text-success" style="font-size:x-large;cursor:pointer;"></i>';
                        break;
                    case 1:
                        if (data.docLineType == 0) {
                            r = '<span class="badge badge-warning" style="font-size:14px">งานขาด</span>';
                        }
                        if (data.docLineType == 1) {
                            r = '<span class="badge badge-success" style="font-size:14px">ส่งงาน</span>';
                        }
                        if (data.docLineType == 2) {
                            r = '<span class="badge badge-danger" style="font-size:14px">งานเกิน</span>';
                        }
                        if (data.docLineType == 3) {
                            r = '<span class="badge badge-danger" style="font-size:14px">งาน NG</span>';
                        }
                        if (data.docLineType == 4) {
                            r = '<span class="badge badge-warning" style="font-size:14px">คืนงาน</span>';
                        }
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[9]);
                sendDocLine = [];
                sendDocLine = data2.docLine
                self.dataTable2();
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                sendChecked[index] = this.checked
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(3) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                this.classList.remove('btn-success')
                this.classList.remove('btn-danger')
                if (this.innerText == "เคยแจ้งแล้ว") {
                    this.classList.add('btn-danger')
                    this.innerText = "ยกเลิก"
                    sendbutton[index] = 1;
                } else if (this.innerText == "ยกเลิก") {
                    this.classList.add('btn-success')
                    this.innerText = "เคยแจ้งแล้ว"
                    sendbutton[index] = 0;
                }
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(1) i', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data1 = table2.row(index).data();
                var data2 = JSON.parse(data1[8]);
                var tr = $(this).closest('tr');
                var row = table2.row(tr);
                if (this.classList[2] == "text-success") {
                    this.classList.remove('text-success')
                    this.classList.remove('fa-circle-plus')
                    this.classList.add('fa-circle-minus')
                    this.classList.add('text-danger')
                    row.child(formatTable2(data2)).show();
                } else if (this.classList[2] == "text-danger") {
                    this.classList.remove('text-danger')
                    this.classList.remove('fa-circle-minus')
                    this.classList.add('fa-circle-plus')
                    this.classList.add('text-success')
                    row.child.hide();
                }
            });

            function formatTable2(d) {
                var d8 = d.oS_Recieve_DocLineWeighs;
                var d9 = d.oS_Recieve_DocLineWeigh_GroupPrints;
                var d10 = d.oS_Recieve_DocHeader;
                var d11 = d;
                d11.confirmQty = d11.confirmQty == null ? 0 : d11.confirmQty
                d11.weighedQty = d11.weighedQty == null ? 0 : d11.weighedQty
                d11.sendToLine = d11.sendToLine == null ? "" : d11.sendToLine
                var r = '<div class="row m-3" >' +
                    '<div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mb-3">' +
                    '<table class="w-100" border="0" style="width: 100%;padding: 2px 2px 2px 2px;"><thead>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;">Status</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">จำนวนที่จัดส่ง</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">ชั่งน้ำหนักจำนวน</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">ยืนยันจำนวน</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Line</th>' +
                    '</tr></thead>' +
                    '<tbody><tr>' +
                    '<td style="text-align:center;">' + d11.docLineStatusName + '</td>' +
                    '<td style="text-align:center;">' + d11.deliveredQty + '</td>' +
                    '<td style="text-align:center;">' + d11.weighedQty + '</td>' +
                    '<td style="text-align:center;">' + d11.confirmQty + '</td>' +
                    '<td style="text-align:center;">' + d11.sendToLine + '</td>' +
                    '</tr>' +
                    '</tbody></table>' +
                    '</div>';
                if (d8.length != 0 && d9.length) {
                    r += '<div class="col-6 col-sm-6 col-md-6 col-lg-6 col-xl-6">' +
                        '<table border="0" style="width: 100%;padding: 2px 2px 2px 2px;"><thead>' +
                        '<tr class="bg-success">' +
                        '<th colspan="7" style="text-align:left;padding: 2px 2px 2px 2px;">การชั่ง</th>' +
                        '</tr>' +
                        '<tr>' +
                        '<th style="padding: 2px 2px 2px 2px;">Unit Weigh</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Net Weigh</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Gross Weigh</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Tare Weigh</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Qty</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Weighed By</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Weighed Date</th>' +
                        '</tr></thead><tbody>';
                    for (var i = 0; i < d8.length; i++) {
                        r += '<tr >' +
                            '<td style="text-align:center;">' + d8[i].unitWeigh + '</td>' +
                            '<td style="text-align:center;">' + d8[i].netWeigh + '</td>' +
                            '<td style="text-align:center;">' + d8[i].grossWeigh + '</td>' +
                            '<td style="text-align:center;">' + d8[i].tareWeigh + '</td>' +
                            '<td style="text-align:center;">' + d8[i].qty.toLocaleString() + '</td>' +
                            '<td style="text-align:center;">' + d8[i].weighedBy + '</td>' +
                            '<td style="text-align:center;">' + new Date(d8[i].weighedDate).toLocaleString('pt-BR') + '</td>' +
                            '</tr>';
                    }
                    r += '</tbody></table>' +
                        '</div>' +
                        '<div class="col-6 col-sm-6 col-md-6 col-lg-6 col-xl-6">' +
                        '<table border="0" style="width: 100%;padding: 2px 2px 2px 2px;"><thead>' +
                        '<tr class="bg-success">' +
                        '<th colspan="8" style="text-align:left;padding: 2px 2px 2px 2px;">การพิมพ์</th>' +
                        '</tr>' +
                        '<tr>' +
                        '<th style="padding: 2px 2px 2px 2px;">Page</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Lot Qty</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Packing Qty</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Page Qty</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Group</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Sum Last Page</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Create Date</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Status</th>' +
                        '</tr></thead><tbody>';
                    for (var i = 0; i < d9.length; i++) {
                        r += '<tr >' +
                            '<td style="text-align:center;">' + d9[i].pageSplit + '/' + d9[i].pageMax + '</td>' +
                            '<td style="text-align:center;">' + d9[i].lotQty.toLocaleString() + '</td>' +
                            '<td style="text-align:center;">' + d9[i].packingQty.toLocaleString() + '</td>' +
                            '<td style="text-align:center;">' + d9[i].pageQty.toLocaleString() + '</td>' +
                            '<td style="text-align:center;">' + d10.shortName + '</td>' +
                            '<td style="text-align:center;">' + d9[i].sumLastPage + '</td>' +
                            '<td style="text-align:center;">' + new Date(d9[i].createDate).toLocaleString('pt-BR') + '</td>';
                        if (d9[i].issueDate == null && d9[i].receiveDate == null) {
                            r += '<td style="text-align:center"></td>';
                        } else if (d9[i].issueDate == null && d9[i].receiveDate != null) {
                            r += '<td style="text-align:center"><span class="badge badge-primary" style="font-size:14px;">รับเข้า</span></td>';
                        } else if (d9[i].issueDate != null && d9[i].receiveDate != null) {
                            r += '<td style="text-align:center"><span class="badge badge-danger" style="font-size:14px;">จ่ายออก</span></td>';
                        }
                        '</tr>';
                    }
                    r += '</tbody></table>' +
                        '</div>';
                }
                '</div>';
                return r
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 7;
                var maxRow = 1;
                var dataHeader = [
                    ['สถานะ', 'Group', 'Account ID', 'Doc ID', 'Type', 'Status', 'Date',]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table1.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 0);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//min 10, Text 50
                    { wch: 11 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 50 },
                    { wch: 25 },
                    { wch: 25 },
                    { wch: 18 },
                ];
                sheet['!cols'] = wscols;

                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;

                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'OpenTask&PrintControl_' + returnDate(new Date(), 8);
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
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: self.bodyExcelIf(_data[i][2], 3), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][3], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][4], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][5], 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][6], 3), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][7], 3), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][8], 2), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1, }, z: "dd/mm/yyyy hh:mm:ss" },
                            ]
                        }
                        break;//Excel1Sheets1
                }
                //-----
                return data;
            }

            this.bodyExcelIf = function (_data, _n) {
                var data;
                //-----
                switch (_n) {
                    case 0:
                        if (_data != null) {
                            data = _data;
                        } else {
                            data = "";
                        }
                        break;
                    case 1:
                        data = returnNumber(_data, 1);
                        break;
                    case 2:
                        if (_data != "") {
                            var data1 = new Date(returnDate(_data, 11));//เอาเวลา
                            data1.setSeconds(data1.getSeconds() - 4);
                            data = new Date(data1).toISOString();
                        } else {
                            data = "";
                        }
                        break;
                    case 3:
                        data = $(_data)[0].innerText
                        break;
                    //case : break;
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

            self.getDataApi1();

        }]);

