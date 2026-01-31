//Controllers.js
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
                'autoWidth': false,
                'buttons': [
                    {
                        'extend': 'excel',
                        'text': 'Excel',
                        'className': 'btn btn-primary',
                        "exportOptions": {
                            "columns": [2, 3, 4, 5, 6, 7, 8]
                        }
                    },
                    {
                        'text': 'Refresh',
                        'className': 'btn btn-info',
                        'action': function (e, dt, node, config) {
                            self.getDataTable1();
                        }
                    },
                    {
                        'text': '<img src="../Images/470306.png" />',
                        'className': 'btn close-image',
                        'action': function (e, dt, node, config) {
                            $('#modalSAP').modal('show');
                        }
                    },
                    {
                        'text': 'Print',
                        'className': 'btn btn-info',
                        'action': function (e, dt, node, config) {
                            self.clickPrint();
                        }
                    }
                ],
                "order": [
                    [3, "asc"],
                ],
                "pageLength": 25,
                "columnDefs": [
                    { 'targets': [0, 1, 2], 'orderable': false, },
                    { 'targets': [9, 10, 11, 12], "visible": false },
                ],
                "dom": "<'row'<'mb-1 ml-2'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            var table2 = $("#table2").DataTable({
                "order": [
                    [1, "asc"],
                ],
                "pageLength": 25,
                "columnDefs": [
                    { 'targets': [0], 'orderable': false, },
                    { 'targets': [8, 9, 10, 11], "visible": false },
                ],
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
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
                    url: linkAPI() + '/apiTLP/OS_PrintToPC/PrintToPC_GetAll/PD'
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = self.returnDataTable1(response.data[i], i, 1);
                        col[2] = self.returnDataTable1(response.data[i], i, 2);
                        col[3] = response.data[i].shortName;
                        col[4] = response.data[i].accountId;
                        col[5] = response.data[i].docId;
                        col[6] = self.returnDataTable1(response.data[i], i, 6);
                        col[7] = self.returnDataTable1(response.data[i], i, 7);
                        col[8] = returnDate(response.data[i].confirmProcessDate, 4);
                        col[9] = JSON.stringify(response.data[i].docLine);
                        col[10] = self.returnDataTable1(response.data[i], i, 10);
                        col[11] = response.data[i].id;
                        col[12] = "0";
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
                $('#modalOK').modal('hide');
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

            this.clickPrint = function () {
                var temp = table1.data()
                var l = 0;
                var n = [];
                for (var i = 0; i < temp.length; i++) {
                    var m = [];
                    if (temp[i][10] == "1") {
                        m[0] = temp[i][11]
                        m[1] = temp[i][12]
                        n[l] = m;
                        l++;
                    }
                }
                if (n.length != 0) {
                    var v = Base64.encode(n.toString());
                    window.open('/viewsReport/R_OpenTaskPrintControlPD.html?' + v, '_blank');
                }
            }

            this.getDataTable2 = function (n) {
                $('#modalGetTable2').modal('show');
                var d = JSON.parse(n)
                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < d.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable2(d[i], i, 0);
                    col[1] = d[i].docId
                    col[2] = self.returnDataTable2(d[i], i, 2);
                    col[3] = d[i].purchaseOrderId;
                    col[4] = d[i].ext_ProductionOrder;
                    col[5] = d[i].itemId;
                    col[6] = d[i].itemDescription;
                    col[7] = d[i].itemForCustomer;
                    col[8] = JSON.stringify(d[i].oS_Recieve_DocLineWeighs);
                    col[9] = JSON.stringify(d[i].oS_Recieve_DocLineWeigh_GroupPrints);
                    col[10] = JSON.stringify(d[i].oS_Recieve_DocHeader);
                    col[11] = JSON.stringify(d[i]);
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
                            r = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;" id="i' + index + '">';
                        }
                        break;
                    case 2:
                        r = '<button class="btn btn-success" style="padding:0px 5px">เคยแจ้งแล้ว</button>';
                        break;
                    case 6:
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
                    case 7:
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
                    case 10:
                        if (data.docStatus == 2 || data.docStatus == 3 || data.docStatus == 4 || data.docStatus == 6) {
                            r = "0";
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button class="btn o" id="t2btn' + index + '" style="padding: 0rem"><img id="t2img' + index + '" src="../../Images/details_open.png" /></button>';
                        break;
                    case 2:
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
                var data = table1.row(index).data();
                self.getDataTable2(data[9]);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var temp = table1.row(index).data();
                table1.rows(index).every(function (rowIdx, tableLoop, rowLoop) {
                    var d = this.data();
                    if (document.getElementById("i" + index).checked == true) {
                        d[1] = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;" id="i' + index + '" checked>';
                        d[10] = "1";
                    } else {
                        d[1] = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;" id="i' + index + '">';
                        d[10] = "0";
                    }
                    this.data(d)
                })
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(3) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var temp = table1.row(index).data();
                table1.rows(index).every(function (rowIdx, tableLoop, rowLoop) {
                    var d = this.data();
                    if (d[12] == "1") {
                        d[2] = '<button class="btn btn-success" style="padding:0px 5px">เคยแจ้งแล้ว</button>';
                        d[12] = "0";
                    } else {
                        d[2] = '<button class="btn btn-danger" style="padding:0px 5px">ยกเลิก</button>';
                        d[12] = "1";
                    }
                    this.data(d)
                })
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                var tr = $(this).closest('tr');
                var row = table2.row(tr);
                if (document.getElementById("t2btn" + index).className == "btn o") {
                    document.getElementById("t2btn" + index).className = "btn c"
                    document.getElementById('t2img' + index).src = "../../Images/details_close.png"
                    row.child(formatTable2(data)).show();
                } else {
                    document.getElementById("t2btn" + index).className = "btn o"
                    document.getElementById('t2img' + index).src = "../../Images/details_open.png"
                    row.child.hide();
                }
            });

            function formatTable2(d) {
                var d8 = JSON.parse(d[8]);
                var d9 = JSON.parse(d[9]);
                var d10 = JSON.parse(d[10]);
                var d11 = JSON.parse(d[11]);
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

            self.getDataTable1();
        }]);

