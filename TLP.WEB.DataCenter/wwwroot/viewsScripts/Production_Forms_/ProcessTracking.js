//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var dataGetApi1 = [];
            var dataGetApi2_3 = [];
            var dataGetApi4 = [];
            var dataGetApi6 = [];
            var dataGetApi7 = [];
            var dataGetApi8 = [];
            var dataGetApi9 = [];
            var checkAPI5_6_7_8 = [false, false, false, false];
            var sendDataGet2 = null;
            var sendDataGet3 = null;
            var sendDataGet4 = null;
            var sendDataGet5_6_7 = null;
            var sendDataGet8 = null;
            var sendDataGet9 = [];
            var sendDataPost1 = null;
            var sendDataPost2 = [];
            var sendDataPost1p1 = false;
            var sendDataPost2p1 = null;
            var typeDetail = true;
            var hideShowColumn = true;

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 22, 28], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" />');
                    $('input.search', this).on('keyup change clear', function () {
                        if (table1.column(i).search() !== this.value) {
                            table1
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }

                if (i == 1) {
                    $(this).html('<button type="button" class="btn btn-primary py-0 px-1">ซ่อน</button>');
                }
            });

            $('#table2 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([1, 2, 3, 4, 5, 6, 7], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" />');
                    $('input.search', this).on('keyup change clear', function () {
                        if (table2.column(i).search() !== this.value) {
                            table2
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
            });

            $('#table3 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2, 3, 4, 5, 6, 7], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" />');
                    $('input.search', this).on('keyup change clear', function () {
                        if (table3.column(i).search() !== this.value) {
                            table3
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
            });

            $('#table4 thead tr:nth-of-type(3) th').each(function (i) {
                var r = _.contains([0, 1, 2, 3, 4], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" />');
                    $('input.search', this).on('keyup change clear', function () {
                        if (table4.column(i).search() !== this.value) {
                            table4
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
                if (i == 5) {
                    $(this).html('<button class="form-control bg-primary p-1 h-auto">Detail</button>');
                }
            });

            $('#table5 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2, 3, 4, 5], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" />');
                    $('input.search', this).on('keyup change clear', function () {
                        if (table5.column(i).search() !== this.value) {
                            table5
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
            });

            var table1 = $("#table1").DataTable({
                "columnDefs": [
                    { 'targets': [0], 'width': "25", 'orderable': false, },
                    { 'targets': [1], 'width': "60", 'orderable': false, },
                    { 'targets': [2], 'width': "215", 'orderable': false, },
                    { 'targets': [3], 'width': "55", },
                    { 'targets': [4], 'width': "200", },
                    { 'targets': [5], 'width': "55", },
                    { 'targets': [6], 'width': "100", },
                    { 'targets': [7], 'width': "80", },
                    { 'targets': [8], 'width': "80", },
                    { 'targets': [9], 'width': "80", },
                    { 'targets': [10], 'width': "80", },
                    { 'targets': [11], 'width': "60", },
                    { 'targets': [12], 'width': "105", "type": "datetime-uk" },
                    { 'targets': [13], 'width': "105", "type": "datetime-uk" },
                    { 'targets': [14], 'width': "60", },
                    { 'targets': [15], 'width': "85", },
                    { 'targets': [16], 'width': "65", },
                    { 'targets': [17], 'width': "80", },
                    { 'targets': [18], 'width': "90", },
                    { 'targets': [19], 'width': "70", },
                    { 'targets': [20], 'width': "75", },
                    { 'targets': [21], 'width': "65", },
                    { 'targets': [22], 'width': "40", },
                    { 'targets': [23], 'width': "70", "type": "num" },
                    { 'targets': [24], 'width': "55", "type": "num" },
                    { 'targets': [25], 'width': "60", "type": "num" },
                    { 'targets': [26], 'width': "85", "type": "num" },
                    { 'targets': [27], 'width': "75", },
                    { 'targets': [28], 'width': "75", },
                    { 'targets': [29], 'width': "50", },
                    { 'targets': [30], 'width': "50", },
                    { 'targets': [31], 'width': "50", },
                    { 'targets': [32], 'width': "50", },
                    { 'targets': [33], 'width': "50", },
                    { 'targets': [34], 'width': "50", },
                    { 'targets': [35], 'width': "50", },
                    { 'targets': [36], 'width': "50", },
                    { 'targets': [37, 38, 39, 40, 41], "visible": false },
                ],
                "fixedColumns": {
                    "left": 9,
                },
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": '<i class="fa-solid fa-file-excel"></i> Excel',
                        "className": 'btn btn-primary mt-1 mr-1 mb-1',
                        "title": 'Process_Tracking_' + returnDate(new Date(), 8),
                        "exportOptions": {
                            "columns": [3, 4, 5, 6, 7, 8, 11, 12, 14, 39, 16, 17, 18, 22, 23, 24, 38, 25, 26, 27, 29, 30, 31, 32, 33, 34, 35, 36, 19, 20, 21, 28, 40, 41, 9, 10, 13],
                        }
                    }, {
                        'text': '<i class="fa-solid fa-arrows-rotate"></i> Re Data',
                        'className': 'btn btn-info mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            $('#modalReData').modal({
                                backdrop: 'static',
                                keyboard: false,
                            });
                            setTimeout(function () {
                                document.getElementById('orderIDReData').focus();
                            }, 1000);
                        }
                    }
                ],
                "createdRow": function (row, data, index) {
                    if (hideShowColumn) {
                        $('td', row).eq(0).css({ 'background-color': 'white' });
                        $('td', row).eq(1).css({ 'background-color': 'white' });
                        $('td', row).eq(2).css({ 'background-color': 'white' });
                        $('td', row).eq(3).css({ 'background-color': '#DAECFF', 'color': 'blue', 'font-weight': 'bold' });
                        $('td', row).eq(4).css({ 'background-color': '#DAECFF', 'text-align': 'left', 'padding-left': '4px' });
                        $('td', row).eq(5).css({ 'background-color': '#DAECFF' });
                        $('td', row).eq(6).css({ 'background-color': '#DAECFF' });
                        $('td', row).eq(7).css({ 'background-color': '#DAECFF' });
                        $('td', row).eq(8).css({ 'background-color': '#DAECFF' });
                        $('td', row).eq(14).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(15).css({ 'color': 'blue', 'font-weight': 'bold', 'background-color': '#FEFFF3' });
                        $('td', row).eq(16).css({ 'background-color': '#FEFFF3' });
                        $('td', row).eq(17).css({ 'text-align': 'right', 'padding-right': '4px', 'background-color': '#FEFFF3' });
                        $('td', row).eq(19).css({ 'text-align': 'right', 'padding-right': '4px', 'background-color': '#DAECFF' });
                        $('td', row).eq(20).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(21).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(23).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(24).css({ 'text-align': 'right', 'padding-right': '4px', 'color': '#b1b1b1' });
                        $('td', row).eq(25).css({ 'text-align': 'right', 'padding-right': '4px', 'color': '#b1b1b1' });
                        $('td', row).eq(26).css({ 'text-align': 'right', 'padding-right': '4px', 'color': '#b1b1b1' });
                        $('td', row).eq(27).css({ 'text-align': 'right', 'padding-right': '4px', 'background-color': '#DAECFF' });
                        $('td', row).eq(29).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(30).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(31).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(32).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(33).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(34).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(35).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(36).css({ 'text-align': 'right', 'padding-right': '4px' });
                        if (data[24] != 0) {
                            $('td', row).eq(24).css("color", "red");
                            $('td', row).eq(24).css("font-weight", "bold");
                        }
                        if (data[25] != 0) {
                            $('td', row).eq(25).css("color", "blue");
                            $('td', row).eq(25).css("font-weight", "bold");
                        }
                        if (data[26] != 0) {
                            $('td', row).eq(26).css("color", "blue");
                            $('td', row).eq(26).css("font-weight", "bold");
                        }
                        var dAll = JSON.parse(data[37])
                        if (dAll._5000_StatusFinished != null) {
                            if (dAll._5000_StatusFinished) {
                                $('td', row).eq(29).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(29).css("background-color", "#FFCACA");
                            }
                        }
                        if (dAll._5500_StatusFinished != null) {
                            if (dAll._5500_StatusFinished) {
                                $('td', row).eq(30).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(30).css("background-color", "#FFCACA");
                            }
                        }
                        if (dAll._7000_StatusFinished != null) {
                            if (dAll._7000_StatusFinished) {
                                $('td', row).eq(31).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(31).css("background-color", "#FFCACA");
                            }
                        }
                        if (dAll._7100_StatusFinished != null) {
                            if (dAll._7100_StatusFinished) {
                                $('td', row).eq(32).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(32).css("background-color", "#FFCACA");
                            }
                        }
                        if (dAll._7200_StatusFinished != null) {
                            if (dAll._7200_StatusFinished) {
                                $('td', row).eq(33).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(33).css("background-color", "#FFCACA");
                            }
                        }
                        if (dAll._8000_StatusFinished != null) {
                            if (dAll._8000_StatusFinished) {
                                $('td', row).eq(34).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(34).css("background-color", "#FFCACA");
                            }
                        }
                        if (dAll._9000_StatusFinished != null) {
                            if (dAll._9000_StatusFinished) {
                                $('td', row).eq(35).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(35).css("background-color", "#FFCACA");
                            }
                        }
                        if (dAll._8900_StatusFinished != null) {
                            if (dAll._8900_StatusFinished) {
                                $('td', row).eq(36).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(36).css("background-color", "#FFCACA");
                            }
                        }
                    } else {
                        $('td', row).eq(0).css({ 'background-color': 'white' });
                        $('td', row).eq(1).css({ 'background-color': 'white' });
                        $('td', row).eq(2).css({ 'background-color': '#DAECFF', 'color': 'blue', 'font-weight': 'bold' });
                        $('td', row).eq(3).css({ 'background-color': '#DAECFF', 'text-align': 'left', 'padding-left': '4px' });
                        $('td', row).eq(4).css({ 'background-color': '#DAECFF' });
                        $('td', row).eq(5).css({ 'background-color': '#DAECFF' });
                        $('td', row).eq(6).css({ 'background-color': '#DAECFF' });
                        $('td', row).eq(7).css({ 'background-color': '#DAECFF' });
                        $('td', row).eq(13).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(14).css({ 'color': 'blue', 'font-weight': 'bold', 'background-color': '#FEFFF3' });
                        $('td', row).eq(15).css({ 'background-color': '#FEFFF3' });
                        $('td', row).eq(16).css({ 'text-align': 'right', 'padding-right': '4px', 'background-color': '#FEFFF3' });
                        $('td', row).eq(18).css({ 'text-align': 'right', 'padding-right': '4px', 'background-color': '#DAECFF' });
                        $('td', row).eq(19).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(20).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(22).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(23).css({ 'text-align': 'right', 'padding-right': '4px', 'color': '#b1b1b1' });
                        $('td', row).eq(24).css({ 'text-align': 'right', 'padding-right': '4px', 'color': '#b1b1b1' });
                        $('td', row).eq(25).css({ 'text-align': 'right', 'padding-right': '4px', 'color': '#b1b1b1' });
                        $('td', row).eq(26).css({ 'text-align': 'right', 'padding-right': '4px', 'background-color': '#DAECFF' });
                        $('td', row).eq(27).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(29).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(30).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(31).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(32).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(33).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(34).css({ 'text-align': 'right', 'padding-right': '4px' });
                        $('td', row).eq(35).css({ 'text-align': 'right', 'padding-right': '4px' });
                        if (data[24] != 0) {
                            $('td', row).eq(23).css("color", "red");
                            $('td', row).eq(23).css("font-weight", "bold");
                        }
                        if (data[25] != 0) {
                            $('td', row).eq(24).css("color", "blue");
                            $('td', row).eq(24).css("font-weight", "bold");
                        }
                        if (data[26] != 0) {
                            $('td', row).eq(25).css("color", "blue");
                            $('td', row).eq(25).css("font-weight", "bold");
                        }
                        var dAll = JSON.parse(data[37])
                        if (dAll._5000_StatusFinished != null) {
                            if (dAll._5000_StatusFinished) {
                                $('td', row).eq(28).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(28).css("background-color", "#FFCACA");
                            }
                        }
                        if (dAll._5500_StatusFinished != null) {
                            if (dAll._5500_StatusFinished) {
                                $('td', row).eq(29).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(29).css("background-color", "#FFCACA");
                            }
                        }
                        if (dAll._7000_StatusFinished != null) {
                            if (dAll._7000_StatusFinished) {
                                $('td', row).eq(30).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(30).css("background-color", "#FFCACA");
                            }
                        }
                        if (dAll._7100_StatusFinished != null) {
                            if (dAll._7100_StatusFinished) {
                                $('td', row).eq(31).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(31).css("background-color", "#FFCACA");
                            }
                        }
                        if (dAll._7200_StatusFinished != null) {
                            if (dAll._7200_StatusFinished) {
                                $('td', row).eq(32).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(32).css("background-color", "#FFCACA");
                            }
                        }
                        if (dAll._8000_StatusFinished != null) {
                            if (dAll._8000_StatusFinished) {
                                $('td', row).eq(33).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(33).css("background-color", "#FFCACA");
                            }
                        }
                        if (dAll._9000_StatusFinished != null) {
                            if (dAll._9000_StatusFinished) {
                                $('td', row).eq(34).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(34).css("background-color", "#FFCACA");
                            }
                        }
                        if (dAll._8900_StatusFinished != null) {
                            if (dAll._8900_StatusFinished) {
                                $('td', row).eq(35).css("background-color", "#B0FFB3");
                            } else {
                                $('td', row).eq(35).css("background-color", "#FFCACA");
                            }
                        }
                    }
                },
                "order": [[3, "asc"]],
                "ordering": true,
                "orderCellsTop": true,
                "scrollX": true,
                "scrollCollapse": true,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                "columnDefs": [
                    { 'targets': [0], 'width': "3%", 'orderable': false, },
                    { 'targets': [1], 'width': "7%", },
                    { 'targets': [2], 'width': "12%", },
                    { 'targets': [3], 'width': "10%", },
                    { 'targets': [4], 'width': "16%", },
                    { 'targets': [5], 'width': "10%", },
                    { 'targets': [6], 'width': "5%", },
                    { 'targets': [7], 'width': "5%", },
                    { 'targets': [8], 'width': "7%", },
                    { 'targets': [9], 'width': "9%", },
                    { 'targets': [10], 'width': "8%", },
                    { 'targets': [11], 'width': "8%", "type": "datetime-uk" },
                    { 'targets': [12], "visible": false },
                ],
                "buttons": [
                    {
                        'text': '<i class="fa-solid fa-print"></i> Print',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.clickPrint();
                        }
                    }, {
                        'text': '<i class="fa-solid fa-print"></i> Re Print',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.clickRePrint();
                        }
                    }
                ],
                "createdRow": function (row, data, index) {
                    var n = JSON.parse(data[12]);
                    if (n.printed > 0) {
                        $('td', row).eq(0).css("background-color", "#F7E7E7");
                        $('td', row).eq(1).css("background-color", "#F7E7E7");
                        $('td', row).eq(2).css("background-color", "#F7E7E7");
                        $('td', row).eq(3).css("background-color", "#F7E7E7");
                        $('td', row).eq(4).css("background-color", "#F7E7E7");
                        $('td', row).eq(5).css("background-color", "#F7E7E7");
                        $('td', row).eq(6).css("background-color", "#F7E7E7");
                        $('td', row).eq(7).css("background-color", "#F7E7E7");
                        $('td', row).eq(8).css("background-color", "#F7E7E7");
                        $('td', row).eq(9).css("background-color", "#F7E7E7");
                        $('td', row).eq(10).css("background-color", "#F7E7E7");
                        $('td', row).eq(11).css("background-color", "#F7E7E7");
                    }
                },
                "order": [[1, "asc"]],
                "orderCellsTop": true,
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table3 = $("#table3").DataTable({
                "columnDefs": [
                    { 'targets': [0], 'width': "5%", },
                    { 'targets': [1], 'width': "6%", },
                    { 'targets': [2], 'width': "8%", },
                    { 'targets': [3], 'width': "5%", },
                    { 'targets': [4], 'width': "7%", },
                    { 'targets': [5], 'width': "15%", },
                    { 'targets': [6], 'width': "22%", },
                    { 'targets': [7], 'width': "12%", },
                    { 'targets': [8], 'width': "7%", },
                    { 'targets': [9], 'width': "6%", },
                    { 'targets': [10], 'width': "7%", },
                ],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": '<i class="fa-solid fa-file-excel"></i> Excel',
                        "className": 'btn btn-primary mt-1 mr-1 mb-1',
                        "title": 'การ_Supply_และ_Mark_Material_' + returnDate(new Date(), 8),
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                        }
                    }
                ],
                "ordering": false,
                "orderCellsTop": true,
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table4 = $('#table4').DataTable({
                "columnDefs": [
                    { 'targets': [0], 'width': "6%", },
                    { 'targets': [1], 'width': "8%", },
                    { 'targets': [2], 'width': "7%", },
                    { 'targets': [3], 'width': "15%", },
                    { 'targets': [4], 'width': "12%", },
                    { 'targets': [5], 'width': "12%", },
                    { 'targets': [6], 'width': "5%", },
                    { 'targets': [7], 'width': "5%", },
                    { 'targets': [8], 'width': "5%", },
                    { 'targets': [9], 'width': "5%", },
                    { 'targets': [10], 'width': "5%", },
                    { 'targets': [11], 'width': "5%", },
                    { 'targets': [12], 'width': "5%", },
                    { 'targets': [13], 'width': "5%", },

                ],
                "createdRow": function (row, data, index) {
                    if (data[5] == "Total") {
                        $('td', row).eq(5).css("background-color", "#ffe9c1");
                        $('td', row).eq(6).css("background-color", "#ffe9c1");
                        $('td', row).eq(7).css("background-color", "#ffe9c1");
                        $('td', row).eq(8).css("background-color", "#ffe9c1");
                        $('td', row).eq(9).css("background-color", "#ffe9c1");
                        $('td', row).eq(10).css("background-color", "#ffe9c1");
                        $('td', row).eq(11).css("background-color", "#ffe9c1");
                        $('td', row).eq(5).css("color", "blue");
                        $('td', row).eq(6).css("color", "blue");
                        $('td', row).eq(7).css("color", "blue");
                        $('td', row).eq(8).css("color", "blue");
                        $('td', row).eq(9).css("color", "blue");
                        $('td', row).eq(10).css("color", "blue");
                        $('td', row).eq(11).css("color", "blue");
                        $('td', row).eq(12).css("color", "red");
                        $('td', row).eq(13).css("color", "red");
                    }
                    if (typeDetail && data[5] != 'Total') {
                        $(row).hide();
                    }
                },
                "ordering": false,
                "orderCellsTop": true,
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table5 = $("#table5").DataTable({
                "columnDefs": [
                    { 'targets': [0], 'width': "6%", },
                    { 'targets': [1], 'width': "8%", },
                    { 'targets': [2], 'width': "8%", },
                    { 'targets': [3], 'width': "8%", },
                    { 'targets': [4], 'width': "9%", },
                    { 'targets': [5], 'width': "13%", },
                    { 'targets': [6], 'width': "12%", },
                    { 'targets': [7], 'width': "9%", },
                    { 'targets': [8], 'width': "9%", },
                    { 'targets': [9], 'width': "9%", },
                    { 'targets': [10], 'width': "9%", },
                ],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": '<i class="fa-solid fa-file-excel"></i> Excel',
                        "className": 'btn btn-primary mt-1 mr-1 mb-1',
                        "title": 'รายงานการจบ_Process_' + returnDate(new Date(), 8),
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                        }
                    }
                ],
                "createdRow": function (row, data, index) {
                    if (data[4] == "END") {
                        $('td', row).eq(0).css("background-color", "#daecff");
                        $('td', row).eq(1).css("background-color", "#daecff");
                        $('td', row).eq(2).css("background-color", "#daecff");
                        $('td', row).eq(3).css("background-color", "#daecff");
                        $('td', row).eq(4).css("background-color", "#daecff");
                        $('td', row).eq(5).css("background-color", "#daecff");
                        $('td', row).eq(6).css("background-color", "#daecff");
                        $('td', row).eq(7).css("background-color", "#daecff");
                        $('td', row).eq(8).css("background-color", "#daecff");
                        $('td', row).eq(9).css("background-color", "#daecff");
                        $('td', row).eq(10).css("background-color", "#daecff");
                    }

                    if (data[5] == "Finished") {
                        $('td', row).eq(5).css("background-color", "#b0ffb3");
                    } else {
                        $('td', row).eq(5).css("background-color", "#ffcaca");
                    }
                },
                "ordering": false,
                "orderCellsTop": true,
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table6 = $("#table6").DataTable({
                "columnDefs": [
                    { 'targets': [0], 'width': "5%", },
                    { 'targets': [1], 'width': "5%", },
                    { 'targets': [2], 'width': "6%", },
                    { 'targets': [3], 'width': "15%", },
                    { 'targets': [4], 'width': "15%", },
                    { 'targets': [5], 'width': "18%", },
                    { 'targets': [6], 'width': "12%", },
                    { 'targets': [7], 'width': "12%", },
                    { 'targets': [8], 'width': "12%", },
                    { 'targets': [9], 'visible': false },
                ],
                "ordering": false,
                "orderCellsTop": true,
                "pageLength": -1,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            jQuery.extend(jQuery.fn.dataTableExt.oSort, {
                // DD/MM/YYYY
                "date-uk-pre": function (a) {
                    var ukDatea = a.split("/");
                    return (ukDatea[2] + ukDatea[1] + ukDatea[0]) * 1;
                },

                "date-uk-asc": function (a, b) {
                    return a < b ? -1 : a > b ? 1 : 0;
                },

                "date-uk-desc": function (a, b) {
                    return a < b ? 1 : a > b ? -1 : 0;
                }
            });

            jQuery.extend(jQuery.fn.dataTableExt.oSort, {
                // DD/MM/YYYY HH:MM:SS
                "datetime-uk-pre": function (a) {
                    var ukDatea = returnDate(a, 5);
                    return (ukDatea) * 1;
                },

                "datetime-uk-asc": function (a, b) {
                    return a < b ? -1 : a > b ? 1 : 0;
                },

                "datetime-uk-desc": function (a, b) {
                    return a < b ? 1 : a > b ? -1 : 0;
                }
            });

            jQuery.extend(jQuery.fn.dataTableExt.oSort, {
                "num-pre": function (a) {
                    if (a != "") {
                        var n = a.toString().split(' <span');
                        return returnNumber(n[0], 3) * 1;
                    } else {
                        return "";
                    }
                },

                "num-asc": function (a, b) {
                    return a < b ? -1 : a > b ? 1 : 0;
                },

                "num-desc": function (a, b) {
                    return a < b ? 1 : a > b ? -1 : 0;
                }
            });

            this.showDataTable3_4 = true;
            this.showDataPopUp = [true, true, null];
            this.tagTctc = null;

            this.dataGetApi5 = [];
            this.dataGetApi8 = [];

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.selectOption1 = function () {
                var option = $('#customerID').select2({ 'width': '400px' });
                var dataOption = [];
                dataOption[0] = {
                    'val': '',
                    'text': '----- เลือกลูกค้า -----',
                }
                for (var i = 0; i < dataGetApi1.length; i++) {
                    dataOption[i + 1] = {
                        'val': dataGetApi1[i].accountId,
                        'text': dataGetApi1[i].accountId + ' - ' + dataGetApi1[i].shortName + ' - ' + dataGetApi1[i].accountName,
                    }
                }
                var i = 0;
                $.each(dataOption, function () {
                    option.append($("<option />").val(dataOption[i].val).text(dataOption[i].text));
                    i++;
                });
            }

            this.clickSearch1 = function () {
                sendDataGet2 = '';
                var d = [];
                d[0] = document.getElementById("orderID").value;
                d[1] = document.getElementById("productName").value;
                d[2] = document.getElementById("specificationID").value;
                d[3] = $("#customerID").val();

                for (var i = 0; i < d.length; i++) {
                    if (d[i] != "") {
                        if (sendDataGet2 != "") {
                            sendDataGet2 += '&';
                        }
                        switch (i) {
                            case 0:
                                sendDataGet2 += "orderID=" + d[i];
                                break;
                            case 1:
                                sendDataGet2 += "productText=" + d[i];
                                break;
                            case 2:
                                sendDataGet2 += "specId=" + d[i];
                                break;
                            case 3:
                                sendDataGet2 += "AccountID=" + d[i];
                                break;
                        }
                    }
                }
                if (sendDataGet2 != '') {
                    document.getElementById("divLoading").style.display = "block";
                    self.getDataApi2();
                } else {
                    $('#modalMess').modal('show');
                }
            }

            this.clickSearch2 = function () {
                document.getElementById("divLoading").style.display = "block";
                sendDataGet3 = null;
                var d = document.getElementById("backDate").value.split('|');
                sendDataGet3 = 'lastDay=' + d[0] + '&notFinished=' + d[1];
                self.getDataApi3();
            }

            this.clickSearch3 = function () {
                document.getElementById("divLoading").style.display = "block";
                sendDataGet9 = [];
                var d = document.getElementsByName("radio3")
                sendDataGet9 = 'dateType=' + d[0].value + '&strtDate=' + d[1].value.toString().replace('/', '%2F').replace('/', '%2F');;
                self.getDataApi10();
            }

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductCost/GetCust'
                }).then(function successCallback(response) {
                    dataGetApi1 = [];
                    dataGetApi1 = response.data;
                    self.selectOption1();
                    document.getElementById("divLoading").style.display = "none";
                    self.inputURL();
                }, function (response) {
                    console.log(response);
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

            this.inputURL = function () {
                var dataPage1 = localStorage.getItem("dataPage1");
                if (dataPage1 != null) {
                    $("#radio1").change();
                    document.getElementById('productName').value = dataPage1;
                    document.getElementById('radio1').checked = true;
                    self.clickSearch1();
                }

                var dataPage2 = localStorage.getItem("dataPage2");
                if (dataPage2 != null) {
                    document.getElementById('orderID').value = dataPage2;
                    self.postDataApi3(dataPage2);
                }
            }

            this.postDataApi3 = function (n) {
                document.getElementById("divLoading").style.display = "block";

                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/OverView_ByLisyOrderAS',
                    data: n,
                }).then(function successCallback(response) {
                    dataGetApi2_3 = [];
                    dataGetApi2_3 = response.data;
                    self.dataTable1();
                    document.getElementById("divLoading").style.display = "none";
                    localStorage.removeItem("dataPage2");
                }, function (response) {
                    console.log(response);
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

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/OverView_Filter?' + sendDataGet2,
                }).then(function successCallback(response) {
                    dataGetApi2_3 = [];
                    dataGetApi2_3 = response.data;
                    self.dataTable1();
                    document.getElementById("divLoading").style.display = "none";
                    localStorage.removeItem("dataPage1");
                }, function (response) {
                    console.log(response);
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

            this.getDataApi3 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/OverView_ByDay?' + sendDataGet3,
                }).then(function successCallback(response) {
                    dataGetApi2_3 = [];
                    dataGetApi2_3 = response.data;
                    self.dataTable1();
                    document.getElementById("divLoading").style.display = "none";
                }, function (response) {
                    console.log(response);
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

            this.getDataApi10 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/OverView_ByDate?' + sendDataGet9,
                }).then(function successCallback(response) {
                    dataGetApi2_3 = [];
                    dataGetApi2_3 = response.data;
                    self.dataTable1();
                    document.getElementById("divLoading").style.display = "none";
                }, function (response) {
                    console.log(response);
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
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataGetApi2_3.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable1(dataGetApi2_3[i], i, 0);
                    col[1] = self.returnDataTable1(dataGetApi2_3[i], i, 1);
                    col[2] = self.returnDataTable1(dataGetApi2_3[i].customer, i, 2);
                    col[3] = dataGetApi2_3[i].productionOrderID;
                    col[4] = dataGetApi2_3[i].productText;
                    col[5] = dataGetApi2_3[i].customer;
                    col[6] = dataGetApi2_3[i].productSpecificationID;
                    col[7] = dataGetApi2_3[i].ax_WO;
                    col[8] = dataGetApi2_3[i].ax_SO;
                    col[9] = self.returnDataTable1(dataGetApi2_3[i], i, 9);
                    col[10] = self.returnDataTable1(dataGetApi2_3[i], i, 10);
                    col[11] = dataGetApi2_3[i].productionOrderStatus;
                    col[12] = dataGetApi2_3[i].strRequestedEnd;
                    col[13] = dataGetApi2_3[i].strLatestEnd;
                    col[14] = returnNumber(dataGetApi2_3[i].planedQty, 7);
                    col[15] = self.returnDataTable1(dataGetApi2_3[i], i, 12);
                    col[16] = dataGetApi2_3[i].sM_ConsumtionMatStatus;
                    col[17] = returnNumber(dataGetApi2_3[i].sM_Fullfill, 7);
                    col[18] = self.returnDataTable1(dataGetApi2_3[i], i, 17); //dataGetApi2_3[i].aS_ConsumtionMatStatus;
                    col[19] = returnNumber(dataGetApi2_3[i].inLine, 7);
                    col[20] = returnNumber(dataGetApi2_3[i].fullfillQty, 7);
                    col[21] = returnNumber(dataGetApi2_3[i].openQty, 7);
                    col[22] = dataGetApi2_3[i].osGroup;
                    col[23] = self.returnDataTable1(dataGetApi2_3[i], i, 19);
                    col[24] = self.returnDataTable1(dataGetApi2_3[i], i, 20);
                    col[25] = self.returnDataTable1(dataGetApi2_3[i], i, 21);
                    col[26] = self.returnDataTable1(dataGetApi2_3[i], i, 22);
                    col[27] = returnNumber(dataGetApi2_3[i].sendToLine, 7);
                    col[28] = dataGetApi2_3[i].ppSendToLine;
                    col[29] = returnNumber(dataGetApi2_3[i]._5000_ConfirmQty, 7);
                    col[30] = returnNumber(dataGetApi2_3[i]._5500_ConfirmQty, 7);
                    col[31] = returnNumber(dataGetApi2_3[i]._7000_ConfirmQty, 7);
                    col[32] = returnNumber(dataGetApi2_3[i]._7100_ConfirmQty, 7);
                    col[33] = returnNumber(dataGetApi2_3[i]._7200_ConfirmQty, 7);
                    col[34] = returnNumber(dataGetApi2_3[i]._8000_ConfirmQty, 7);
                    col[35] = returnNumber(dataGetApi2_3[i]._9000_ConfirmQty, 7);
                    col[36] = returnNumber(dataGetApi2_3[i]._8900_ConfirmQty, 7);
                    col[37] = JSON.stringify(dataGetApi2_3[i]);
                    col[38] = self.returnDataTable1(dataGetApi2_3[i], i, 33);
                    col[39] = dataGetApi2_3[i].sM_ProductionOrderID;
                    col[40] = self.returnDataTable1(dataGetApi2_3[i], i, 37);
                    col[41] = self.returnDataTable1(dataGetApi2_3[i], i, 38);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.postDataApi1 = function () {
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/DUMPDATA_SAP/Update_ProductionOrder_Filter?Filter=' + sendDataPost1,
                }).then(function successCallback(response) {
                    if (sendDataPost1p1) {
                        document.getElementById('orderIDReData').value = "";
                        document.getElementById('orderIDReData').focus();
                    }
                    if (document.getElementById('radio1').checked == true) {
                        self.getDataApi2();
                    } else if (document.getElementById('radio2').checked == true) {
                        self.getDataApi3();
                    } else {
                        self.postDataApi3(document.getElementById('orderID').value);
                    }
                    //document.getElementById("divLoading").style.display = "none";
                    document.getElementById("divModalLoading").style.display = "none";
                }, function (response) {
                    console.log(response);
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
                    document.getElementById("divModalLoading").style.display = "none";
                    document.getElementById("divLoading").style.display = "none";
                })
            }

            this.clickSaveReData = function () {
                if (document.getElementById('orderIDReData').value != "") {
                    sendDataPost1 = null;
                    sendDataPost1p1 = true;
                    sendDataPost1 = 'CID_CONTENT%20eq%20%27' + document.getElementById('orderIDReData').value + '%27%20';
                    document.getElementById("divModalLoading").style.display = "flex";
                    self.postDataApi1();
                }
            }

            this.getDataApi4 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/ProductionCustomer_View_Tag/' + sendDataGet4,
                }).then(function successCallback(response) {
                    dataGetApi4 = [];
                    dataGetApi4 = response.data;
                    self.dataTable2();
                    $('#modalProductionCustomerViewTag').modal('show');
                    document.getElementById("divLoading").style.display = "none";
                }, function (response) {
                    console.log(response);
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

            this.dataTable2 = function () {
                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < dataGetApi4.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable2(dataGetApi4[i], i, 0);
                    col[1] = dataGetApi4[i].customer;
                    col[2] = dataGetApi4[i].prodOrderId;
                    col[3] = dataGetApi4[i].saleOrderId;
                    col[4] = dataGetApi4[i].sapProductDescription;
                    col[5] = dataGetApi4[i].customerSeq;
                    col[6] = dataGetApi4[i].line;
                    col[7] = dataGetApi4[i].shop;
                    col[8] = returnNumber(dataGetApi4[i].lotQty, 7);
                    col[9] = returnNumber(dataGetApi4[i].requestQty, 7);
                    col[10] = returnNumber(dataGetApi4[i].unitPack, 7);
                    col[11] = returnDate(dataGetApi4[i].dueDate, 0);
                    col[12] = JSON.stringify(dataGetApi4[i]);
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw();
            }

            this.clickPrint = function () {
                var data1 = document.getElementsByName('checkBoxTable2');
                sendDataPost2 = [];
                for (var i = 0; i < data1.length; i++) {
                    if (data1[i].checked) {
                        sendDataPost2[sendDataPost2.length] = data1[i].id
                    }
                }
                if (sendDataPost2.length != 0) {
                    self.postDataApi2();
                }
            }

            this.postDataApi2 = function () {
                var data = JSON.stringify(sendDataPost2);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/CustomerPackingTag_NormalPrint/CalSelectPackingTag/'
                }).then(function (response) {
                    window.open('/viewsReport/R_PlanningsPrintTag.html?' + response.data, '_blank');
                    $('#modalProductionCustomerViewTag').modal('hide');
                }, function (response) {
                    console.log(response);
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

            this.clickRePrint = function () {
                var data1 = JSON.stringify(sendDataPost2p1);
                var n = Base64.encode(data1);
                window.open('/Plannings_Forms_/RePrintByOrderID?' + n, '_blank');
                $('#modalProductionCustomerViewTag').modal('hide');
            }

            this.getDataApi5 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/ProductionHeaderDetail?' + sendDataGet5_6_7,
                }).then(function successCallback(response) {
                    checkAPI5_6_7_8[0] = true
                    self.dataGetApi5 = [];
                    self.dataGetApi5 = response.data;
                    self.checkAPI5_6_7_8();
                }, function (response) {
                    console.log(response);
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

            this.getDataApi6 = function () {
                document.getElementById("divModalDetail").style.display = "flex";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/ProductionTaskMaterialConfirm_' + document.getElementById('getData').value + '?' + sendDataGet5_6_7,
                }).then(function successCallback(response) {
                    dataGetApi6 = [];
                    dataGetApi6 = response.data;
                    checkAPI5_6_7_8[1] = true;
                    self.checkDatatable3_4();
                    self.checkAPI5_6_7_8();
                    document.getElementById("divModalDetail").style.display = "none";
                    document.getElementById("divLoading").style.display = "none";
                }, function (response) {
                    console.log(response);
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

            this.getDataApi7 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/ProductionResourceReportingPoints?' + sendDataGet5_6_7,
                }).then(function successCallback(response) {
                    dataGetApi7 = [];
                    dataGetApi7 = response.data;
                    checkAPI5_6_7_8[2] = true;
                    self.datatable5();
                    self.checkAPI5_6_7_8();
                    document.getElementById("divLoading").style.display = "none";
                }, function (response) {
                    console.log(response);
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

            this.getDataApi8 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/ProductionLogOutsourcePOs?orderId=' + sendDataGet8,
                }).then(function successCallback(response) {
                    dataGetApi8 = [];
                    dataGetApi8 = response.data
                    checkAPI5_6_7_8[3] = true;
                    self.newTable6();
                    self.checkAPI5_6_7_8();
                    document.getElementById("divLoading").style.display = "none";
                }, function (response) {
                    console.log(response);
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

            this.checkAPI5_6_7_8 = function () {
                if (checkAPI5_6_7_8[0] && checkAPI5_6_7_8[1] && checkAPI5_6_7_8[2] && checkAPI5_6_7_8[3]) {
                    $('#modalDetail').modal('show');
                    document.getElementById("divLoading").style.display = "none";
                } else {
                    document.getElementById("divLoading").style.display = "block";
                }
            }

            this.checkDatatable3_4 = function () {
                if (document.getElementById('getData').value == "Detail") {
                    self.showDataTable3_4 = true;
                    self.datatable3();
                } else if (document.getElementById('getData').value == "Sum") {
                    self.showDataTable3_4 = false;
                    self.datatable4();
                }
            }

            this.datatable3 = function () {
                table3.clear().draw();
                var dataTable3 = [];
                for (var i = 0; i < dataGetApi6.length; i++) {
                    var col = [];
                    col[0] = dataGetApi6[i].taskID;
                    col[1] = dataGetApi6[i].productionOrderID;
                    col[2] = self.returnDataTable3(dataGetApi6[i], i, 2);
                    col[3] = dataGetApi6[i].operationTypeText;
                    col[4] = dataGetApi6[i].statusText;
                    col[5] = dataGetApi6[i].inputProductID;
                    col[6] = dataGetApi6[i].inputProductText;
                    col[7] = dataGetApi6[i].identifiedStockID;
                    col[8] = returnNumber(dataGetApi6[i].plannedQuantity, 7);
                    col[9] = returnNumber(dataGetApi6[i].totalConfirmedQuantity, 7);
                    col[10] = returnNumber(dataGetApi6[i].openQuantity, 7);
                    dataTable3[i] = col;
                }
                table3.rows.add(dataTable3).draw();
            }

            this.datatable4 = function () {
                table4.clear().draw();
                var dataTable4 = [];
                for (var i = 0; i < dataGetApi6.length; i++) {
                    var col = [];
                    col[0] = dataGetApi6[i].productionOrderID;
                    col[1] = self.returnDataTable4(dataGetApi6[i], i, 1);
                    col[2] = dataGetApi6[i].inputCategory;
                    col[3] = dataGetApi6[i].inputProductID;
                    col[4] = dataGetApi6[i].inputProductText;
                    col[5] = "Total";
                    col[6] = self.returnDataTable4(dataGetApi6[i], i, 6);
                    col[7] = self.returnDataTable4(dataGetApi6[i], i, 7);
                    col[8] = self.returnDataTable4(dataGetApi6[i], i, 8);
                    col[9] = self.returnDataTable4(dataGetApi6[i], i, 9);
                    col[10] = self.returnDataTable4(dataGetApi6[i], i, 10);
                    col[11] = self.returnDataTable4(dataGetApi6[i], i, 11);
                    col[12] = self.returnDataTable4(dataGetApi6[i], i, 12);
                    col[13] = self.returnDataTable4(dataGetApi6[i], i, 13);

                    dataTable4[dataTable4.length] = col;
                    for (var l = 0; l < dataGetApi6[i].detail.length; l++) {
                        col = [];
                        col[0] = dataGetApi6[i].productionOrderID;
                        col[1] = self.returnDataTable4(dataGetApi6[i], i, 1);
                        col[2] = dataGetApi6[i].inputCategory;
                        col[3] = dataGetApi6[i].inputProductID;
                        col[4] = dataGetApi6[i].inputProductText;
                        col[5] = dataGetApi6[i].detail[l].identifiedStockID;
                        col[6] = self.returnDataTable4(dataGetApi6[i].detail[l], i, 6);
                        col[7] = self.returnDataTable4(dataGetApi6[i].detail[l], i, 7);
                        col[8] = self.returnDataTable4(dataGetApi6[i].detail[l], i, 8);
                        col[9] = self.returnDataTable4(dataGetApi6[i].detail[l], i, 9);
                        col[10] = self.returnDataTable4(dataGetApi6[i].detail[l], i, 10);
                        col[11] = self.returnDataTable4(dataGetApi6[i].detail[l], i, 11);
                        col[12] = '';
                        col[13] = '';
                        dataTable4[dataTable4.length] = col;
                    }
                }
                table4.rows.add(dataTable4).draw();

            }

            this.datatable5 = function () {
                table5.clear().draw();
                var dataTable5 = [];
                for (var i = 0; i < dataGetApi7.length; i++) {
                    var col = [];
                    col[0] = dataGetApi7[i].productionOrderID;
                    col[1] = dataGetApi7[i].operationID;
                    col[2] = self.returnDataTable5(dataGetApi7[i], i, 2);
                    col[3] = dataGetApi7[i].resourceID;
                    col[4] = dataGetApi7[i].reportingPointID;
                    col[5] = self.returnDataTable5(dataGetApi7[i], i, 5);
                    col[6] = returnNumber(dataGetApi7[i].actualProcessingTime, 7) + " ss";
                    col[7] = returnNumber(dataGetApi7[i].plannedQuantity, 7);
                    col[8] = returnNumber(dataGetApi7[i].totalConfirmedYield, 7);
                    col[9] = returnNumber(dataGetApi7[i].totalConfirmedScrap, 7);
                    col[10] = returnNumber(dataGetApi7[i].openQuantity, 7);
                    dataTable5[i] = col;
                }
                table5.rows.add(dataTable5).draw();
            }

            this.newTable6 = function () {
                var d1 = {
                    'ax_SO': dataGetApi8[0].ax_SO,
                    'productText': dataGetApi8[0].productText,
                    'productionOrderID': dataGetApi8[0].productionOrderID,
                    'doc': dataGetApi8[0].orderOpen.doc,
                    'openQty': returnNumber(dataGetApi8[0].orderOpen.openQty, 0),
                    'planedQty': returnNumber(dataGetApi8[0].orderOpen.planedQty, 0),
                    'reffKey': dataGetApi8[0].orderOpen.reffKey,
                    'sendToLine': returnNumber(dataGetApi8[0].orderOpen.sendToLine, 0),
                    'status': dataGetApi8[0].orderOpen.status,
                    'strCreateOn': dataGetApi8[0].orderOpen.strCreateOn,
                    'osOpenPO': [],
                }
                for (var i = 0; i < dataGetApi8[0].osOpenPO.length; i++) {
                    var j = 0;
                    var d2 = {
                        'dataLine': []
                    }
                    var d3 = {
                        'status': dataGetApi8[0].osOpenPO[i].status, //status
                        'line': dataGetApi8[0].osOpenPO[i].doc, //doc & line
                        'reffKey': dataGetApi8[0].osOpenPO[i].reffKey, //reffKey
                        'strCreateOn': dataGetApi8[0].osOpenPO[i].strCreateOn, //strCreateOn
                        'page': '', // '' & page
                        'stockStatus': '', // '' & stockStatus
                        'issueStatus': '', // '' & issueStatus
                        'adjustQtyNotConfirm': self.returnPopUPData4(dataGetApi8[0].osOpenPO[i].poQty, i, '7-1'), // poQty & adjustQtyNotConfirm
                        'adjustQty': self.returnPopUPData4(0, i, 8), // '' & adjustQty
                        'beforeWeight': self.returnPopUPData4(0, i, 9), // '' & beforeWeight
                        'stockPD': self.returnPopUPData4(0, i, 10), // '' & stockPD
                        'sendToLine': self.returnPopUPData4(0, i, 11), // '' & sendToLine
                        'noti_NotReleased': self.returnPopUPData4(dataGetApi8[0].osOpenPO[i].openQty, i, '12-1'), // openQty & noti_NotReleased
                        'docLineType': null,
                    }
                    d2.dataLine[j] = d3
                    j++;
                    for (var l = 0; l < dataGetApi8[0].osOpenPO[i].osRecieve.length; l++) {
                        var d4 = {
                            'status': dataGetApi8[0].osOpenPO[i].osRecieve[l].status,//status
                            'line': dataGetApi8[0].osOpenPO[i].osRecieve[l].line, //doc & line
                            'reffKey': dataGetApi8[0].osOpenPO[i].osRecieve[l].reffKey, //reffKey
                            'strCreateOn': dataGetApi8[0].osOpenPO[i].osRecieve[l].strCreateOn, //strCreateOn
                            'page': dataGetApi8[0].osOpenPO[i].osRecieve[l].page, // '' & page
                            'stockStatus': dataGetApi8[0].osOpenPO[i].osRecieve[l].stockStatus, // '' & stockStatus
                            'issueStatus': dataGetApi8[0].osOpenPO[i].osRecieve[l].issueStatus, // '' & issueStatus
                            'adjustQtyNotConfirm': self.returnPopUPData4(dataGetApi8[0].osOpenPO[i].osRecieve[l].adjustQtyNotConfirm, l, '7-2'), // poQty & adjustQtyNotConfirm
                            'adjustQty': self.returnPopUPData4(dataGetApi8[0].osOpenPO[i].osRecieve[l].adjustQty, l, 8), // '' & adjustQty
                            'beforeWeight': self.returnPopUPData4(dataGetApi8[0].osOpenPO[i].osRecieve[l].beforeWeight, l, 9), // '' & beforeWeight
                            'stockPD': self.returnPopUPData4(dataGetApi8[0].osOpenPO[i].osRecieve[l].stockPD, l, 10), // '' & stockPD
                            'sendToLine': self.returnPopUPData4(dataGetApi8[0].osOpenPO[i].osRecieve[l].sendToLine, l, 11), // '' & sendToLine
                            'noti_NotReleased': dataGetApi8[0].osOpenPO[i].osRecieve[l].docLineType == 0 || dataGetApi8[0].osOpenPO[i].osRecieve[l].docLineType == 2 || dataGetApi8[0].osOpenPO[i].osRecieve[l].docLineType == 4 ? self.returnPopUPData4(dataGetApi8[0].osOpenPO[i].osRecieve[l].adjustQtyNotConfirm, l, '7-2') : dataGetApi8[0].osOpenPO[i].osRecieve[l].docLineType == 1 || dataGetApi8[0].osOpenPO[i].osRecieve[l].docLineType == 3 ? self.returnPopUPData4(dataGetApi8[0].osOpenPO[i].osRecieve[l].noti_NotReleased, l, '12-2') : '', // openQty & noti_NotReleased
                            'docLineType': dataGetApi8[0].osOpenPO[i].osRecieve[l].docLineType,
                        }
                        d2.dataLine[j] = d4;
                        j++;
                    }
                    var d5 = {
                        'status': 'Balance',
                        'line': '',
                        'reffKey': '',
                        'strCreateOn': '',
                        'page': '',
                        'stockStatus': '',
                        'issueStatus': '',
                        'adjustQtyNotConfirm': self.returnPopUPData4(_.pluck(d2.dataLine, 'adjustQtyNotConfirm'), 0, 'd5-7'),
                        'adjustQty': '',
                        'beforeWeight': '',
                        'stockPD': '',
                        'sendToLine': '',
                        'noti_NotReleased': self.returnPopUPData4(_.pluck(d2.dataLine, 'noti_NotReleased'), 0, 'd5-12'),
                        'docLineType': null,
                    }

                    d2.dataLine[j] = d5;
                    d1.osOpenPO[i] = d2;
                }
                self.dataGetApi8 = d1;
            }

            this.clickLoadData = function () {
                self.getDataApi9();
            }

            this.getDataApi9 = function () {
                self.showDataPopUp[1] = false;
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrder_WorkingLog/GetWorkingLog/' + self.showDataPopUp[2],
                }).then(function successCallback(response) {
                    self.showDataPopUp[0] = false;
                    dataGetApi9 = [];
                    dataGetApi9 = response.data;
                    self.dataTable6();
                }, function (response) {
                    console.log(response);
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

            this.dataTable6 = function () {
                table6.clear().draw();
                var dataTable6 = [];
                for (var i = 0; i < dataGetApi9.workingLog.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable6(dataGetApi9.workingLog[i], i, 0);
                    col[1] = dataGetApi9.workingLog[i].productionTaskID;
                    col[2] = dataGetApi9.workingLog[i].productionOrderID;
                    col[3] = dataGetApi9.workingLog[i].mainOutputProduct;
                    col[4] = dataGetApi9.workingLog[i].operationID;
                    col[5] = dataGetApi9.workingLog[i].confirmMainResourceID;
                    col[6] = returnNumber(dataGetApi9.workingLog[i].plannedQuantity, 7);
                    col[7] = returnNumber(dataGetApi9.workingLog[i].totalConfirmQty, 7);
                    col[8] = returnNumber(dataGetApi9.workingLog[i].remain, 7);
                    col[9] = JSON.stringify(dataGetApi9.workingLog[i]);
                    dataTable6[i] = col;
                }
                table6.rows.add(dataTable6).draw();
            }

            this.calculateTag = function () {
                self.tagTctc.total = Math.ceil(parseInt(self.tagTctc.qty) / parseInt(self.tagTctc.fill))
            }

            this.clickTagTCTC = function () {
                var j = JSON.stringify(self.tagTctc);
                var n = Base64.encode(j);
                window.open('/viewsReport/R_TagTCTC.html?' + n, '_blank');
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<i class="fas fa-search" style="font-size: 18px;cursor:Pointer;"></i>';
                        break;
                    case 1:
                        r = '<button class="btn btn-primary py-0 px-1 m-1">Image</button>';
                        break;
                    case 2:

                        r += '<button class="btn btn-warning py-0 px-1 m-1">Process</button>';
                        r += '<button class="btn btn-success py-0 px-1 m-1">Cust Tag</button>';
                        r += '<button class="btn btn-info py-0 px-1 m-1">Re Data</button>';

                        break;
                    case 9:
                        if (data.sM_Seq != null) {
                            r = data.sM_Seq.seqName;
                        }
                        break;
                    case 10:
                        if (data.sM_Seq != null) {
                            var data1 = data.sM_Seq.seqName.replace("U-", "U").replace("U -", "U").replace("u-", "U").replace("u -", "U");
                            r = 'ไม่กำหนดรอบ';
                            if (data1.includes("-")) {
                                r = 'มีรอบ';
                            }
                        }
                        break;
                    case 12:
                        r = data.sM_ProductionOrderID;
                        if (data.sM_Seq != null) {
                            r += '<img style="width: 18px;float:right;" src="../../Images/detail.png" title="Caldate Time : ' + data.sM_Seq.caldateTime + '&#013;Estimate End Date : ' + data.sM_Seq.estimateEndDate + '&#013;Seq Name : ' + data.sM_Seq.seqName + '">';
                        }
                        break;
                    case 17:
                        r = data.aS_ConsumtionMatStatus;
                        if (data.aS_MatReadyToSupply != null) {
                            r += ' # <i class="fa-solid fa-circle-check text-success" style="font-size: 18px;float:right;" title="' + data.aS_MatReadyToSupply.remark + '"></i>';
                        }
                        break;
                    case 19:
                        if (data.osOderSum != 0) {
                            r = returnNumber(data.osOderSum, 7);
                            if (data.adjustPoQty != 0) {
                                r += " <span style='background-color:#FFFF00;color:#FF0000'>(-" + returnNumber(data.adjustPoQty, 7) + ")</span>";
                            }
                        }
                        break;
                    case 20:
                        if (data.osOderSum != 0) {
                            r = returnNumber(data.osRemainSum, 7);
                            if (data.adjustPoQty != 0) {
                                r += " <span style='background-color:#FFFF00;color:#FF0000'>(-" + returnNumber(data.adjustPoQty, 7) + ")</span>";
                            }
                            if (data.noti_NotReleased != 0) {
                                r += " <span style='background-color:#FF0000;color:#FFFFFF'>(-" + returnNumber(data.noti_NotReleased, 7) + ")</span>";
                            }
                        }
                        break;
                    case 21:
                        if (data.osOderSum != 0) {
                            r = returnNumber(data.beforeWeight, 7);
                        }
                        break;
                    case 22:
                        if (data.osOderSum != 0) {
                            r = returnNumber(data.stockPD, 7);
                        }
                        break;
                    case 33:
                        if (data.osOderSum != 0) {
                            r = data.osRemainSum
                            if (data.adjustPoQty != 0) {
                                r = data.osRemainSum - data.adjustPoQty;
                            }
                            if (data.noti_NotReleased != 0) {
                                r = data.osRemainSum - data.noti_NotReleased;
                            }
                            r = returnNumber(r, 7);
                        }
                        break;
                    case 37:
                        if (data.sM_Seq != null) {
                            r = data.sM_Seq.caldateTime
                        }
                        break;
                    case 38:
                        if (data.sM_Seq != null) {
                            r = data.sM_Seq.estimateEndDate
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<input type="checkbox" name="checkBoxTable2" class="mt-2" id="' + data.id + '">';
                        break;
                }
                return r;
            }

            this.returnDataTable3 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 2:
                        if (data.mainOrder == true) {
                            r = 'FG';
                        } else if (data.mainOrder == false) {
                            r = 'Semi';
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable4 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 1:
                        if (data.mainOrder == true) {
                            r = 'FG';
                        } else if (data.mainOrder == false) {
                            r = 'Semi';
                        }
                        break;
                    case 6:
                        if (data.supply_Planed != 0) {
                            r = returnNumber(data.supply_Planed, 7);
                        }
                        break;
                    case 7:
                        if (data.supply_Conf != 0) {
                            r = returnNumber(data.supply_Conf, 7);
                        }
                        break;
                    case 8:
                        if (data.supply_Open != 0) {
                            r = returnNumber(data.supply_Open, 7);
                        }
                        break;
                    case 9:
                        if (data.mark_Planed != 0) {
                            r = returnNumber(data.mark_Planed, 7);
                        }
                        break;
                    case 10:
                        if (data.mark_Conf != 0) {
                            r = returnNumber(data.mark_Conf, 7);
                        }
                        break;
                    case 11:
                        if (data.mark_Open != 0) {
                            r = returnNumber(data.mark_Open, 7);
                        }
                        break;
                    case 12:
                        if (data.wH01 != 0) {
                            r = returnNumber(data.wH01, 7);
                        }
                        break;
                    case 13:
                        if (data.wH02 != 0) {
                            r = returnNumber(data.wH02, 7);
                        }
                        break;

                }
                return r;
            }

            this.returnPopUPData4 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case '7-1':
                        if (data != 0) {
                            r = returnNumber(data, 0);
                        }
                        break;
                    case '7-2':
                        if (data != 0) {
                            r = returnNumber(data, 7);
                        }
                        break;
                    case 8:
                        if (data != 0) {
                            r = returnNumber(data, 0);
                        }
                        break;
                    case 9:
                        if (data != 0) {
                            r = returnNumber(data, 0);
                        }
                        break;
                    case 10:
                        if (data != 0) {
                            r = returnNumber(data, 0);
                        }
                        break;
                    case 11:
                        if (data != 0) {
                            r = returnNumber(data, 0);
                        }
                        break;
                    case '12-1':
                        if (data != 0) {
                            r = returnNumber(data, 0);
                        }
                        break;
                    case '12-2':
                        if (data != 0) {
                            r = returnNumber(data, 7);
                        }
                        break;
                    case 'd5-7':
                        var d = [];
                        for (var i = 0; i < data.length; i++) {
                            if (data[i] == '') {
                                d[i] = 0;
                            } else {
                                d[i] = returnNumber(data[i], 2);
                            }
                        }
                        var sum = _.reduce(d, function (memo, num) { return memo + num; }, 0);
                        if (sum != 0) {
                            r = returnNumber(sum, 0);
                        }
                        break;
                    case 'd5-12':
                        var d = [];
                        for (var i = 0; i < data.length; i++) {
                            if (data[i] == '') {
                                d[i] = 0;
                            } else {
                                d[i] = returnNumber(data[i], 2);
                            }
                        }
                        var sum = _.reduce(d, function (memo, num) { return memo + num; }, 0);
                        r = returnNumber(sum, 0);
                        break;
                }
                return r;
            }

            this.returnDataTable5 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 2:
                        if (data.mainOrder == true) {
                            r = 'FG';
                        } else if (data.mainOrder == false) {
                            r = 'Semi';
                        }
                        break;
                    case 5:
                        if (data.resourceFinished == true) {
                            r = 'Finished';
                        }
                        break;

                }
                return r;
            }

            this.returnDataTable6 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button class="btn p-0 o" id="t6btn' + index + '"><img id="t6img' + index + '" src="../../Images/details_open.png" /></button>';
                        break;
                }
                return r;
            }

            $('#radio1').on('change', '', function () {
                var input1 = document.getElementsByName('radio1');
                var input2 = document.getElementsByName('radio2');
                var input3 = document.getElementsByName('radio3');
                for (var i = 0; i < input1.length; i++) {
                    input1[i].value = "";
                    input1[i].disabled = false
                }

                for (var i = 0; i < input2.length; i++) {
                    input2[i].disabled = true
                }

                for (var i = 0; i < input3.length; i++) {
                    input3[i].disabled = true
                }
                $("#customerID").prop('selectedIndex', 0).change();
                document.getElementById("backDate").selectedIndex = "0";
                input3[0].selectedIndex = "0";
                table1.clear().draw();
                setTimeout(function () { $scope.$apply(); }, 10);
            });

            $('#radio2').on('change', '', function () {
                var input1 = document.getElementsByName('radio1');
                var input2 = document.getElementsByName('radio2');
                var input3 = document.getElementsByName('radio3');
                for (var i = 0; i < input1.length; i++) {
                    input1[i].value = "";
                    input1[i].disabled = true;
                }

                for (var i = 0; i < input2.length; i++) {
                    input2[i].disabled = false
                }

                for (var i = 0; i < input3.length; i++) {
                    input3[i].disabled = true
                }
                $("#customerID").prop('selectedIndex', 0).change();
                document.getElementById("backDate").selectedIndex = "0";
                input3[0].selectedIndex = "0";
                table1.clear().draw();
                setTimeout(function () { $scope.$apply(); }, 10);
            });

            $('#radio3').on('change', '', function () {
                var input1 = document.getElementsByName('radio1');
                var input2 = document.getElementsByName('radio2');
                var input3 = document.getElementsByName('radio3');
                for (var i = 0; i < input1.length; i++) {
                    input1[i].value = "";
                    input1[i].disabled = true;
                }

                for (var i = 0; i < input2.length; i++) {
                    input2[i].disabled = true;
                }

                for (var i = 0; i < input3.length; i++) {
                    input3[i].disabled = false;
                }
                $("#customerID").prop('selectedIndex', 0).change();
                document.getElementById("backDate").selectedIndex = "0";
                input3[0].selectedIndex = "0";
                table1.clear().draw();
                setTimeout(function () { $scope.$apply(); }, 10);
            });

            $('#inputFDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#orderID').on('keyup', '', function (e) {
                if (e.keyCode == 13) {
                    self.clickSearch1();
                }
            });

            $('#productName').on('keyup', '', function (e) {
                if (e.keyCode == 13) {
                    self.clickSearch1();
                }
            });

            $('#specificationID').on('keyup', '', function (e) {
                if (e.keyCode == 13) {
                    self.clickSearch1();
                }
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.showDataPopUp = [true, true, null];
                self.showDataPopUp[2] = data[3];
                document.getElementById("divLoading").style.display = "block";
                sendDataGet5_6_7 = null;
                sendDataGet8 = null;
                if (data[7] != '' || data[7] != null) {
                    sendDataGet5_6_7 = 'wo=' + data[7];
                }
                if (data[6] != '' || data[6] != null) {
                    if (sendDataGet5_6_7 != null) {
                        sendDataGet5_6_7 += '&';
                    }
                    sendDataGet5_6_7 += 'specId=' + data[6];
                }
                document.getElementById('getData').selectedIndex = 0;
                sendDataGet8 = data[3];
                checkAPI5_6_7_8 = [false, false, false, false];
                self.getDataApi5();
                self.getDataApi6();
                self.getDataApi7();
                self.getDataApi8();

            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button.btn-primary', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var n = JSON.parse(data[37]);
                window.open('/QualityAssurance_Forms_/InspectionImage?' + n.productID.toString(), '_blank');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(3) button.btn-warning', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var n = {
                    'type': 3,
                    'data': [data[3]],
                }
                n = JSON.stringify(n);
                n = Base64.encode(n);
                window.open('/viewsReport/R_IssueStock.html?' + n, '_blank');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(3) button.btn-success', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                sendDataGet4 = null;
                sendDataGet4 = data[3];
                sendDataPost2p1 = null;
                var data1 = JSON.parse(data[37])

                sendDataPost2p1 = {
                    'WO': data[3],
                    'cust': data[5],
                    'partName': data[4],
                    'partNo': data1.productID,
                    'productDetail': data1.productDetail,
                }

                var data2 = {
                    cust: data1.customer,
                    pn: data1.productText,
                    qty: data1.planedQty,
                    oid: data1.productionOrderID,
                    fill: 10,
                    total: Math.ceil(data1.planedQty / 10)
                }
                self.tagTctc = data2;

                document.getElementById("divLoading").style.display = "block";
                self.getDataApi4();

            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(3) button.btn-info', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                sendDataPost1 = null;
                sendDataPost1p1 = false;
                sendDataPost1 = 'CID_CONTENT%20eq%20%27' + data[3] + '%27%20or%20';
                if (data[14] != null) {
                    sendDataPost1 += 'CID_CONTENT%20eq%20%27' + data[39] + '%27%20';
                }
                document.getElementById("divLoading").style.display = "block";
                self.postDataApi1();
            });

            $('#table4 thead').on('click', 'tr:nth-of-type(3) button', function () {
                if (typeDetail) {
                    typeDetail = false;
                } else {
                    typeDetail = true
                }
                self.datatable4();
            });

            $('#table1_wrapper .dataTable thead tr:nth-of-type(2) th').on('click', 'button', function () {
                if (hideShowColumn) {
                    hideShowColumn = false
                    $(this)[0].innerHTML = "แสดง";
                    table1.column(2).visible(false);
                    table1.fixedColumns().left(8)
                    $('#table1_wrapper .dataTable thead tr:nth-of-type(2) th').each(function (i) {
                        var r = _.contains([2, 3, 4, 5, 6, 7], i);
                        switch (i) {
                            case 2:
                                $(this)[0].style.left = '97.0468px'
                                break;
                            case 3:
                                $(this)[0].style.left = '174.094px'
                                break;
                            case 4:
                                $(this)[0].style.left = '396.235px'
                                break;
                            case 5:
                                $(this)[0].style.left = '473.282px'
                                break;
                            case 6:
                                $(this)[0].style.left = '595.36px'
                                break;
                            case 7:
                                $(this)[0].style.left = '697.422px'
                                break;
                        }
                    })
                } else {
                    hideShowColumn = true
                    $(this)[0].innerHTML = "ซ่อน";
                    table1.column(2).visible(true);
                    table1.fixedColumns().left(9)
                    $('#table1_wrapper .dataTable thead tr:nth-of-type(2) th').each(function (i) {
                        var r = _.contains([2, 3, 4, 5, 6, 7, 8], i);
                        switch (i) {
                            case 2:
                                $(this)[0].style.left = '97.0468px'
                                break;
                            case 3:
                                $(this)[0].style.left = '318.172px'
                                break;
                            case 4:
                                $(this)[0].style.left = '395.219px'
                                break;
                            case 5:
                                $(this)[0].style.left = '617.36px'
                                break;
                            case 6:
                                $(this)[0].style.left = '694.407px'
                                break;
                            case 7:
                                $(this)[0].style.left = '816.469px'
                                break;
                            case 8:
                                $(this)[0].style.left = '918.531px'
                                break;
                        }
                    })
                }
            });

            $('#orderIDReData').on('keyup', '', function (e) {
                if (e.keyCode == 13) {
                    document.getElementById('orderIDReData').blur();
                    self.clickSaveReData();
                }
            });

            $('#getData').on('change', '', function () {
                self.getDataApi6();
                setTimeout(function () { $scope.$apply(); }, 10);
            });

            $('#table6 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var tr = $(this).closest('tr');
                var row = table6.row(tr);
                var index = row.index();
                var data = row.data();
                var d = document.getElementById('t6btn' + index).classList
                if (d[2] == "o") {
                    document.getElementById('t6btn' + index).classList.remove('o');
                    document.getElementById('t6btn' + index).classList.add('c');
                    document.getElementById('t6img' + index).src = "../../Images/details_close.png";
                    row.child(formatTable6(data[9]), ['bg-lightgrey']).show();

                } else {
                    document.getElementById('t6btn' + index).classList.remove('c');
                    document.getElementById('t6btn' + index).classList.add('o');
                    document.getElementById('t6img' + index).src = "../../Images/details_open.png";
                    row.child.hide();
                }
            });

            function formatTable6(d) {
                var data = JSON.parse(d);
                var max = _.max([data.planLog_Finished.length, data.planLog_InProcess.length]);

                var r = '<div class="row mt-3 mb-3 ml-1 mr-1" >' +
                    '<div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">' +
                    '<table class="table mb-0">' +
                    '<thead>' +
                    '<tr>' +
                    '<th class="bg-primary text-dark">Name</th>' +
                    '<th class="bg-primary text-dark">Logs</th>' +
                    '<th class="bg-primary text-dark">Start Date Time</th>' +
                    '<th class="bg-primary text-dark">End Date Time</th>' +
                    '<th class="bg-primary text-dark">Total Time</th>' +
                    '<th class="bg-primary text-dark">Reason</th>' +
                    '</tr>' +
                    '</thead>' +
                    '<tbody>';
                for (var i = 0; i < data.workingLog.length; i++) {
                    r += '<tr>' +
                        '<td >' + data.workingLog[i].employeeName + '</td>' +
                        '<td>' + data.workingLog[i].logs + '</td>' +
                        '<td>' + returnDate(data.workingLog[i].startDateTime, 4) + '</td>' +
                        '<td>' + returnDate(data.workingLog[i].endDateTime, 4) + '</td>' +
                        '<td>' + data.workingLog[i].totalTimeText + '</td>' +
                        '<td>' + data.workingLog[i].cancelReason + '</td>' +
                        '</tr>';
                }
                r += '</tbody>' +
                    '</table>' +
                    '</div>';
                if (max != 0) {
                    r += '<div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1">' +
                        '<table class="table mb-0">' +
                        '<thead>' +
                        '<tr class="bg-success">' +
                        '<th>In Process</th>' +
                        '<th>Finished</th>' +
                        '</tr>' +
                        '</thead>' +
                        '<tbody>';
                    for (var i = 0; i < max; i++) {
                        r += '<tr>';
                        if (data.planLog_InProcess.length > i) {
                            r += '<td>' + data.planLog_InProcess[i].machineID + '</td>';
                        } else {
                            r += '<td></td>';
                        }
                        if (data.planLog_Finished.length > i) {
                            r += '<td>' + data.planLog_Finished[i].machineID + '</td>';
                        } else {
                            r += '<td></td>';
                        }
                        r += '</tr>';
                    }
                    r += '</tbody>' +
                        '</table>' +
                        '</div>';
                }
                r += '</div>';

                return r
            }

            self.getDataApi1();

        }]);