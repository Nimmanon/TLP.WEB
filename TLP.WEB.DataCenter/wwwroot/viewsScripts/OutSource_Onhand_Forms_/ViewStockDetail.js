//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var l = 0;
            var htmlData = window.location.search.replace('?', '');
            var base64Data = '';
            var urlData = '';
            if (htmlData != '') {
                base64Data = Base64.decode(htmlData);
                urlData = JSON.parse(base64Data);
            }
            var loop = 0;
            $('#table1 tfoot th').each(function () {
                if (htmlData != '') {
                    if (loop == 2) {
                        $(this).html('<div><input type="text" placeholder="Search" value="' + urlData.customer + '" /></div>');
                    } else if (loop == 4) {
                        $(this).html('<div><input type="text" placeholder="Search" value="' + urlData.group + '" /></div>');
                    } else if (loop == 8) {
                        $(this).html('<div><input type="text" placeholder="Search" value="' + urlData.line + '" /></div>');
                    } else if (loop == 13) {
                        $(this).html('<div><input type="text" placeholder="Search" value="' + urlData.status + '" /></div>');
                    } else {
                        $(this).html('<div><input type="text" placeholder="Search" /></div>');
                    }
                    loop++;
                } else {
                    $(this).html('<div><input type="text" placeholder="Search" /></div>');
                }
            });

            var table1 = $('#table1').DataTable({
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
                "autoWidth": false,
                "pageLength": 25,
                "order": [
                    [17, "desc"],
                ],
                "columnDefs": [
                    { 'targets': [0], 'orderable': false, },
                    { 'targets': [0], 'width': "2%", },
                    { 'targets': [1], 'width': "4%", },
                    { 'targets': [2], 'width': "6%", },
                    { 'targets': [3], 'width': "5%", },
                    { 'targets': [4], 'width': "9%", },
                    { 'targets': [5], 'width': "4%", },
                    { 'targets': [6], 'width': "5%", },
                    { 'targets': [7], 'width': "4%", },
                    { 'targets': [8], 'width': "4%", },
                    { 'targets': [9], 'width': "4%", },
                    { 'targets': [10], 'width': "5%", },
                    { 'targets': [11], 'width': "6%", },
                    { 'targets': [12], 'width': "4%", },
                    { 'targets': [13], 'width': "8%", },
                    { 'targets': [14], 'width': "7%", },
                    { 'targets': [15], 'width': "5%", },
                    { 'targets': [16], 'width': "7%", },
                    { 'targets': [17], 'width': "6%", },
                    { 'targets': [18], 'width': "5%", },
                    { 'targets': [19], "visible": false },
                ],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'View Stock',
                        "exportOptions": {
                            "columns": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]
                        }
                    },
                    {
                        'text': 'Refresh',
                        'className': 'btn btn-info',
                        'action': function (e, dt, node, config) {
                            listData = {
                                "line": "",
                                "listData": [],
                            };
                            l = 0;
                            htmlData = '';
                            self.getDataTable1();
                        }
                    },
                    {
                        text: '<img src="../Images/470306.png" />',
                        className: 'btn close-image',
                        action: function (e, dt, node, config) {
                            $('#modalSAP').modal('show');
                        }
                    },
                    {
                        'text': 'ใบเบิก',
                        'className': 'btn btn-info',
                        'action': function (e, dt, node, config) {
                            if (listData.listData.length != 0) {
                                $('#modalLine').modal('show');
                            }
                        }
                    },
                    {
                        'text': 'Sum',
                        'className': 'btn btn-info float-right mt-2',
                        'action': function (e, dt, node, config) {
                            listData = {
                                "line": "",
                                "listData": [],
                            };
                            l = 0;
                            self.clickTable12(2)
                        }
                    },
                ],
                "dom": "<'row'<'mb-1 ml-2 mr-2 w-100'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table2 = $("#table2").DataTable({
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            document.getElementById('divTable1').style.display = "block";
            document.getElementById('divTable2').style.display = "none";

            var listData = {
                "line": "",
                "listData": [],
            };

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
                    url: linkAPI() + '/apiTLP/OS_StockOnhand/View_StockOnhand_Detail',
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = response.data[i].purchaseOrderId;
                        col[2] = response.data[i].ext_ProductionOrder;
                        col[3] = response.data[i].itemCust;
                        col[4] = response.data[i].itemDescription;
                        col[5] = response.data[i].shortName;
                        col[6] = response.data[i].docId;
                        col[7] = response.data[i].page;
                        col[8] = response.data[i].sendToLine;
                        col[9] = response.data[i].zone;
                        col[10] = response.data[i].location;
                        col[11] = self.returnDataTable1(response.data[i], i, 11);
                        col[12] = returnNumber(response.data[i].qty, 0);
                        col[13] = response.data[i].sumLastPage;
                        col[14] = returnDate(response.data[i].deliveryDate, 4);
                        col[15] = self.returnDataTable1(response.data[i], i, 15);
                        col[16] = returnDate(response.data[i].receiveDate, 4);
                        col[17] = self.returnDataTable1(response.data[i], i, 17);
                        col[18] = self.returnDataTable1(response.data[i], i, 18);
                        col[19] = 0;
                        dataTable1[i] = col;
                    }
                    table1.rows.add(dataTable1).draw();
                    if (htmlData != '') {
                        var loop = 0
                        table1.columns().every(function () {
                            var that = this;
                            if (urlData.customer != '' && loop == 3) {
                                if (that.search() !== urlData.customer) {
                                    that
                                        .search(urlData.customer)
                                        .draw();
                                }
                            }
                            if (urlData.group != '' && loop == 5) {
                                if (that.search() !== urlData.group) {
                                    that
                                        .search(urlData.group)
                                        .draw();
                                }
                            }
                            if (urlData.line != '' && loop == 9) {
                                if (that.search() !== urlData.line) {
                                    that
                                        .search(urlData.line)
                                        .draw();
                                }
                            }
                            if (urlData.status != '' && loop == 15) {
                                if (that.search() !== urlData.status) {
                                    that
                                        .search(urlData.status)
                                        .draw();
                                }
                            }
                            loop++;
                        });
                    }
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

            this.clickPostDataSAP = function () {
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

            this.clickReport = function (n) {
                listData.line = "Line " + n;
                var m = JSON.stringify(listData)
                var d = Base64.encode(m);
                $('#modalLine').modal('hide');
                window.open('/viewsReport/R_ViewStock.html?' + d, '_blank');
            }

            this.clickTable12 = function (n) {
                if (n == 1) {
                    document.getElementById('divTable1').style.display = "block";
                    document.getElementById('divTable2').style.display = "none";
                    self.getDataTable1();
                } else if (n == 2) {
                    document.getElementById('divTable1').style.display = "none";
                    document.getElementById('divTable2').style.display = "block";
                    self.getDataTable2();
                }
            }

            this.getDataTable2 = function () {
                $('#table2 tfoot th').each(function () {
                    $(this).html('<div><input type="text" placeholder="Search" /></div>');
                });
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_StockOnhand/View_StockOnhand_Sum',
                }).then(function successCallback(response) {
                    table2.clear().draw();
                    table2.destroy();
                    var dataTable2 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = response.data[i].itemCust;
                        col[1] = response.data[i].itemDescription;
                        col[2] = self.returnDataTable2(response.data[i], i, 2);
                        col[3] = returnNumber(response.data[i].qty, 0);
                        col[4] = self.returnDataTable2(response.data[i], i, 4);
                        col[5] = self.returnDataTable2(response.data[i], i, 5);
                        dataTable2[i] = col;
                    }

                    table2 = $("#table2").DataTable({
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
                        "data": dataTable2,
                        "pageLength": 25,
                        "buttons": [
                            {
                                "extend": 'excel',
                                "text": 'Excel',
                                "className": 'btn btn-primary',
                                "title": 'View Stock',
                                "exportOptions": {
                                    "columns": [0, 1, 2, 3, 4, 5]
                                }
                            },
                            {
                                'text': 'Refresh',
                                'className': 'btn btn-info',
                                'action': function (e, dt, node, config) {
                                    self.getDataTable2();
                                }
                            },
                            {
                                text: '<img src="../Images/470306.png" />',
                                className: 'btn close-image',
                                action: function (e, dt, node, config) {
                                    $('#modalSAP').modal('show');
                                }
                            },
                            {
                                'text': 'Detail',
                                'className': 'btn btn-info float-right mt-2',
                                'action': function (e, dt, node, config) {
                                    listData = {
                                        "line": "",
                                        "listData": [],
                                    };
                                    l = 0;
                                    self.clickTable12(1)
                                }
                            },
                        ],
                        "autoWidth": false,
                        "dom": "<'row'<'mb-1 ml-2 mr-2 w-100'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                            "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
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
                })
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.issueStatus == 1) {
                            r = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;" id="i' + index + '">';
                        }
                        break;
                    case 11:
                        if (data.docLineType == 0 || data.docLineType == 4) {
                            r = '<span class="badge badge-warning" style="font-size:14px;">' + data.docLineTypeName + '</span>';
                        }
                        if (data.docLineType == 1) {
                            r = '<span class="badge badge-success" style="font-size:14px;">' + data.docLineTypeName + '</span>';
                        }
                        if (data.docLineType == 2 || data.docLineType == 3) {
                            r = '<span class="badge badge-danger" style="font-size:14px;">' + data.docLineTypeName + '</span>';
                        }
                        break;
                    case 15:
                        if (data.status == 1) {
                            r = '<span class="badge badge-warning" style="font-size:14px;">' + data.statusName + '</span>';
                        }
                        if (data.status == 2) {
                            r = '<span class="badge badge-info" style="font-size:14px;">' + data.statusName + '</span>';
                        }
                        if (data.status == 3) {
                            r = '<span class="badge badge-primary" style="font-size:14px;">' + data.statusName + '</span>';
                        }
                        break;
                    case 17:
                        if (data.status == 1) {
                            r = '<span class="text-warning">' + self.reutrnDiffDate(data.deliveryDate, data.receiveDate) + '</span>';
                        }
                        if (data.status == 2) {
                            r = '<span class="text-info">' + self.reutrnDiffDate(data.deliveryDate, data.receiveDate)  + '</span>';
                        }
                        if (data.status == 3) {
                            r = '<span class="text-primary">' + self.reutrnDiffDate(data.deliveryDate, data.receiveDate)  + '</span>';
                        }
                        break;
                    case 18:
                        if (data.issueStatus == 1) {
                            r = '<span class="badge badge-danger" style="font-size:14px;">' + data.issueStatusName + '</span>';
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 2:
                        if (data.docLineType == 0 || data.docLineType == 4) {
                            r = '<span class="badge badge-warning" style="font-size:14px;">' + data.docLineTypeName + '</span>';
                        }
                        if (data.docLineType == 1) {
                            r = '<span class="badge badge-success" style="font-size:14px;">' + data.docLineTypeName + '</span>';
                        }
                        if (data.docLineType == 2 || data.docLineType == 3) {
                            r = '<span class="badge badge-danger" style="font-size:14px;">' + data.docLineTypeName + '</span>';
                        }
                        break;
                    case 4:
                        if (data.status == 1) {
                            r = '<span class="badge badge-warning" style="font-size:14px;">' + data.statusName + '</span>';
                        }
                        if (data.status == 2) {
                            r = '<span class="badge badge-info" style="font-size:14px;">' + data.statusName + '</span>';
                        }
                        if (data.status == 3) {
                            r = '<span class="badge badge-primary" style="font-size:14px;">' + data.statusName + '</span>';
                        }
                        break;
                    case 5:
                        if (data.issueStatus == 1) {
                            r = '<span class="badge badge-danger" style="font-size:14px;">' + data.issueStatusName + '</span>';
                        }
                        break;
                }
                return r;
            }

            this.reutrnDiffDate = function (f, t) {
                var date1 = '';
                if (t != null) {
                    date1 = new Date(t);
                } else {
                    date1 = new Date(f);
                }
                var date2 = new Date();
                var diffTime = Math.abs(date2 - date1);
                var day = parseInt(diffTime / (1000 * 60 * 60 * 24));

                var h = diffTime - (day * (1000 * 60 * 60 * 24));
                var hour = parseInt(h / (1000 * 60 * 60));

                var m = h - (hour * (1000 * 60 * 60));
                var minute = parseInt(m / (1000 * 60));

                if (day <= 9) {
                    day = "0" + day;
                }
                if (hour <= 9) {
                    hour = "0" + hour;
                }
                if (minute <= 9) {
                    minute = "0" + minute;
                }

                return day + ':' + hour + ':' + minute;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                if (data[19] == 0) {
                    data[19] = 1;
                    var d = {
                        "docId": "",/*6*/
                        "itemDescription": "",/*4*/
                        "page": "",/*7*/
                        "zone": "",/*9*/
                        "location": "",/*10*/
                        "qty": "",/*12*/
                        "id": ""
                    }
                    d.docId = data[6];
                    d.itemDescription = data[4];
                    d.page = data[7];
                    d.zone = data[9];
                    d.location = data[10];
                    d.qty = data[12];
                    d.id = index;
                    listData.listData[l] = d;
                    l++;
                } else {
                    data[19] = 0;
                    var r = 0;
                    for (var i = 0; i < listData.listData.length; i++) {
                        if (listData.listData[i].id == index) {
                            r = i;
                        }
                    }
                    listData.listData.splice(r, 1)
                    l--;
                }
            });

            self.getDataTable1();

        }]);

