// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;
            var dataTable1 = [];
            var idDataTable1 = '';
            document.getElementById("divLoading").style.display = "none";

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input class="search" type="text" placeholder="Search" /></div>');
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
                buttons: [
                    {
                        'extend': 'excel',
                        'text': 'Excel',
                        'className': 'btn btn-primary',
                        "title": 'Confirm Adjust Po',
                        "exportOptions": {
                            "columns": [4, 5, 6, 7, 8, 9]
                        }
                    },
                    {
                        text: 'All Confirm',
                        className: 'btn btn-primary',
                        action: function (e, dt, node, config) {
                            self.allCheckbox();
                        }
                    }
                ],
                "columnDefs": [
                    { 'targets': [0, 1, 2, 3], 'orderable': false, },
                    { "targets": [10, 11], "visible": false }
                ],
                "order": [[4, "asc"]],
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'btn mb-1'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table2 = $("#table2").DataTable({
                "columnDefs": [
                    { 'targets': [0], 'orderable': false, },
                    { "targets": [8, 9, 10, 11], "visible": false }
                ],
                "order": [[1, "asc"]],
                "pageLength": 25,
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
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_PoAdjustConfirm/PoAdjustConfirm_GetAll'
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    if (response.data != null) {
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = self.returnDataTable1(response.data[i], i, 0);
                            col[1] = self.returnDataTable1(response.data[i], i, 1);
                            col[2] = self.returnDataTable1(response.data[i], i, 2);
                            col[3] = self.returnDataTable1(response.data[i], i, 3);
                            col[4] = response.data[i].shortName;
                            col[5] = response.data[i].accountId;
                            col[6] = response.data[i].docId;
                            col[7] = response.data[i].docTypeName;
                            col[8] = response.data[i].docStatusName;
                            col[9] = returnDate(response.data[i].createDate, 4);
                            col[10] = JSON.stringify(response.data[i].docLine);
                            col[11] = response.data[i].id;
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

            this.allCheckbox = function () {
                if (dataTable1.length != 0) {
                    $('#modalFinishList').modal('show');
                } else {
                    $('#modalWarningFinish').modal('show');
                }
            }

            this.clickFinishList = function () {
                $('#modalFinishList').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/OS_PoAdjustConfirm/Queue_FinishList',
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

            this.clickDelete = function () {
                $('#modalCancel').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_PoAdjustConfirm/Queue_Cancel/' + idDataTable1
                }).then(function successCallback(response) {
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

            this.clickFinish = function () {
                $('#modalFinish').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_PoAdjustConfirm/Queue_Finish/' + idDataTable1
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
                        r = '<i class="fas fa-search" style="font-size: 18px;cursor:Pointer;"></i>';
                        break;
                    case 1:
                        r = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;" id="i' + index + '">';
                        break;
                    case 2:
                        r = '<button class="btn btn-danger" style="padding: 0px 5px">Cancel</button>';
                        break;
                    case 3:
                        r = '<button class="btn btn-success" style="padding: 0px 5px">Confirm</button>';
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button class="btn o" id="t2btn' + index + '" style="padding: 0rem"><img id="t2img' + index + '" src="../../Images/details_open.png" /></button >';
                        break;
                    case 2:
                        if (data.docLineType == 0) {
                            r = '<span class="badge badge-warning" style="font-size: 14px">งานขาด</span>'
                        }
                        if (data.docLineType == 1) {
                            r = '<span class="badge badge-succes" style="font-size: 14px">ส่งงาน</span>';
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
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                table2.clear().draw();
                var dataTable2 = [];
                var d = JSON.parse(data[10]);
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
                    col[8] = JSON.stringify(d[i].oS_Recieve_DocLineWeighs);
                    col[9] = JSON.stringify(d[i].oS_Recieve_DocLineWeigh_GroupPrints);
                    col[10] = JSON.stringify(d[i].oS_Recieve_DocHeader);
                    col[11] = JSON.stringify(d[i]);
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw();
                $('#modalGetDataTable2').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var temp = table1.row(index).data();
                if (document.getElementById('i' + index).checked == true) {
                    dataTable1[dataTable1.length] = temp[11];
                } else if (document.getElementById('i' + index).checked == false) {
                    dataTable1 = _.without(dataTable1, temp[11]);
                }
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(3) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                idDataTable1 = parseInt(data[11]);
                $('#modalCancel').modal('show');
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row($(this).parents('tr')).data();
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

            $('#table1 tbody').on('click', 'tr td:nth-of-type(4) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                idDataTable1 = '';
                idDataTable1 = parseInt(data[11]);
                $('#modalFinish').modal('show');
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
                    '<th style="padding: 2px 2px 2px 2px;">ยืนยันจำนวน</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">ชั่งน้ำหนักจำนวน</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Line</th>' +
                    '</tr></thead>' +
                    '<tbody><tr>' +
                    '<td style="text-align:center;">' + d11.docLineStatusName + '</td>' +
                    '<td style="text-align:center;">' + d11.deliveredQty + '</td>' +
                    '<td style="text-align:center;">' + d11.confirmQty + '</td>' +
                    '<td style="text-align:center;">' + d11.weighedQty + '</td>' +
                    '<td style="text-align:center;">' + d11.sendToLine + '</td>' +
                    '</tr>' +
                    '</tbody></table>' +
                    '</div>';
                if (d8.length != 0 && d9.length) {
                    r += '<div class="col-6 col-sm-6 col-md-6 col-lg-6 col-xl-6">' +
                        '<table border="0" style="width: 100%;padding: 2px 2px 2px 2px;"><thead>' +
                        '<tr class="bg-success">' +
                        '<th colspan="6" style="text-align:left;padding: 2px 2px 2px 2px;">การชั่ง</th>' +
                        '</tr>' +
                        '<tr>' +
                        '<th style="padding: 2px 2px 2px 2px;">Unit Weigh</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Net Weigh</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Gross Weigh</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Tare Weigh</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Qty</th>' +
                        '<th style="padding: 2px 2px 2px 2px;">Weighed Date</th>' +
                        '</tr></thead><tbody>';
                    for (var i = 0; i < d8.length; i++) {
                        r += '<tr >' +
                            '<td style="text-align:center;">' + d8[i].unitWeigh + '</td>' +
                            '<td style="text-align:center;">' + d8[i].netWeigh + '</td>' +
                            '<td style="text-align:center;">' + d8[i].grossWeigh + '</td>' +
                            '<td style="text-align:center;">' + d8[i].tareWeigh + '</td>' +
                            '<td style="text-align:center;">' + d8[i].qty + '</td>' +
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
                            '<td style="text-align:center;">' + d9[i].lotQty + '</td>' +
                            '<td style="text-align:center;">' + d9[i].packingQty + '</td>' +
                            '<td style="text-align:center;">' + d9[i].pageQty + '</td>' +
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