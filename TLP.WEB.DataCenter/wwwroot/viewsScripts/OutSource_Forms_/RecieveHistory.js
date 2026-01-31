//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var y = 0;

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
                        if (y == 13) {
                            var select = $('<select class="search" style="width: 100%;background:#bdeaff;font-size: 18px;"><option value="">ALL</option><option value="0">น้อยกว่า0</option><option value="1">มากกว่า0</option></select>')
                                .appendTo($(that.footer()).empty())
                                .on('change', function () {
                                    var val = parseInt($.fn.dataTable.util.escapeRegex(
                                        $(this).val()
                                    ));
                                    if (val == 0) {
                                        table1.column(13).search('^-', true, false).draw();
                                    } else if (val == 1) {
                                        table1.column(13).search('^([^-][0-9]*)$', true, false).draw();
                                    } else {
                                        table1.column(13).search('', true, false).draw();
                                    }
                                });
                        }
                        y++;
                    });
                },
                "order": [
                    [0, "desc"],
                ],
                "columnDefs": [
                    { 'targets': [0], 'width': "3%", },
                    { 'targets': [1], 'width': "4%", },
                    { 'targets': [2], 'width': "4.7%", },
                    { 'targets': [3], 'width': "6%", },
                    { 'targets': [4], 'width': "18%", },
                    { 'targets': [5], 'width': "6.3%", },
                    { 'targets': [6], 'width': "5.5%", },
                    { 'targets': [7], 'width': "3.5%", },
                    { 'targets': [8], 'width': "7.5%", },
                    { 'targets': [9, 10], 'width': "7%", },
                    { 'targets': [11, 12, 13], 'width': "6.5%", },
                    { 'targets': [14], 'width': "8%", },
                    { "targets": [15, 16, 17], "visible": false }
                ],
                "pageLength": 25,
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Recieve History',
                        "exportOptions": {
                            "columns": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
                        }
                    }
                ],
                "autoWidth": false,
                "dom": "<'row'<'mb-1 ml-2'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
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

            this.OptionDataGroup = {
                options: [
                    { value: 'all', text: 'ALL' },
                    { value: 'A', text: 'A' },
                    { value: 'A1', text: 'A1' },
                    { value: 'A2', text: 'A2' },
                    { value: 'A3', text: 'A3' },
                    { value: 'A4', text: 'A4' },
                    { value: 'A5', text: 'A5' },
                    { value: 'A6', text: 'A6' },
                    { value: 'B', text: 'B' },
                    { value: 'C', text: 'C' },
                    { value: 'D', text: 'D' },
                    { value: 'E', text: 'E' },
                    { value: 'F', text: 'F' },
                    { value: 'G', text: 'G' },
                    { value: 'H', text: 'H' },
                    { value: 'I', text: 'I' },
                    { value: 'J', text: 'J' },
                    { value: 'K', text: 'K' },
                    { value: 'L', text: 'L' },
                    { value: 'M', text: 'M' },
                    { value: 'N', text: 'N' },
                    { value: 'O', text: 'O' },
                    { value: 'P', text: 'P' },
                    { value: 'Q', text: 'Q' },
                    { value: 'R', text: 'R' },
                ],
                select: { value: 'all', text: 'ALL' },
            };

            this.getDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var v = [];
                var currentDate = new Date();
                v[0] = "/" + (document.getElementById('inputFDate').value == "" ? currentDate : document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F'));
                v[1] = "/" + (document.getElementById('inputTDate').value == "" ? currentDate : document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F'));
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_History/GetOs_RecieveHistory/' + self.OptionDataGroup.select.value + v[0] + v[1],
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = response.data[i].oS_Recieve_DocHeader.shortName;
                        col[2] = response.data[i].purchaseOrderId;
                        col[3] = response.data[i].accountId;
                        col[4] = response.data[i].itemDescription;
                        col[5] = response.data[i].ext_ProductionOrder;
                        col[6] = response.data[i].docId;
                        col[7] = response.data[i].sendToLine;
                        col[8] = self.returnDataTable1(response.data[i], i, 8);
                        col[9] = self.returnDataTable1(response.data[i], i, 9);
                        col[10] = self.returnDataTable1(response.data[i], i, 10);
                        col[11] = self.returnDataTable1(response.data[i], i, 11);
                        col[12] = self.returnDataTable1(response.data[i], i, 12);
                        col[13] = self.returnDataTable1(response.data[i], i, 13);
                        col[14] = returnDate(response.data[i].oS_Recieve_DocHeader.receiveDate,4);
                        col[15] = JSON.stringify(response.data[i].oS_Recieve_DocLineWeigh_GroupPrints);
                        col[16] = JSON.stringify(response.data[i].oS_Recieve_DocLineWeighs);
                        col[17] = JSON.stringify(response.data[i].oS_Recieve_DocHeader);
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
                })
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.oS_Recieve_DocLineWeigh_GroupPrints.length != 0) {
                            r = '<button class="btn o" id="t1btn' + index + '" style="padding: 0rem"><img id="t1img' + index + '" src="../../Images/details_open.png" /></button>';
                        }
                        break;
                    case 8:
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
                    case 9:
                        if (data.docLineType == 0) {
                            r = '<span class="badge badge-warning" style="font-size:14px;">งานขาด</span>'
                        }
                        if (data.docLineType == 1) {
                            r = '<span class="badge badge-success" style="font-size:14px;">ส่งงาน</span>'
                        }
                        if (data.docLineType == 2) {
                            r = '<span class="badge badge-danger" style="font-size:14px;">งานเกิน</span>'
                        }
                        if (data.docLineType == 3) {
                            r = '<span class="badge badge-danger" style="font-size:14px;">งาน NG</span>'
                        }
                        if (data.docLineType == 4) {
                            r = '<span class="badge badge-warning" style="font-size:14px;">คืนงาน</span>'
                        }
                        break;
                    case 10:
                        if (data.deliveredQty != null) {
                            r = returnNumber(data.deliveredQty,0)
                        }
                        break;
                    case 11:
                        if (data.weighedQty != null) {
                            r = returnNumber(data.weighedQty, 0)
                        }
                        break;
                    case 11:
                        if (data.confirmQty != null) {
                            var n = data.deliveredQty - data.confirmQty
                            if (n != 0) {
                                r = returnNumber(n, 0)
                            }
                        }
                        break;
                    case 12:
                        if (data.confirmQty != null) {
                            r = "<div style='font-weight:bold;color:green'>" + returnNumber(data.confirmQty, 0) + "</div>"
                        }
                        break;
                    case 13:
                        if (data.confirmQty != null) {
                            if ((data.deliveredQty - data.confirmQty) != 0) {
                                r = (data.deliveredQty - data.confirmQty);
                            }
                        }
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var tr = $(this).closest('tr');
                var row = table1.row(tr);
                if (document.getElementById("t1btn" + index).className == "btn o") {
                    document.getElementById("t1btn" + index).className = "btn c"
                    document.getElementById('t1img' + index).src = "../../Images/details_close.png"
                    row.child(formatTable1(data)).show();
                } else {
                    document.getElementById("t1btn" + index).className = "btn o"
                    document.getElementById('t1img' + index).src = "../../Images/details_open.png"
                    row.child.hide();
                }
            });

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

            self.getDataTable1();

            function formatTable1(d) {
                var d1 = JSON.parse(d[15]);
                var d2 = JSON.parse(d[16]);
                var d3 = JSON.parse(d[17]);
                var r = '<div class="row m-3" >' +
                    '<div class="col-6 col-sm-6 col-md-6 col-lg-6 col-xl-6">' +
                    '<table id="table2" border="0" style="width: 100%;padding: 2px 2px 2px 2px;"><thead>' +
                    '<tr class="bg-success">' +
                    '<th colspan="7" style="text-align:left;padding: 2px 2px 2px 2px;" class="border-success">การชั่ง</th>' +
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

                for (var i = 0; i < d2.length; i++) {
                    r += '<tr >' +
                        '<td style="text-align:center">' + d2[i].unitWeigh + '</td>' +
                        '<td style="text-align:center">' + d2[i].netWeigh + '</td>' +
                        '<td style="text-align:center">' + d2[i].grossWeigh + '</td>' +
                        '<td style="text-align:center">' + d2[i].tareWeigh + '</td>' +
                        '<td style="text-align:center">' + d2[i].qty.toLocaleString() + '</td>' +
                        '<td style="text-align:center">' + d2[i].weighedBy + '</td>' +
                        '<td style="text-align:center">' + new Date(d2[i].weighedDate).toLocaleString('pt-BR') + '</td>' +
                        '</tr>';
                }
                r += '</tbody></table>' +
                    '</div>' +
                    '<div class="col-6 col-sm-6 col-md-6 col-lg-6 col-xl-6">' +
                    '<table id="table3" border="0" style="width: 100%;padding: 2px 2px 2px 2px;"><thead>' +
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
                for (var i = 0; i < d1.length; i++) {
                    r += '<tr >' +
                        '<td style="text-align:center">' + d1[i].pageSplit + '/' + d1[i].pageMax + '</td>' +
                        '<td style="text-align:center">' + d1[i].lotQty.toLocaleString() + '</td>' +
                        '<td style="text-align:center">' + d1[i].packingQty.toLocaleString() + '</td>' +
                        '<td style="text-align:center">' + d1[i].pageQty.toLocaleString() + '</td>' +
                        '<td style="text-align:center">' + d3.shortName + '</td>' +
                        '<td style="text-align:center">' + d1[i].sumLastPage + '</td>' +
                        '<td style="text-align:center">' + new Date(d1[i].createDate).toLocaleString('pt-BR') + '</td>';
                    if (d1[i].issueDate == null && d1[i].receiveDate == null) {
                        r += '<td style="text-align:center"></td>';
                    } else if (d1[i].issueDate == null && d1[i].receiveDate != null) {
                        r += '<td style="text-align:center"><span class="badge badge-primary" style="font-size:14px;">รับเข้า</span></td>';
                    } else if (d1[i].issueDate != null && d1[i].receiveDate != null) {
                        r += '<td style="text-align:center"><span class="badge badge-danger" style="font-size:14px;">จ่ายออก</span></td>';
                    }
                    '</tr>';
                }
                r += '</tbody></table>' +
                    '</div>' +
                    '</div>';
                return r
            }
        }]);

