//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {

            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var postData1 = {};
            var dataApi1 = [];
            var dataApi2 = [];
            var excelData1 = [];
            var sendDataID = '';
            var sendDataTab = '';
            var sendDataStatus = '';
            var sendRowID = '';
            var sendCheck = [];
            var checkboxTable3 = null;
            var checkboxRowTable3 = null;
            let controller1 = new AbortController();
            let signal1 = controller1.signal;
            let controller2 = new AbortController();
            let signal2 = controller2.signal;
            let timeloop1;
            let timeloop2;

            this.searchTable1 = function () {
                $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([2, 3, 4, 7], i);
                    if (r) {
                        table1.column(i).search('').draw();
                        switch (i) {
                            case 2: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:100px" />'); break;
                            case 4: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:130px" />'); break;
                            case 7: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:80px" />'); break;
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
                    var r = _.contains([0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12], i);
                    if (r) {
                        table2.column(i).search('').draw();
                        switch (i) {
                            case 2: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:79px" />'); break;
                            case 3: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:64px" />'); break;
                            case 4: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:116px" />'); break;
                            case 8: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:50px" />'); break;
                            case 9: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:99px" />'); break;
                            case 10: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:61px" />'); break;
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
                    var r = _.contains([0, 1, 2, 3, 4, 5, 6, 8, 9, 16, 17], i);
                    if (r) {
                        table3.column(i).search('').draw();
                        switch (i) {
                            case 0: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:130px" />'); break;
                            case 1: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:130px" />'); break;
                            case 2: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:80px" />'); break;
                            case 3: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:70px" />'); break;
                            case 4: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:50px" />'); break;
                            case 8: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:100px" />'); break;
                            case 16: $(this).html('<div class="icheck-primary my-0"><input type="checkbox"  style="width:0px" id="checkboxTable1"><label for="checkboxTable1">Not Complete</label></div>'); break;
                            case 17: $(this).html('<div class="icheck-primary my-0"><input type="checkbox"  style="width:0px" id="checkboxTable2"><label for="checkboxTable2">ข้อมูลผิดพลาด</label></div>'); break;
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:150px" />');
                        }
                        if (i == 16) {
                            $.fn.dataTable.ext.search = [];
                            $('#checkboxTable1', this).on('change', function () {
                                checkboxTable1 = this.checked;
                                $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                    if (settings.sTableId == 'table3') {
                                        var data1 = data[19];
                                        if (data1 !== undefined) {
                                            var jsonText = JSON.parse(data1)
                                            if (checkboxTable1) {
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
                                table3.draw();
                            });
                        } else if (i == 17) {
                            $.fn.dataTable.ext.search = [];
                            $('#checkboxTable2', this).on('change', function () {
                                checkboxTable2 = this.checked;
                                $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                    if (settings.sTableId == 'table3') {
                                        var data1 = data[19];
                                        if (data1 !== undefined) {
                                            var jsonText = JSON.parse(data1)
                                            if (checkboxTable2) {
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
                                table3.draw();
                            });
                        } else {
                            $('input.search', this).on('keyup change clear', function () {
                                if (table3.column(i).search() !== this.value) {
                                    table3
                                        .column(i)
                                        .search(this.value)
                                        .draw();
                                }
                            });
                        }
                    }
                });
            }

            this.searchTable4 = function () {
                $('#table4 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([0, 1, 2, 3, 4, 5, 6, 7, 9, 10], i);
                    if (r) {
                        table4.column(i).search('').draw();
                        switch (i) {
                            case 0:
                                if (dataApi2.length != 0) {
                                    if (dataApi2[0].status == 5) {
                                        if (!_.contains(sendCheck, false)) {
                                            $(this).html('<div class="icheck-primary my-0"><input type="checkbox" style="width:0px" id="checkboxTable3" checked><label for="checkboxTable3" >Check All</label></div>');
                                        } else {
                                            $(this).html('<div class="icheck-primary my-0"><input type="checkbox" style="width:0px" id="checkboxTable3"><label for="checkboxTable3">Check All</label></div>');
                                        }
                                    } else {
                                        $(this).html('<div class="icheck-primary my-0"><input type="checkbox" style="width:0px" id="checkboxTable3" disabled><label for="checkboxTable3">Check All</label></div>');
                                    }
                                }
                                break;
                            case 1: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:130px" />'); break;
                            case 2: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:120px" />'); break;
                            case 3: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:80px" />'); break;
                            case 4: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:70px" />'); break;
                            case 5: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:120px" />'); break;
                            case 9: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:100px" />'); break;
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:150px" />');
                        }
                        if (i == 0) {
                            $.fn.dataTable.ext.search = [];
                            $('#checkboxTable3', this).on('change', function () {
                                checkboxTable3 = this.checked;
                                $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                    if (settings.sTableId == 'table4') {
                                        if (data != null) {
                                            sendCheck[dataIndex] = checkboxTable3;
                                            if (checkboxTable3) {
                                                data[0] = '<div style="display: flex;align-items: center;justify-content: center;"><input type="checkbox" checked></div>';
                                            } else {
                                                data[0] = '<div style="display: flex;align-items: center;justify-content: center;"><input type="checkbox"></div>';
                                            }
                                            $('#table4').dataTable().fnUpdate(data, dataIndex, undefined, false);
                                        }
                                    }
                                    return true;
                                });
                                table4.draw();
                                self.putDataApi3();
                            });
                        } else {
                            $('input.search', this).on('keyup change clear', function () {
                                if (table4.column(i).search() !== this.value) {
                                    table4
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
                    { 'targets': [9], "visible": false },
                ],
                "createdRow": function (row, data, index) {
                    var data1 = JSON.parse(data[9])
                    switch (data1.statusCode) {
                        case 0: $('td', row).eq(7).css("font-weight", "bold"); $('td', row).eq(7).css("color", "red"); break;
                        case 1: $('td', row).eq(7).css("font-weight", "bold"); $('td', row).eq(7).css("color", "#ffc107"); break;
                        case 2: $('td', row).eq(7).css("font-weight", "bold"); $('td', row).eq(7).css("color", "#ffc107"); break;
                        case 3: $('td', row).eq(7).css("font-weight", "bold"); $('td', row).eq(7).css("color", "oranges"); break;
                        case 4: $('td', row).eq(7).css("font-weight", "bold"); $('td', row).eq(7).css("color", "purple"); break;
                        case 5: $('td', row).eq(7).css("font-weight", "bold"); $('td', row).eq(7).css("color", "#ffc107"); break;
                        case 6: $('td', row).eq(7).css("font-weight", "bold"); $('td', row).eq(7).css("color", "green"); break;
                        case 7: $('td', row).eq(7).css("font-weight", "bold"); $('td', row).eq(7).css("color", "red"); break;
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
                            controller1.abort();
                            clearTimeout(timeloop1);
                            controller1 = new AbortController();
                            signal1 = controller1.signal;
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
                'columnDefs': [
                    { 'targets': [13], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            self.searchTable2();

            var table3 = $("#table3").DataTable({
                'columnDefs': [
                    { 'targets': [19], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            self.searchTable3();

            var table4 = $("#table4").DataTable({
                'columnDefs': [
                    { 'targets': [13], "visible": false },
                ],
                //"buttons": [
                //    {
                //        'text': 'New',
                //        'className': 'btn btn-info mt-1 mr-1 mb-1',
                //        'action': function (e, dt, node, config) {
                //            console.log(table4.data());
                //        }
                //    },
                //],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
                //"dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            self.searchTable4();

            bsCustomFileInput.init();

            $('#input1').on('click', '', function () {
                if (this.value != "") {
                    this.value = "";
                    excelData1 = [];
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
                                    if (worksheet['A1'].v.toUpperCase() != 'PRODUCTIONORDERID') {
                                        pass = false;
                                    }
                                    if (worksheet['B1'].v.toUpperCase() != 'PRODUCTIONTASKID') {
                                        pass = false;
                                    }
                                    if (worksheet['C1'].v.toUpperCase() != 'OPERATIONID') {
                                        pass = false;
                                    }
                                    if (worksheet['D1'].v.toUpperCase() != 'ACTIVITYID') {
                                        pass = false;
                                    }
                                    if (worksheet['E1'].v.toUpperCase() != 'LINEITEMGROUPID') {
                                        pass = false;
                                    }
                                    if (worksheet['F1'].v.toUpperCase() != 'PRODUCTID') {
                                        pass = false;
                                    }
                                    if (worksheet['G1'].v.toUpperCase() != 'PRODUCTNAME') {
                                        pass = false;
                                    }
                                    if (worksheet['H1'].v.toUpperCase() != 'QUANTITY') {
                                        pass = false;
                                    }
                                    if (worksheet['I1'].v.toUpperCase() != 'USERID') {
                                        pass = false;
                                    }
                                    if (worksheet['J1'].v.toUpperCase() != 'IDENTIFIEDSTOCK') {
                                        pass = false;
                                    }
                                    if (worksheet['K1'].v.toUpperCase() != 'UNITCODE') {
                                        pass = false;
                                    }
                                    if (worksheet['L1'].v.toUpperCase() != 'SOURCELOGISTICSAREAID') {
                                        pass = false;
                                    }
                                    if (worksheet['M1'].v.toUpperCase() != 'TARGETLOGISTICSAREAID') {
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
                                            var worksheetK = worksheet['K' + i];
                                            var worksheetL = worksheet['L' + i];
                                            var worksheetM = worksheet['M' + i];
                                            if (worksheetA !== undefined ||
                                                worksheetB !== undefined ||
                                                worksheetC !== undefined ||
                                                worksheetD !== undefined ||
                                                worksheetE !== undefined ||
                                                worksheetF !== undefined ||
                                                worksheetG !== undefined ||
                                                worksheetH !== undefined ||
                                                worksheetI !== undefined ||
                                                worksheetJ !== undefined ||
                                                worksheetK !== undefined ||
                                                worksheetL !== undefined ||
                                                worksheetM !== undefined) {
                                                var A = worksheetA === undefined ? "" : Number(worksheetA.v);
                                                var B = worksheetB === undefined ? "" : Number(worksheetB.v);
                                                var C = worksheetC === undefined ? "" : worksheetC.v;
                                                var D = worksheetD === undefined ? "" : worksheetD.v;
                                                var E = worksheetE === undefined ? "" : Number(worksheetE.v);
                                                var F = worksheetF === undefined ? "" : worksheetF.v;
                                                var G = worksheetG === undefined ? "" : worksheetG.v;
                                                var H = worksheetH === undefined ? "" : Number(worksheetH.v);
                                                var I = worksheetI === undefined ? "" : worksheetI.v.toString();
                                                var J = worksheetJ === undefined ? "" : worksheetJ.v;
                                                var K = worksheetK === undefined ? "" : worksheetK.v;
                                                var L = worksheetL === undefined ? "" : worksheetL.v;
                                                var M = worksheetM === undefined ? "" : worksheetM.v;
                                                excelData1[excelData1.length] = {
                                                    "productionOrderID": A,
                                                    "productionTaskID": B,
                                                    "operationID": C,
                                                    "activityID": D,
                                                    "lineItemGroupID": E,
                                                    "productID": F,
                                                    "productName": G,
                                                    "quantity": H,
                                                    "processedBy": I,
                                                    "identifiedStock": J,
                                                    "unitCode": K,
                                                    "sourceLogisticsAreaID": L,
                                                    "targetLogisticsAreaID": M,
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
                    excelData1 = [];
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
                                    if (worksheet['A1'].v.toUpperCase() != 'PRODUCTIONORDERID') {
                                        pass = false;
                                    }
                                    if (worksheet['B1'].v.toUpperCase() != 'PRODUCTIONTASKID') {
                                        pass = false;
                                    }
                                    if (worksheet['C1'].v.toUpperCase() != 'OPERATIONID') {
                                        pass = false;
                                    }
                                    if (worksheet['D1'].v.toUpperCase() != 'ACTIVITYID') {
                                        pass = false;
                                    }
                                    if (worksheet['E1'].v.toUpperCase() != 'LINEITEMGROUPID') {
                                        pass = false;
                                    }
                                    if (worksheet['F1'].v.toUpperCase() != 'PRODUCTID') {
                                        pass = false;
                                    }
                                    if (worksheet['G1'].v.toUpperCase() != 'PRODUCTNAME') {
                                        pass = false;
                                    }
                                    if (worksheet['H1'].v.toUpperCase() != 'QUANTITY') {
                                        pass = false;
                                    }
                                    if (worksheet['I1'].v.toUpperCase() != 'USERID') {
                                        pass = false;
                                    }
                                    if (worksheet['J1'].v.toUpperCase() != 'IDENTIFIEDSTOCK') {
                                        pass = false;
                                    }
                                    if (worksheet['K1'].v.toUpperCase() != 'UNITCODE') {
                                        pass = false;
                                    }
                                    if (worksheet['L1'].v.toUpperCase() != 'SOURCELOGISTICSAREAID') {
                                        pass = false;
                                    }
                                    if (worksheet['M1'].v.toUpperCase() != 'TARGETLOGISTICSAREAID') {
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
                                            var worksheetK = worksheet['K' + i];
                                            var worksheetL = worksheet['L' + i];
                                            var worksheetM = worksheet['M' + i];
                                            if (worksheetA !== undefined ||
                                                worksheetB !== undefined ||
                                                worksheetC !== undefined ||
                                                worksheetD !== undefined ||
                                                worksheetE !== undefined ||
                                                worksheetF !== undefined ||
                                                worksheetG !== undefined ||
                                                worksheetH !== undefined ||
                                                worksheetI !== undefined ||
                                                worksheetJ !== undefined ||
                                                worksheetK !== undefined ||
                                                worksheetL !== undefined ||
                                                worksheetM !== undefined) {
                                                var A = worksheetA === undefined ? "" : Number(worksheetA.v);
                                                var B = worksheetB === undefined ? "" : Number(worksheetB.v);
                                                var C = worksheetC === undefined ? "" : worksheetC.v;
                                                var D = worksheetD === undefined ? "" : worksheetD.v;
                                                var E = worksheetE === undefined ? "" : Number(worksheetE.v);
                                                var F = worksheetF === undefined ? "" : worksheetF.v;
                                                var G = worksheetG === undefined ? "" : worksheetG.v;
                                                var H = worksheetH === undefined ? "" : Number(worksheetH.v);
                                                var I = worksheetI === undefined ? "" : worksheetI.v.toString();
                                                var J = worksheetJ === undefined ? "" : worksheetJ.v;
                                                var K = worksheetK === undefined ? "" : worksheetK.v;
                                                var L = worksheetL === undefined ? "" : worksheetL.v;
                                                var M = worksheetM === undefined ? "" : worksheetM.v;
                                                excelData1[excelData1.length] = {
                                                    "productionOrderID": A,
                                                    "productionTaskID": B,
                                                    "operationID": C,
                                                    "activityID": D,
                                                    "lineItemGroupID": E,
                                                    "productID": F,
                                                    "productName": G,
                                                    "quantity": H,
                                                    "processedBy": I,
                                                    "identifiedStock": J,
                                                    "unitCode": K,
                                                    "sourceLogisticsAreaID": L,
                                                    "targetLogisticsAreaID": M,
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

            this.modalMessageFetch = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
            };

            this.getDataApi1 = function () {
                fetch(linkAPI() + '/apiTLP/ProductionAutoMake/Get_All_AutoMake', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal1,
                }).then((response) => {
                    if (response.ok) {
                        return response.json();
                    }
                    return Promise.reject(response);
                }).then((data) => {
                    dataApi1 = [];
                    dataApi1 = data;
                    self.dataTable1();
                    timeloop1 = setTimeout(function () {
                        self.getDataApi1();
                    }, (5 * 60 * 1000));
                    document.getElementById("divLoading").style.display = "none";
                }).catch((error) => {
                    console.log(error);
                    console.log(error.json());
                    if (error.status >= 400 && error.status <= 499) {
                        self.modalMessageFetch.method = 'GET';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalWarning').modal('show');
                    } else if (error.status >= 500) {
                        self.modalMessageFetch.method = 'GET';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalError').modal('show');
                    } else {
                        $('#modalErrorFetch').modal('show');
                    }
                    setTimeout(function () { $scope.$apply(); }, 10);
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
                    col[2] = dataApi1[i].docId;
                    col[3] = dataApi1[i].documentName;
                    col[4] = dataApi1[i].importStatusName;
                    col[5] = returnNumber(dataApi1[i].importCount, 0);
                    col[6] = returnDate(dataApi1[i].completeDate, 4);
                    col[7] = dataApi1[i].statusName;
                    col[8] = returnDate(dataApi1[i].createDate, 4);
                    col[9] = JSON.stringify(dataApi1[i]);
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

            this.clickNew = function () {
                var input = document.getElementsByName('nameInput1');
                input[0].value = "";
                $('#input1').value = ""
                $('#input1').next('.custom-file-label').html('Choose file');
                excelData1 = [];
                $('#modalNewData1').modal('show');
            }

            this.clickModalSave = function () {
                var input = document.getElementsByName('nameInput1');
                var mess = "";
                postData1 = {
                    "documentName": input[0].value,
                    "matType": "OS",
                    "pD_AutoMake_Details": excelData1
                }

                if (postData1.documentName == "") {
                    mess = "กรุณากรอกชื่อ";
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
                var data = JSON.stringify(postData1);

                document.getElementById("divLoading").style.display = "block";
                fetch(linkAPI() + '/apiTLP/ProductionAutoMake/Create_Doc_AutoMake', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    body: data,
                }).then((response) => {
                    if (response.ok) {
                        return response.json();
                    }
                    return Promise.reject(response);
                }).then((data) => {
                    self.searchTable1();
                    controller1.abort();
                    clearTimeout(timeloop1);
                    controller1 = new AbortController();
                    signal1 = controller1.signal;
                    self.getDataApi1();
                }).catch((error) => {
                    console.log(error);
                    console.log(error.json());
                    if (error.status >= 400 && error.status <= 499) {
                        self.modalMessageFetch.method = 'POST';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalWarning').modal('show');
                    } else if (error.status >= 500) {
                        self.modalMessageFetch.method = 'POST';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalError').modal('show');
                    } else {
                        $('#modalErrorFetch').modal('show');
                    }
                    setTimeout(function () { $scope.$apply(); }, 10);
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.clickModalDelete1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalDelete1').modal('hide');
                self.putDataApi1();
            }

            this.putDataApi1 = function () {
                fetch(linkAPI() + '/apiTLP/ProductionAutoMake/Doc_Cancel?Id=' + sendDataID, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    }
                }).then((response) => {
                    if (response.ok) {
                        return response.json();
                    }
                    return Promise.reject(response);
                }).then((data) => {
                    self.searchTable1();
                    controller1.abort();
                    clearTimeout(timeloop1);
                    controller1 = new AbortController();
                    signal1 = controller1.signal;
                    self.getDataApi1();
                }).catch((error) => {
                    console.log(error);
                    console.log(error.json());
                    if (error.status >= 400 && error.status <= 499) {
                        self.modalMessageFetch.method = 'PUT';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalWarning').modal('show');
                    } else if (error.status >= 500) {
                        self.modalMessageFetch.method = 'PUT';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalError').modal('show');
                    } else {
                        $('#modalErrorFetch').modal('show');
                    }
                    setTimeout(function () { $scope.$apply(); }, 10);
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.clickBack = function () {
                sendDataTab--;
                clearTimeout(timeloop2);
                controller2.abort();
                if (sendDataTab <= 0) {
                    self.dataShow = true;
                    controller1 = new AbortController();
                    signal1 = controller1.signal;
                    self.getDataApi1();
                    setTimeout(function () { $scope.$apply(); }, 10);
                } else {
                    self.nextBackTab();
                }
            }

            this.clickNext = function () {
                sendDataTab++;
                clearTimeout(timeloop2);
                controller2.abort();
                if (sendDataTab >= 6) {
                    self.dataShow = true;
                    controller1 = new AbortController();
                    signal1 = controller1.signal;
                    self.getDataApi1();
                    setTimeout(function () { $scope.$apply(); }, 10);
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
                document.getElementById("divLoading").style.display = "block";
                controller2 = new AbortController();
                signal2 = controller2.signal;
                self.getDataApi2();
                setTimeout(function () { $scope.$apply(); }, 10);
            }

            this.getDataApi2 = function () {
                fetch(linkAPI() + '/apiTLP/ProductionAutoMake/Get_Doc_AutoMake?Id=' + sendDataID + '&Tab=' + sendDataTab, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal2,
                }).then((response) => {
                    if (response.ok) {
                        return response.json();
                    }
                    return Promise.reject(response);
                }).then((data) => {
                    dataApi2 = [];
                    dataApi2 = data;
                    switch (sendDataTab) {
                        case 1:
                            self.dataTab1();
                            timeloop2 = setTimeout(function () {
                                self.getDataApi2();
                            }, (5 * 60 * 1000));
                            break;
                        case 2:
                            self.dataTab2();
                            timeloop2 = setTimeout(function () {
                                self.getDataApi2();
                            }, (5 * 60 * 1000));
                            break;
                        case 3:
                            self.dataTab3();
                            if (dataApi2 != null) {
                                if (dataApi2[0].status == 2 || dataApi2[0].status == 3) {
                                    timeloop2 = setTimeout(function () {
                                        self.getDataApi2();
                                    }, (5 * 1000));
                                } else {
                                    timeloop2 = setTimeout(function () {
                                        self.getDataApi2();
                                    }, (1 * 60 * 1000));
                                }
                            } else {
                                timeloop2 = setTimeout(function () {
                                    self.getDataApi2();
                                }, (1 * 60 * 1000));
                            }
                            break;
                        case 4:
                            self.dataTab4();
                            break;
                        case 5:
                            self.dataTab5();
                            break;
                        case 6:
                            self.getFileExcel1();
                            break;
                    }
                    document.getElementById("divLoading").style.display = "none";
                }).catch((error) => {
                    console.log(error);
                    console.log(error.json());
                    if (error.status >= 400 && error.status <= 499) {
                        self.modalMessageFetch.method = 'GET';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalWarning').modal('show');
                    } else if (error.status >= 500) {
                        self.modalMessageFetch.method = 'GET';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalError').modal('show');
                    } else {
                        $('#modalErrorFetch').modal('show');
                    }
                    setTimeout(function () { $scope.$apply(); }, 10);
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.dataTab1 = function () {
                var input1 = document.getElementsByName('nameInput2');
                input1[0].value = dataApi2[0].docId;
                input1[1].value = dataApi2[0].documentName;
                input1[2].value = dataApi2[0].importStatusName;
                input1[3].value = dataApi2[0].importCount;
                input1[4].value = returnDate(dataApi2[0].completeDate, 4);
                input1[5].value = dataApi2[0].statusName;
                input1[6].value = returnDate(dataApi2[0].createDate, 4);
            }

            this.dataTab2 = function () {
                var input1 = document.getElementsByName('nameInput3');
                self.dataTable2();
                if (table2.data().length != 0) {
                    input1[0].disabled = true
                    input1[1].disabled = false
                } else {
                    input1[0].disabled = false
                    input1[1].disabled = true
                }
            }

            this.dataTab3 = function () {
                var input1 = document.getElementsByName('nameInput4');
                input1[0].disabled = true;
                input1[1].disabled = true;
                input1[2].value = '';
                if (dataApi2 != null) {
                    if (dataApi2[0].status == 1 || dataApi2[0].status == 4) {
                        input1[0].disabled = false;
                    }

                    if (dataApi2[0].status == 2 || dataApi2[0].status == 3) {
                        input1[1].disabled = false;
                    }
                    switch (dataApi2[0].status) {
                        case 0:
                            input1[2].value = 'Cancel';
                            break;
                        case 1:
                            input1[2].value = 'Create';
                            break;
                        case 2:
                            input1[2].value = 'รอตัดรายการ Make ตาม Order';
                            break;
                        case 3:
                            input1[2].value = 'กำลังทำรายการตัด Make ตาม Order';
                            break;
                        case 4:
                            input1[2].value = 'หยุดทำรายการตัด Make ตาม Order';
                            break;
                        case 5:
                            input1[2].value = 'Finish But Some Record Are Wrong';
                            break;
                        case 6:
                            input1[2].value = 'Complete';
                            break;
                        case 7:
                            input1[2].value = 'Exception Error ( Make ReserveLot )';
                            break;
                    }
                    input1[3].style.width = dataApi2[0].progressPercent + '%';
                    input1[4].innerHTML = returnNumber(dataApi2[0].progressPercent, 1) + '%';
                    input1[5].innerHTML = '(' + dataApi2[0].progressRows + ')';
                    self.dataTable3();
                } else {
                    table3.clear().draw();
                    input1[3].style.width = '0%';
                    input1[4].innerHTML = '';
                    input1[5].innerHTML = '';
                }
            }

            this.dataTab4 = function () {
                self.dataTable4();
            }

            this.dataTab5 = function () {
                var input1 = document.getElementsByName('nameInput6');
                input1[0].disabled = false;
                input1[1].value = '';
                input1[2].value = '';

                if (dataApi2[0].moveConfirmationID != null && dataApi2[0].moveDate != null) {
                    input1[0].disabled = true;
                    input1[1].value = dataApi2[0].moveConfirmationID;
                    input1[2].value = returnDate(dataApi2[0].moveDate, 4);
                }
                setTimeout(function () { $scope.$apply(); }, 10);
            }

            this.clickPostDataApi3 = function () {
                self.postDataApi3();
            }

            this.postDataApi3 = function () {
                document.getElementById("divLoading").style.display = "block";

                fetch(linkAPI() + '/apiTLP/ProductionAutoMake/GoodsMovementErrorRows?Id=' + sendDataID, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                }).then((response) => {
                    if (response.ok) {
                        return response.json();
                    }
                    return Promise.reject(response);
                }).then((data) => {
                    dataApi2 = [];
                    dataApi2 = data;
                    self.dataTab5();
                    document.getElementById("divLoading").style.display = "none";
                }).catch((error) => {
                    console.log(error);
                    console.log(error.json());
                    if (error.status >= 400 && error.status <= 499) {
                        self.modalMessageFetch.method = 'POST';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalWarning').modal('show');
                    } else if (error.status >= 500) {
                        self.modalMessageFetch.method = 'POST';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalError').modal('show');
                    } else {
                        $('#modalErrorFetch').modal('show');
                    }
                    setTimeout(function () { $scope.$apply(); }, 10);
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.dataTable2 = function () {
                var info1 = table2.page.info();
                var data1 = dataApi2;
                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < data1.length; i++) {
                    var col = [];
                    col[0] = data1[i].productionOrderID;
                    col[1] = data1[i].productionTaskID;
                    col[2] = data1[i].operationID;
                    col[3] = data1[i].activityID;
                    col[4] = data1[i].lineItemGroupID;
                    col[5] = data1[i].productID;
                    col[6] = data1[i].productName;
                    col[7] = returnNumber(data1[i].quantity, 1)
                    col[8] = data1[i].processedBy;
                    col[9] = data1[i].identifiedStock;
                    col[10] = data1[i].unitCode;
                    col[11] = data1[i].sourceLogisticsAreaID;
                    col[12] = data1[i].targetLogisticsAreaID;
                    col[13] = JSON.stringify(data1[i]);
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
                    $('#modalPost2').modal('show');
                } else {
                    self.errorSave = 'กรุณาใส่ Excel';
                    $('#modalErrorSave').modal('show');
                }
            }

            this.clickModalPost2 = function () {
                $('#modalPost2').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                self.postDataApi2();
            }

            this.postDataApi2 = function () {
                var data = JSON.stringify(excelData1);
                fetch(linkAPI() + '/apiTLP/ProductionAutoMake/Import_Detail_AutoMake?Id=' + sendDataID, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    body: data,
                }).then((response) => {
                    if (response.ok) {
                        return response.json();
                    }
                    return Promise.reject(response);
                }).then((data) => {
                    self.searchTable2();
                    controller2.abort();
                    clearTimeout(timeloop2);
                    controller2 = new AbortController();
                    signal2 = controller2.signal;
                    self.getDataApi2();
                }).catch((error) => {
                    console.log(error);
                    console.log(error.json());
                    if (error.status >= 400 && error.status <= 499) {
                        self.modalMessageFetch.method = 'POST';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalWarning').modal('show');
                    } else if (error.status >= 500) {
                        self.modalMessageFetch.method = 'POST';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalError').modal('show');
                    } else {
                        $('#modalErrorFetch').modal('show');
                    }
                    setTimeout(function () { $scope.$apply(); }, 10);
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.clickRemove = function () {
                $('#modalDelete2').modal('show');
            }

            this.clickModalDelete2 = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalDelete2').modal('hide');
                self.deleteDataApi1();
            }

            this.deleteDataApi1 = function () {
                fetch(linkAPI() + '/apiTLP/ProductionAutoMake/Import_Remove?Id=' + sendDataID, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                }).then((response) => {
                    if (response.ok) {
                        return response.json();
                    }
                    return Promise.reject(response);
                }).then((data) => {
                    self.searchTable2();
                    controller2.abort();
                    clearTimeout(timeloop2);
                    controller2 = new AbortController();
                    signal2 = controller2.signal;
                    self.getDataApi2();
                }).catch((error) => {
                    console.log(error);
                    console.log(error.json());
                    if (error.status >= 400 && error.status <= 499) {
                        self.modalMessageFetch.method = 'DELETE';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalWarning').modal('show');
                    } else if (error.status >= 500) {
                        self.modalMessageFetch.method = 'DELETE';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalError').modal('show');
                    } else {
                        $('#modalErrorFetch').modal('show');
                    }
                    setTimeout(function () { $scope.$apply(); }, 10);
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.dataTable3 = function () {
                var info1 = table3.page.info();
                var data1 = dataApi2[0].pD_AutoMake_Details;
                table3.clear().draw();
                var dataTable3 = [];
                for (var i = 0; i < data1.length; i++) {
                    var col = [];
                    col[0] = data1[i].productionOrderID;
                    col[1] = data1[i].productionTaskID;
                    col[2] = data1[i].operationID;
                    col[3] = data1[i].activityID;
                    col[4] = data1[i].lineItemGroupID;
                    col[5] = data1[i].productID;
                    col[6] = data1[i].productName;
                    col[7] = self.returnDataTable3(data1[i].quantity, i, 0);
                    col[8] = data1[i].identifiedStock;
                    col[9] = data1[i].targetLogisticsAreaID;
                    col[10] = self.returnDataTable3(data1[i].completeStep_1, i, 1);
                    col[11] = self.returnDataTable3(data1[i].completeStep_2, i, 1);
                    col[12] = self.returnDataTable3(data1[i].completeStep_3, i, 1);
                    col[13] = self.returnDataTable3(data1[i].completeStep_4, i, 1);
                    col[14] = self.returnDataTable3(data1[i].completeStep_5, i, 1);
                    col[15] = self.returnDataTable3(data1[i].completeStep_6, i, 1);
                    col[16] = self.returnDataTable3(data1[i].complete, i, 1);
                    col[17] = self.returnDataTable3(data1[i].errorStep, i, 2);
                    col[18] = '<button type="button" class="btn btn-primary py-0">View</button>';//data1[i].errorMessage;
                    //col[19] = data1[i].lastXmlText;
                    col[19] = JSON.stringify(data1[i]);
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

            this.clickReady = function () {
                document.getElementById("divLoading").style.display = "block";
                sendDataStatus = 2;
                self.putDataApi2();
            }

            this.clickStop = function () {
                document.getElementById("divLoading").style.display = "block";
                sendDataStatus = 4;
                self.putDataApi2();
            }

            this.putDataApi2 = function () {
                fetch(linkAPI() + '/apiTLP/ProductionAutoMake/Change_Status_ReserveLot?Id=' + sendDataID + '&Status=' + sendDataStatus, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                }).then((response) => {
                    if (response.ok) {
                        return response.json();
                    }
                    return Promise.reject(response);
                }).then((data) => {
                    self.searchTable2();
                    controller2.abort();
                    clearTimeout(timeloop2);
                    controller2 = new AbortController();
                    signal2 = controller2.signal;
                    self.getDataApi2();
                }).catch((error) => {
                    console.log(error);
                    console.log(error.json());
                    if (error.status >= 400 && error.status <= 499) {
                        self.modalMessageFetch.method = 'PUT';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalWarning').modal('show');
                    } else if (error.status >= 500) {
                        self.modalMessageFetch.method = 'PUT';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalError').modal('show');
                    } else {
                        $('#modalErrorFetch').modal('show');
                    }
                    setTimeout(function () { $scope.$apply(); }, 10);
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.dataTable4 = function () {
                var info1 = table4.page.info();
                var data1 = dataApi2[0].pD_AutoMake_Details;
                table4.clear().draw();
                var dataTable4 = [];
                sendCheck = [];
                for (var i = 0; i < data1.length; i++) {
                    sendCheck[i] = data1[i].moveWait;
                    var col = [];
                    col[0] = self.returnDataTable4(dataApi2, i, 0);
                    col[1] = data1[i].productionOrderID;
                    col[2] = data1[i].productionTaskID;
                    col[3] = data1[i].operationID;
                    col[4] = data1[i].activityID;
                    col[5] = data1[i].lineItemGroupID;
                    col[6] = data1[i].productID;
                    col[7] = data1[i].productName;
                    col[8] = returnNumber(data1[i].quantity, 1)
                    col[9] = data1[i].identifiedStock;
                    col[10] = data1[i].targetLogisticsAreaID;
                    col[11] = data1[i].errorStep;
                    col[12] = data1[i].moveWait;
                    col[13] = JSON.stringify(data1[i]);
                    dataTable4[i] = col;
                }
                self.searchTable4();
                table4.rows.add(dataTable4).draw(false);
                var info2 = table4.page.info();
                if (info1.page > (info2.pages - 1)) {
                    table4.page(info2.pages - 1).draw(false);
                } else {
                    table4.page(info1.page).draw(false);
                }
            }

            this.putDataApi3 = function () {
                fetch(linkAPI() + '/apiTLP/ProductionAutoMake/SelectErrorAllEvent?Id=' + sendDataID + '&SelectAll=' + checkboxTable3, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                }).then((response) => {
                    if (response.ok) {
                        return response.json();
                    }
                    return Promise.reject(response);
                }).then((data) => {
                    dataApi2 = [];
                    dataApi2 = data;
                    self.dataTab4();
                }).catch((error) => {
                    console.log(error);
                    console.log(error.json());
                    if (error.status >= 400 && error.status <= 499) {
                        self.modalMessageFetch.method = 'PUT';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalWarning').modal('show');
                    } else if (error.status >= 500) {
                        self.modalMessageFetch.method = 'PUT';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalError').modal('show');
                    } else {
                        $('#modalErrorFetch').modal('show');
                    }
                    setTimeout(function () { $scope.$apply(); }, 10);
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.putDataApi4 = function () {
                fetch(linkAPI() + '/apiTLP/ProductionAutoMake/SelectErrorRowEvent?Id=' + sendDataID + '&RowId=' + sendRowID + '&SelectRow=' + checkboxRowTable3, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                }).then((response) => {
                    if (response.ok) {
                        return response.json();
                    }
                    return Promise.reject(response);
                }).then((data) => {
                    dataApi2 = [];
                    dataApi2 = data;
                    self.dataTab4();
                }).catch((error) => {
                    console.log(error);
                    console.log(error.json());
                    if (error.status >= 400 && error.status <= 499) {
                        self.modalMessageFetch.method = 'PUT';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalWarning').modal('show');
                    } else if (error.status >= 500) {
                        self.modalMessageFetch.method = 'PUT';
                        self.modalMessageFetch.url = error.url;
                        self.modalMessageFetch.status = error.status;
                        self.modalMessageFetch.statusText = error.statusText;
                        $('#modalError').modal('show');
                    } else {
                        $('#modalErrorFetch').modal('show');
                    }
                    setTimeout(function () { $scope.$apply(); }, 10);
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button type="button" class="btn btn-warning py-0">Edit</button>';
                        if (data.statusCode == 6 || data.statusCode == 5) {
                            r = '<button type="button" class="btn btn-success py-0">View</button>';
                        }
                        break;
                    case 1:
                        if (data.statusCode == 1) {
                            r = '<button type="button" class="btn btn-danger py-0">Doc Cancel</button>';
                        }
                        if (data.statusCode == 6) {
                            r = '<button type="button" class="btn btn-primary Report py-0 px-1 mx-1">Report</button><button type="button" class="btn btn-primary Excel py-0 px-1 mx-1">Excel</button>';
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable3 = function (data, index, col) {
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

            this.returnDataTable4 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data[0].status == 5) {
                            if (data[0].pD_AutoMake_Details[index].moveWait) {
                                r = '<div style="display: flex;align-items: center;justify-content: center;"><input type="checkbox" name="nameInput6" checked></div>'
                            } else {
                                r = '<div style="display: flex;align-items: center;justify-content: center;"><input type="checkbox" name="nameInput6"></div>'
                            }
                        }
                        break;
                }
                return r;
            }

            this.getFileExcel1 = function () {
                var sheet1 = '';
                var sheet2 = '';
                var sheet3 = '';
                var maxCol = 7;
                var maxRow = 1;
                var dataHeader = [
                    ['Production Order ID', 'Production Task ID', 'Product ID', 'Product Name', 'Identified Stock', 'Source Logistics Area ID', 'Quantity']
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody1 = dataApi2[0].complete;
                var jsonBody1 = self.bodyExcelData(dataBody1, 0);
                var ws = _.flatten([jsonHeader, jsonBody1], 2);
                sheet1 = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 19 },
                    { wch: 17 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 15 },
                    { wch: 22 },
                    { wch: 10 },
                ];
                sheet1['!cols'] = wscols;

                var dataBody2 = dataApi2[0].error;
                var jsonBody2 = self.bodyExcelData(dataBody2, 0);
                var ws = _.flatten([jsonHeader, jsonBody2], 2);
                sheet2 = XLSX.utils.aoa_to_sheet(ws);
                sheet2['!cols'] = wscols;

                var dataBody3 = dataApi2[0].move;
                var jsonBody3 = self.bodyExcelData(dataBody3, 0);
                var ws = _.flatten([jsonHeader, jsonBody3], 2);
                sheet3 = XLSX.utils.aoa_to_sheet(ws);
                sheet3['!cols'] = wscols;

                var wb = XLSX.utils.book_new();

                wb.SheetNames.push("รายการตัด OS");
                wb.Sheets["รายการตัด OS"] = sheet1;
                wb.SheetNames.push("รายการ Error");
                wb.Sheets["รายการ Error"] = sheet2;
                wb.SheetNames.push("รายการ Goods Movement");
                wb.Sheets["รายการ Goods Movement"] = sheet3;




                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ConfirmTemplateStockOS[Func]_' + returnDate(new Date(), 8);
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
                                { v: _data[i].productionOrderID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].productionTaskID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].productID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].productName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: _data[i].identifiedStock, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].sourceLogisticsAreaID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: _data[i].quantity, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                            ]
                        }
                        break;//Excel1Sheets1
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

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[9]);
                controller1.abort();
                clearTimeout(timeloop1);
                self.dataShow = false;
                sendDataID = data2.id
                sendDataTab = 1;
                excelData1 = [];
                self.searchTable2();
                self.searchTable3();
                self.nextBackTab();
                setTimeout(function () { $scope.$apply(); }, 10);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button.btn-danger', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[9]);
                sendDataID = data2.id
                $('#modalDelete1').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button.Report', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[9]);
                var data3 = {
                    "id": data2.id,
                    "tab": 6
                }
                var jsonText = JSON.stringify(data3)
                var base64 = Base64.encode(jsonText);
                window.open('/viewsReport/R_ConfirmTemplateStockOS.html?' + base64, '_blank');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button.Excel', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[9]);
                document.getElementById("divLoading").style.display = "block";
                sendDataID = data2.id;
                sendDataTab = 6;
                self.getDataApi2();
            });

            $('#table3 tbody').on('click', 'tr td:nth-of-type(19) button', function () {
                var index = table3.row($(this).parents('tr')).index();
                var data1 = table3.row(index).data();
                var data2 = JSON.parse(data1[19]);

                var data3 = document.getElementsByName('nameInput5')
                data3[0].value = data2.errorMessage;
                data3[1].value = data2.lastXmlText;
                $('#modalMessage').modal('show');
            });

            $('#table4 tbody').on('click', 'tr td:nth-of-type(1) div input', function () {
                var index = table4.row($(this).parents('tr')).index();
                var data1 = table4.row(index).data();
                var data2 = JSON.parse(data1[13]);
                sendRowID = data2.id
                checkboxRowTable3 = this.checked;
                sendCheck[index] = this.checked;
                var data4 = document.getElementById('checkboxTable3')
                if (!_.contains(sendCheck, false)) {
                    data4.checked = true;
                } else {
                    data4.checked = false;
                }
                self.putDataApi4();
            });

            self.getDataApi1();
        }]);