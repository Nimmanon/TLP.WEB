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
                    { 'targets': [0, 1], 'orderable': false, },
                    { "targets": [0], "width": "2.5%", },
                    { "targets": [1], "width": "7%", },
                    { "targets": [2], "width": "10%", },
                    { "targets": [3], "width": "10%", },
                    { "targets": [4], "width": "17.5%", },
                    { "targets": [5], "width": "10%", },
                    { "targets": [6], "width": "13%", },
                    { "targets": [7], "width": "10%", },
                    { "targets": [8], "width": "10%", },
                    { "targets": [9], "width": "10%", },
                    { "targets": [10, 11, 12], "visible": false },
                ],
                "order": [
                    [2, "asc"],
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
                            "columns": [2, 3, 4, 5, 6, 7, 8, 9]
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
                    url: linkAPI() + '/apiTLP/OS_ProcessControl/ProcessControl_GetAll/QA'
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = self.returnDataTable1(response.data[i], i, 1);
                        col[2] = response.data[i].shortName;
                        col[3] = response.data[i].accountId;
                        col[4] = response.data[i].docId;
                        col[5] = self.returnDataTable1(response.data[i], i, 5);
                        col[6] = self.returnDataTable1(response.data[i], i, 6);
                        col[7] = returnDate(response.data[i].createDate, 4);
                        col[8] = self.returnDataTable1(response.data[i], i, 8);
                        col[9] = self.returnDataTable1(response.data[i], i, 9);
                        col[10] = JSON.stringify(response.data[i].docLine);
                        col[11] = response.data[i].id;
                        col[12] = self.returnDataTable1(response.data[i], i, 12);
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
                    col[0] = d[i].docId;
                    col[1] = self.returnDataTable2(d[i], i, 1);
                    col[2] = d[i].purchaseOrderId;
                    col[3] = d[i].ext_ProductionOrder;
                    col[4] = d[i].itemId;
                    col[5] = d[i].itemDescription;
                    col[6] = d[i].itemForCustomer;
                    col[7] = self.returnDataTable2(d[i], i, 7);
                    col[8] = self.returnDataTable2(d[i], i, 8);
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw();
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
                        if (data.problemCount > 0 && data.problemCount == data.problemPass) {
                            if ((data.docType == 1 && data.docStatus == 1) || (data.docType == 2 && data.docStatus == 5) || (data.docType == 3 && data.docStatus == 1)) {
                                r = '<button class="btn btn-warning" style="padding:0px 5px">Add Queue</button>';
                            } else if ((data.docType == 1 && data.docStatus == 2) || (data.docType == 2 && data.docStatus == 6) && response.data.docType == 1) {
                                r = '<button class="btn btn-danger" style="padding:0px 5px">Cancel Queue</button>';
                            }
                        } else if (data.docType == 2 && data.problemPass == 0) {
                            r = '<button class="btn btn-warning" style="padding:0px 5px">Add Queue</button>';
                        }
                        break;
                    case 5:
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
                    case 6:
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
                    case 8:
                        if (data.problemCount == 0) {
                            r = '<span class="badge badge-info" style="font-size:14px">ไม่มีเอกสาร</span>';
                        }
                        if (data.problemCount > 0 && data.problemCount != data.problemPass) {
                            r = '<span class="badge badge-primary" style="font-size:14px">รอดำเนินการ</span>';
                        }
                        if (data.problemCount > 0 && data.problemCount == data.problemPass) {
                            r = '<span class="badge badge-success" style="font-size:14px">ผ่าน</span>';
                        }
                        break;
                    case 9:
                        if (data.errorMsg != null) {
                            r = '<span class="text-danger data20" style="cursor:pointer">' + data.errorMsg + '</span>';
                        }
                        break;
                    case 12:
                        if ((data.docType == 1 && data.docStatus == 1) || (data.docType == 2 && data.docStatus == 5) || (data.docType == 3 && data.docStatus == 1)) {
                            r = "1";
                        } else if ((data.docType == 1 && data.docStatus == 2) || (data.docType == 2 && data.docStatus == 6)) {
                            r = "2";
                        } else {
                            r = "0";
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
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
                    case 7:
                        if (data.problemCount == 0) {
                            r = '<span class="badge badge-info" style="font-size:14px">ไม่มีเอกสาร</span>';
                        }
                        if (data.problemCount > 0 && data.problemPass == false) {
                            r = '<span class="badge badge-primary" style="font-size:14px">รอดำเนินการ</span>';
                        }
                        if (data.problemCount > 0 && data.problemPass == true) {
                            r = '<span class="badge badge-success" style="font-size:14px">ผ่าน</span>';
                        }
                        break;
                    case 8:
                        if ((data.docLineType == 0 || data.docLineType == 4) && data.deliveredQty != null) {
                            r = returnNumber(data.deliveredQty, 0);
                        } else if (data.docLineType == 3 && data.confirmQty != null) {
                            r = returnNumber(data.confirmQty, 0);
                        }
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.getDataTable2(data[10]);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                ProcessControl = '';
                ProcessControl = data[11];
                if (parseInt(data[12]) == "1") {
                    $('#modalAskAddQueue').modal('show');
                } else if (parseInt(data[12]) == "2") {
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

            self.getDataTable1();
        }]);

