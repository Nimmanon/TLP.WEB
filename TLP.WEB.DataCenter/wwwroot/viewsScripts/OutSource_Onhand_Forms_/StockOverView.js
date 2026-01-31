//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataTable123 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_StockOnhand/View_StockOnhand_Detail'
                }).then(function successCallback(response) {
                    var customer = _.compact(_.union(_.pluck(response.data, 'itemCust')));
                    var line = _.compact(_.union(_.pluck(response.data, 'zone')));
                    var group = _.compact(_.union(_.pluck(response.data, 'shortName')));

                    var table1 = {
                        'thead': [],
                        'tbody': [],
                        'tfoot': '',
                    }

                    var table2 = {
                        'thead': [],
                        'tbody': [],
                        'tfoot': '',
                    }

                    var table3 = {
                        'thead': [],
                        'tbody': [],
                        'tfoot': '',
                    }
                    /*----- thead -----*/
                    table1.thead[0] = { 'title': 'Customer' }
                    table1.thead[1] = { 'title': 'รอชั่ง' }
                    table2.thead[0] = { 'title': 'Group' }
                    table2.thead[1] = { 'title': 'รอชั่ง' }
                    table3.thead[0] = { 'title': 'Group' }

                    for (var i = 0; i < line.length; i++) {
                        table1.thead[i + 2] = { 'title': line[i] }
                        table2.thead[i + 2] = { 'title': line[i] }
                    }

                    for (var i = 0; i < customer.length; i++) {
                        table3.thead[i + 1] = { 'title': customer[i] }
                    }

                    table1.thead[table1.thead.length] = { 'title': 'รวม' }
                    table2.thead[table2.thead.length] = { 'title': 'รวม' }
                    table3.thead[table3.thead.length] = { 'title': 'รวม' }
                    /*----- tbody -----*/
                    for (var i = 0; i < customer.length; i++) {
                        var r = [];
                        for (var l = 0; l < table1.thead.length; l++) {
                            switch (table1.thead[l].title) {
                                case 'Customer':
                                    r[l] = customer[i];
                                    break;
                                case 'รอชั่ง':
                                    var n = returnNumber(_.reduce(_.pluck(_.where(response.data, { itemCust: customer[i], zone: "" }), 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                    r[l] = n == "0" ? "-" : n;
                                    break;
                                case 'รวม':
                                    var n = returnNumber(_.reduce(_.pluck(_.where(response.data, { itemCust: customer[i] }), 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                    r[l] = n == "0" ? "-" : n;
                                    break;
                                default:
                                    var n = returnNumber(_.reduce(_.pluck(_.where(response.data, { itemCust: customer[i], zone: table1.thead[l].title }), 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                    r[l] = n == "0" ? "-" : n;
                            }
                        }
                        table1.tbody[i] = r;
                    }

                    for (var i = 0; i < group.length; i++) {
                        var r = [];
                        for (var l = 0; l < table2.thead.length; l++) {
                            switch (table2.thead[l].title) {
                                case 'Group':
                                    r[l] = group[i];
                                    break;
                                case 'รอชั่ง':
                                    var n = returnNumber(_.reduce(_.pluck(_.where(response.data, { shortName: group[i], zone: "" }), 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                    r[l] = n == "0" ? "-" : n;
                                    break;
                                case 'รวม':
                                    var n = returnNumber(_.reduce(_.pluck(_.where(response.data, { shortName: group[i] }), 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                    r[l] = n == "0" ? "-" : n;
                                    break;
                                default:
                                    var n = returnNumber(_.reduce(_.pluck(_.where(response.data, { shortName: group[i], zone: table2.thead[l].title }), 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                    r[l] = n == "0" ? "-" : n;
                            }
                        }
                        table2.tbody[i] = r;
                        r = [];
                        for (var l = 0; l < table3.thead.length; l++) {
                            switch (table3.thead[l].title) {
                                case 'Group':
                                    r[l] = group[i];
                                    break;
                                case 'รวม':
                                    var n = returnNumber(_.reduce(_.pluck(_.where(response.data, { shortName: group[i] }), 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                    r[l] = n == "0" ? "-" : n;
                                    break;
                                default:
                                    var n = returnNumber(_.reduce(_.pluck(_.where(response.data, { shortName: group[i], itemCust: table3.thead[l].title }), 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                    r[l] = n == "0" ? "-" : n;
                            }
                        }
                        table3.tbody[i] = r;
                    }
                    /*----- tfoot -----*/
                    var f = '';
                    f = '<tfoot><tr>';
                    for (var i = 0; i < table1.thead.length; i++) {
                        switch (table1.thead[i].title) {
                            case 'Customer':
                                f += '<th class="text-left pl-2">รวม</th>';
                                break;
                            case 'รอชั่ง':
                                var n = returnNumber(_.reduce(_.pluck(_.where(response.data, { zone: "" }), 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                if (n == "0") {
                                    f += '<th>-</th>';
                                } else {
                                    f += '<th class="text-right pr-2">' + n + '</th>';
                                }
                                break;
                            case 'รวม':
                                var n = returnNumber(_.reduce(_.pluck(response.data, 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                if (n == "0") {
                                    f += '<th>-</th>';
                                } else {
                                    f += '<th class="text-right pr-2">' + n + '</th>';
                                }
                                break;
                            default:
                                var n = returnNumber(_.reduce(_.pluck(_.where(response.data, { zone: table1.thead[i].title }), 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                if (n == "0") {
                                    f += '<th>-</th>';
                                } else {
                                    f += '<th class="text-right pr-2">' + n + '</th>';
                                }
                        }
                    }
                    f += '</tr></tfoot>';
                    table1.tfoot = f;

                    f = '';
                    f = '<tfoot><tr>';
                    for (var i = 0; i < table2.thead.length; i++) {
                        switch (table2.thead[i].title) {
                            case 'Group':
                                f += '<th class="text-left pl-2">รวม</th>';
                                break;
                            case 'รอชั่ง':
                                var n = returnNumber(_.reduce(_.pluck(_.where(response.data, { zone: "" }), 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                if (n == "0") {
                                    f += '<th>-</th>';
                                } else {
                                    f += '<th class="text-right pr-2">' + n + '</th>';
                                }
                                break;
                            case 'รวม':
                                var n = returnNumber(_.reduce(_.pluck(response.data, 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                if (n == "0") {
                                    f += '<th>-</th>';
                                } else {
                                    f += '<th class="text-right pr-2">' + n + '</th>';
                                }
                                break;
                            default:
                                var n = returnNumber(_.reduce(_.pluck(_.where(response.data, { zone: table2.thead[i].title }), 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                if (n == "0") {
                                    f += '<th>-</th>';
                                } else {
                                    f += '<th class="text-right pr-2">' + n + '</th>';
                                }
                        }
                    }
                    f += '</tr></tfoot>';
                    table2.tfoot = f;

                    f = '';
                    f = '<tfoot><tr>';
                    for (var i = 0; i < table3.thead.length; i++) {
                        switch (table3.thead[i].title) {
                            case 'Group':
                                f += '<th class="text-left pl-2">รวม</th>';
                                break;
                            case 'รวม':
                                var n = returnNumber(_.reduce(_.pluck(response.data, 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                if (n == "0") {
                                    f += '<th>-</th>';
                                } else {
                                    f += '<th class="text-right pr-2">' + n + '</th>';
                                }
                                break;
                            default:
                                var n = returnNumber(_.reduce(_.pluck(_.where(response.data, { itemCust: table3.thead[i].title }), 'qty'), function (memo, num) { return memo + num; }, 0), 0);
                                if (n == "0") {
                                    f += '<th>-</th>';
                                } else {
                                    f += '<th class="text-right pr-2">' + n + '</th>';
                                }
                        }
                    }
                    f += '</tr></tfoot>';
                    table3.tfoot = f;

                    $("#table1").append(table1.tfoot);
                    $("#table2").append(table2.tfoot);
                    $("#table3").append(table3.tfoot);

                    var t1 = $('#table1').DataTable({
                        "columns": table1.thead,
                        "data": table1.tbody,
                        "autoWidth": false,
                        "pageLength": -1,
                        "lengthMenu": [[10, 25, 50, 100, -1], [10, 25, 50, 100, "All"]],
                        "createdRow": function (row, data, index) {
                            for (var i = 0; i < data.length; i++) {
                                switch (i) {
                                    case 0:
                                        $('td', row).eq(0).addClass('dt-body-left pl-2');
                                        break;
                                    default:
                                        if (data[i] != '-') {
                                            $('td', row).eq(i).addClass('dt-body-right clickPointer pr-2');
                                        }
                                }
                            }
                            $('td', row).eq(data.length - 1).addClass('font-weight-bold');
                        },
                        "buttons": [
                            {
                                "extend": 'excelHtml5',
                                "text": 'Excel',
                                "footer": true,
                                "className": 'btn btn-primary',
                                "title": 'Stock Over View',
                            },
                        ],
                        "dom": "<'row'<'mb-0 ml-2 mr-2 mt-1 w-100'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                            "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
                    });

                    var t2 = $('#table2').DataTable({
                        "columns": table2.thead,
                        "data": table2.tbody,
                        "autoWidth": false,
                        "pageLength": -1,
                        "lengthMenu": [[10, 25, 50, 100, -1], [10, 25, 50, 100, "All"]],
                        "createdRow": function (row, data, index) {
                            for (var i = 0; i < data.length; i++) {
                                switch (i) {
                                    case 0:
                                        $('td', row).eq(0).addClass('dt-body-left pl-2');
                                        break;
                                    default:
                                        if (data[i] != '-') {
                                            $('td', row).eq(i).addClass('dt-body-right clickPointer pr-2');
                                        }
                                }
                            }
                            $('td', row).eq(data.length - 1).addClass('font-weight-bold');
                        },
                        "buttons": [
                            {
                                "extend": 'excelHtml5',
                                "text": 'Excel',
                                "footer": true,
                                "className": 'btn btn-primary',
                                "title": 'Stock Over View',
                            },
                        ],
                        "dom": "<'row'<'mb-0 ml-2 mr-2 mt-1 w-100'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                            "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
                    });

                    var t3 = $('#table3').DataTable({
                        "columns": table3.thead,
                        "data": table3.tbody,
                        "autoWidth": false,
                        "pageLength": -1,
                        "lengthMenu": [[10, 25, 50, 100, -1], [10, 25, 50, 100, "All"]],
                        "createdRow": function (row, data, index) {
                            for (var i = 0; i < data.length; i++) {
                                switch (i) {
                                    case 0:
                                        $('td', row).eq(0).addClass('dt-body-left pl-2');
                                        break;
                                    default:
                                        if (data[i] != '-') {
                                            $('td', row).eq(i).addClass('dt-body-right clickPointer pr-2');
                                        }
                                }
                            }
                            $('td', row).eq(data.length - 1).addClass('font-weight-bold');
                        },
                        "buttons": [
                            {
                                "extend": 'excelHtml5',
                                "text": 'Excel',
                                "footer": true,
                                "className": 'btn btn-primary',
                                "title": 'Stock Over View',
                            },
                        ],
                        "dom": "<'row'<'mb-0 ml-2 mr-2 mt-1 w-100'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                            "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
                    });

                    $('#table1 tbody').on('mouseenter', 'td', function () {
                        var colIdx = t1.cell(this).index().column;
                        $(t1.cells().nodes()).removeClass('highlight');
                        $(t1.column(colIdx).nodes()).addClass('highlight');
                    });
                    $('#table1 tbody').on('mouseleave', 'td', function () {
                        $(t1.cells().nodes()).removeClass('highlight');
                    });
                    $('#table2 tbody').on('mouseenter', 'td', function () {
                        var colIdx = t2.cell(this).index().column;
                        $(t2.cells().nodes()).removeClass('highlight');
                        $(t2.column(colIdx).nodes()).addClass('highlight');
                    });
                    $('#table2 tbody').on('mouseleave', 'td', function () {
                        $(t2.cells().nodes()).removeClass('highlight');
                    });
                    $('#table3 tbody').on('mouseenter', 'td', function () {
                        var colIdx = t3.cell(this).index().column;
                        $(t3.cells().nodes()).removeClass('highlight');
                        $(t3.column(colIdx).nodes()).addClass('highlight');
                    });
                    $('#table3 tbody').on('mouseleave', 'td', function () {
                        $(t3.cells().nodes()).removeClass('highlight');
                    });

                    $('#table1 tbody').on('click', 'tr td', function () {
                        var data = t1.row(this).data();
                        var indexCol = t1.cell(this).index().column;
                        if (data[indexCol] != '-') {
                            var n = {
                                'customer': data[0],
                                'line': table1.thead[indexCol].title == "Customer" || table1.thead[indexCol].title == "รอชั่ง" || table1.thead[indexCol].title == "รวม" ? '' : table1.thead[indexCol].title,
                                'group': '',
                                'status': table1.thead[indexCol].title == "รอชั่ง" ? "รอชั่ง นน." : "",
                            }
                            var m = JSON.stringify(n)
                            var d = Base64.encode(m);
                            window.open('/OutSource_Onhand_Forms_/ViewStockDetail?' + d, '_blank');
                        }
                    });

                    $('#table2 tbody').on('click', 'tr td', function () {
                        var data = t2.row(this).data();
                        var indexCol = t2.cell(this).index().column;
                        if (data[indexCol] != '-') {
                            var n = {
                                'customer': '',
                                'line': table2.thead[indexCol].title == "Group" || table2.thead[indexCol].title == "รอชั่ง" || table2.thead[indexCol].title == "รวม" ? '' : table2.thead[indexCol].title,
                                'group': data[0],
                                'status': table2.thead[indexCol].title == "รอชั่ง" ? "รอชั่ง นน." : "",
                            }
                            var m = JSON.stringify(n)
                            var d = Base64.encode(m);
                            window.open('/OutSource_Onhand_Forms_/ViewStockDetail?' + d, '_blank');
                        }
                    });

                    $('#table3 tbody').on('click', 'tr td', function () {
                        var data = t3.row(this).data();
                        var indexCol = t3.cell(this).index().column;
                        if (data[indexCol] != '-') {
                            var n = {
                                'customer': table3.thead[indexCol].title == "Group" || table3.thead[indexCol].title == "รวม" ? '' : table3.thead[indexCol].title,
                                'line': '',
                                'group': data[0],
                                'status': '',
                            }
                            var m = JSON.stringify(n)
                            var d = Base64.encode(m);
                            window.open('/OutSource_Onhand_Forms_/ViewStockDetail?' + d, '_blank');
                        }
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
                });
            }

            self.getDataTable123();

        }]);

