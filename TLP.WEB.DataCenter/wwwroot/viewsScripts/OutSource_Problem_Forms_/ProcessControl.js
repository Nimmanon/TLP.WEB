//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var ProcessControl = '';
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var myVar;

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
                "pageLength": 25,
                "order": [[1, "desc"]],
                "columnDefs": [
                    { "targets": [11, 12, 13, 14], "visible": false },
                    { 'targets': [0, 1, 2], 'orderable': false },
                    { "width": "10%", "targets": 10 },
                ],
                "dom": "<'row'<'btn mb-1'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
                buttons: [
                    {
                        'extend': 'excel',
                        'text': 'Excel',
                        'className': 'btn btn-primary',
                        "title": 'Process Control',
                        "exportOptions": {
                            "columns": [3, 4, 5, 6, 7, 8, 9, 10]
                        }
                    },
                    {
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
                        col[2] = self.returnDataTable1(response.data[i], i, 2);
                        col[3] = response.data[i].shortName;
                        col[4] = response.data[i].accountId;
                        col[5] = response.data[i].docId;
                        col[6] = self.returnDataTable1(response.data[i], i, 6);
                        col[7] = self.returnDataTable1(response.data[i], i, 7);
                        col[8] = returnDate(response.data[i].createDate, 4);
                        col[9] = self.returnDataTable1(response.data[i], i, 9);
                        col[10] = self.returnDataTable1(response.data[i], i, 10);
                        col[11] = JSON.stringify(response.data[i].docLine);
                        col[12] = response.data[i].id;
                        col[13] = self.returnDataTable1(response.data[i], i, 13);
                        col[14] = self.returnDataTable1(response.data[i], i, 14);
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
                var d = JSON.parse(n);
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

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<i class="fas fa-search" style="font-size: 18px;cursor:Pointer;"></i>';
                        break;
                    case 1:
                        if (data.problemCount == 0) {
                            if ((data.docType == 1 && data.docStatus == 1) || (data.docType == 2 && data.docStatus == 5) || (data.docType == 3 && data.docStatus == 1)) {
                                r = '<button class="btn btn-danger" style="padding: 0px 5px">Cancel</button>';
                            }
                        }
                        break;
                    case 2:
                        if (data.problemCount == 0) {
                            r = '<button class="btn btn-primary" style="padding: 0px 5px">Create Problem</button>';
                        }
                        break;
                    case 6:
                        if (data.docType == 1) {
                            r = '<span class="badge badge-success" style="font-size: 14px">' + data.docTypeName + '</span>';
                        }
                        if (data.docType == 2) {
                            r = '<span class="badge badge-info" style="font-size: 14px">' + data.docTypeName + '</span>';
                        }
                        if (data.docType == 3) {
                            r = '<span class="badge badge-danger" style="font-size: 14px">' + data.docTypeName + '</span>';
                        }
                        break;
                    case 7:
                        r = data.docStatusName;
                        if (data.docStatus == 1 || data.docStatus == 5) {
                            r = '<span class="badge" style="background-color:#FFEA00;color:#000;font-size: 14px">' + data.docStatusName + '</span>';
                        }
                        if (data.docStatus == 2) {
                            r = '<span class="badge" style="background-color:#304FFE;color:#fff;font-size: 14px">' + data.docStatusName + '</span>';
                        }
                        if (data.docStatus == 3 || data.docStatus == 6) {
                            r = '<span class="badge" style="background-color:#AA00FF;color:#fff;font-size: 14px">' + data.docStatusName + '</span>';
                        }
                        break;
                    case 9:
                        if (data.problemCount == 0) {
                            r = '<span class="badge badge-info" style="font-size: 14px">ไม่มีเอกสาร</span>';
                        }
                        if (data.problemCount > 0 && data.problemCount != data.problemPass) {
                            r = '<span class="badge badge-primary" style="font-size: 14px">รอดำเนินการ</span>';
                        }
                        if (data.problemCount > 0 && data.problemCount == data.problemPass) {
                            r = '<span class="badge badge-success" style="font-size: 14px">ผ่าน</span>';
                        }
                        break;
                    case 10:
                        if (data.errorMsg != null) {
                            r = '<span class="text-danger data20" style="cursor:pointer">' + data.errorMsg + '</span>';
                        }
                        break;
                    case 13:
                        r = 0;
                        if ((data.docType == 1 && data.docStatus == 1) || (data.docType == 2 && data.docStatus == 5) || (data.docType == 3 && data.docStatus == 1)) {
                            r = 1;
                        }
                        if ((data.docType == 1 && data.docStatus == 2) || (data.docType == 2 && data.docStatus == 6)) {
                            r = 2;
                        }
                        break;
                    case 14:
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
                    case 1:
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
                    case 7:
                        if (data.problemCount == 0) {
                            r = '<span class="badge badge-info" style="font-size: 14px">ไม่มีเอกสาร</span>';
                        }
                        if (data.problemCount > 0 && data.problemPass == false) {
                            r = '<span class="badge badge-primary" style="font-size: 14px">รอดำเนินการ</span>';
                        }
                        if (data.problemCount > 0 && data.problemPass == true) {
                            r = '<span class="badge badge-success" style="font-size: 14px">ผ่าน</span>';
                        }
                        break;
                    case 8:
                        if (data.docLineType == 0 || data.docLineType == 4) {
                            if (data.deliveredQty != null) {
                                r = returnNumber(data.deliveredQty, 0);
                            }
                        }
                        if (data.docLineType == 3) {
                            if (data.confirmQty != null) {
                                r = returnNumber(data.confirmQty, 0)
                            }
                        }
                        break;
                }
                return r;
            }

            this.clickDelete = function () {
                $('#modalAskDelete').modal('hide');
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

            this.clickCreateProblem = function () {
                $('#modalAskCreateProblem').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProblemHeader/CreateQA_ProblemHeader_ByProcessId/' + ProcessControl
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

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                $('#modalDetails').modal('show');
                self.getDataTable2(data[11]);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                ProcessControl = '';
                ProcessControl = data[12];
                $('#modalAskDelete').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(3) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                ProcessControl = '';
                ProcessControl = data[12];
                $('#modalAskCreateProblem').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(11) span', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var m = data[10].substr(29, (data[10].length - 36));
                document.getElementById("pa").innerText = m;
                $('#modalTableError').modal('show');
            });

            self.getDataTable1();

        }]);