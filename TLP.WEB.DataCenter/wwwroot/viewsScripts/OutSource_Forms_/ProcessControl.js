//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var myVar;
            var ProcessControl = '';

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
                "pageLength": 25,
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [0, 1, 2], 'orderable': false, },
                    { "targets": [0], "width": "2.5%", },
                    { "targets": [1], "width": "4%", },
                    { "targets": [2], "width": "7.8%", },
                    { "targets": [3], "width": "13.5%", },
                    { "targets": [4], "width": "13.5%", },
                    { "targets": [5], "width": "13.5%", },
                    { "targets": [6], "width": "13.5%", },
                    { "targets": [7], "width": "13.5%", },
                    { "targets": [8], "width": "7.9%", },
                    { "targets": [9], "width": "10.3%", },
                    { "targets": [10, 11, 12, 13], "visible": false },
                ],
                "order": [
                    [3, "asc"],
                ],
                "dom": "<'row'<'mb-1 ml-2'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
                'buttons': [
                    {
                        'extend': 'excel',
                        'text': 'Excel',
                        'className': 'btn btn-primary',
                        "title": 'Process Control',
                        "exportOptions": {
                            "columns": [3, 4, 5, 6, 7, 8, 9]
                        }
                    }, {
                        'text': 'Refresh',
                        'className': 'btn btn-info',
                        'action': function (e, dt, node, config) {
                            self.getDataTable1();
                        }
                    },
                ]
            });

            var table2 = $("#table2").DataTable({
                "autoWidth": false,
                "pageLength": 25,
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
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_ProcessControl/ProcessControl_GetAll/PD'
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
                        col[8] = returnDate(response.data[i].createDate, 4);
                        col[9] = self.returnDataTable1(response.data[i], i, 9)
                        col[10] = JSON.stringify(response.data[i].docLine);
                        col[11] = response.data[i].id;
                        col[12] = self.returnDataTable1(response.data[i], i, 12)
                        col[13] = self.returnDataTable1(response.data[i], i, 13)
                        dataTable1[i] = col;
                    }
                    table1.rows.add(dataTable1).draw();
                    clearTimeout(myVar);
                    myVar = setTimeout(function () {
                        self.getDataTable1();
                    }, 10000);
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

            this.getDataTable2 = function (n) {
                var d = JSON.parse(n)
                $('#modalGetDataTable2').modal('show');
                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < d.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable2(d[i], i, 0);
                    col[1] = d[i].docId;
                    col[2] = self.returnDataTable2(d[i], i, 2);
                    col[3] = d[i].purchaseOrderId;
                    col[4] = d[i].ext_ProductionOrder;
                    col[5] = d[i].itemId;
                    col[6] = d[i].itemDescription;
                    col[7] = d[i].itemForCustomer;
                    col[8] = returnNumber(d[i].confirmQty, 0);
                    col[9] = JSON.stringify(d[i].oS_Recieve_DocLineWeighs);
                    col[10] = JSON.stringify(d[i].oS_Recieve_DocLineWeigh_GroupPrints);
                    col[11] = JSON.stringify(d[i].oS_Recieve_DocHeader);
                    col[12] = JSON.stringify(d[i]);
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw();
            }

            this.clickProcessControlCancel = function () {
                $('#modalProcessControlCancel').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_ProcessControl/ProcessControl_Cancel/' + ProcessControl
                }).then(function (response) {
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

            this.clickAddQueue = function () {
                $('#modalAskAddQueue').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_ProcessControl/Queue_Create/' + ProcessControl
                }).then(function (response) {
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

            this.clickDeleteQueue = function () {
                $('#modalAskDeleteQueue').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_ProcessControl/Queue_Cancel/' + ProcessControl
                }).then(function (response) {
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

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<i class="fas fa-search" style="font-size:18px;cursor:Pointer;"></i>';
                        break;
                    case 1:
                        if ((data.docType == 1 && data.docStatus == 1) || (data.docType == 2 && data.docStatus == 5)) {
                            r = '<button class="btn btn-danger" style="padding:0px 5px">Cancel</button>';
                        }
                        break;
                    case 2:
                        if ((data.docType == 1 && data.docStatus == 1) || (data.docType == 2 && data.docStatus == 5)) {
                            r = '<button class="btn btn-warning" style="padding:0px 5px">Add Queue</button>';
                        } else if ((data.docType == 1 && data.docStatus == 2) || (data.docType == 2 && data.docStatus == 6) && data.docType == 1) {
                            r = '<button class="btn btn-danger" style="padding:0px 5px">Cancel Queue</button>';
                        }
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
                        if (data.docStatus == 3 || data.docStatus == 6) {
                            r = '<span class="badge" style="background-color:#AA00FF;color:#fff;font-size:14px">' + data.docStatusName + '</span>';
                        }
                        break;
                    case 9:
                        if (data.errorMsg != null) {
                            r = '<span style="cursor:pointer">' + data.errorMsg + '</span>';
                        }
                        break;
                    case 12:
                        r = 0;
                        if ((data.docType == 1 && data.docStatus == 1) || (data.docType == 2 && data.docStatus == 5)) {
                            r = 1;
                        }
                        if ((data.docType == 1 && data.docStatus == 2) || (data.docType == 2 && data.docStatus == 6)) {
                            r = 2;
                        }
                        break;
                    case 13:
                        if (data.docStatus == 2 || data.docStatus == 3 || data.docStatus == 4 || data.docStatus == 6) {
                            r = '0';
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
                self.getDataTable2(data[10])
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                ProcessControl = '';
                ProcessControl = data[11];
                $('#modalProcessControlCancel').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(3) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                ProcessControl = '';
                ProcessControl = data[11];
                if (data[12] == 1) {
                    $('#modalAskAddQueue').modal('show');
                } else if (data[12] == 2) {
                    $('#modalAskDeleteQueue').modal('show');
                }
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(10) span', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var m = data[9].substr(29, (data[9].length - 36));
                document.getElementById("pa").innerText = m;
                $('#modalTableError').modal('show');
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
                var d9 = JSON.parse(d[9]);
                var d10 = JSON.parse(d[10]);
                var d11 = JSON.parse(d[11]);
                var d12 = JSON.parse(d[12]);
                d12.confirmQty = d12.confirmQty == null ? 0 : d12.confirmQty
                d12.weighedQty = d12.weighedQty == null ? 0 : d12.weighedQty
                d12.sendToLine = d12.sendToLine == null ? "" : d12.sendToLine
                var r = '<div class="row m-3" >' +
                    '<div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mb-3">' +
                    '<table class="w-100" border="0" style="width: 100%;padding: 2px 2px 2px 2px;"><thead>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;">Status</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">จำนวนที่จัดส่ง</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">ชั่งน้ำหนักจำนวน</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Line</th>' +
                    '</tr></thead>' +
                    '<tbody><tr>' +
                    '<td style="text-align:center;">' + d12.docLineStatusName + '</td>' +
                    '<td style="text-align:center;">' + d12.deliveredQty.toLocaleString() + '</td>' +
                    '<td style="text-align:center;">' + d12.weighedQty.toLocaleString() + '</td>' +
                    '<td style="text-align:center;">' + d12.sendToLine + '</td>' +
                    '</tr>' +
                    '</tbody></table>' +
                    '</div>';
                if (d9.length != 0 && d10.length) {
                    r += '<div class="col-6 col-sm-6 col-md-6 col-lg-6 col-xl-6">' +
                        '<table border="0" style="width: 100%;padding: 2px 2px 2px 2px;"><thead>' +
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
                    for (var i = 0; i < d9.length; i++) {
                        r += '<tr >' +
                            '<td style="text-align:center;">' + d9[i].unitWeigh + '</td>' +
                            '<td style="text-align:center;">' + d9[i].netWeigh + '</td>' +
                            '<td style="text-align:center;">' + d9[i].grossWeigh + '</td>' +
                            '<td style="text-align:center;">' + d9[i].tareWeigh + '</td>' +
                            '<td style="text-align:center;">' + d9[i].qty + '</td>' +
                            '<td style="text-align:center;">' + new Date(d9[i].weighedDate).toLocaleString('pt-BR') + '</td>' +
                            '</tr>';
                    }
                    r += '</tbody></table>' +
                        '</div>' +
                        '<div class="col-6 col-sm-6 col-md-6 col-lg-6 col-xl-6">' +
                        '<table border="0" style="width: 100%;padding: 2px 2px 2px 2px;"><thead>' +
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
                    for (var i = 0; i < d10.length; i++) {
                        r += '<tr >' +
                            '<td style="text-align:center;">' + d10[i].pageSplit + '/' + d10[i].pageMax + '</td>' +
                            '<td style="text-align:center;">' + d10[i].lotQty.toLocaleString() + '</td>' +
                            '<td style="text-align:center;">' + d10[i].packingQty.toLocaleString() + '</td>' +
                            '<td style="text-align:center;">' + d10[i].pageQty.toLocaleString() + '</td>' +
                            '<td style="text-align:center;">' + d11.shortName + '</td>' +
                            '<td style="text-align:center;">' + d10[i].sumLastPage + '</td>' +
                            '<td style="text-align:center;">' + new Date(d10[i].createDate).toLocaleString('pt-BR') + '</td>';
                        if (d10[i].issueDate == null && d10[i].receiveDate == null) {
                            r += '<td style="text-align:center"></td>';
                        } else if (d10[i].issueDate == null && d10[i].receiveDate != null) {
                            r += '<td style="text-align:center"><span class="badge badge-primary" style="font-size:14px;">รับเข้า</span></td>';
                        } else if (d10[i].issueDate != null && d10[i].receiveDate != null) {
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

