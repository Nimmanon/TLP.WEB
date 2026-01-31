//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {

            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var dataApi1 = [];
            var sendData1 = ["", ""];//A
            var sendDataTab = 0;
            var sendDataTab1 = [true, null, null];//B id, sp-tr-fa,for-tr-fa
            var dataApi2_3 = [];
            var dataApi3 = [];
            var dataApi4 = [];
            var dataApi5 = [];
            var dataApi6 = [];
            var onePass1 = false;
            var onePass2 = false;
            var noePassTab2 = true;
            var noePassTab3 = true;
            var noePassTab4 = true;
            var noePassTab5 = true;
            let controller1 = new AbortController();
            let signal1 = controller1.signal;
            let timeloop1;
            let controller2;
            let signal2;
            let timeloop2;
            let controller3;
            let signal3;
            let timeloop3;
            let controller4;
            let signal4;
            let timeloop4;
            var table2;
            var checkbox2 = false;
            var array = [];

            this.searchTable1 = function () {
                $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([2], i);
                    if (r) {
                        switch (i) {
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:150px" />');
                        }
                        table1.column(i).search("").draw();
                        $('input.search', this).on('keyup change clear', function () {
                            if (table1.column(i).search() !== this.value) {
                                table1
                                    .column(i)
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    }
                });
            }

            this.searchTable3 = function () {
                $('#table3 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([0, 1, 4, 5], i);
                    if (r) {
                        switch (i) {
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:150px" />');
                        }
                        table3.column(i).search("").draw();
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
            }

            this.searchTable4 = function () {
                $('#table4 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([0, 1, 2, 3, 4, 7, 8], i);
                    if (r) {
                        switch (i) {
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:150px" />');
                        }
                        table4.column(i).search("").draw();
                        $('input.search', this).on('keyup change clear', function () {
                            if (table4.column(i).search() !== this.value) {
                                table4
                                    .column(i)
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    }
                });
            }

            this.searchTable5 = function () {
                $('#table5 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([0, 1, 2, 3, 7, 8, 9, 10], i);
                    if (r) {
                        switch (i) {
                            case 0:
                                $(this).html('<div class="icheck-primary my-0"><input type="checkbox" style="width:0px" id="checkbox2"><label for="checkbox2">Data</label></div>');
                                break;
                            case 1: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:70px" />'); break;
                            case 3: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:100px" />'); break;
                            case 9: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:80px" />'); break;
                            case 10: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:50px" />'); break;
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:150px" />');
                        }
                        if (i == 0) {
                            $.fn.dataTable.ext.search = [];
                            $('#checkbox2', this).on('change', function () {
                                checkbox2 = this.checked;
                                $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                    if (settings.sTableId === 'table5') {
                                        var data1 = data[16];
                                        if (data1 !== undefined) {
                                            var jsonText = JSON.parse(data1)
                                            if (checkbox2) {
                                                if (jsonText.confirmDetail.length != 0) {
                                                    return true;
                                                } else {
                                                    return false;
                                                }
                                            } else {
                                                return true;
                                            }
                                        }
                                    } else {
                                        return true;
                                    }
                                });
                                table5.draw();
                            });
                        } else {
                            table5.column(i).search("").draw();
                            $('input.search', this).on('keyup change clear', function () {
                                if (table5.column(i).search() !== this.value) {
                                    table5
                                        .column(i)
                                        .search(this.value)
                                        .draw();
                                }
                            });
                        }
                    }
                });
            }

            this.searchTable6 = function () {
                $('#table6 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([0, 1, 2, 5, 6], i);
                    if (r) {
                        switch (i) {
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:150px" />');
                        }
                        table6.column(i).search("").draw();
                        $('input.search', this).on('keyup change clear', function () {
                            if (table6.column(i).search() !== this.value) {
                                table6
                                    .column(i)
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    }
                });
            }

            var table1 = $("#table1").DataTable({
                'columnDefs': [
                    { 'targets': [11], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            self.searchTable1();

            var table3 = $("#table3").DataTable({
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table4 = $("#table4").DataTable({
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table5 = $("#table5").DataTable({
                'columnDefs': [
                    { 'targets': [16], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table6 = $("#table6").DataTable({
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.showData1 = true;
            this.showNameID = "";

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataApi1 = function () {
                fetch(linkAPI() + '/apiTLP/BalanceRM_View/BalanceMatHeader', {
                    method: 'get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal1,
                }).then((response) => response.json())
                    .then((data) => {
                        dataApi1 = [];
                        dataApi1 = data;
                        self.dataTable1();
                        timeloop1 = setTimeout(function () {
                            self.getDataApi1();
                        }, 60 * 1000);
                        document.getElementById("divLoading").style.display = "none";
                    }).catch(function (err) {
                        console.log(err);
                        document.getElementById("divLoading").style.display = "none";
                    });
            }

            this.dataTable1 = function () {
                var info1 = table1.page.info();
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataApi1.length; i++) {
                    var col = [];
                    col[0] = self.returnFormatTable1(dataApi1[i], i, 0);
                    col[1] = dataApi1[i].id;
                    col[2] = dataApi1[i].name;
                    col[3] = returnDate(dataApi1[i].createDate, 4);
                    col[4] = returnDate(dataApi1[i].lastChangeDate, 4);
                    col[5] = self.returnFormatTable1(dataApi1[i].dumpForecast, i, 1);
                    col[6] = self.returnFormatTable1(dataApi1[i].dumpSupply, i, 1);
                    col[7] = self.returnFormatTable1(dataApi1[i].dumpPurchaseMonitor, i, 1);
                    col[8] = self.returnFormatTable1(dataApi1[i].dumpStockOnhand, i, 1);
                    col[9] = self.returnFormatTable1(dataApi1[i].dumpQuantityConversions, i, 1);
                    col[10] = dataApi1[i].balanceForecast;
                    col[11] = JSON.stringify(dataApi1[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw(false);
                var info2 = table1.page.info();
                if (info1.page > (info2.pages - 1)) {
                    table1.page(info2.pages - 1).draw(false);
                } else {
                    table1.page(info1.page).draw(false);
                }
            }

            this.clickBack = function () {
                sendDataTab--;
                if (sendDataTab <= 0) {
                    sendDataTab = 1;
                    $('#modalMessage').modal('show');
                } else {
                    self.nextBackTab();
                }
            }

            this.clickNext = function () {
                sendDataTab++;
                if (sendDataTab >= 6) {
                    sendDataTab = 5;
                    $('#modalMessage').modal('show');
                } else {
                    self.nextBackTab();
                }
            }

            this.nextBackTab = function () {
                var li1 = document.getElementsByName('li1')
                var div1 = document.getElementsByName('div1')
                for (var i = 0; i < li1.length; i++) {
                    li1[i].classList.remove('active');
                    div1[i].classList.remove('show');
                    div1[i].classList.remove('active');
                }
                li1[sendDataTab - 1].classList.add('active');
                div1[sendDataTab - 1].classList.add('show');
                div1[sendDataTab - 1].classList.add('active');

                switch (sendDataTab) {
                    case 1:
                        //self.tab1getData();
                        break;
                    case 2:
                        if (noePassTab2) {
                            noePassTab2 = false;
                            document.getElementById("divLoadingTab2").style.display = "block";
                            table3.clear().draw();
                            self.getDataApi4();
                        }
                        break;
                    case 3:
                        if (noePassTab3) {
                            noePassTab3 = false;
                            document.getElementById("divLoadingTab3").style.display = "block";
                            table4.clear().draw();
                            self.getDataApi5();
                        }
                        break;
                    case 4:
                        clearTimeout(timeloop4);
                        if (table5.data().length == 0) {
                            if (noePassTab4) {
                                noePassTab4 = false;
                                controller3 = new AbortController();
                                signal3 = controller3.signal;
                                document.getElementById("divLoadingTab4").style.display = "block";
                                self.getDataApi6();
                            }
                        } else {
                            timeloop3 = setTimeout(function () {
                                self.getDataApi6();
                            }, 60 * 1000);
                        }
                        break;
                    case 5:
                        clearTimeout(timeloop3);
                        if (table6.data().length == 0) {
                            if (noePassTab5) {
                                noePassTab5 = false;
                                controller4 = new AbortController();
                                signal4 = controller4.signal;
                                document.getElementById("divLoadingTab5").style.display = "block";
                                self.getDataApi7();
                            }
                        } else {
                            timeloop4 = setTimeout(function () {
                                self.getDataApi7();
                            }, 60 * 1000);
                        }
                        break;
                }
                setTimeout(function () {
                    $scope.$apply();
                }, 100);
            }

            this.tab1getData = function () {
                controller2 = new AbortController();
                signal2 = controller2.signal;
                document.getElementById("divLoadingTab1").style.display = "block";
                if (sendDataTab1[1]) {
                    self.getDataApi2();
                } else {
                    self.getDataApi3();
                }
            }

            this.getDataApi2 = function () {
                fetch(linkAPI() + '/apiTLP/BalanceRM_View/BalanceMatSplitProductType_V2?HeaderId=' + sendDataTab1[0] + '&BalanceForecast=' + sendDataTab1[2], {
                    method: 'get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal2,
                }).then((response) => response.json())
                    .then((data) => {
                        if (typeof data === 'object') {
                            dataApi2_3 = [];
                            dataApi2_3 = data;
                            self.getDataTable2();
                            timeloop2 = setTimeout(function () {
                                self.getDataApi2();
                            }, 60 * 1000);
                            document.getElementById("divLoadingTab1").style.display = "none";
                        } else {
                            self.getDataApi2();
                        }
                    }).catch(function (err) {
                        console.log(err);
                        if (err === "DOMException: The user aborted a request.") {
                            document.getElementById("divLoadingTab1").style.display = "none";
                        }
                    });
            }

            this.getDataApi3 = function () {
                fetch(linkAPI() + '/apiTLP/BalanceRM_View/BalanceMatSumProductType_V2?HeaderId=' + sendDataTab1[0] + '&BalanceForecast=' + sendDataTab1[2], {
                    method: 'get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal2,
                }).then((response) => response.json())
                    .then((data) => {
                        if (typeof data === 'object') {
                        dataApi2_3 = [];
                        dataApi2_3 = data;
                        self.getDataTable2();
                        timeloop2 = setTimeout(function () {
                            self.getDataApi3();
                        }, 60 * 1000);
                            document.getElementById("divLoadingTab1").style.display = "none";
                        } else {
                            self.getDataApi2();
                        }
                    }).catch(function (err) {
                        console.log(err);
                        if (err === "DOMException: The user aborted a request.") {
                            document.getElementById("divLoadingTab1").style.display = "none";
                        }
                    });
            }

            this.getDataTable2 = function () {
                var data1 = {
                    columns: [],
                    data: [],
                    change: [],
                }

                var data2 = ["Product ID", "Product Name", "Unit Name", "PC", "PD"];
                for (var i = 0; i < dataApi2_3.length; i++) {
                    var data3 = _.pluck(dataApi2_3[i].listBalanceMatDetail, 'balanceName');
                    data2 = _.union(data2, data3);
                }

                data2 = _.union(data2, ["Forecast", "PO Remain", "PO Balance", "Packing", "Minimum", "Lead Time", "#"]);

                for (var i = 0; i < dataApi2_3.length; i++) {
                    var data3 = [];
                    for (var l = 0; l < data2.length; l++) {
                        if (l == 0) {
                            data1.change[l] = false;
                        }

                        data3[l] = self.returnFormatTable2(dataApi2_3[i], "", data2[l])
                    }
                    data1.data[i] = data3;
                }

                for (var l = 0; l < data2.length; l++) {
                    if (l < 5) {
                        data1.columns[l] = { "title": data2[l], };
                    } else {
                        data1.columns[l] = { "title": '<div style="-webkit-transform: rotate(-90deg);-moz-transform: rotate(-90deg);-ms-transform: rotate(-90deg);-o-transform: rotate(-90deg);transform: rotate(-90deg);">' + data2[l] + '</div>', };
                    }
                }

                if (!onePass2) {
                    var index1 = data1.columns.length - 1;
                    table2 = $("#table2").DataTable({
                        'columnDefs': [
                            { 'targets': [0], 'width': "160", },
                            { 'targets': [1], 'width': "300", },
                            { 'targets': [2], 'width': "100", },
                            { 'targets': [index1 - 3], 'width': "100", },
                            { 'targets': [index1 - 2], 'width': "100", },
                            { 'targets': [index1 - 1], 'width': "100", },
                            { 'targets': [index1], "visible": false },
                        ],
                        "createdRow": function (row, data) {
                            for (var i = 5; i < data.length; i++) {
                                if (returnNumber(data[i], 3) < 0) {
                                    $('td', row).eq(i).addClass("bg2");
                                } else {
                                    $('td', row).eq(i).addClass("bg3");
                                }
                            }
                            $('td', row).eq(0).css("text-decoration", "underline");
                            $('td', row).eq(0).css("color", "#007bff");
                            $('td', row).eq(3).addClass("bg1");
                            $('td', row).eq(4).addClass("bg1");
                        },
                        "fixedColumns": {
                            "left": 3,
                            "right": 3,
                        },
                        "orderCellsTop": true,
                        "columns": data1.columns,
                        "data": data1.data,
                        "ordering": false,
                        "autoWidth": false,
                        "pageLength": 25,
                        "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
                    });

                    $('#table2 thead tr').clone(true).addClass('filters').appendTo('#table2 thead');

                    $('#table2 thead tr:nth-of-type(2) th').each(function (i) {
                        var r = _.contains([2, 3, 4], i);
                        $(this).html('');
                        if (!r) {
                            switch (i) {
                                case 0:
                                    $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: 150px;" />');
                                    break;
                                case 1:
                                    $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: 150px;" />');
                                    break;
                                case (data2.length - 7):
                                    $(this).html('<div class="icheck-primary my-0"><input type="checkbox" name="table2checkbox" style="width:0px" id="table2checkbox' + i + '"><label for="table2checkbox' + i + '">แสดงค่า 0</label></div>');
                                    break;
                                case (data2.length - 6):
                                    $(this).html('<div class="icheck-primary my-0"><input type="checkbox" name="table2checkbox" style="width:0px" id="table2checkbox' + i + '"><label for="table2checkbox' + i + '">แสดงค่า 0</label></div>');
                                    break;
                                case (data2.length - 4):
                                    $(this).html('<div class="icheck-primary my-0"><input type="checkbox" name="table2checkbox" style="width:0px" id="table2checkbox' + i + '"><label for="table2checkbox' + i + '">แสดงค่า 0</label></div>');
                                    break;
                                case (data2.length - 3):
                                    $(this).html('<div class="icheck-primary my-0"><input type="checkbox" name="table2checkbox" style="width:0px" id="table2checkbox' + i + '"><label for="table2checkbox' + i + '">แสดงค่า 0</label></div>');
                                    break;
                                case (data2.length - 2):
                                    $(this).html('<div class="icheck-primary my-0"><input type="checkbox" name="table2checkbox" style="width:0px" id="table2checkbox' + i + '"><label for="table2checkbox' + i + '">แสดงค่า 0</label></div>');
                                    break;
                                default:
                                    $(this).html('<div class="icheck-primary my-0"><input type="checkbox" name="table2checkbox" style="width:0px" id="table2checkbox' + i + '"><label for="table2checkbox' + i + '">แสดงค่าติดลบ</label></div>');
                            }

                            if (i == 0 || i == 1) {
                                $('input.search', this).on('keyup change clear', function () {
                                    if (table2.column(i).search() !== this.value) {
                                        table2
                                            .column(i)
                                            .search(this.value)
                                            .draw();
                                    }
                                });
                            } else if (i == (data2.length - 7) || i == (data2.length - 6) || i == (data2.length - 4) || i == (data2.length - 3) || i == (data2.length - 2)) {
                                $('#table2checkbox' + i, this).on('change', function () {
                                    data1.change[i] = this.checked;
                                    $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                        if (settings.sTableId === 'table2') {
                                            var data2 = data[i];
                                            if (data2 !== undefined) {
                                                //var jsonText = JSON.parse(data1)
                                                var jsonText = data2
                                                if (data1.change[i]) {
                                                    if (jsonText == "-") {
                                                        return true;
                                                    } else {
                                                        return false;
                                                    }
                                                } else {
                                                    return true;
                                                }
                                            }
                                        } else {
                                            return true;
                                        }
                                    });
                                    table2.draw();
                                });
                            } else {
                                $('#table2checkbox' + i, this).on('change', function () {
                                    data1.change[i] = this.checked;
                                    $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                        if (settings.sTableId === 'table2') {
                                            var data2 = data[i];
                                            if (data2 !== undefined) {
                                                //var jsonText = JSON.parse(data1)
                                                var jsonText = self.returnFormatTable2(data2, '', 0)
                                                if (data1.change[i]) {
                                                    if (jsonText < 0) {
                                                        return true;
                                                    } else {
                                                        return false;
                                                    }
                                                } else {
                                                    return true;
                                                }
                                            }
                                        } else {
                                            return true;
                                        }
                                    });
                                    table2.draw();
                                });
                            }
                        }
                    });

                    for (var l = 0; l < (data2.length - 1); l++) {
                        switch (l) {
                            case 0:
                                $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#ffffff"
                                $('#table2 thead tr')[0].childNodes[l].style.position = "sticky"
                                $('#table2 thead tr')[0].childNodes[l].style.zIndex = "40"
                                $('#table2 thead tr')[1].childNodes[l].style.zIndex = "40"
                                break;
                            case 1:
                                $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#ffffff"
                                $('#table2 thead tr')[0].childNodes[l].style.position = "sticky"
                                $('#table2 thead tr')[0].childNodes[l].style.zIndex = "40"
                                $('#table2 thead tr')[1].childNodes[l].style.zIndex = "40"
                                break;
                            case 2:
                                $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#ffffff"
                                $('#table2 thead tr')[0].childNodes[l].style.position = "sticky"
                                $('#table2 thead tr')[0].childNodes[l].style.zIndex = "40"
                                $('#table2 thead tr')[1].childNodes[l].style.zIndex = "40"
                                break;
                            case 3:
                                $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#ddebf6"
                                break;
                            case 4:
                                $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#ddebf6"
                                break;
                            case 5:
                                $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#e7d9f2"
                                break;
                            case data2.length - 7:
                                $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#fff2cd"
                                break;
                            case data2.length - 6:
                                $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#fff2cd"
                                var div = $('#table2 thead tr')[0].childNodes[l];
                                $(div)[0].childNodes[0].style.backgroundColor = "#dc3545"
                                $(div)[0].childNodes[0].style.color = "#ffffff"
                                break;
                            case data2.length - 5:
                                $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#fff2cd"
                                var div = $('#table2 thead tr')[0].childNodes[l];
                                $(div)[0].childNodes[0].style.backgroundColor = "#dc3545"
                                $(div)[0].childNodes[0].style.color = "#ffffff"
                                break;
                            case data2.length - 4:
                                $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#ddebf6"
                                break;
                            case data2.length - 3:
                                $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#ddebf6"
                                break;
                            case data2.length - 2:
                                $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#ddebf6"
                                break;
                            default:
                                var data4 = data2[l].split('-');
                                if (data4[1] == "XXX") {
                                    $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#85FFED"
                                } else {
                                    $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#f6f0fa"
                                }
                        }
                    }

                    $('#table2 tbody').on('click', 'tr td:nth-of-type(1) strong', function () {
                        var index = table2.row($(this).parents('tr')).index();
                        var data1 = table2.row(index).data();
                        var text1 = data1[0].replace("<strong style='cursor:pointer'>", "").replace("</strong>", "")
                        var data2 = {
                            "api": sendDataTab1[1], //trun Split,false Sum
                            "HeaderId": sendDataTab1[0],
                            "ProductId": text1,
                            "ProductName": data1[1],
                            "UnitId": data1[data1.length - 1],
                        }

                        var jsomData = JSON.stringify(data2)
                        var base64Data = Base64.encode(jsomData);

                        window.open('/Purchase_Forms_/BalanceMaterialDetail?' + base64Data, '_blank');
                    });
                    onePass2 = true
                } else {
                    for (var i = 0; i < dataApi2_3.length; i++) {
                        var data3 = [];
                        for (var l = 0; l < data2.length; l++) {
                            data3[l] = self.returnFormatTable2(dataApi2_3[i], "", data2[l]);
                        }
                        $('#table2').dataTable().fnUpdate(data3, i, undefined, false);

                        table2.rows(i).every(function (rowIdx, tableLoop, rowLoop) {
                            var rowNode = this.node();
                            var d = this.data();
                            for (var l = 0; l < (d.length - 1); l++) {
                                if (l > 4) {
                                    $(rowNode).closest('tr')[0].childNodes[l].className = ""
                                    if (returnNumber(d[l], 3) < 0) {
                                        $(rowNode).closest('tr')[0].childNodes[l].classList.add("bg2");
                                    } else {
                                        $(rowNode).closest('tr')[0].childNodes[l].classList.add("bg3");
                                    }
                                }
                            }
                        });
                    }
                    table2.draw(false);
                }
                document.getElementById('timeUP2').value = returnDate(new Date(), 4);
            }

            this.getDataApi4 = function () {
                fetch(linkAPI() + '/apiTLP/BalanceRM_View/BalanceMat_Forecast?HeaderId=' + sendDataTab1[0], {
                    method: 'get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                }).then((response) => response.json())
                    .then((data) => {
                        dataApi3 = [];
                        dataApi3 = data;
                        self.dataTable3();
                        document.getElementById("divLoadingTab2").style.display = "none";
                    }).catch(function (err) {
                        console.log(err);
                        document.getElementById("divLoadingTab2").style.display = "none";
                    });
            }

            this.dataTable3 = function () {
                var info1 = table3.page.info();
                table3.clear().draw();
                var dataTable3 = [];
                for (var i = 0; i < dataApi3.length; i++) {
                    var col = [];
                    col[0] = dataApi3[i].productId;
                    col[1] = dataApi3[i].productName;
                    col[2] = returnDate(dataApi3[i].planDate, 4);
                    col[3] = returnDate(dataApi3[i].estDate, 4);
                    col[4] = dataApi3[i].periodWeek;
                    col[5] = dataApi3[i].unitId;
                    col[6] = self.returnFormatTable3(dataApi3[i].unConfirmQuantity, '', 0);
                    dataTable3[i] = col;
                }
                table3.rows.add(dataTable3).draw(false);
                var info2 = table3.page.info();
                if (info1.page > (info2.pages - 1)) {
                    table3.page(info2.pages - 1).draw(false);
                } else {
                    table3.page(info1.page).draw(false);
                }
            }

            this.getDataApi5 = function () {
                fetch(linkAPI() + '/apiTLP/BalanceRM_View/BalanceMat_Supply?HeaderId=' + sendDataTab1[0], {
                    method: 'get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                }).then((response) => response.json())
                    .then((data) => {
                        dataApi4 = [];
                        dataApi4 = data;
                        self.dataTable4();
                        document.getElementById("divLoadingTab3").style.display = "none";
                    }).catch(function (err) {
                        console.log(err);
                        document.getElementById("divLoadingTab3").style.display = "none";
                    });
            }

            this.dataTable4 = function () {
                var info1 = table4.page.info();
                table4.clear().draw();
                var dataTable4 = [];
                for (var i = 0; i < dataApi4.length; i++) {
                    var col = [];
                    col[0] = dataApi4[i].productionOrderId;
                    col[1] = dataApi4[i].custId;
                    col[2] = dataApi4[i].reffKey;
                    col[3] = dataApi4[i].productId;
                    col[4] = dataApi4[i].productName;
                    col[5] = returnDate(dataApi4[i].latestEnd, 4);
                    col[6] = returnDate(dataApi4[i].estDate, 4);
                    col[7] = dataApi4[i].periodWeek;
                    col[8] = dataApi4[i].unitId;
                    col[9] = self.returnFormatTable4(dataApi4[i].plannedQuantity, '', 0);
                    col[10] = self.returnFormatTable4(dataApi4[i].fulfilledQuantity, '', 0);
                    col[11] = self.returnFormatTable4(dataApi4[i].openQuantity, '', 0);
                    dataTable4[i] = col;
                }
                table4.rows.add(dataTable4).draw(false);
                var info2 = table4.page.info();
                if (info1.page > (info2.pages - 1)) {
                    table4.page(info2.pages - 1).draw(false);
                } else {
                    table4.page(info1.page).draw(false);
                }
            }

            this.getDataApi6 = function () {
                fetch(linkAPI() + '/apiTLP/BalanceRM_View/BalanceMat_PurchaseOrderConfirm?HeaderId=' + sendDataTab1[0], {
                    method: 'get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal3,
                }).then((response) => response.json())
                    .then((data) => {
                        dataApi5 = [];
                        dataApi5 = data;
                        document.getElementById('timeUP3').value = returnDate(new Date(), 4);
                        self.dataTable5();
                        if (sendDataTab == 4) {
                            timeloop3 = setTimeout(function () {
                                self.getDataApi6();
                            }, 60 * 1000);
                        }
                        document.getElementById("divLoadingTab4").style.display = "none";
                    }).catch(function (err) {
                        console.log(err);
                        document.getElementById("divLoadingTab4").style.display = "none";
                    });
            }

            this.dataTable5 = function () {
                var info1 = table5.page.info();
                table5.clear().draw();
                var dataTable5 = [];
                for (var i = 0; i < dataApi5.length; i++) {
                    var col = [];
                    col[0] = self.returnFormatTable5(dataApi5[i], i, 0);
                    col[1] = dataApi5[i].supplierId;
                    col[2] = dataApi5[i].supplierName;
                    col[3] = dataApi5[i].purchaseOrderId;
                    col[4] = dataApi5[i].purchaseorderItemId;
                    col[5] = returnDate(dataApi5[i].purchaseOrderCreateDate, 4);
                    col[6] = returnDate(dataApi5[i].deliveryDate, 4);
                    col[7] = dataApi5[i].productId;
                    col[8] = dataApi5[i].productName;
                    col[9] = dataApi5[i].periodWeek;
                    col[10] = dataApi5[i].unitId;
                    col[11] = self.returnFormatTable5(dataApi5[i].orderedQuantity, i, 1);
                    col[12] = self.returnFormatTable5(dataApi5[i].deliveredQuantity, i, 1);
                    col[13] = self.returnFormatTable5(dataApi5[i].remainQuantity, i, 1);
                    col[14] = self.returnFormatTable5(dataApi5[i].confirmQuantity, i, 1);
                    col[15] = self.returnFormatTable5(dataApi5[i].balanceQuantity, i, 1);
                    col[16] = JSON.stringify(dataApi5[i]);
                    dataTable5[i] = col;
                }
                table5.rows.add(dataTable5).draw(false);
                for (var i = 0; i < array.length; i++) {
                    table5.row(array[i]).child.hide();
                    if (dataApi5[array[i]].confirmDetail.length != 0) {
                        table5.row(array[i]).child(format1(dataApi5[array[i]], array[i])).show();
                    }
                }
                var info2 = table5.page.info();
                if (info1.page > (info2.pages - 1)) {
                    table5.page(info2.pages - 1).draw(false);
                } else {
                    table5.page(info1.page).draw(false);
                }
            }

            this.getDataApi7 = function () {
                fetch(linkAPI() + '/apiTLP/BalanceRM_View/BalanceMat_Confirms?HeaderId=' + sendDataTab1[0], {
                    method: 'get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal4,
                }).then((response) => response.json())
                    .then((data) => {
                        dataApi6 = [];
                        dataApi6 = data;
                        document.getElementById('timeUP4').value = returnDate(new Date(), 4);
                        self.dataTable6();
                        if (sendDataTab == 5) {
                            timeloop4 = setTimeout(function () {
                                self.getDataApi7();
                            }, 60 * 1000);
                        }
                        document.getElementById("divLoadingTab5").style.display = "none";
                    }).catch(function (err) {
                        console.log(err);
                        document.getElementById("divLoadingTab5").style.display = "none";
                    });
            }

            this.dataTable6 = function () {
                var info1 = table6.page.info();
                table6.clear().draw();
                var dataTable6 = [];
                for (var i = 0; i < dataApi6.length; i++) {
                    var col = [];
                    col[0] = dataApi6[i].productId;
                    col[1] = dataApi6[i].productName;
                    col[2] = dataApi6[i].purchaseOrderId;
                    col[3] = dataApi6[i].purchaseorderItemId;
                    col[4] = returnDate(dataApi6[i].confirmDate, 4);
                    col[5] = dataApi6[i].periodWeek;
                    col[6] = dataApi6[i].unitId;
                    col[7] = self.returnFormatTable6(dataApi6[i].confirmQuantity, '', 0);
                    dataTable6[i] = col;
                }
                table6.rows.add(dataTable6).draw(false);
                var info2 = table6.page.info();
                if (info1.page > (info2.pages - 1)) {
                    table6.page(info2.pages - 1).draw(false);
                } else {
                    table6.page(info1.page).draw(false);
                }
            }

            this.clickTab1GetData = function () {
                sendDataTab1[1] = sendData1[0];
                sendDataTab1[2] = sendData1[1];
                onePass1 = true;

                if (table2 !== undefined) {
                    clearTimeout(timeloop2);
                    controller2.abort();
                }

                if (onePass2) {
                    //$.fn.dataTable.ext.search.pop();
                    $.fn.dataTable.ext.search = [];
                    table2.draw();
                    onePass2 = false;
                    table2.destroy();
                    $('#table2').empty();
                }

                self.tab1getData();

            }

            this.clickRefreshAPI1 = function () {
                document.getElementById("divLoading").style.display = "block";
                clearTimeout(timeloop1);
                controller1.abort();
                controller1 = new AbortController();
                signal1 = controller1.signal;
                self.getDataApi1();
            }

            this.clickRefreshAPI2 = function () {
                if (onePass1) {
                    document.getElementById("divLoadingTab1").style.display = "block";
                    clearTimeout(timeloop2);
                    controller2.abort();
                    self.tab1getData();
                }
            }

            this.clickRefreshAPI3 = function () {
                document.getElementById("divLoadingTab4").style.display = "block";
                clearTimeout(timeloop3);
                controller3.abort();
                controller3 = new AbortController();
                signal3 = controller3.signal;
                self.getDataApi6();
            }

            this.clickRefreshAPI4 = function () {
                document.getElementById("divLoadingTab5").style.display = "block";
                clearTimeout(timeloop4);
                controller4.abort();
                controller4 = new AbortController();
                signal4 = controller4.signal;
                self.getDataApi7();
            }

            this.clickOutTab = function () {
                $('#modalMessage').modal('hide');
                controller1 = new AbortController();
                signal1 = controller1.signal;
                if (onePass1) {
                    clearTimeout(timeloop2);
                    controller2.abort()
                }
                if (controller3 !== undefined) {
                    clearTimeout(timeloop3);
                    controller3.abort()
                }
                if (controller4 !== undefined) {
                    clearTimeout(timeloop4);
                    controller4.abort()
                }
                self.searchTable1();
                self.getDataApi1();
                self.showData1 = true;
                setTimeout(function () { $scope.$apply(); }, 10);
            }

            this.returnFormatTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button type="button" class="btn btn-success py-0">View</button>';
                        break;
                    case 1:
                        switch (data) {
                            case 0: r = '<span class="badge bg-danger" style="font-size:16px">Error</span>'; break;
                            case 1: r = "Wait"; break;
                            case 2: r = "Dump Data"; break;
                            case 3: r = "Success"; break;
                        }
                        break;
                }
                return r;
            }

            this.returnFormatTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data == "-") {
                            r = 0
                        } else {
                            r = returnNumber(data, 3)
                        }
                        break;
                    case "Product ID":
                        r = "<strong style='cursor:pointer'>" + data.productId + "</strong>";
                        break;
                    case "Product Name":
                        r = data.productName;
                        break;
                    case "Unit Name":
                        r = data.unitName;
                        break;
                    case "PC":
                        if (data.stockPC == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(data.stockPC, 1);
                        }
                        break;
                    case "PD":
                        if (data.stockPD == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(data.stockPD, 1);
                        }
                        break;
                    case "Forecast":
                        if (data.forecastUnconsumed == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(data.forecastUnconsumed, 1);
                        }
                        break;
                    case "PO Remain":
                        if (data.purchaseOrderRemain == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(data.purchaseOrderRemain, 1);
                        }
                        break;
                    case "PO Balance":
                        if (data.purchaseOrderBalance == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(data.purchaseOrderBalance, 1);
                        }
                        break;

                    case "Packing":
                        if (data.packing == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(data.packing, 1);
                        }
                        break;
                    case "Minimum":
                        if (data.moQ_Minimum == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(data.moQ_Minimum, 1);
                        }
                        break;
                    case "Lead Time":
                        if (data.leadTime == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(data.leadTime, 1);
                        }
                        break;
                    case "#":
                        r = data.unitId;
                        break;
                    default:
                        var data1 = _.where(data.listBalanceMatDetail, { balanceName: col });
                        if (data1.length != 0) {
                            if (data1[0].balanceQuantity == 0) {
                                r = "-";
                            } else {
                                r = returnNumber(data1[0].balanceQuantity, 1);
                            }
                        } else {
                            r = "-";
                        }
                }
                return r;
            }

            this.returnFormatTable3 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data == 0) {
                            r = '-';
                        } else {
                            r = returnNumber(data, 1);
                        }
                        break;
                }
                return r;
            }

            this.returnFormatTable4 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data == 0) {
                            r = '-';
                        } else {
                            r = returnNumber(data, 1);
                        }
                        break;
                }
                return r;
            }

            this.returnFormatTable5 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.confirmDetail.length != 0) {
                            var a = _.contains(array, index);
                            if (a) {
                                r = '<button class="btn p-0"><i class="fa fa-circle-minus text-danger" style="font-size: 20px;"></i></button>';
                            } else {
                                r = '<button class="btn p-0"><i class="fa fa-circle-plus text-success" style="font-size: 20px;"></i></button>';
                            }
                        }
                        break;
                    case 1:
                        if (data == 0) {
                            r = '-';
                        } else {
                            r = returnNumber(data, 1);
                        }
                        break;
                }
                return r;
            }

            this.returnFormatTable6 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data == 0) {
                            r = '-';
                        } else {
                            r = returnNumber(data, 1);
                        }
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[11]);
                clearTimeout(timeloop1);
                controller1.abort();
                noePassTab2 = true;
                noePassTab3 = true;
                noePassTab4 = true;
                noePassTab5 = true;
                self.searchTable3();
                self.searchTable4();
                self.searchTable5();
                self.searchTable6();
                table5.clear().draw();
                table6.clear().draw();
                dataApi2_3 = [];
                self.showData1 = false;
                onePass1 = false;
                $('#typeData1').bootstrapSwitch('state', true);
                document.getElementById('checkbox1').checked = data2.balanceForecast;
                sendData1[0] = true
                sendData1[1] = data2.balanceForecast;
                sendDataTab1[0] = data2.id;
                sendDataTab = 1;
                self.showNameID = data2.id
                if (onePass2) {
                    onePass2 = false;
                    table2.destroy();
                    $('#table2').empty();
                }
                document.getElementById("divLoadingTab1").style.display = "none";
                self.nextBackTab();
            });

            $('#typeData1').bootstrapSwitch();

            $('#typeData1').on('switchChange.bootstrapSwitch', function (event, state) {
                sendData1[0] = state;
            });

            $("#checkbox1").on('change', function () {
                sendData1[1] = this.checked;
            });

            $('#table5 tbody').on('click', 'tr td:nth-of-type(1) button i', function () {
                var index = table5.row($(this).parents('tr')).index();
                var data1 = table5.row(index).data();
                var data2 = JSON.parse(data1[16]);

                var td = $(this)
                td[0].className = "";
                var row = table5.row(td.closest('tr'));
                if (row.child.isShown()) {
                    row.child.hide();
                    array = _.without(array, index);
                    td[0].className = "fa fa-circle-plus text-success";
                } else {
                    array.push(index);
                    row.child(format1(data2)).show();
                    td[0].className = "fa fa-circle-minus text-danger";
                }
            });

            $('#headTab1').on('click', '', function () {
                sendDataTab = 1;
                self.nextBackTab();
            });

            $('#headTab2').on('click', '', function () {
                sendDataTab = 2;
                self.nextBackTab();
            });

            $('#headTab3').on('click', '', function () {
                sendDataTab = 3;
                self.nextBackTab();
            });

            $('#headTab4').on('click', '', function () {
                sendDataTab = 4;
                self.nextBackTab();
            });

            $('#headTab5').on('click', '', function () {
                sendDataTab = 5;
                self.nextBackTab();
            });

            $('#headTab1').on('click', '', function () {
                sendDataTab = 1;
                self.nextBackTab();
            });

            $('#headTab2').on('click', '', function () {
                sendDataTab = 2;
                self.nextBackTab();
            });

            $('#headTab3').on('click', '', function () {
                sendDataTab = 3;
                self.nextBackTab();
            });

            $('#headTab4').on('click', '', function () {
                sendDataTab = 4;
                self.nextBackTab();
            });

            $('#headTab5').on('click', '', function () {
                sendDataTab = 5;
                self.nextBackTab();
            });

            function format1(data1) {
                var r = '<div class="row m-2" >' +
                    '<div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">' +
                    '<table border="0" style="width: 100%;"><thead>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;">Confirm Date</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Period Week</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Confirm Quantity</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Create Date</th>' +
                    '</tr></thead><tbody>';

                for (var i = 0; i < data1.confirmDetail.length; i++) {
                    r += '<tr >' +
                        '<td style="text-align:center">' + returnDate(data1.confirmDetail[i].confirmDate, 4) + '</td>' +
                        '<td style="text-align:center">' + data1.confirmDetail[i].periodWeek + '</td>' +
                        '<td style="text-align:right">' + returnNumber(data1.confirmDetail[i].confirmQuantity, 1) + '</td>' +
                        '<td style="text-align:center">' + returnDate(data1.confirmDetail[i].createDate, 4) + '</td>' +
                        '</tr>';
                }

                r += '</tbody></table>' +
                    '</div>' +
                    '</div>';
                return r
            };

            this.clickFileExcel1 = function () {
                document.getElementById("divLoading").style.display = "block";
                setTimeout(function () {
                    self.getFileExcel1();
                }, 500);
            }

            this.getFileExcel1 = function () {
                document.getElementById("divLoading").style.display = "block";
                if (dataApi2_3.length != 0) {
                    var sheet = '';
                    var dataHeader = [self.bodyExcelIf(dataApi2_3, 4)];
                    var maxCol = dataHeader[0].length;
                    var maxRow = 1;

                    var dataNullHeader = [
                        []
                    ];//s:0
                    var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                    var dataBody = table2.rows({ search: 'applied' }).data();
                    var jsonBody = self.bodyExcelData(dataBody, 0);
                    var ws = _.flatten([jsonHeader, jsonBody], 2);
                    sheet = XLSX.utils.aoa_to_sheet(ws);
                    var wscols = [];
                    for (var i = 0; i < maxCol; i++) {
                        switch (i) {
                            case 0:
                                wscols[i] = { wch: 22 };
                                break;
                            case 1:
                                wscols[i] = { wch: 50 };
                                break;
                            case 2:
                                wscols[i] = { wch: 10 };
                                break;
                            default:
                                wscols[i] = { wch: 15 };
                        }
                    }
                    sheet['!cols'] = wscols;
                    var wb = XLSX.utils.book_new();
                    wb.SheetNames.push("Sheet1");
                    wb.Sheets["Sheet1"] = sheet;
                    var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                    var nameFile = 'BalanceMaterial_' + returnDate(new Date(), 8);
                    saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                    document.getElementById('fileExcel1').disabled = false;
                    document.getElementById("divLoading").style.display = "none";
                }
            }

            this.clickFileExcel2 = function () {
                document.getElementById("divLoading").style.display = "block";
                setTimeout(function () {
                    self.getFileExcel2();
                }, 500);
            }

            this.getFileExcel2 = function () {
                var sheet = '';
                var maxCol = 7;
                var maxRow = 1;
                var dataHeader = [
                    [
                        'Product Id',
                        'Product Name',
                        'Plan Date',
                        'Est Date',
                        'Period Week',
                        'Unit Id',
                        'Un Confirm Quantity'
                    ]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table3.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 1);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 18 },
                    { wch: 18 },
                    { wch: 13 },
                    { wch: 7 },
                    { wch: 19 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ข้อมูลForecast_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById('fileExcel2').disabled = false;
                document.getElementById("divLoading").style.display = "none";
            }

            this.clickFileExcel3 = function () {
                document.getElementById("divLoading").style.display = "block";
                setTimeout(function () {
                    self.getFileExcel3();
                }, 500);
            }

            this.getFileExcel3 = function () {
                document.getElementById("divLoading").style.display = "block";
                var sheet = '';
                var maxCol = 12;
                var maxRow = 1;
                var dataHeader = [
                    [
                        'Production Order Id',
                        'Cust Id',
                        'Reff Key',
                        'Product Id',
                        'Product Name',
                        'Latest End',
                        'Est Date',
                        'Period Week',
                        'Unit Id',
                        'Planned Quantity',
                        'Fulfilled Quantity',
                        'Open Quantity'
                    ]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table4.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 2);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 18 },
                    { wch: 10 },
                    { wch: 15 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 18 },
                    { wch: 18 },
                    { wch: 13 },
                    { wch: 7 },
                    { wch: 16 },
                    { wch: 16 },
                    { wch: 16 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ข้อมูลSupply_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById('fileExcel3').disabled = false;
                document.getElementById("divLoading").style.display = "none";
            }

            this.clickFileExcel4 = function () {
                document.getElementById("divLoading").style.display = "block";
                setTimeout(function () {
                    self.getFileExcel4();
                }, 500);
            }

            this.getFileExcel4 = function () {
                document.getElementById("divLoading").style.display = "block";
                var sheet = '';
                var maxCol = 15;
                var maxRow = 1;
                var dataHeader = [
                    [
                        'Supplier Id',
                        'Supplier Name',
                        'Purchase Order Id',
                        'Purchase Order Item Id',
                        'Purchase Order Create Date',
                        'Delivery Date',
                        'Product Id',
                        'Product Name',
                        'Period Week',
                        'Unit Id',
                        'Ordered Quantity',
                        'Delivered Quantity',
                        'Remain Quantity',
                        'Confirm Quantity',
                        'Balance Quantity'
                    ]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table5.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 3);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 10 },
                    { wch: 60 },
                    { wch: 17 },
                    { wch: 21 },
                    { wch: 26 },
                    { wch: 18 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 13 },
                    { wch: 10 },
                    { wch: 16 },
                    { wch: 18 },
                    { wch: 16 },
                    { wch: 16 },
                    { wch: 16 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ข้อมูลPurchaseOrder_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById('fileExcel4').disabled = false;
                document.getElementById("divLoading").style.display = "none";
            }

            this.clickFileExcel5 = function () {
                document.getElementById("divLoading").style.display = "block";
                setTimeout(function () {
                    self.getFileExcel5();
                }, 500);
            }

            this.getFileExcel5 = function () {
                var sheet = '';
                var maxCol = 8;
                var maxRow = 1;
                var dataHeader = [
                    [
                        'Product Id',
                        'Product Name',
                        'Purchase Order Id',
                        'Purchase Order Item Id',
                        'Confirm Date',
                        'Period Week',
                        'Unit Id',
                        'Confirm Quantity',
                    ]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table6.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 4);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 17 },
                    { wch: 21 },
                    { wch: 18 },
                    { wch: 13 },
                    { wch: 10 },
                    { wch: 16 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ข้อมูลการConfirm_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById('fileExcel5').disabled = false;
                document.getElementById("divLoading").style.display = "none";
            }

            this.headerExcelData = function (_data, _null, _r, _c, _n) {
                var alignmentStyle1 = {
                    vertical: 'center',
                    horizontal: 'center',
                }//ตรงกลางช่อง 
                var fontStyle1 = {
                    bold: 'true'
                }//ตัวหนา
                var borderStyle1 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "thin", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบ
                var borderStyle2 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "medium", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบล่างหนา
                //-----
                var data = [];
                //-----
                switch (_n) {
                    //case 1: break;
                    default:
                        for (var i = 0; i < _r; i++) {
                            var r = [];
                            var j = 0;
                            for (var l = 0; l < _c; l++) {
                                var n = false;
                                if (_null[i].length != 0) {
                                    n = _.contains(_null[i], l);
                                }
                                if (n) {
                                    if (i == (_r - 1)) {
                                        r[l] = { v: "", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle2, } };
                                    } else {
                                        r[l] = { v: "", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
                                    }
                                } else {
                                    if (i == (_r - 1)) {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle2, } };
                                    } else {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
                                    }
                                    j++
                                }
                            }
                            data[i] = r
                        }
                }
                //-----
                return data;
            }

            this.bodyExcelData = function (_data, _n) {
                var styleCss1 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    }
                }

                var styleCss2 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'left',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    }
                }

                var styleCss3 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'right',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    }
                }
                //-----
                var data = [];
                //-----
                switch (_n) {
                    case 0:
                        for (var i = 0; i < _data.length; i++) {
                            var data1 = []
                            for (var l = 0; l < (_data[i].length - 1); l++) {
                                switch (l) {
                                    case 0:
                                        data1[l] = { v: self.bodyExcelIf(_data[i][l], 5), t: "s", s: styleCss1, };
                                        break;
                                    case 1:
                                        data1[l] = { v: self.bodyExcelIf(_data[i][l], 0), t: "s", s: styleCss2, };
                                        break;
                                    case 2:
                                        data1[l] = { v: self.bodyExcelIf(_data[i][l], 0), t: "s", s: styleCss1, };
                                        break;
                                    default:
                                        data1[l] = { v: self.bodyExcelIf(_data[i][l], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' };
                                }
                            }
                            data[i] = data1
                        }
                        break;
                    case 1:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: self.bodyExcelIf(_data[i][0], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][1], 0), t: "s", s: styleCss2 },
                                { v: self.bodyExcelIf(_data[i][2], 2), t: "d", s: styleCss1, z: "dd/mm/yyyy hh:mm:ss" },
                                { v: self.bodyExcelIf(_data[i][3], 2), t: "d", s: styleCss1, z: "dd/mm/yyyy hh:mm:ss" },
                                { v: self.bodyExcelIf(_data[i][4], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][5], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][6], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' },
                            ]
                        }
                        break;
                    case 2:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: self.bodyExcelIf(_data[i][0], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][1], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][2], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][3], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][4], 0), t: "s", s: styleCss2 },
                                { v: self.bodyExcelIf(_data[i][5], 2), t: "d", s: styleCss1, z: "dd/mm/yyyy hh:mm:ss" },
                                { v: self.bodyExcelIf(_data[i][6], 2), t: "d", s: styleCss1, z: "dd/mm/yyyy hh:mm:ss" },
                                { v: self.bodyExcelIf(_data[i][7], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][8], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][9], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' },
                                { v: self.bodyExcelIf(_data[i][10], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' },
                                { v: self.bodyExcelIf(_data[i][11], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' },
                            ]
                        }
                        break;
                    case 3:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: self.bodyExcelIf(_data[i][1], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][2], 0), t: "s", s: styleCss2 },
                                { v: self.bodyExcelIf(_data[i][3], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][4], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][5], 2), t: "d", s: styleCss1, z: "dd/mm/yyyy hh:mm:ss" },
                                { v: self.bodyExcelIf(_data[i][6], 2), t: "d", s: styleCss1, z: "dd/mm/yyyy hh:mm:ss" },
                                { v: self.bodyExcelIf(_data[i][7], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][8], 0), t: "s", s: styleCss2 },
                                { v: self.bodyExcelIf(_data[i][9], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][10], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][11], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' },
                                { v: self.bodyExcelIf(_data[i][12], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' },
                                { v: self.bodyExcelIf(_data[i][13], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' },
                                { v: self.bodyExcelIf(_data[i][14], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' },
                                { v: self.bodyExcelIf(_data[i][15], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' },
                            ]
                        }
                        break;
                    case 4:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: self.bodyExcelIf(_data[i][0], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][1], 0), t: "s", s: styleCss2 },
                                { v: self.bodyExcelIf(_data[i][2], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][3], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][4], 2), t: "d", s: styleCss1, z: "dd/mm/yyyy hh:mm:ss" },
                                { v: self.bodyExcelIf(_data[i][5], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][6], 0), t: "s", s: styleCss1 },
                                { v: self.bodyExcelIf(_data[i][7], 1), t: "n", s: styleCss3, z: '#,##0.00;-#,##0.00;-' },
                            ]
                        }
                        break;
                }
                //-----
                return data;
            }

            this.bodyExcelIf = function (_data, _n) {
                var data;
                //-----
                switch (_n) {
                    case 0:
                        if (_data != null) {
                            data = _data;
                        } else {
                            data = "";
                        }
                        break;
                    case 1:
                        if (_data == "-") {
                            data = 0;
                        } else {
                            data = returnNumber(_data, 3);
                        }
                        break;
                    case 2:
                        if (_data != "") {
                            var data1 = new Date(returnDate(_data, 11));//เอาเวลา
                            data1.setSeconds(data1.getSeconds() - 4);
                            data = new Date(data1).toISOString();
                        } else {
                            data = "";
                        }
                        break;
                    case 3:
                        if (_data != "") {
                            data = "d";
                        } else {
                            data = "n";
                        }
                        break;
                    case 4:
                        var data1 = ["Product ID", "Product Name", "Unit Name", "PC", "PD"];
                        for (var i = 0; i < _data.length; i++) {
                            var data2 = _.pluck(_data[i].listBalanceMatDetail, 'balanceName');
                            data1 = _.union(data1, data2);
                        }
                        data1 = _.union(data1, ["Forecast", "PO Remain", "PO Balance", "Packing", "Minimum", "Lead Time"]);
                        data = data1
                        break;
                    case 5:
                        if (_data != null) {
                            data = _data.replace("<strong style='cursor:pointer'>", "").replace("</strong>", "");
                        } else {
                            data = "";
                        }
                        break;
                    //case : break;
                }
                //-----
                return data;
            }

            function s2ab(s) {
                var buf = new ArrayBuffer(s.length);
                var view = new Uint8Array(buf);
                for (var i = 0; i < s.length; i++) view[i] = s.charCodeAt(i) & 0xFF;
                return buf;
            }

            self.getDataApi1();

        }]);