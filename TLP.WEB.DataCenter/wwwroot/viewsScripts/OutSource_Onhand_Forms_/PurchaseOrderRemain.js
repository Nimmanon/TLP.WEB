//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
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
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [0,12,13], 'orderable': false, },
                    { 'targets': [0], 'width': "2%", },
                    { 'targets': [1], 'width': "4%", },
                    { 'targets': [2], 'width': "4%", },
                    { 'targets': [3], 'width': "5%", },
                    { 'targets': [4], 'width': "6%", },
                    { 'targets': [5], 'width': "22%", },
                    { 'targets': [6], 'width': "6%", },
                    { 'targets': [7], 'width': "7%", },
                    { 'targets': [8], 'width': "7%", },
                    { 'targets': [9], 'width': "7%", },
                    { 'targets': [10], 'width': "9%", },
                    { 'targets': [11], 'width': "7%", },
                    { 'targets': [12], 'width': "7%", },
                    { 'targets': [13], 'width': "7%", },
                ],
                "pageLength": 25,
                "order": [[1, "asc"]],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Purchase Order Remain',
                        "exportOptions": {
                            "columns": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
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
                "columnDefs": [
                    { "targets": [12, 13, 14, 15], "visible": false },
                    { 'targets': [0, 1], 'orderable': false, },
                ],
                "pageLength": 25,
                "order": [[2, "asc"]],
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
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
                    url: linkAPI() + '/apiTLP/OutSource/PurchaseOrderRemain'
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = response.data[i].shortName;
                        col[2] = response.data[i].purchaseOrderID;
                        col[3] = response.data[i].purchaseOrderLine;
                        col[4] = response.data[i].ext_PO;
                        col[5] = response.data[i].productDescription;
                        col[6] = response.data[i].ext_ProductionOrder;
                        col[7] = returnNumber(response.data[i].orderQty, 0);
                        col[8] = returnNumber(response.data[i].deliveredQty, 0);
                        col[9] = returnNumber(response.data[i].remain, 0);
                        col[10] = self.returnDataTable1(response.data[i], i, 10);
                        col[11] = returnNumber(response.data[i].wait_Remain, 0);
                        col[12] = returnDate(response.data[i].createPurchaseOderDate, 0);
                        col[13] = returnDate(response.data[i].deliveredDate, 0);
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

            this.getDataTable2 = function (n, m) {
                document.getElementById("divLoading").style.display = "block";
                $('#modalTable2').modal('show');
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_Recieve/GetOs_RecieveDetail/' + n + "/" + m
                }).then(function successCallback(response) {
                    table2.clear().draw();
                    var dataTable2 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable2(response.data[i], i, 0);
                        col[1] = self.returnDataTable2(response.data[i], i, 1);
                        col[2] = response.data[i].docId;
                        col[3] = self.returnDataTable2(response.data[i], i, 3);
                        col[4] = self.returnDataTable2(response.data[i], i, 4);
                        col[5] = self.returnDataTable2(response.data[i], i, 5);
                        col[6] = self.returnDataTable2(response.data[i], i, 6);
                        col[7] = self.returnDataTable2(response.data[i], i, 7);
                        col[8] = self.returnDataTable2(response.data[i], i, 8);
                        col[9] = self.returnDataTable2(response.data[i], i, 9);
                        col[10] = self.returnDataTable2(response.data[i], i, 10);
                        col[11] = returnDate(response.data[i].oS_Recieve_DocHeader.receiveDate, 4);
                        col[12] = response.data[i].id;
                        col[13] = response.data[i].oS_Recieve_DocLineWeigh_GroupPrints;
                        col[14] = response.data[i].oS_Recieve_DocLineWeighs;
                        col[15] = response.data[i].oS_Recieve_DocHeader;
                        dataTable2[i] = col;
                    }
                    table2.rows.add(dataTable2).draw();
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
                        r = '<i class="fas fa-search" style="font-size: 18px;cursor:Pointer;"></i>';
                        break;
                    case 10:
                        r = '<samp style="color:#9932cc;font-weight:bold;">' + returnNumber(data.wait_Finish, 0) + '</samp> / <samp class="text-red">' + returnNumber(data.wait_Negative, 0) + '</samp>';
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.oS_Recieve_DocLineWeigh_GroupPrints.length != 0) {
                            r = '<button class="btn o" id="t2btn' + index + '" style="padding: 0rem"><img id="t2img' + index + '" src="../../Images/details_open.png" /></button>';
                        }
                        break;
                    case 1:
                        if (data.docLineStatus == 1 || data.docLineStatus == 2) {
                            r = '<button class="btn btn-success" style="padding: 0px 5px">Print</button>';
                        }
                        break;
                    case 3:
                        if (data.docLineStatus == 0) {
                            r = '<div style="font-weight:bold;color:red">Cancel</div>';
                        }
                        if (data.docLineStatus == 1) {
                            r = 'Prepare';
                        }
                        if (data.docLineStatus == 2) {
                            r = '<div style="font-weight:bold;color:green">Weighed</div>';
                        }
                        if (data.docLineStatus == 3) {
                            r = 'Finished';
                        }
                        break;
                    case 4:
                        if (data.docLineType == 0) {
                            r = '<span class="badge badge-warning" style="font-size: 14px">งานขาด</span>';
                        }
                        if (data.docLineType == 1) {
                            r = '<span class="badge badge-success" style="font-size: 14px">ส่งงาน</span>';
                        }
                        if (data.docLineType == 2) {
                            r = '<span class="badge badge-danger" style="font-size: 14px">งานเกิน</span>';
                        }
                        if (data.docLineType == 3) {
                            r = '<span class="badge badge-danger" style="font-size: 14px">งาน NG</span>';
                        }
                        if (data.docLineType == 4) {
                            r = '<span class="badge badge-warning" style="font-size: 14px">คืนงาน</span>';
                        }
                        break;
                    case 5:
                        if (data.oS_Recieve_ProcessControlLines.length != 0) {
                            r = data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docId
                        }
                        break;
                    case 6:
                        if (data.oS_Recieve_ProcessControlLines.length != 0) {
                            if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docType == 1) {
                                if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 0) {
                                    r = 'Cancel';
                                }
                                if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 1) {
                                    r = 'รอสร้าง Notification';
                                }
                                if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 2) {
                                    r = 'รอนำเข้าข้อมูล Notification';
                                }
                                if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 3) {
                                    r = 'กำลังนำเข้าข้อมูล Notification';
                                }
                                if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 4) {
                                    r = 'Complete Notification';
                                }
                            }
                            if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docType == 2) {
                                if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 0) {
                                    r = 'Cancel';
                                }
                                if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 5) {
                                    r = 'เตรียมส่งข้อมูลปรับให้ PC : รอส่ง';
                                }
                                if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 6) {
                                    r = 'ส่งข้อมูลปรับให้ PC : รอปรับ';
                                }
                                if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 7) {
                                    r = 'PC : ปรับแล้ว';
                                }
                            }
                            if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docType == 3) {
                                if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 6) {
                                    r = 'Notification NG';
                                }
                            }
                        }
                        break;
                    case 7:
                        if (data.oS_Recieve_ProcessControlLines.length != 0) {
                            if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docType == 1) {
                                r = 'Notification';
                            }
                            if (data.oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docType == 2) {
                                r = 'ปรับยอด Open PO';
                            }
                        }
                        break;
                    case 8:
                        if (data.weighedQty != null) {
                            if (data.docLineType == 0 || data.docLineType == 4) {
                                r = '<div style="font-weight:bold;color:green">' + returnNumber(data.deliveredQty, 0) + '</div>';
                            } else {
                                r = returnNumber(data.deliveredQty, 0);
                            }
                        }
                        break;
                    case 9:
                        if (data.weighedQty != null) {
                            r = returnNumber(data.weighedQty, 0);
                        }
                        break;
                    case 10:
                        if (data.confirmQty != null) {
                            r = '<div style="font-weight:bold;color:green">' + returnNumber(data.confirmQty, 0) + '</div>';
                        }
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.getDataTable2(data[2], data[3]);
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

            $('#table2 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                var n = Base64.encode(data[12].toString());
                window.open('/viewsReport/R_PoGroup.html?' + n, '_blank');
            });

            function formatTable2(d) {
                var r = '<div class="row m-3" >' +
                    '<div class="col-6 col-sm-6 col-md-6 col-lg-6 col-xl-6">' +
                    '<table border="0" style="width: 100%;"><thead>' +
                    '<tr class="bg-success">' +
                    '<th colspan="6" style="text-align:left;padding: 2px 2px 2px 2px;" class="border-success">การชั่ง</th>' +
                    '</tr>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;">Unit Weigh</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Net Weigh</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Gross Weigh</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Tare Weigh</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Qty</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Weighed Date</th>' +
                    '</tr></thead><tbody>';

                for (var i = 0; i < d[14].length; i++) {
                    r += '<tr >' +
                        '<td style="text-align:center">' + d[14][i].unitWeigh + '</td>' +
                        '<td style="text-align:center">' + d[14][i].netWeigh + '</td>' +
                        '<td style="text-align:center">' + d[14][i].grossWeigh + '</td>' +
                        '<td style="text-align:center">' + d[14][i].tareWeigh + '</td>' +
                        '<td style="text-align:center">' + d[14][i].qty + '</td>' +
                        '<td style="text-align:center">' + returnDate(d[14][i].weighedDate, 4) + '</td>' +
                        '</tr>';
                }

                r += '</tbody></table>' +
                    '</div>' +
                    '<div class="col-6 col-sm-6 col-md-6 col-lg-6 col-xl-6">' +
                    '<table border="0" style="width: 100%;"><thead>' +
                    '<tr class="bg-success">' +
                    '<th colspan="8" style="text-align:left;padding: 2px 2px 2px 2px;" class="border-success">การพิมพ์</th>' +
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
                for (var i = 0; i < d[13].length; i++) {
                    r += '<tr >' +
                        '<td style="text-align:center">' + d[13][i].pageSplit + '/' + d[13][i].pageMax + '</td>' +
                        '<td style="text-align:center">' + d[13][i].lotQty + '</td>' +
                        '<td style="text-align:center">' + d[13][i].packingQty + '</td>' +
                        '<td style="text-align:center">' + d[13][i].pageQty + '</td>' +
                        '<td style="text-align:center">' + d[15].shortName + '</td>' +
                        '<td style="text-align:center">' + d[13][i].sumLastPage + '</td>' +
                        '<td style="text-align:center">' + returnDate(d[13][i].createDate, 4) + '</td>';
                    if (d[13][i].issueDate == null && d[13][i].receiveDate == null) {
                        r += '<td style="text-align:center"></td>';
                    } else if (d[13][i].issueDate == null && d[13][i].receiveDate != null) {
                        r += '<td style="text-align:center"><span class="badge badge-primary" style="font-size:14px;">รับเข้า</span></td>';
                    } else if (d[13][i].issueDate != null && d[13][i].receiveDate != null) {
                        r += '<td style="text-align:center"><span class="badge badge-danger" style="font-size:14px;">จ่ายออก</span></td>';
                    }
                    '</tr>';
                }

                r += '</tbody></table>' +
                    '</div>' +
                    '</div>';
                return r
            }

            self.getDataTable1();
        }]);

