//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {

            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var postData = {};
            var dataApi1 = [];
            var dataApi2 = [];
            var dataApi3 = [];
            var excelData1 = [];
            var sendDataID = '';
            var sendDataTab = '';
            let controller1 = new AbortController();
            let signal1 = controller1.signal;
            let controller2 = new AbortController();
            let signal2 = controller2.signal;
            let timeloop1;
            var timeloop2;

            this.searchTable1 = function () {
                $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([2, 5, 11], i);
                    if (r) {
                        table1.column(i).search('').draw();
                        switch (i) {
                            case 5:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:50px" />');
                                break;
                            case 12:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:120px" />');
                                break;
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:150px" />');
                        }

                        $('input.search', this).on('keyup change clear', function () {
                            if (table1.column(i).search() !== this.value) {
                                table1.column(i).search(this.value).draw();
                            }
                        });
                    }
                });
            }

            this.searchTable2 = function () {
                $('#table2 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([0, 1, 2, 3, 4, 5, 6, 7, 9], i);
                    if (r) {
                        table2.column(i).search('').draw();
                        switch (i) {
                            case 0:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:110px" />');
                                break;
                            case 1:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:50px" />');
                                break;
                            case 2:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:50px" />');
                                break;
                            case 3:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:75px" />');
                                break;
                            case 4:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:60px" />');
                                break;
                            case 5:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:110px" />');
                                break;
                            case 6:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:150px" />');
                                break;
                            case 9:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:90px" />');
                                break;
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:150px" />');
                        }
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
            }

            this.searchTable3 = function () {
                $('#table3 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([1, 2, 3, 4, 5, 6, 7, 8, 10], i);
                    if (r) {
                        table3.column(i).search('').draw();
                        switch (i) {
                            case 1:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:110px" />');
                                break;
                            case 2:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:50px" />');
                                break;
                            case 3:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:50px" />');
                                break;
                            case 4:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:75px" />');
                                break;
                            case 5:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:60px" />');
                                break;
                            case 6:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:110px" />');
                                break;
                            case 7:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:150px" />');
                                break;
                            case 10:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:90px" />');
                                break;
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:150px" />');
                        }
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
                    var r = _.contains([0], i);
                    if (r) {
                        table4.column(i).search('').draw();
                        switch (i) {
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:150px" />');
                        }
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
                    var r = _.contains([0, 1, 2, 3, 4, 5, 6, 15, 16], i);
                    if (r) {
                        table5.column(i).search('').draw();
                        switch (i) {
                            case 0:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:110px" />');
                                break;
                            case 1:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:50px" />');
                                break;
                            case 2:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:50px" />');
                                break;
                            case 3:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:75px" />');
                                break;
                            case 4:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:60px" />');
                                break;
                            case 5:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:110px" />');
                                break;
                            case 15:
                                $(this).html('<div class="icheck-primary my-0"><input type="checkbox"  style="width:0px" id="checkbox1"><label for="checkbox1">Not Complete</label></div>');
                                break;
                            case 16:
                                $(this).html('<div class="icheck-primary my-0"><input type="checkbox"  style="width:0px" id="checkbox2"><label for="checkbox2">ข้อมูลผิดพลาด</label></div>');
                                break;
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:150px" />');
                        }
                        if (i == 15) {
                            $.fn.dataTable.ext.search = [];
                            $('#checkbox1', this).on('change', function () {
                                checkbox1 = this.checked;
                                $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                    if (settings.sTableId === 'table5') {
                                        var data1 = data[18];
                                        if (data1 !== undefined) {
                                            var jsonText = JSON.parse(data1)
                                            if (checkbox1) {
                                                if (!jsonText.complete) {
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
                        } else if (i == 16) {
                            $.fn.dataTable.ext.search = [];
                            $('#checkbox2', this).on('change', function () {
                                checkbox2 = this.checked;
                                $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                    if (settings.sTableId === 'table5') {
                                        var data1 = data[18];
                                        if (data1 !== undefined) {
                                            var jsonText = JSON.parse(data1)
                                            if (checkbox2) {
                                                if (jsonText.errorStep) {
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
                    var r = _.contains([0, 1, 2, 3, 4, 5, 6, 7, 10, 11], i);
                    if (r) {
                        table6.column(i).search('').draw();
                        switch (i) {
                            case 0:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:110px" />');
                                break;
                            case 1:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:50px" />');
                                break;
                            case 2:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:50px" />');
                                break;
                            case 3:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:75px" />');
                                break;
                            case 4:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:60px" />');
                                break;
                            case 5:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:110px" />');
                                break;
                            case 6:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:150px" />');
                                break;
                            case 11:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:90px" />');
                                break;
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:150px" />');
                        }
                        if (i == 10) {
                            $.fn.dataTable.ext.search = [];
                            $(this).html('<div class="icheck-primary mt-0 mb-0"><input type="checkbox" style="width:0px" id="checkbox3"><label for="checkbox3">มากกว่า 0</label></div>');
                            $('#checkbox3', this).on('change', function () {
                                checkbox3 = this.checked;
                                $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                    if (settings.sTableId === 'table6') {
                                        var number = data[10];
                                        if (number == "-" && checkbox3) {
                                            return false;
                                        } else {
                                            return true;
                                        }
                                    } else {
                                        return true;
                                    }
                                });
                                table6.draw();
                            });
                        } else {
                            $('input.search', this).on('keyup change clear', function () {
                                if (table6.column(i).search() !== this.value) {
                                    table6
                                        .column(i)
                                        .search(this.value)
                                        .draw();
                                }
                            });
                        }
                    }
                });
            }

            var table1 = $("#table1").DataTable({
                'columnDefs': [
                    { 'targets': [14], "visible": false },
                ],
                "createdRow": function (row, data, index) {
                    var data1 = JSON.parse(data[14])
                    switch (data1.statusCode) {
                        case 0: $('td', row).eq(13).css("font-weight", "bold"); $('td', row).eq(13).css("color", "red"); break;
                        case 1: $('td', row).eq(13).css("font-weight", "bold"); $('td', row).eq(13).css("color", "#ffc107"); break;
                        case 2: $('td', row).eq(13).css("font-weight", "bold"); $('td', row).eq(13).css("color", "#ffc107"); break;
                        case 3: $('td', row).eq(13).css("font-weight", "bold"); $('td', row).eq(13).css("color", "oranges"); break;
                        case 4: $('td', row).eq(13).css("font-weight", "bold"); $('td', row).eq(13).css("color", "purple"); break;
                        case 5: $('td', row).eq(13).css("font-weight", "bold"); $('td', row).eq(13).css("color", "#ffc107"); break;
                        case 6: $('td', row).eq(13).css("font-weight", "bold"); $('td', row).eq(13).css("color", "green"); break;
                        case 7: $('td', row).eq(13).css("font-weight", "bold"); $('td', row).eq(13).css("color", "red"); break;
                    }
                },
                "buttons": [
                    {
                        'text': 'New',
                        'className': 'btn btn-info mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.clickNew();
                        }
                    }, {
                        'text': '<i class="fa-solid fa-arrows-rotate"></i> Refresh',
                        'className': 'btn btn-info mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.searchTable1();
                            clearTimeout(timeloop1);
                            self.getDataApi1();
                        }
                    },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            self.searchTable1();

            var table2 = $("#table2").DataTable({
                "buttons": [
                    {
                        'text': '<i class="fa-solid fa-file-excel"></i> Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel1();
                            }, 100);
                        }
                    },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            self.searchTable2();

            var table3 = $("#table3").DataTable({
                'columnDefs': [
                    { 'targets': [11], "visible": false },
                ],
                "buttons": [
                    {
                        'text': '<i class="fa-solid fa-file-excel"></i> Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel2();
                            }, 100);
                        }
                    },
                    {
                        'text': 'Calculate',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            $('#modalCalculate').modal('show');
                        }
                    },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            self.searchTable3();

            var table4 = $("#table4").DataTable({
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            self.searchTable4();

            var table5 = $("#table5").DataTable({
                'columnDefs': [
                    { 'targets': [18], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            self.searchTable5();

            var table6 = $("#table6").DataTable({
                'columnDefs': [
                    { 'targets': [15], "visible": false },
                ],
                "buttons": [
                    {
                        'text': 'Report',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.clickReport();
                        }
                    }, {
                        'text': '<i class="fa-solid fa-file-excel"></i> Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel3();
                            }, 100);
                        }
                    },
                ],
                "createdRow": function (row, data, index) {
                    if (data[10] != '-') {
                        $('td', row).eq(10).css({ 'font-weight': 'bold' });
                        $('td', row).eq(10).css({ 'color': 'red' });
                    }
                },
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            self.searchTable6();

            bsCustomFileInput.init();

            $('#input1').on('click', '', function () {
                if (this.value != "") {
                    this.value = "";
                    $(this).next('.custom-file-label').html('Choose file');
                }
            });

            document.getElementById('input1').addEventListener('change', function (e) {
                try {
                    excelData1 = [];
                    var pass = true;
                    //-----
                    var selectedFile = event.target.files[0];
                    var fileReader = new FileReader();
                    fileReader.onload = function (event) {
                        var data = event.target.result;
                        var workbook = XLSX.read(data, {
                            type: "binary"
                        });
                        workbook.SheetNames.forEach(function (y) {
                            try {
                                var worksheet = workbook.Sheets[y];
                                if (y.toUpperCase() == 'SHEET1') {
                                    var n = worksheet['!ref'].split(':');
                                    var maxNum = n[1].match(/\d+/g);
                                    if (worksheet['A1'].v.toUpperCase() != 'REFFSHOPFLOORID') {
                                        pass = false;
                                    }
                                    if (worksheet['B1'].v.toUpperCase() != 'PRODUCTIONORDERID') {
                                        pass = false;
                                    }
                                    if (worksheet['C1'].v.toUpperCase() != 'PRODUCTIONTASKID') {
                                        pass = false;
                                    }
                                    if (worksheet['D1'].v.toUpperCase() != 'OPERATIONID') {
                                        pass = false;
                                    }
                                    if (worksheet['E1'].v.toUpperCase() != 'ACTIVITYID') {
                                        pass = false;
                                    }
                                    if (worksheet['F1'].v.toUpperCase() != 'LINEITEMGROUPID') {
                                        pass = false;
                                    }
                                    if (worksheet['G1'].v.toUpperCase() != 'PRODUCTID') {
                                        pass = false;
                                    }
                                    if (worksheet['H1'].v.toUpperCase() != 'PRODUCTNAME') {
                                        pass = false;
                                    }
                                    if (worksheet['I1'].v.toUpperCase() != 'SCRAPQTY') {
                                        pass = false;
                                    }
                                    if (worksheet['J1'].v.toUpperCase() != 'USERID') {
                                        pass = false;
                                    }
                                    if (pass) {
                                        for (var i = 2; i <= parseInt(maxNum); i++) {
                                            var worksheetA = worksheet['A' + i];
                                            var worksheetB = worksheet['B' + i];
                                            var worksheetC = worksheet['C' + i];
                                            var worksheetD = worksheet['D' + i];
                                            var worksheetE = worksheet['E' + i];
                                            var worksheetF = worksheet['F' + i];
                                            var worksheetG = worksheet['G' + i];
                                            var worksheetH = worksheet['H' + i];
                                            var worksheetI = worksheet['I' + i];
                                            var worksheetJ = worksheet['J' + i];
                                            if (worksheetA !== undefined || worksheetB !== undefined || worksheetC !== undefined || worksheetD !== undefined || worksheetE !== undefined || worksheetF !== undefined || worksheetG !== undefined || worksheetH !== undefined || worksheetI !== undefined || worksheetJ !== undefined) {
                                                var A = worksheetA === undefined ? "" : worksheetA.v;
                                                var B = worksheetB === undefined ? "" : worksheetB.v;
                                                var C = worksheetC === undefined ? "" : worksheetC.v;
                                                var D = worksheetD === undefined ? "" : worksheetD.v;
                                                var E = worksheetE === undefined ? "" : worksheetE.v;
                                                var F = worksheetF === undefined ? "" : worksheetF.v;
                                                var G = worksheetG === undefined ? "" : worksheetG.v;
                                                var H = worksheetH === undefined ? "" : worksheetH.v;
                                                var I = worksheetI === undefined ? "" : worksheetI.v;
                                                var J = worksheetJ === undefined ? "" : worksheetJ.v;
                                                excelData1[excelData1.length] = {
                                                    "id": 0,
                                                    "reffShopfloorID": A,
                                                    "productionOrderID": B,
                                                    "productionTaskID": C,
                                                    "operationID": D,
                                                    "activityID": E,
                                                    "lineItemGroupID": F,
                                                    "productID": G,
                                                    "productName": H,
                                                    "scarpQty": I,
                                                    "ProcessedBy": J,
                                                };
                                            }
                                        }
                                    } else {
                                        $('#modalInputExcelError').modal('show');
                                    }
                                } else {
                                    $('#modalInputExcelError').modal('show');
                                }
                            } catch (err) {
                                $('#modalInputExcelError').modal('show');
                            }
                        });
                    };
                    fileReader.readAsBinaryString(selectedFile);
                } catch (err) {
                    $('#modalInputExcelError').modal('show');
                }
            });

            $('#input2').on('click', '', function () {
                if (this.value != "") {
                    this.value = "";
                    $(this).next('.custom-file-label').html('Choose file');
                }
            });

            document.getElementById('input2').addEventListener('change', function (e) {
                try {
                    excelData1 = [];
                    var pass = true;
                    //-----
                    var selectedFile = event.target.files[0];
                    var fileReader = new FileReader();
                    fileReader.onload = function (event) {
                        var data = event.target.result;
                        var workbook = XLSX.read(data, {
                            type: "binary"
                        });
                        workbook.SheetNames.forEach(function (y) {
                            try {
                                var worksheet = workbook.Sheets[y];
                                if (y.toUpperCase() == 'SHEET1') {
                                    var n = worksheet['!ref'].split(':');
                                    var maxNum = n[1].match(/\d+/g);
                                    if (worksheet['A1'].v.toUpperCase() != 'REFFSHOPFLOORID') {
                                        pass = false;
                                    }
                                    if (worksheet['B1'].v.toUpperCase() != 'PRODUCTIONORDERID') {
                                        pass = false;
                                    }
                                    if (worksheet['C1'].v.toUpperCase() != 'PRODUCTIONTASKID') {
                                        pass = false;
                                    }
                                    if (worksheet['D1'].v.toUpperCase() != 'OPERATIONID') {
                                        pass = false;
                                    }
                                    if (worksheet['E1'].v.toUpperCase() != 'ACTIVITYID') {
                                        pass = false;
                                    }
                                    if (worksheet['F1'].v.toUpperCase() != 'LINEITEMGROUPID') {
                                        pass = false;
                                    }
                                    if (worksheet['G1'].v.toUpperCase() != 'PRODUCTID') {
                                        pass = false;
                                    }
                                    if (worksheet['H1'].v.toUpperCase() != 'PRODUCTNAME') {
                                        pass = false;
                                    }
                                    if (worksheet['I1'].v.toUpperCase() != 'SCRAPQTY') {
                                        pass = false;
                                    }
                                    if (worksheet['J1'].v.toUpperCase() != 'USERID') {
                                        pass = false;
                                    }
                                    if (pass) {
                                        for (var i = 2; i <= parseInt(maxNum); i++) {
                                            var worksheetA = worksheet['A' + i];
                                            var worksheetB = worksheet['B' + i];
                                            var worksheetC = worksheet['C' + i];
                                            var worksheetD = worksheet['D' + i];
                                            var worksheetE = worksheet['E' + i];
                                            var worksheetF = worksheet['F' + i];
                                            var worksheetG = worksheet['G' + i];
                                            var worksheetH = worksheet['H' + i];
                                            var worksheetI = worksheet['I' + i];
                                            var worksheetJ = worksheet['J' + i];
                                            if (worksheetA !== undefined || worksheetB !== undefined || worksheetC !== undefined || worksheetD !== undefined || worksheetE !== undefined || worksheetF !== undefined || worksheetG !== undefined || worksheetH !== undefined || worksheetI !== undefined || worksheetJ !== undefined) {
                                                var A = worksheetA === undefined ? "" : worksheetA.v;
                                                var B = worksheetB === undefined ? "" : worksheetB.v;
                                                var C = worksheetC === undefined ? "" : worksheetC.v;
                                                var D = worksheetD === undefined ? "" : worksheetD.v;
                                                var E = worksheetE === undefined ? "" : worksheetE.v;
                                                var F = worksheetF === undefined ? "" : worksheetF.v;
                                                var G = worksheetG === undefined ? "" : worksheetG.v;
                                                var H = worksheetH === undefined ? "" : worksheetH.v;
                                                var I = worksheetI === undefined ? "" : worksheetI.v;
                                                var J = worksheetJ === undefined ? "" : worksheetJ.v;
                                                excelData1[excelData1.length] = {
                                                    "pD_ConfirmNgByOrderHeaderId": sendDataID,
                                                    "reffShopfloorID": A,
                                                    "productionOrderID": B,
                                                    "productionTaskID": C,
                                                    "operationID": D,
                                                    "activityID": E,
                                                    "lineItemGroupID": F,
                                                    "productID": G,
                                                    "productName": H,
                                                    "scarpQty": I,
                                                    "ProcessedBy": J,
                                                };
                                            }
                                        }
                                    } else {
                                        $('#modalInputExcelError').modal('show');
                                    }
                                } else {
                                    $('#modalInputExcelError').modal('show');
                                }
                            } catch (err) {
                                $('#modalInputExcelError').modal('show');
                            }
                        });
                    };
                    fileReader.readAsBinaryString(selectedFile);
                } catch (err) {
                    $('#modalInputExcelError').modal('show');
                }
            });

            this.errorSave = "";
            this.dataShow = true;
            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickNew = function () {
                var input = document.getElementsByName('nameInput1');
                var date = new Date();
                input[0].value = "";
                input[1].value = returnDate(date, 0);
                input[2].value = returnDate(date, 0);
                input[3].selectedIndex = 0;
                $('#modalNewData1').modal('show');
            }

            this.clickModalSave = function () {
                var input = document.getElementsByName('nameInput1');
                var mess = "";
                postData = {
                    "documentName": input[0].value,
                    "ngStatrDate": returnDate(input[1].value, 2),
                    "ngEndDate": returnDate(input[2].value, 2),
                    "section": input[3].value,
                    "pD_ConfirmNgByOrderDetails": excelData1
                };

                if (postData.documentName == "") {
                    mess = "กรุณากรอกชื่อ";
                }

                if (postData.pD_ConfirmNgByOrderDetails.length == 0) {
                    mess = "กรุณาอัพโหลด Excel";
                }

                if (mess == "") {
                    $('#modalSave1').modal('show');
                } else {
                    self.errorSave = mess;
                    $('#modalErrorSave').modal('show');
                }
            }

            this.clickSave = function () {
                $('#modalNewData1').modal('hide');
                $('#modalSave1').modal('hide');
                self.postDataApi1();
            }

            this.postDataApi1 = function () {
                var data = JSON.stringify(postData);
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ConfirmNgByOrder/Create_Doc_ConfirmNgByOrder',
                    data: data,
                }).then(function successCallback(response) {
                    self.getDataApi1();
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

            this.getDataApi1 = function () {
                fetch(linkAPI() + '/apiTLP/ConfirmNgByOrder/Get_All_ConfirmNgByOrder', {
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
                    col[0] = self.returnDataTable1(dataApi1[i], i, 0);
                    col[1] = self.returnDataTable1(dataApi1[i], i, 1);
                    col[2] = dataApi1[i].documentName;
                    col[3] = returnDate(dataApi1[i].ngStatrDate, 0);
                    col[4] = returnDate(dataApi1[i].ngEndDate, 0);
                    col[5] = dataApi1[i].section;
                    col[6] = dataApi1[i].importStatusName;
                    col[7] = dataApi1[i].importCount;
                    col[8] = returnDate(dataApi1[i].createDate, 4);
                    col[9] = returnDate(dataApi1[i].calDate, 4);
                    col[10] = returnDate(dataApi1[i].moveDate, 4);
                    col[11] = dataApi1[i].moveConfirmationID;
                    col[12] = returnDate(dataApi1[i].completeDate, 4);
                    col[13] = dataApi1[i].statusName;
                    col[14] = JSON.stringify(dataApi1[i]);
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

            this.getDataApi4 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ConfirmNgByOrder/Get_Doc_ConfirmNgByOrder?Id=' + sendDataID + '&Tab=' + sendDataTab
                }).then(function successCallback(response) {
                    dataApi3 = [];
                    dataApi3 = response.data;
                    self.getFileExcel4();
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

            this.clickModalDelete1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalDelete1').modal('hide');
                self.putDataApi2();
            }

            this.putDataApi2 = function () {
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ConfirmNgByOrder/Doc_Cancel?Id=' + sendDataID
                }).then(function successCallback(response) {
                    clearTimeout(timeloop1);
                    self.getDataApi1();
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
                fetch(linkAPI() + '/apiTLP/ConfirmNgByOrder/Get_Doc_ConfirmNgByOrder?Id=' + sendDataID + '&Tab=' + sendDataTab, {
                    method: 'get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal2,
                }).then((response) => response.json())
                    .then((data) => {
                        dataApi2 = [];
                        dataApi2 = data;
                        switch (sendDataTab) {
                            case 1:
                                self.dataTab1();
                                break;
                            case 2:
                                self.dataTab2();
                                break;
                            case 3:
                                self.dataTab3();
                                break;
                            case 5:
                                self.dataTab5();
                                break;
                            case 6:
                                self.dataTab6();
                                break;
                            case 7:
                                self.dataTab7();
                                break;
                        }
                        if (sendDataTab == 6 && dataApi2[0].status == 4) {
                            clearTimeout(timeloop2);
                            timeloop2 = setTimeout(function () {
                                self.getDataApi2();
                            }, (5 * 1000));
                        }
                        document.getElementById("divLoading").style.display = "none";
                    }).catch(function (err) {
                        console.log(err);
                        document.getElementById("divLoading").style.display = "none";
                    });
            }

            this.getDataApi3 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ConfirmNgByOrder/Get_Cal_Report?id=' + sendDataID,
                }).then(function successCallback(response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
                    self.dataTab4();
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
                document.getElementById("divLoading").style.display = "block";
                switch (sendDataTab) {
                    case 1:
                        controller2 = new AbortController();
                        signal2 = controller2.signal;
                        self.getDataApi2();
                        break;
                    case 2:
                        controller2 = new AbortController();
                        signal2 = controller2.signal;
                        self.getDataApi2();
                        break;
                    case 3:
                        controller2 = new AbortController();
                        signal2 = controller2.signal;
                        self.getDataApi2();
                        break;
                    case 4:
                        self.getDataApi3();
                        break;
                    case 5:
                        controller2 = new AbortController();
                        signal2 = controller2.signal;
                        self.getDataApi2();
                        break;
                    case 6:
                        controller2 = new AbortController();
                        signal2 = controller2.signal;
                        self.getDataApi2();
                        break;
                    case 7:
                        controller2 = new AbortController();
                        signal2 = controller2.signal;
                        self.getDataApi2();
                        break;
                }
                setTimeout(function () {
                    $scope.$apply();
                }, 100);
            }

            this.dataTab1 = function () {
                var input1 = document.getElementsByName('nameInput2');
                input1[0].value = dataApi2[0].documentName;
                input1[1].value = returnDate(dataApi2[0].ngStatrDate, 0);
                input1[2].value = returnDate(dataApi2[0].ngEndDate, 0);
                input1[3].value = dataApi2[0].section;
                input1[4].value = returnDate(dataApi2[0].createDate, 4);
                input1[5].value = returnDate(dataApi2[0].calDate, 4);
                input1[6].value = returnDate(dataApi2[0].moveDate, 4);
                input1[7].value = dataApi2[0].moveConfirmationID;
                input1[8].value = returnDate(dataApi2[0].completeDate, 4);
                input1[9].value = dataApi2[0].statusName;
            }

            this.dataTab2 = function () {
                self.dataTable2();
            }

            this.dataTab3 = function () {
                self.dataTable3();
            }

            this.dataTab4 = function () {
                self.highcharts1();
                self.highcharts2();
                self.dataTable4();
            }

            this.dataTab5 = function () {
                var input1 = document.getElementsByName('nameInput4');
                input1[0].disabled = false;
                input1[1].value = '';
                input1[2].value = '';
                if (dataApi2[0].moveConfirmationID != null && dataApi2[0].moveDate != null) {
                    input1[0].disabled = true;
                    input1[1].value = dataApi2[0].moveConfirmationID;
                    input1[2].value = returnDate(dataApi2[0].moveDate, 4);
                }
            }

            this.dataTab6 = function () {
                var data1 = document.getElementsByName('nameInput5')
                data1[0].disabled = true;
                if (dataApi2 != null) {
                    switch (dataApi2[0].status) {
                        case 1: data1[1].value = 'Create'; break;
                        case 2: data1[1].value = 'Cal'; break;
                        case 3: data1[1].value = 'Move'; data1[0].disabled = false; break;
                        case 4: data1[1].value = 'กำลังทำรายการตัด NG ตาม Order'; break;
                        case 5: data1[1].value = 'Finish But Some Record Are Wrong'; break;
                        case 6: data1[1].value = 'Complete'; break;
                    }

                    data1[2].style.width = dataApi2[0].progressPercent + '%';
                    data1[3].innerHTML = returnNumber(dataApi2[0].progressPercent, 1) + '%';
                    data1[4].innerHTML = '(' + dataApi2[0].progressRows + ')';
                    self.dataTable5();
                }
            }

            this.dataTab7 = function () {
                self.dataTable6();
            }

            this.clickBack = function () {
                sendDataTab--;
                if (sendDataTab <= 0) {
                    self.dataShow = true;
                    controller1 = new AbortController();
                    signal1 = controller1.signal;
                    self.getDataApi1();
                    setTimeout(function () { $scope.$apply(); }, 10);
                } else {
                    controller2.abort();
                    self.nextBackTab();
                }
            }

            this.clickNext = function () {
                sendDataTab++;
                if (sendDataTab >= 8) {
                    self.dataShow = true;
                    controller1 = new AbortController();
                    signal1 = controller1.signal;
                    self.getDataApi1();
                    setTimeout(function () { $scope.$apply(); }, 10);
                } else {
                    controller2.abort();
                    self.nextBackTab();
                }
            }

            this.dataTable2 = function () {
                var info1 = table2.page.info();
                var data1 = dataApi2;
                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < data1.length; i++) {
                    var col = [];
                    col[0] = data1[i].reffShopFloorID;
                    col[1] = data1[i].productionOrderID;
                    col[2] = data1[i].productionTaskID;
                    col[3] = data1[i].operationID;
                    col[4] = data1[i].activityID;
                    col[5] = data1[i].lineItemGroupID;
                    col[6] = data1[i].productID;
                    col[7] = data1[i].productName;
                    col[8] = self.returnDataTable2(data1[i].scarpQty, i, 0);
                    col[9] = data1[i].processedBy;
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw(false);
                var info2 = table2.page.info();
                if (info1.page > (info2.pages - 1)) {
                    table2.page(info2.pages - 1).draw(false);
                } else {
                    table2.page(info1.page).draw(false);
                }
            }

            this.clickImport = function () {
                if (excelData1.length != 0) {
                    self.postDataApi2();
                } else {
                    self.errorSave = 'กรุณาใส่ Excel';
                    $('#modalErrorSave').modal('show');
                }
            }

            this.postDataApi2 = function () {
                var data = JSON.stringify(excelData1);
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ConfirmNgByOrder/Import_Detail_ConfirmNgByOrder?Id=' + sendDataID,
                    data: data,
                }).then(function successCallback(response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
                    table2.clear().draw();
                    self.searchTable2();
                    self.dataTable2();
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

            this.clickRemove = function () {
                if (table2.data().length != 0) {
                    $('#modalDelete2').modal('show');
                }
            }

            this.clickModalDelete2 = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalDelete2').modal('hide');
                self.deleteDataApi2();
            }

            this.deleteDataApi2 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ConfirmNgByOrder/Import_Remove?Id=' + sendDataID,
                }).then(function successCallback(response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
                    table2.clear().draw();
                    self.searchTable2();
                    self.dataTable2();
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

            this.dataTable3 = function () {
                var info1 = table3.page.info();
                var data1 = dataApi2;
                table3.clear().draw();
                var dataTable3 = [];
                for (var i = 0; i < data1.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable3(data1[i], i, 0);
                    col[1] = data1[i].reffShopFloorID;
                    col[2] = data1[i].productionOrderID;
                    col[3] = data1[i].productionTaskID;
                    col[4] = data1[i].operationID;
                    col[5] = data1[i].activityID;
                    col[6] = data1[i].lineItemGroupID;
                    col[7] = data1[i].productID;
                    col[8] = data1[i].productName;
                    col[9] = self.returnDataTable3(data1[i].scarpQty, i, 1);
                    col[10] = data1[i].processedBy;
                    col[11] = JSON.stringify(data1[i]);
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

            this.clickModalPost3 = function () {
                $('#modalCalculate').modal('hide');
                self.postDataApi3();
            }

            this.postDataApi3 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ConfirmNgByOrder/Cal_ReserveLot?Id=' + sendDataID,
                }).then(function successCallback(response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
                    console.log('table3');
                    console.log(dataApi2);
                    table3.clear().draw();
                    self.searchTable3();
                    self.dataTable3();
                    $('#modalCalculateComplete').modal('show');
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

            this.highcharts1 = function () {
                Highcharts.setOptions({
                    colors: ['#89A54E', '#4572A7']
                });
                var data1 = returnNumber(returnNumber((dataApi2.pie.reserve / dataApi2.pie.total) * 100, 1), 3);
                var data2 = returnNumber(returnNumber(100 - data1, 1), 3);
                Highcharts.chart('container1', {
                    chart: {
                        plotBackgroundColor: null,
                        plotBorderWidth: 0,
                        plotShadow: false,
                        height: 381.72
                    },
                    title: null,
                    tooltip: {
                        formatter: function () {
                            var r = "";
                            if (this.point.name == "Reserve") {
                                r = dataApi2.pie.reserve;
                            } else {
                                r = dataApi2.pie.total - dataApi2.pie.reserve;
                            }
                            return 'Total: <b>' + returnNumber(dataApi2.pie.total, 1) + '</b><br>' +
                                this.point.name + ': <b>' + returnNumber(r, 1) + '</b><br>' +
                                this.series.name + ': <b>' + returnNumber(this.point.percentage, 1) + '% </b><br>'
                        }
                    },
                    accessibility: {
                        point: {
                            valueSuffix: '%'
                        }
                    },
                    legend: {
                        shadow: false
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    plotOptions: {
                        pie: {
                            dataLabels: {
                                enabled: true,
                                distance: -50,
                                style: {
                                    fontWeight: 'bold',
                                    color: 'white'
                                }
                            },
                            startAngle: 180,
                            endAngle: 90,
                        }
                    },
                    series: [{
                        type: 'pie',
                        name: 'Percent',
                        innerSize: '50%',
                        data: [
                            ['Reserve', data1],
                            ['Not Reserve', data2],
                        ]
                    }]
                });
            }

            this.highcharts2 = function () {
                Highcharts.chart('container2', {
                    chart: {
                        type: 'column',
                        height: 381.72
                    },
                    title: {
                        text: dataApi2.xBar.xContent
                    },
                    xAxis: {
                        type: 'category',
                    },
                    yAxis: {
                        min: 0,
                        title: {
                            text: null
                        },
                        stackLabels: {
                            enabled: true,
                            style: {
                                fontWeight: 'bold',
                                color: ( // theme
                                    Highcharts.defaultOptions.title.style &&
                                    Highcharts.defaultOptions.title.style.color
                                ) || 'gray',
                                textOutline: 'none'
                            }
                        }
                    },
                    legend: {
                        enabled: false
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    plotOptions: {
                        column: {
                            stacking: 'normal',
                            dataLabels: {
                                enabled: false
                            }
                        }
                    },
                    series: [{
                        name: 'Production Order',
                        color: '#4572A7',
                        data: [
                            ['100-91', dataApi2.xBar.xPer100_91],
                            ['90-81', dataApi2.xBar.xPer90_81],
                            ['80-71', dataApi2.xBar.xPer80_71],
                            ['70-61', dataApi2.xBar.xPer70_61],
                            ['60-51', dataApi2.xBar.xPer60_51],
                            ['น้อยกว่า 50', dataApi2.xBar.xPerLess50],
                        ],
                    }]
                });
            }

            this.dataTable4 = function () {
                var info1 = table4.page.info();
                var data1 = dataApi2.data;
                table4.clear().draw();
                var dataTable4 = [];
                for (var i = 0; i < data1.length; i++) {
                    var col = [];
                    col[0] = data1[i].productionOrderID;
                    col[1] = self.returnDataTable4(data1[i].total, i, 1);
                    col[2] = self.returnDataTable4(data1[i].reserve, i, 1);
                    col[3] = self.returnDataTable4(data1[i].percent, i, 0);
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

            this.clickPostDataApi4 = function () {
                self.postDataApi4();
            }

            this.postDataApi4 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ConfirmNgByOrder/Move_ReserveLot?Id=' + sendDataID,
                }).then(function successCallback(response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
                    self.dataTab5();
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

            this.dataTable5 = function () {
                var info1 = table5.page.info();
                table5.clear().draw();
                var data1 = dataApi2[0].pD_ConfirmNgByOrderDetails;
                var dataTable5 = [];
                for (var i = 0; i < data1.length; i++) {
                    var col = [];
                    col[0] = data1[i].reffShopFloorID;
                    col[1] = data1[i].productionOrderID;
                    col[2] = data1[i].productionTaskID;
                    col[3] = data1[i].operationID;
                    col[4] = data1[i].activityID;
                    col[5] = data1[i].lineItemGroupID;
                    col[6] = data1[i].productName;
                    col[7] = self.returnDataTable5(data1[i].scarpQty, i, 0);
                    col[8] = self.returnDataTable5(data1[i].reserveQty, i, 0);
                    col[9] = self.returnDataTable5(data1[i].completeStep_1, i, 1);
                    col[10] = self.returnDataTable5(data1[i].completeStep_2, i, 1);
                    col[11] = self.returnDataTable5(data1[i].completeStep_3, i, 1);
                    col[12] = self.returnDataTable5(data1[i].completeStep_4, i, 1);
                    col[13] = self.returnDataTable5(data1[i].completeStep_5, i, 1);
                    col[14] = self.returnDataTable5(data1[i].completeStep_6, i, 1);
                    col[15] = self.returnDataTable5(data1[i].complete, i, 1);
                    col[16] = self.returnDataTable5(data1[i].errorStep, i, 2);
                    col[17] = '<button type="button" class="btn btn-primary py-0">View</button>';
                    col[18] = JSON.stringify(data1[i]);
                    dataTable5[i] = col;
                }
                table5.rows.add(dataTable5).draw(false);
                var info2 = table5.page.info();
                if (info1.page > (info2.pages - 1)) {
                    table5.page(info2.pages - 1).draw(false);
                } else {
                    table5.page(info1.page).draw(false);
                }
            }

            this.clickPutDataApi1 = function () {
                self.putDataApi1();
            }

            this.putDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ConfirmNgByOrder/Change_Status_ReserveLot?Id=' + sendDataID,
                }).then(function successCallback(response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
                    self.dataTab6();
                    if (dataApi2[0].status == 4) {
                        clearTimeout(timeloop2);
                        timeloop2 = setTimeout(function () {
                            self.getDataApi2();
                        }, (5 * 1000));
                    }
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

            this.dataTable6 = function () {
                var info1 = table6.page.info();
                table6.clear().draw();
                if (dataApi2.length != 0) {
                    var data1 = dataApi2[0].confirmNgByOrderDetail;
                    var dataTable6 = [];
                    for (var i = 0; i < data1.length; i++) {
                        var col = [];
                        col[0] = data1[i].reffShopFloorID;
                        col[1] = data1[i].productionOrderID;
                        col[2] = data1[i].productionTaskID;
                        col[3] = data1[i].operationID;
                        col[4] = data1[i].activityID;
                        col[5] = data1[i].lineItemGroupID;
                        col[6] = data1[i].productID;
                        col[7] = data1[i].productName;
                        col[8] = self.returnDataTable6(data1[i].scarpQty, i, 2);
                        col[9] = self.returnDataTable6(data1[i].reserveLotQty, i, 2);
                        col[10] = self.returnDataTable6(data1[i].diiffQty, i, 2);
                        col[11] = data1[i].processedBy;
                        col[12] = self.returnDataTable6(data1[i].complete, i, 0);
                        col[13] = self.returnDataTable6(data1[i].errorStep, i, 0);
                        col[14] = '<button type="button" class="btn btn-primary py-0">View</button>';
                        col[15] = JSON.stringify(data1[i]);
                        dataTable6[i] = col;
                    }
                    table6.rows.add(dataTable6).draw(false);
                    setTimeout(function () { $scope.$apply(); }, 10);
                    var info2 = table6.page.info();
                    if (info1.page > (info2.pages - 1)) {
                        table6.page(info2.pages - 1).draw(false);
                    } else {
                        table6.page(info1.page).draw(false);
                    }
                }
            }

            this.clickReport = function () {
                var data1 = {
                    "id": sendDataID,
                    "tab": 8
                }
                var jsonText = JSON.stringify(data1)
                var base64 = Base64.encode(jsonText);
                window.open('/viewsReport/R_ConfirmNgByOrder.html?' + base64, '_blank');
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button type="button" class="btn btn-warning py-0">Edit</button>';
                        if (data.statusCode == 6) {
                            r = '<button type="button" class="btn btn-success py-0">View</button>';
                        }
                        break;
                    case 1:
                        if (data.statusCode == 1 || data.statusCode == 2) {
                            r = '<button type="button" class="btn btn-danger py-0">Doc Cancel</button>';
                        } else if (data.statusCode == 6) {
                            r = '<button type="button" class="btn btn-primary Report py-0 px-1 mx-1">Report</button><button type="button" class="btn btn-primary Excel py-0 px-1 mx-1">Excel</button>';
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data != 0) {
                            r = returnNumber(data, 1);
                        } else {
                            r = '-';
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable3 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button class="btn p-0"><i class="fa fa-circle-plus text-success" style="font-size: 20px;"></i></button>';//'<i class="fa fa-circle-minus text-danger" style="font-size: 20px;"></i>'
                        break;
                    case 1:
                        if (data != 0) {
                            r = returnNumber(data, 1);
                        } else {
                            r = '-';
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable4 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<div class="progress" style="background-color: #c9c9c9;">' +
                            '<div class="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" style="width: ' + returnNumber(returnNumber(data, 1), 3) + '%;background-color: #c099ff!important;">' +
                            '<span class="text-dark" style="position: absolute;width: -webkit-fill-available;font-weight: bold;">' + returnNumber(returnNumber(data, 1), 3) + '%</span>' +
                            '</div>' +
                            '</div>'
                        break;
                    case 1:
                        if (data != 0) {
                            r = returnNumber(data, 1);
                        } else {
                            r = '-';
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable5 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data != 0) {
                            r = returnNumber(data, 1);
                        } else {
                            r = '-';
                        }
                        break;
                    case 1:
                        if (data) {
                            r = '<i class="fa fa-circle-check text-success" style="font-size: 20px;"></i>'
                        } else {
                            r = '<i class="fa-regular fa-circle" style="font-size: 20px;"></i>'
                        }
                        break;
                    case 2:
                        if (data) {
                            r = '<i class="fa fa-circle-xmark text-danger" style="font-size: 20px;"></i>'
                        } else {
                            r = '<i class="fa-regular fa-circle" style="font-size: 20px;"></i>'
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable6 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data) {
                            r = '<i class="fa fa-circle-check text-success" style="font-size: 20px;"></i>'
                        } else {
                            r = '<i class="fa-regular fa-circle" style="font-size: 20px;"></i>'
                        }
                        break;
                    case 1:
                        if (data) {
                            r = '<i class="fa fa-circle-xmark" text-danger" style="font-size: 20px;"></i>'
                        } else {
                            r = '<i class="fa-regular fa-circle" style="font-size: 20px;"></i>'
                        }
                        break;
                    case 2:
                        if (data != 0) {
                            r = returnNumber(data, 1);
                        } else {
                            r = '-';
                        }
                        break;
                    case 1:
                }
                return r;
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 10;
                var maxRow = 1;
                var dataHeader = [
                    [
                        'Reff Shop Floor ID',
                        'Order ID',
                        'Task ID',
                        'Operation ID',
                        'Activity ID',
                        'Line Item Group ID',
                        'Product ID',
                        'Product Name',
                        'Scarp Qty',
                        'Processed By',
                    ]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table2.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 0);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 17 },
                    { wch: 8 },
                    { wch: 8 },
                    { wch: 12 },
                    { wch: 10 },
                    { wch: 18 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 9 },
                    { wch: 12 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ConfirmScrapAutoToSAP[Func]Detail_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel2 = function () {
                var sheet = '';
                var maxCol = 14;
                var maxRow = 1;
                var dataHeader = [
                    ['Reff Shop Floor ID', 'Order ID', 'Task ID', 'Operation ID', 'Activity ID', 'Line Item Group ID', 'Product ID', 'Product Name', 'Scarp Qty', 'Processed By', 'Identified Stock ID', 'Source Logistics Area ID', 'Unit Code', 'Reserve Qty',]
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
                    { wch: 7 },
                    { wch: 8 },
                    { wch: 8 },
                    { wch: 12 },
                    { wch: 10 },
                    { wch: 18 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 9 },
                    { wch: 12 },
                    { wch: 17 },
                    { wch: 22 },
                    { wch: 10 },
                    { wch: 12 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ConfirmScrapAutoToSAP[Func]Calculate_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel3 = function () {
                var sheet = '';
                var maxCol = 15;
                var maxRow = 1;
                var dataHeader = [
                    ['Reff Shop Floor ID', 'Order ID', 'Task ID', 'Operation ID', 'Activity ID', 'Line Item Group ID', 'Product ID', 'Product Name', 'Scarp Qty', 'Reserve Lot Qty', 'Diiff Qty', 'Processed By', 'Complete', 'Error Step', 'Error Message ',]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table6.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 2);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 17 },
                    { wch: 8 },
                    { wch: 8 },
                    { wch: 12 },
                    { wch: 10 },
                    { wch: 18 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 9 },
                    { wch: 15 },
                    { wch: 9 },
                    { wch: 12 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 50 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ConfirmScrapAutoToSAP[Func]SummarizeAfterConfirm_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel4 = function () {
                var sheet = '';
                var maxCol = 16;
                var maxRow = 1;
                var dataHeader = [
                    ['Document Name', 'Reff Shop Floor ID', 'Order ID', 'Task ID', 'Operation ID', 'Activity ID', 'Line Item Group ID', 'Product ID', 'Product Name', 'Scarp Qty', 'Reserve Lot Qty', 'Diiff Qty', 'Processed By', 'Complete', 'Error Step', 'Error Message ',]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = dataApi3;
                var jsonBody = self.bodyExcelData(dataBody, 3);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 50 },
                    { wch: 17 },
                    { wch: 8 },
                    { wch: 8 },
                    { wch: 12 },
                    { wch: 10 },
                    { wch: 18 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 9 },
                    { wch: 15 },
                    { wch: 9 },
                    { wch: 12 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 50 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ConfirmScrapAutoToSAP[Func]FullSummarizeAfterConfirm_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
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
                var alignmentStyle1 = {
                    vertical: 'center',
                    horizontal: 'center',
                }//ตรงกลางช่อง
                var alignmentStyle2 = {
                    vertical: 'center',
                    horizontal: 'left',
                }//ตรงกลางซ้าย
                var alignmentStyle3 = {
                    vertical: 'center',
                    horizontal: 'right',
                }//ตรงกลางขวา
                var borderStyle1 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "thin", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบ
                //-----
                var data = [];
                //-----
                switch (_n) {
                    case 0:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: _data[i][0], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i][1], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i][2], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i][3], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i][4], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i][5], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i][6], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i][7], t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: _data[i][8], t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: _data[i][9], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel1Sheets1
                    case 1:
                        for (var i = 0; i < _data.length; i++) {
                            var data1 = JSON.parse(_data[i][11]);
                            if (data1.reserveLot.length != 0) {
                                for (var l = 0; l < data1.reserveLot.length; l++) {
                                    data[data.length] = [
                                        { v: self.bodyExcelIf(data1.reffShopFloorID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.productionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.productionTaskID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.operationID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.activityID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.lineItemGroupID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.productID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.productName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.scarpQty, 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;" },
                                        { v: self.bodyExcelIf(data1.processedBy, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.reserveLot[l].identifiedStockID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.reserveLot[l].sourceLogisticsAreaID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.reserveLot[l].unitCode, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.reserveLot[l].reserveQty, 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\; " },
                                    ]
                                }
                            } else {
                                data[data.length] = [
                                    { v: self.bodyExcelIf(data1.reffShopFloorID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.productionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.productionTaskID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.operationID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.activityID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.lineItemGroupID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.productID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.productName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.scarpQty, 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;" },
                                    { v: self.bodyExcelIf(data1.processedBy, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: "", t: "s", s: { alignment: alignmentStyle3, border: borderStyle1, }, },
                                ]
                            }
                        }
                        break;//Excel2Sheets1
                    case 2:
                        for (var i = 0; i < _data.length; i++) {
                            var data1 = JSON.parse(_data[i][15]);
                            data[data.length] = [
                                { v: self.bodyExcelIf(data1.reffShopFloorID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productionTaskID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.operationID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.activityID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.lineItemGroupID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.scarpQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;" },
                                { v: self.bodyExcelIf(data1.reserveLotQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\-;" },
                                { v: self.bodyExcelIf(data1.diiffQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\-;" },
                                { v: self.bodyExcelIf(data1.processedBy, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.complete, 0), t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.errorStep, 0), t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.errorMessage, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel3Sheets1
                    case 3:
                        for (var i = 0; i < _data[0].confirmNgByOrderDetail.length; i++) {
                            data[data.length] = [
                                { v: self.bodyExcelIf(_data[0].documentName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].reffShopFloorID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].productionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].productionTaskID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].operationID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].activityID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].lineItemGroupID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].productID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].productName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].scarpQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;" },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].reserveLotQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\-;" },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].diiffQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\-;" },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].processedBy, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].complete, 0), t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].errorStep, 0), t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].errorMessage, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel4Sheets1
                    case 4:
                        for (var i = 0; i < _data.length; i++) {
                            data[data.length] = [
                                { v: self.bodyExcelIf(_data[i][0], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][1], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][2], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel4Sheets1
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
                        break;//if ? _data : ""
                    case 1:
                        data = returnNumber(_data, 2);
                        break;//if ? _data : ""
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

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[14]);
                excelData1 = [];
                postData = {};
                sendDataID = data2.id;
                sendDataTab = 1;
                document.getElementById("divLoading").style.display = "block";
                self.dataShow = false;
                table2.clear().draw();
                self.searchTable2();
                table3.clear().draw();
                self.searchTable3();
                table4.clear().draw();
                self.searchTable4();
                table5.clear().draw();
                self.searchTable5();
                table6.clear().draw();
                self.searchTable6();
                clearTimeout(timeloop1);
                controller1.abort();
                setTimeout(function () { $scope.$apply(); }, 10);
                self.nextBackTab();
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button.btn-danger', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[14]);
                sendDataID = data2.id;
                $('#modalDelete1').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button.btn-primary.Report', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[14]);
                var data3 = {
                    "id": data2.id,
                    "tab": 8
                }
                var jsonText = JSON.stringify(data3)
                var base64 = Base64.encode(jsonText);
                window.open('/viewsReport/R_ConfirmNgByOrder.html?' + base64, '_blank');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button.btn-primary.Excel', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[14]);
                sendDataID = data2.id;
                sendDataTab = 7;
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi4();
            });

            $('#table3 tbody').on('click', 'tr td:nth-of-type(1) button i', function () {
                var index = table3.row($(this).parents('tr')).index();
                var data1 = table3.row(index).data();
                var data2 = JSON.parse(data1[11]);

                var td = $(this)
                td[0].className = "";
                var row = table3.row(td.closest('tr'));
                if (row.child.isShown()) {
                    row.child.hide();
                    td[0].className = "fa fa-circle-plus text-success";
                } else {
                    row.child(format1(data2)).show();
                    td[0].className = "fa fa-circle-minus text-danger";
                }
            });

            $('#table5 tbody').on('click', 'tr td:nth-of-type(18) button', function () {
                var index = table5.row($(this).parents('tr')).index();
                var data1 = table5.row(index).data();
                var data2 = JSON.parse(data1[18]);

                var data3 = document.getElementsByName('nameInput6')
                data3[0].value = data2.errorMessage,
                    data3[1].value = data2.lastXmlText,
                    $('#modalMessage').modal('show');
            });

            $('#table6 tbody').on('click', 'tr td:nth-of-type(15) button', function () {
                var index = table6.row($(this).parents('tr')).index();
                var data1 = table6.row(index).data();
                var data2 = JSON.parse(data1[15]);

                var data3 = document.getElementsByName('nameInput7')
                data3[0].value = data2.errorMessage,
                    $('#modalMessage2').modal('show');
            });

            function format1(data1) {
                var r = '<div class="row m-2" >' +
                    '<div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">' +
                    '<table border="0" style="width: 100%;"><thead>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;">Identified Stock ID</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Source Logistics Area ID</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Unit Code</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Reserve Qty</th>' +
                    '</tr></thead><tbody>';

                for (var i = 0; i < data1.reserveLot.length; i++) {
                    r += '<tr >' +
                        '<td style="text-align:center">' + data1.reserveLot[i].identifiedStockID + '</td>' +
                        '<td style="text-align:center">' + data1.reserveLot[i].sourceLogisticsAreaID + '</td>' +
                        '<td style="text-align:center">' + data1.reserveLot[i].unitCode + '</td>' +
                        '<td style="text-align:center">' + data1.reserveLot[i].reserveQty + '</td>' +
                        '</tr>';
                }

                r += '</tbody></table>' +
                    '</div>' +
                    '</div>';
                return r
            };

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 10;
                var maxRow = 1;
                var dataHeader = [
                    [
                        'Reff Shop Floor ID',
                        'Order ID',
                        'Task ID',
                        'Operation ID',
                        'Activity ID',
                        'Line Item Group ID',
                        'Product ID',
                        'Product Name',
                        'Scarp Qty',
                        'Processed By',
                    ]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table2.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 0);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 17 },
                    { wch: 8 },
                    { wch: 8 },
                    { wch: 12 },
                    { wch: 10 },
                    { wch: 18 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 9 },
                    { wch: 12 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ConfirmScrapAutoToSAP[Func]Detail_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel2 = function () {
                var sheet = '';
                var maxCol = 14;
                var maxRow = 1;
                var dataHeader = [
                    ['Reff Shop Floor ID', 'Order ID', 'Task ID', 'Operation ID', 'Activity ID', 'Line Item Group ID', 'Product ID', 'Product Name', 'Scarp Qty', 'Processed By', 'Identified Stock ID', 'Source Logistics Area ID', 'Unit Code', 'Reserve Qty',]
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
                    { wch: 7 },
                    { wch: 8 },
                    { wch: 8 },
                    { wch: 12 },
                    { wch: 10 },
                    { wch: 18 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 9 },
                    { wch: 12 },
                    { wch: 17 },
                    { wch: 22 },
                    { wch: 10 },
                    { wch: 12 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ConfirmScrapAutoToSAP[Func]Calculate_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel3 = function () {
                var sheet = '';
                var maxCol = 15;
                var maxRow = 1;
                var dataHeader = [
                    ['Reff Shop Floor ID', 'Order ID', 'Task ID', 'Operation ID', 'Activity ID', 'Line Item Group ID', 'Product ID', 'Product Name', 'Scarp Qty', 'Reserve Lot Qty', 'Diiff Qty', 'Processed By', 'Complete', 'Error Step', 'Error Message ',]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table6.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 2);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 17 },
                    { wch: 8 },
                    { wch: 8 },
                    { wch: 12 },
                    { wch: 10 },
                    { wch: 18 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 9 },
                    { wch: 15 },
                    { wch: 9 },
                    { wch: 12 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 50 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ConfirmScrapAutoToSAP[Func]SummarizeAfterConfirm_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel4 = function () {
                var sheet = '';
                var maxCol = 16;
                var maxRow = 1;
                var dataHeader = [
                    ['Document Name', 'Reff Shop Floor ID', 'Order ID', 'Task ID', 'Operation ID', 'Activity ID', 'Line Item Group ID', 'Product ID', 'Product Name', 'Scarp Qty', 'Reserve Lot Qty', 'Diiff Qty', 'Processed By', 'Complete', 'Error Step', 'Error Message ',]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = dataApi3;
                var jsonBody = self.bodyExcelData(dataBody, 3);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 50 },
                    { wch: 17 },
                    { wch: 8 },
                    { wch: 8 },
                    { wch: 12 },
                    { wch: 10 },
                    { wch: 18 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 9 },
                    { wch: 15 },
                    { wch: 9 },
                    { wch: 12 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 50 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ConfirmScrapAutoToSAP[Func]FullSummarizeAfterConfirm_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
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
                var alignmentStyle1 = {
                    vertical: 'center',
                    horizontal: 'center',
                }//ตรงกลางช่อง
                var alignmentStyle2 = {
                    vertical: 'center',
                    horizontal: 'left',
                }//ตรงกลางซ้าย
                var alignmentStyle3 = {
                    vertical: 'center',
                    horizontal: 'right',
                }//ตรงกลางขวา
                var borderStyle1 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "thin", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบ
                //-----
                var data = [];
                //-----
                switch (_n) {
                    case 0:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: _data[i][0], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i][1], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i][2], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i][3], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i][4], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i][5], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i][6], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i][7], t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: _data[i][8], t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: _data[i][9], t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel1Sheets1
                    case 1:
                        for (var i = 0; i < _data.length; i++) {
                            var data1 = JSON.parse(_data[i][11]);
                            if (data1.reserveLot.length != 0) {
                                for (var l = 0; l < data1.reserveLot.length; l++) {
                                    data[data.length] = [
                                        { v: self.bodyExcelIf(data1.reffShopFloorID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.productionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.productionTaskID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.operationID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.activityID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.lineItemGroupID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.productID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.productName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.scarpQty, 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;" },
                                        { v: self.bodyExcelIf(data1.processedBy, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.reserveLot[l].identifiedStockID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.reserveLot[l].sourceLogisticsAreaID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.reserveLot[l].unitCode, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                        { v: self.bodyExcelIf(data1.reserveLot[l].reserveQty, 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\; " },
                                    ]
                                }
                            } else {
                                data[data.length] = [
                                    { v: self.bodyExcelIf(data1.reffShopFloorID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.productionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.productionTaskID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.operationID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.activityID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.lineItemGroupID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.productID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.productName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1.scarpQty, 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;" },
                                    { v: self.bodyExcelIf(data1.processedBy, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: "", t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: "", t: "s", s: { alignment: alignmentStyle3, border: borderStyle1, }, },
                                ]
                            }
                        }
                        break;//Excel2Sheets1
                    case 2:
                        for (var i = 0; i < _data.length; i++) {
                            var data1 = JSON.parse(_data[i][15]);
                            data[data.length] = [
                                { v: self.bodyExcelIf(data1.reffShopFloorID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productionTaskID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.operationID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.activityID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.lineItemGroupID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.scarpQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;" },
                                { v: self.bodyExcelIf(data1.reserveLotQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\-;" },
                                { v: self.bodyExcelIf(data1.diiffQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\-;" },
                                { v: self.bodyExcelIf(data1.processedBy, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.complete, 0), t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.errorStep, 0), t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.errorMessage, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel3Sheets1
                    case 3:
                        for (var i = 0; i < _data[0].confirmNgByOrderDetail.length; i++) {
                            data[data.length] = [
                                { v: self.bodyExcelIf(_data[0].documentName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].reffShopFloorID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].productionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].productionTaskID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].operationID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].activityID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].lineItemGroupID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].productID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].productName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].scarpQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;" },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].reserveLotQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\-;" },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].diiffQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\-;" },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].processedBy, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].complete, 0), t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].errorStep, 0), t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[0].confirmNgByOrderDetail[i].errorMessage, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel4Sheets1
                    case 4:
                        for (var i = 0; i < _data.length; i++) {
                            data[data.length] = [
                                { v: self.bodyExcelIf(_data[i][0], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][1], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][2], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel4Sheets1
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
                        break;//if ? _data : ""
                    case 1:
                        data = returnNumber(_data, 2);
                        break;//if ? _data : ""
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

            document.getElementById("divLoading").style.display = "none";

        }]);