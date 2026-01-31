//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var getDataApi1 = [];
            var getEditDataApi1 = [];
            var getDataTable2 = [];
            var switchInputAccount = false;
            var switchInputOutput = false;
            var switchInputSeq = false;
            var checkboxDue = false;

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2, 3], i);
                if (r) {
                    if (i == 3) {
                        $(this).html('<input class="search" type="text" placeholder="Search" id="search3" style="max-width: fit-content;" />');
                    } else {
                        $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: fit-content;" />');
                    }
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

            $('#table2 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2, 3, 4, 5, 6, 9, 10, 11, 13, 16], i);
                if (r) {
                    if (i == 9) {
                        $(this).html('<div class="icheck-primary my-0"><input type="checkbox" style="width:0px" id="checkboxDue"><label for="checkboxDue">ค้างกลุ่ม</label></div>');
                        $('#checkboxDue', this).on('change', function () {
                            checkboxDue = this.checked;
                            $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                if (settings.sTableId === 'table2') {
                                    var number = data[9];
                                    if (number == "-" && checkboxDue) {
                                        return false;
                                    } else {
                                        return true;
                                    }
                                } else {
                                    return true;
                                }
                            });
                            table2.draw();
                        });
                    } else {
                        $(this).html('<input class="search searchtable2" type="text" placeholder="Search" style="max-width: fit-content;"  />');
                        $('input.search', this).on('keyup change clear', function () {
                            if (table2.column(i).search() !== this.value) {
                                table2
                                    .column(i)
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    }
                }
            });

            var table1 = $("#table1").DataTable({
                "buttons": [
                    {
                        'text': '<i class="fa-solid fa-file-excel"></i> Excel View',
                        'className': 'btn btn-primary mr-1 ptb',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel1();
                            }, 100);
                        }
                    }, {
                        'text': '<i class="fa-solid fa-file-excel"></i> Excel All',
                        'className': 'btn btn-primary mr-1 ptb',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel2();
                            }, 100);
                        }
                    }, {
                        'text': '<i class="fa-solid fa-arrows-rotate"></i> Refresh',
                        'className': 'btn btn-info mr-1 ptb',
                        'action': function (e, dt, node, config) {
                            location.reload();
                        }
                    },
                ],
                "columnDefs": [
                    { 'targets': [15], "visible": false },
                ],
                "createdRow": function (row, data, index) {
                    if (data[2] == "อาทิตย์") {
                        $(row).addClass('rowRed');
                    }
                    if (data[2] == "ตก Due") {
                        $(row).addClass('rowYellow');
                    }

                    if (switchInputAccount) {
                        $('td', row).eq(4).addClass('colRed');
                        $('td', row).eq(5).addClass('colYellow');
                        if (data[2] == "ตก Due") {
                            $('td', row).eq(2).css({ 'font-weight': 'bold' });
                        }
                        if (data[4] != "") {
                            $('td', row).eq(4).addClass('dataPointer');
                        }
                        if (data[5] != "") {
                            $('td', row).eq(5).addClass('dataPointer');
                        }
                        if (data[6] != "") {
                            $('td', row).eq(6).addClass('dataPointer');
                        }
                        if (data[7] != "") {
                            $('td', row).eq(7).addClass('dataPointer');
                        }
                        if (data[8] != "") {
                            $('td', row).eq(8).addClass('dataPointer');
                        }
                        if (data[9] != "") {
                            $('td', row).eq(9).addClass('dataPointer');
                        }
                        if (data[10] != "") {
                            $('td', row).eq(10).addClass('dataPointer');
                        }
                        if (data[11] != "") {
                            $('td', row).eq(11).addClass('dataPointer');
                        }
                        if (data[12] != "") {
                            $('td', row).eq(12).addClass('dataPointer');
                        }
                        if (data[13] != "") {
                            $('td', row).eq(13).addClass('dataPointer');
                        }
                        if (data[14] != "") {
                            $('td', row).eq(14).addClass('dataPointer');
                        }
                    } else {
                        $('td', row).eq(3).addClass('colRed');
                        $('td', row).eq(4).addClass('colYellow');
                        if (data[2] == "ตก Due") {
                            $('td', row).eq(2).css({ 'font-weight': 'bold' });
                        }
                        if (data[4] != "") {
                            $('td', row).eq(3).addClass('dataPointer');
                        }
                        if (data[5] != "") {
                            $('td', row).eq(4).addClass('dataPointer');
                        }
                        if (data[6] != "") {
                            $('td', row).eq(5).addClass('dataPointer');
                        }
                        if (data[7] != "") {
                            $('td', row).eq(6).addClass('dataPointer');
                        }
                        if (data[8] != "") {
                            $('td', row).eq(7).addClass('dataPointer');
                        }
                        if (data[9] != "") {
                            $('td', row).eq(8).addClass('dataPointer');
                        }
                        if (data[10] != "") {
                            $('td', row).eq(9).addClass('dataPointer');
                        }
                        if (data[11] != "") {
                            $('td', row).eq(10).addClass('dataPointer');
                        }
                        if (data[12] != "") {
                            $('td', row).eq(11).addClass('dataPointer');
                        }
                        if (data[13] != "") {
                            $('td', row).eq(12).addClass('dataPointer');
                        }
                        if (data[14] != "") {
                            $('td', row).eq(13).addClass('dataPointer');
                        }
                    }
                },
                "ordering": false,
                "orderCellsTop": true,
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B <'oneLine mr-1 mySwitch1'><'oneLine mr-1 mySwitch2'><'oneLine mySwitch3'>><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                "buttons": [
                    {
                        'text': '<i class="fa-solid fa-file-excel"></i> Excel',
                        'className': 'btn btn-primary mr-1 ptb',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel3();
                            }, 100);
                        }
                    }, {
                        'text': '<i class="fa-solid fa-table-list"></i> Go To Process Tracking',
                        'className': 'btn btn-info mr-1 ptb',
                        'action': function (e, dt, node, config) {
                            self.goTOProcessTracking();
                        }
                    }
                ],
                "columnDefs": [
                    { 'targets': [21], "visible": false },
                ],
                "createdRow": function (row, data, index) {
                    $('td', row).eq(3).addClass('colGeen');
                    $('td', row).eq(4).addClass('colGeen');
                    $('td', row).eq(5).addClass('colGeen');
                    $('td', row).eq(6).addClass('colGeen');
                    $('td', row).eq(7).addClass('colGeen');
                    $('td', row).eq(8).addClass('colOrange');
                    $('td', row).eq(9).addClass('colOrange');
                    $('td', row).eq(10).addClass('colBlue');
                    $('td', row).eq(19).addClass('colBlue');
                    $('td', row).eq(19).css({ 'color': '#d70d25' });
                    $('td', row).eq(20).addClass('colBlue');
                    $('td', row).eq(20).css({ 'color': '#d70d25' });
                },
                "ordering": false,
                "orderCellsTop": true,
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            $('.mySwitch1').each(function () {
                $(this).html('<div class="input-group"><div class="input-group-prepend"><span class="input-group-text" style="padding: 1px 0.50rem;">Account</span></div><input type="checkbox" id="switchInputAccount" data-on-color="success" data-off-color="danger"></div>');
                $('#switchInputAccount').bootstrapSwitch();
            });

            $('.mySwitch2').each(function () {
                $(this).html('<div class="input-group"><div class="input-group-prepend"><span class="input-group-text" style="padding: 1px 0.50rem;">แสดง</span></div><input type="checkbox" id="switchInputOutput" data-on-text="ชั่วโมงงาน" data-on-color="success" data-off-text="จำนวน" data-off-color="primary"></div>');
                $('#switchInputOutput').bootstrapSwitch();
            });

            $('.mySwitch3').each(function () {
                $(this).html('<div class="input-group"><div class="input-group-prepend"><span class="input-group-text" style="padding: 1px 0.50rem;">SEQ</span></div><input type="checkbox" id="switchInputSeq" data-on-text="มีรอบ" data-on-color="primary" data-off-text="ทั้งหมด" data-off-color="success"></div>');
                $('#switchInputSeq').bootstrapSwitch();
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/ProductionRequireDatePlan_AS?Seq=' + switchInputSeq
                }).then(function successCallback(response) {
                    getDataApi1 = [];
                    getDataApi1 = response.data;
                    if (switchInputAccount) {
                        table1.column(3).visible(true)
                    } else {
                        table1.column(3).visible(false)
                    }
                    self.getDataTable1();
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

            this.getDataTable1 = function () {
                //switchInputAccount : t = show Account, f = not show Account
                //switchInputOutput : t = show Plan, f = show Qty
                //switchInputSeq : t = show Data All, f = show Data มีรอบ

                getEditDataApi1 = [];
                if (switchInputAccount) {
                    for (var i = 0; i < getDataApi1.length; i++) {
                        var acc = _.union(_.pluck(getDataApi1[i].line1_Detail, 'aS_Account'), _.pluck(getDataApi1[i].line2_Detail, 'aS_Account'), _.pluck(getDataApi1[i].line3_Detail, 'aS_Account'), _.pluck(getDataApi1[i].line4_Detail, 'aS_Account'), _.pluck(getDataApi1[i].line5_Detail, 'aS_Account'), _.pluck(getDataApi1[i].line6_Detail, 'aS_Account'), _.pluck(getDataApi1[i].line7_Detail, 'aS_Account'), _.pluck(getDataApi1[i].line8_Detail, 'aS_Account'));
                        for (var l = 0; l < acc.length; l++) {
                            var data = {
                                'week': getDataApi1[i].week,
                                'date': returnDate(getDataApi1[i].date, 0),
                                'dateText': getDataApi1[i].dateText,
                                'aS_Account': acc[l],
                                'sM_SupplyNotFinished': self.returnGetDataTable1(getDataApi1[i], acc[l], 'tsn'),//sM_SupplyNotFinished
                                'total': self.returnGetDataTable1(getDataApi1[i], acc[l], 'tt'),//รวม l1-l8 และ unknown
                                'line1': self.returnGetDataTable1(getDataApi1[i], acc[l], 'tl1'),//line1
                                'line2': self.returnGetDataTable1(getDataApi1[i], acc[l], 'tl2'),//line2
                                'line3': self.returnGetDataTable1(getDataApi1[i], acc[l], 'tl3'),//line3
                                'line4': self.returnGetDataTable1(getDataApi1[i], acc[l], 'tl4'),//line4
                                'line5': self.returnGetDataTable1(getDataApi1[i], acc[l], 'tl5'),//line5
                                'line6': self.returnGetDataTable1(getDataApi1[i], acc[l], 'tl6'),//line6
                                'line7': self.returnGetDataTable1(getDataApi1[i], acc[l], 'tl7'),//line7
                                'line8': self.returnGetDataTable1(getDataApi1[i], acc[l], 'tl8'),//line8
                                'unknown': self.returnGetDataTable1(getDataApi1[i], acc[l], 'tu'),//unknown
                                'dataAll': self.returnGetDataTable1(getDataApi1[i], acc[l], 'tad'),//JSON(dataAll)
                            }
                            getEditDataApi1[getEditDataApi1.length] = data;
                        }
                    }
                } else if (!switchInputAccount) {
                    for (var i = 0; i < getDataApi1.length; i++) {
                        var data = {
                            'week': getDataApi1[i].week,
                            'date': returnDate(getDataApi1[i].date, 0),
                            'dateText': getDataApi1[i].dateText,
                            'aS_Account': '',
                            'sM_SupplyNotFinished': self.returnGetDataTable1(getDataApi1[i], '', 'fsn'),//sM_SupplyNotFinished
                            'total': self.returnGetDataTable1(getDataApi1[i], '', 'ft'),//รวม l1-l8 และ unknown
                            'line1': self.returnGetDataTable1(getDataApi1[i], '', 'fl1'),//line1
                            'line2': self.returnGetDataTable1(getDataApi1[i], '', 'fl2'),//line2
                            'line3': self.returnGetDataTable1(getDataApi1[i], '', 'fl3'),//line3
                            'line4': self.returnGetDataTable1(getDataApi1[i], '', 'fl4'),//line4
                            'line5': self.returnGetDataTable1(getDataApi1[i], '', 'fl5'),//line5
                            'line6': self.returnGetDataTable1(getDataApi1[i], '', 'fl6'),//line6
                            'line7': self.returnGetDataTable1(getDataApi1[i], '', 'fl7'),//line7
                            'line8': self.returnGetDataTable1(getDataApi1[i], '', 'fl8'),//line8
                            'unknown': self.returnGetDataTable1(getDataApi1[i], '', 'fu'),//fu
                            'dataAll': self.returnGetDataTable1(getDataApi1[i], '', 'fad'),//fad
                        }
                        getEditDataApi1[getEditDataApi1.length] = data;
                    }
                }

                self.dataTable1();
            }

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < getEditDataApi1.length; i++) {
                    var col = [];
                    col[0] = getEditDataApi1[i].week;
                    col[1] = getEditDataApi1[i].date;
                    col[2] = getEditDataApi1[i].dateText;
                    col[3] = getEditDataApi1[i].aS_Account;
                    col[4] = getEditDataApi1[i].sM_SupplyNotFinished;
                    col[5] = getEditDataApi1[i].total;
                    col[6] = getEditDataApi1[i].line1;
                    col[7] = getEditDataApi1[i].line2;
                    col[8] = getEditDataApi1[i].line3;
                    col[9] = getEditDataApi1[i].line4;
                    col[10] = getEditDataApi1[i].line5;
                    col[11] = getEditDataApi1[i].line6;
                    col[12] = getEditDataApi1[i].line7;
                    col[13] = getEditDataApi1[i].line8;
                    col[14] = getEditDataApi1[i].unknown;
                    col[15] = getEditDataApi1[i].dataAll;
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
                self.sumHeader();
            }

            this.dataTable2 = function () {
                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < getDataTable2.length; i++) {
                    var col = [];
                    col[0] = getDataTable2[i].aS_Line;
                    col[1] = getDataTable2[i].aS_Account;
                    col[2] = getDataTable2[i].oS_Group;
                    col[3] = getDataTable2[i].sM_SEQ;
                    col[4] = getDataTable2[i].sM_SEQ_Status;
                    col[5] = getDataTable2[i].sM_ProductionOrderID;
                    col[6] = getDataTable2[i].sM_SupplyStatusText;
                    col[7] = self.returnDataTable2(getDataTable2[i].sM_Fullfill, i, 0);
                    col[8] = self.returnDataTable2(getDataTable2[i].oS_Delivered, i, 0);
                    col[9] = self.returnDataTable2(getDataTable2[i].oS_Open, i, 0);
                    col[10] = getDataTable2[i].aS_ProductionOrderID;
                    col[11] = getDataTable2[i].aS_ProductionStatusText;
                    col[12] = self.returnDataTable2(getDataTable2[i].aS_ProcessPlan, i, 'image');
                    col[13] = getDataTable2[i].aS_ProductText;
                    col[14] = returnDate(getDataTable2[i].aS_RequestEnd, 0);
                    col[15] = returnDate(getDataTable2[i].aS_LatestEnd, 0);
                    col[16] = getDataTable2[i].aS_ReffKey;
                    col[17] = self.returnDataTable2(getDataTable2[i].aS_Planed, i, 0);
                    col[18] = self.returnDataTable2(getDataTable2[i].aS_Fullfill, i, 0);
                    col[19] = self.returnDataTable2(getDataTable2[i].aS_Open, i, 0);
                    col[20] = self.returnDataTable2(getDataTable2[i].aS_ProcessPlan, i, 1);
                    col[21] = getDataTable2[i].aS_ProductID;
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw();
            }

            this.sumHeader = function () {
                $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], i);
                    if (r) {
                        if (i == 3 && switchInputAccount) {
                            $(this).html('<input class="search" type="text" placeholder="Search" id="search3" style="max-width: fit-content;" />');
                            $('input.search', this).on('keyup change clear', function () {
                                if (table1.column(i).search() !== this.value) {
                                    table1
                                        .column(i)
                                        .search(this.value)
                                        .draw();
                                }
                            });
                        } else {
                            if (switchInputAccount) {
                                switch (i) {
                                    case 4:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'sM_SupplyNotFinished'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right sn" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 5:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'total'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right t" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 6:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line1'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l1" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 7:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line2'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l2" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 8:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line3'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l3" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 9:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line4'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l4" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 10:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line5'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l5" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 11:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line6'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l6" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 12:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line7'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l7" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 13:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line8'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l8" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 14:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'unknown'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right u" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                }
                            } else {
                                switch (i) {
                                    case 3:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'sM_SupplyNotFinished'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right sn" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 4:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'total'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right t" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 5:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line1'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l1" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 6:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line2'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l2" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 7:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line3'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l3" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 8:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line4'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l4" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 9:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line5'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l5" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 10:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line6'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l6" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 11:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line7'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l7" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 12:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'line8'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right l8" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                    case 13:
                                        var s = _.reduce(_.pluck(getEditDataApi1, 'unknown'), function (memo, num) {
                                            if (memo == "") {
                                                memo = 0;
                                            } else {
                                                memo = returnNumber(memo, 2);
                                            }
                                            if (num == "") {
                                                num = 0;
                                            } else {
                                                num = returnNumber(num, 2);
                                            }
                                            return memo + num;
                                        }, 0);
                                        var r = '';
                                        if (s != 0) {
                                            r = 'style="cursor: pointer;text-decoration: underline;"';
                                        }
                                        $(this).html('<div class="text-right u" ' + r + '>' + returnNumber(s, 0) + '</div>');
                                        break;
                                }
                            }
                        }
                    }
                });
            }

            this.goTOProcessTracking = function () {
                var data = JSON.stringify(_.union(_.pluck(getDataTable2, 'aS_ProductionOrderID')));
                localStorage.setItem("dataPage2", data);
                window.open('/Production_Forms_/ProcessTracking', '_blank');
            }

            this.returnGetDataTable1 = function (data, index, col) {
                var r = "";
                switch (col) {
                    case 'fsn':
                        if (data.sM_SupplyNotFinished_Detail.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(data.sM_SupplyNotFinished_ProcessPlan, 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(data.sM_SupplyNotFinished_Qty, 0);
                            }
                        }
                        break;
                    case 'ft':
                        var data1 = _.reduce([
                            data.line1_Detail.length,
                            data.line2_Detail.length,
                            data.line3_Detail.length,
                            data.line4_Detail.length,
                            data.line5_Detail.length,
                            data.line6_Detail.length,
                            data.line7_Detail.length,
                            data.line8_Detail.length,
                            data.unknown_Detail.length
                        ], function (memo, num) { return memo + num; }, 0);
                        if (data1 != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(_.reduce([
                                    data.line1_ProcessPlan,
                                    data.line2_ProcessPlan,
                                    data.line3_ProcessPlan,
                                    data.line4_ProcessPlan,
                                    data.line5_ProcessPlan,
                                    data.line6_ProcessPlan,
                                    data.line7_ProcessPlan,
                                    data.line8_ProcessPlan,
                                    data.unknown_ProcessPlan
                                ], function (memo, num) { return memo + num; }, 0), 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(_.reduce([
                                    data.line1_Qty,
                                    data.line2_Qty,
                                    data.line3_Qty,
                                    data.line4_Qty,
                                    data.line5_Qty,
                                    data.line6_Qty,
                                    data.line7_Qty,
                                    data.line8_Qty,
                                    data.unknown_Qty
                                ], function (memo, num) { return memo + num; }, 0), 0);
                            }
                        }
                        break;
                    case 'fl1':
                        if (data.line1_Detail.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(data.line1_ProcessPlan, 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(data.line1_Qty, 0);
                            }
                        }
                        break;
                    case 'fl2':
                        if (data.line2_Detail.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(data.line2_ProcessPlan, 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(data.line2_Qty, 0);
                            }
                        }
                        break;
                    case 'fl3':
                        if (data.line3_Detail.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(data.line3_ProcessPlan, 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(data.line3_Qty, 0);
                            }
                        }
                        break;
                    case 'fl4':
                        if (data.line4_Detail.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(data.line4_ProcessPlan, 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(data.line4_Qty, 0);
                            }
                        }
                        break;
                    case 'fl5':
                        if (data.line5_Detail.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(data.line5_ProcessPlan, 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(data.line5_Qty, 0);
                            }
                        }
                        break;
                    case 'fl6':
                        if (data.line6_Detail.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(data.line6_ProcessPlan, 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(data.line6_Qty, 0);
                            }
                        }
                        break;
                    case 'fl7':
                        if (data.line7_Detail.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(data.line7_ProcessPlan, 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(data.line7_Qty, 0);
                            }
                        }
                        break;
                    case 'fl8':
                        if (data.line8_Detail.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(data.line8_ProcessPlan, 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(data.line8_Qty, 0);
                            }
                        }
                        break;
                    case 'fu':
                        if (data.unknown_Detail.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(data.unknown_ProcessPlan, 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(data.unknown_Qty, 0);
                            }
                        }
                        break;
                    case 'fad':
                        r = JSON.stringify(data);
                        break;

                    case 'tsn':
                        var data1 = _.where(data.sM_SupplyNotFinished_Detail, { aS_Account: index });
                        if (data1.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(_.reduce(_.pluck(data1, 'aS_ProcessPlan'), function (memo, num) { return memo + num; }, 0), 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(_.reduce(_.pluck(data1, 'aS_Open'), function (memo, num) { return memo + num; }, 0), 0);
                            }
                        }
                        break;
                    case 'tt':
                        var data1 = _.flatten([
                            data.line1_Detail,
                            data.line2_Detail,
                            data.line3_Detail,
                            data.line4_Detail,
                            data.line5_Detail,
                            data.line6_Detail,
                            data.line7_Detail,
                            data.line8_Detail,
                            data.unknown_Detail
                        ]);
                        var data2 = _.where(data1, { aS_Account: index, sM_SupplyStatusText: 'Finished' });
                        if (data1.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_ProcessPlan'), function (memo, num) { return memo + num; }, 0), 0);
                            } else if (!switchInputOutput) {//false จำนวน
                            } r = returnNumber(_.reduce(_.pluck(data2, 'aS_Open'), function (memo, num) { return memo + num; }, 0), 0);
                        }
                        break;
                    case 'tl1':
                        var data1 = _.where(data.line1_Detail, { aS_Account: index });
                        var data2 = _.where(data.line1_Detail, { aS_Account: index, sM_SupplyStatusText: 'Finished' });
                        if (data1.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_ProcessPlan'), function (memo, num) { return memo + num; }, 0), 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_Open'), function (memo, num) { return memo + num; }, 0), 0);
                            }
                        }
                        break;
                    case 'tl2':
                        var data1 = _.where(data.line2_Detail, { aS_Account: index });
                        var data2 = _.where(data.line2_Detail, { aS_Account: index, sM_SupplyStatusText: 'Finished' });
                        if (data1.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_ProcessPlan'), function (memo, num) { return memo + num; }, 0), 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_Open'), function (memo, num) { return memo + num; }, 0), 0);
                            }
                        }
                        break;
                    case 'tl3':
                        var data1 = _.where(data.line3_Detail, { aS_Account: index });
                        var data2 = _.where(data.line3_Detail, { aS_Account: index, sM_SupplyStatusText: 'Finished' });
                        if (data1.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_ProcessPlan'), function (memo, num) { return memo + num; }, 0), 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_Open'), function (memo, num) { return memo + num; }, 0), 0);
                            }
                        }
                        break;
                    case 'tl4':
                        var data1 = _.where(data.line4_Detail, { aS_Account: index });
                        var data2 = _.where(data.line4_Detail, { aS_Account: index, sM_SupplyStatusText: 'Finished' });
                        if (data1.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_ProcessPlan'), function (memo, num) { return memo + num; }, 0), 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_Open'), function (memo, num) { return memo + num; }, 0), 0);
                            }
                        }
                        break;
                    case 'tl5':
                        var data1 = _.where(data.line5_Detail, { aS_Account: index });
                        var data2 = _.where(data.line5_Detail, { aS_Account: index, sM_SupplyStatusText: 'Finished' });
                        if (data1.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_ProcessPlan'), function (memo, num) { return memo + num; }, 0), 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_Open'), function (memo, num) { return memo + num; }, 0), 0);
                            }
                        }
                        break;
                    case 'tl6':
                        var data1 = _.where(data.line6_Detail, { aS_Account: index });
                        var data2 = _.where(data.line6_Detail, { aS_Account: index, sM_SupplyStatusText: 'Finished' });
                        if (data1.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_ProcessPlan'), function (memo, num) { return memo + num; }, 0), 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_Open'), function (memo, num) { return memo + num; }, 0), 0);
                            }
                        }
                        break;
                    case 'tl7':
                        var data1 = _.where(data.line7_Detail, { aS_Account: index });
                        var data2 = _.where(data.line7_Detail, { aS_Account: index, sM_SupplyStatusText: 'Finished' });
                        if (data1.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_ProcessPlan'), function (memo, num) { return memo + num; }, 0), 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_Open'), function (memo, num) { return memo + num; }, 0), 0);
                            }
                        }
                        break;
                    case 'tl8':
                        var data1 = _.where(data.line8_Detail, { aS_Account: index });
                        var data2 = _.where(data.line8_Detail, { aS_Account: index, sM_SupplyStatusText: 'Finished' });
                        if (data1.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_ProcessPlan'), function (memo, num) { return memo + num; }, 0), 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_Open'), function (memo, num) { return memo + num; }, 0), 0);
                            }
                        }
                        break;
                    case 'tu':
                        var data1 = _.where(data.unknown_Detail, { aS_Account: index });
                        var data2 = _.where(data.unknown_Detail, { aS_Account: index, sM_SupplyStatusText: 'Finished' });
                        if (data1.length != 0) {
                            if (switchInputOutput) {//true ชั่วโมง
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_ProcessPlan'), function (memo, num) { return memo + num; }, 0), 0);
                            } else if (!switchInputOutput) {//false จำนวน
                                r = returnNumber(_.reduce(_.pluck(data2, 'aS_Open'), function (memo, num) { return memo + num; }, 0), 0);
                            }
                        }
                        break;
                    case 'tad':
                        var data1 = {
                            'sM_SupplyNotFinished_Detail': _.where(data.sM_SupplyNotFinished_Detail, { aS_Account: index }),
                            'line1_Detail': _.where(data.line1_Detail, { aS_Account: index }),
                            'line2_Detail': _.where(data.line2_Detail, { aS_Account: index }),
                            'line3_Detail': _.where(data.line3_Detail, { aS_Account: index }),
                            'line4_Detail': _.where(data.line4_Detail, { aS_Account: index }),
                            'line5_Detail': _.where(data.line5_Detail, { aS_Account: index }),
                            'line6_Detail': _.where(data.line6_Detail, { aS_Account: index }),
                            'line7_Detail': _.where(data.line7_Detail, { aS_Account: index }),
                            'line8_Detail': _.where(data.line8_Detail, { aS_Account: index }),
                            'unknown_Detail': _.where(data.unknown_Detail, { aS_Account: index }),
                        }
                        r = JSON.stringify(data1);
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data == 0) {
                            r = '-';
                        } else {
                            r = returnNumber(data, 0);
                        }
                        break;
                    case 1:
                        if (data == 0) {
                            r = '-';
                        } else {
                            r = returnNumber(data, 1);
                        }
                        break;
                    case 'image':
                        r = '<button type="button" class="btn btn-primary py-0 px-1">Image</button>';
                        break;
                }
                return r;
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 15;
                var maxRow = 1;
                var dataHeader = [
                    ['Week', 'Due Date (Latest End)', 'Day', 'Account', 'SM Supply Not Finished', 'Total', 'LINE 1', 'LINE 2', 'LINE 3', 'LINE 4', 'LINE 5', 'LINE 6', 'LINE 7', 'LINE 8', 'ไม่ได้กำหนด LINE']
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table1.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 0);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9 ,text 50
                    { wch: 6 },
                    { wch: 20 },
                    { wch: 9 },
                    { wch: 10 },
                    { wch: 22 },
                    { wch: 9 },
                    { wch: 9 },
                    { wch: 9 },
                    { wch: 9 },
                    { wch: 9 },
                    { wch: 9 },
                    { wch: 9 },
                    { wch: 9 },
                    { wch: 9 },
                    { wch: 18 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ProductionRequireDatePlanView_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel2 = function () {
                var sheet = '';
                var maxCol = 24;
                var maxRow = 1;
                var dataHeader = [
                    ['Week', 'Deal Date', 'Day', 'Account', 'LINE', 'Group', 'SM SEQ', 'Status Time', 'SM Order ID', 'SM Status', 'SM Full Fill', 'OS Open', 'OS Delivered', 'AS Order ID', 'AS Status', 'Product ID', 'Product', 'Request End', 'Lasets End', 'ReffKey', 'Planed', 'AS Full Fill', 'AS Open', 'Plan (Hour)']
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = getDataApi1;
                var jsonBody = self.bodyExcelData(dataBody, 1);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9 ,text 50
                    { wch: 6 },
                    { wch: 11 },
                    { wch: 9 },
                    { wch: 8 },
                    { wch: 6 },
                    { wch: 13 },
                    { wch: 15 },
                    { wch: 13 },
                    { wch: 12 },
                    { wch: 11 },
                    { wch: 11 },
                    { wch: 9 },
                    { wch: 12 },
                    { wch: 11 },
                    { wch: 9 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 12 },
                    { wch: 11 },
                    { wch: 13 },
                    { wch: 9 },
                    { wch: 10 },
                    { wch: 9 },
                    { wch: 11 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ProductionRequireDatePlanAll_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel3 = function () {
                var sheet = '';
                var maxCol = 21;
                var maxRow = 1;
                var dataHeader = [
                    ['Line', 'Account', 'Group', 'SM SEQ', 'Status Time', 'SM Order ID', 'SM Status', 'SM Full Fill', 'OS Delivered', 'OS Open', 'AS Order ID', 'AS Status', 'Product ID', 'Product', 'Request End', 'Lasets End', 'Reff Key', 'Planed', 'AS Full Fill', 'AS Open', 'Plan(Hour)']
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table2.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 2);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9 ,text 50
                    { wch: 6 },
                    { wch: 8 },
                    { wch: 6 },
                    { wch: 20 },
                    { wch: 13 },
                    { wch: 12 },
                    { wch: 11 },
                    { wch: 11 },
                    { wch: 12 },
                    { wch: 9 },
                    { wch: 11 },
                    { wch: 9 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 12 },
                    { wch: 11 },
                    { wch: 12 },
                    { wch: 9 },
                    { wch: 10 },
                    { wch: 9 },
                    { wch: 10 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ProductionRequireDatePlanDetail_' + returnDate(new Date(), 8);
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
                                { v: self.bodyExcelIf(_data[i][0], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 1) } },
                                { v: self.bodyExcelIf(_data[i][1], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 1) } },
                                { v: self.bodyExcelIf(_data[i][2], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, font: self.bodyExcelStyle(_data[i][2], 0), fill: self.bodyExcelStyle(_data[i][2], 1) } },
                                { v: self.bodyExcelIf(_data[i][3], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 1) } },
                                { v: self.bodyExcelIf(_data[i][4], 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 2) }, z: "\#,##0\;\-\#,##0\;" },
                                { v: self.bodyExcelIf(_data[i][5], 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 3) }, z: "\#,##0\;\-\#,##0\;" },
                                { v: self.bodyExcelIf(_data[i][6], 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 1) }, z: "\#,##0\;\-\#,##0\;" },
                                { v: self.bodyExcelIf(_data[i][7], 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 1) }, z: "\#,##0\;\-\#,##0\;" },
                                { v: self.bodyExcelIf(_data[i][8], 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 1) }, z: "\#,##0\;\-\#,##0\;" },
                                { v: self.bodyExcelIf(_data[i][9], 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 1) }, z: "\#,##0\;\-\#,##0\;" },
                                { v: self.bodyExcelIf(_data[i][10], 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 1) }, z: "\#,##0\;\-\#,##0\;" },
                                { v: self.bodyExcelIf(_data[i][11], 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 1) }, z: "\#,##0\;\-\#,##0\;" },
                                { v: self.bodyExcelIf(_data[i][12], 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 1) }, z: "\#,##0\;\-\#,##0\;" },
                                { v: self.bodyExcelIf(_data[i][13], 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 1) }, z: "\#,##0\;\-\#,##0\;" },
                                { v: self.bodyExcelIf(_data[i][14], 1), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 1) }, z: "\#,##0\;\-\#,##0\;" },
                            ]
                        }
                        break;//Excel1Sheets1
                    case 1:
                        for (var i = 0; i < _data.length; i++) {
                            var data1 = _.flatten([_data[i].line1_Detail, _data[i].line2_Detail, _data[i].line3_Detail, _data[i].line4_Detail, _data[i].line5_Detail, _data[i].line6_Detail, _data[i].line7_Detail, _data[i].line8_Detail, _data[i].unknown_Detail])
                            for (var l = 0; l < data1.length; l++) {
                                data[data.length] = [
                                    { v: self.bodyExcelIf(_data[i].week, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                    { v: self.bodyExcelIf(_data[i].date, 0), t: self.bodyExcelIf(_data[i].date, 4), s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                    { v: self.bodyExcelIf(_data[i].dateText, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                    { v: self.bodyExcelIf(data1[l].aS_Account, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                    { v: self.bodyExcelIf(data1[l].aS_Line, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                    { v: self.bodyExcelIf(data1[l].oS_Group, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                    { v: self.bodyExcelIf(data1[l].sM_SEQ, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                    { v: self.bodyExcelIf(data1[l].sM_SEQ_Status, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                    { v: self.bodyExcelIf(data1[l].sM_ProductionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                    { v: self.bodyExcelIf(data1[l].sM_SupplyStatusText, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                    { v: self.bodyExcelIf(data1[l].sM_Fullfill, 2), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1 }, z: "\#,##0\;\-\#,##0\;\-" },
                                    { v: self.bodyExcelIf(data1[l].oS_Open, 2), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0\;\-\#,##0\;\-" },
                                    { v: self.bodyExcelIf(data1[l].oS_Delivered, 2), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0\;\-\#,##0\;\-" },
                                    { v: self.bodyExcelIf(data1[l].aS_ProductionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1[l].aS_ProductionStatusText, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1[l].aS_ProductID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1[l].aS_ProductText, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1[l].aS_RequestEnd, 0), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1[l].aS_LatestEnd, 0), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1[l].aS_ReffKey, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                    { v: self.bodyExcelIf(data1[l].aS_Planed, 2), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0\;\-\#,##0\;\-" },
                                    { v: self.bodyExcelIf(data1[l].aS_Fullfill, 2), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0\;\-\#,##0\;\-" },
                                    { v: self.bodyExcelIf(data1[l].aS_Open, 2), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0\;\-\#,##0\;\-" },
                                    { v: self.bodyExcelIf(data1[l].aS_ProcessPlan, 2), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0\;\-\#,##0\;\-" },
                                ]
                            }
                        }
                        break;//Excel2Sheets1
                    case 2:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: self.bodyExcelIf(_data[i][0], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                { v: self.bodyExcelIf(_data[i][1], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                { v: self.bodyExcelIf(_data[i][2], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                { v: self.bodyExcelIf(_data[i][3], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 4) } },
                                { v: self.bodyExcelIf(_data[i][4], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 4) } },
                                { v: self.bodyExcelIf(_data[i][5], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 4) } },
                                { v: self.bodyExcelIf(_data[i][6], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 4) } },
                                { v: self.bodyExcelIf(_data[i][7], 5), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 4) }, z: "\#,##0\;\-\#,##0\;\-" },
                                { v: self.bodyExcelIf(_data[i][8], 5), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 5) }, z: "\#,##0\;\-\#,##0\;\-" },
                                { v: self.bodyExcelIf(_data[i][9], 5), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 5) }, z: "\#,##0\;\-\#,##0\;\-" },
                                { v: self.bodyExcelIf(_data[i][10], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 6) } },
                                { v: self.bodyExcelIf(_data[i][11], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                { v: self.bodyExcelIf(_data[i][21], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                { v: self.bodyExcelIf(_data[i][13], 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1 } },
                                { v: self.bodyExcelIf(_data[i][14], 6), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                { v: self.bodyExcelIf(_data[i][15], 6), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                { v: self.bodyExcelIf(_data[i][16], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1 } },
                                { v: self.bodyExcelIf(_data[i][17], 5), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1 }, z: "\#,##0\;\-\#,##0\;\-" },
                                { v: self.bodyExcelIf(_data[i][18], 5), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1 }, z: "\#,##0\;\-\#,##0\;\-" },
                                { v: self.bodyExcelIf(_data[i][19], 5), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 5), font: self.bodyExcelStyle(_data[i][2], 7) }, z: "\#,##0.##\;\-\#,##0.##\;\-" },
                                { v: self.bodyExcelIf(_data[i][20], 5), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, fill: self.bodyExcelStyle(_data[i][2], 5), font: self.bodyExcelStyle(_data[i][2], 7) }, z: "\#,##0.##\;\-\#,##0.##\;\-" },
                            ]
                        }
                        break;//Excel3Sheets1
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
                        if (_data != "") {
                            data = returnNumber(_data, 2);
                        } else {
                            data = "";
                        }
                        break;//if ? returnNumber(_data,2) : ""
                    case 2:
                        data = returnNumber(_data, 2);
                        break;//returnNumber(_data,2)
                    case 3:
                        data = returnDate(_data, 0);
                        break;//if ? returnDate(_data,0) : ""
                    case 4:
                        if (_data == null) {
                            data = "s";
                        } else {
                            data = "d";
                        }
                        break;//if ? "s" : "d"
                    case 5:
                        data = returnNumber(_data, 2)
                        if (_data == '-') {
                            data = 0;
                        }
                        break;//returnNumber(_data,2) if ? 0 : 
                    case 6:
                        data = returnDate(_data, 2)
                        break;//returnNumber(_data,2) if ? 0 : 
                    //case : break;

                }
                //-----
                return data;
            }

            this.bodyExcelStyle = function (_data, _n) {
                var data = '';
                var fontStyle1 = {
                    bold: 'true',
                    color: {
                        rgb: "C00000"
                    },
                    fgColor: {
                        rgb: "FFF2CD"
                    }
                }//ตัวหนา,ตัวอักษรสีแดง #C00000
                var fontStyle2 = {
                    fgColor: {
                        rgb: "FFF2CD"
                    }
                }//พื้นหลังสีเหลืองอ่อน #FFF2CD
                var fontStyle3 = {
                    fgColor: {
                        rgb: "FFEBEC"
                    }
                }//พื้นหลังสีแดงอ่อน #FFEBEC
                var fontStyle4 = {
                    fgColor: {
                        rgb: "F9FBF6"
                    }
                }//พื้นหลังสีเขียวอ่อน #F9FBF6
                var fontStyle5 = {
                    fgColor: {
                        rgb: "FCE4D6"
                    }
                }//พื้นหลังสีส้มอ่อน #FCE4D6
                var fontStyle6 = {
                    fgColor: {
                        rgb: "F2F7FB"
                    }
                }//พื้นหลังสีฟ้าอ่อน #F2F7FB
                var fontStyle7 = {
                    color: {
                        rgb: "C00000"
                    },
                }//ตัวอักษรสีแดง #C00000
                //-----
                switch (_n) {
                    case 0:
                        if (_data == "ตก Due") {
                            data = fontStyle1;
                        }
                        break;//if ? ตัวหนา,ตัวอักษรสีแดง : 
                    case 1:
                        if (_data == "ตก Due") {
                            data = fontStyle2;
                        }
                        if (_data == "อาทิตย์") {
                            data = fontStyle3;
                        }
                        break;//if ? พื้นหลังสีเหลืองอ่อน : ,if ? พื้นหลังสีแดงอ่อน :
                    case 2:
                        data = fontStyle3;
                        break;//พื้นหลังสีแดงอ่อน
                    case 3:
                        data = fontStyle2;
                        break;//พื้นหลังสีเหลืองอ่อน
                    case 4:
                        data = fontStyle4;
                        break;//พื้นหลังสีเขียวอ่อน
                    case 5:
                        data = fontStyle5;
                        break;//พื้นหลังสีส้มอ่อน
                    case 6:
                        data = fontStyle6;
                        break;//พื้นหลังสีฟ้าอ่อน
                    case 7:
                        data = fontStyle7;
                        break;//ตัวอักษรสีแดง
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

            $('#switchInputAccount').on('switchChange.bootstrapSwitch', function (event, state) {
                switchInputAccount = state;
                if (state) {
                    table1.column(3).visible(true)
                } else {
                    document.getElementById('search3').value = "";
                    table1.column(3).search("").draw();
                    table1.column(3).visible(false)
                }
                self.getDataTable1();
            });

            $('#switchInputOutput').on('switchChange.bootstrapSwitch', function (event, state) {
                switchInputOutput = state;
                self.getDataTable1();
            });

            $('#switchInputSeq').on('switchChange.bootstrapSwitch', function (event, state) {
                document.getElementById("divLoading").style.display = "block";
                switchInputSeq = state;
                self.getDataApi1();
            });

            $('#table1 tbody').on('click', 'td.dataPointer', function () {
                var colIndex = $(this).index();
                var rowIndex = table1.row($(this).parents('tr')).index();

                var data = table1.row(rowIndex).data();

                getDataTable2 = [];
                var r = JSON.parse(data[15])
                if (switchInputAccount) {
                    switch (colIndex) {
                        case 4:
                            getDataTable2 = r.sM_SupplyNotFinished_Detail;
                            break;
                        case 5:
                            getDataTable2 = _.flatten([r.line1_Detail, r.line2_Detail, r.line3_Detail, r.line4_Detail, r.line5_Detail, r.line6_Detail, r.line7_Detail, r.line8_Detail, r.unknown_Detail]);
                            break;
                        case 6:
                            getDataTable2 = r.line1_Detail;
                            break;
                        case 7:
                            getDataTable2 = r.line2_Detail;
                            break;
                        case 8:
                            getDataTable2 = r.line3_Detail;
                            break;
                        case 9:
                            getDataTable2 = r.line4_Detail;
                            break;
                        case 10:
                            getDataTable2 = r.line5_Detail;
                            break;
                        case 11:
                            getDataTable2 = r.line6_Detail;
                            break;
                        case 12:
                            getDataTable2 = r.line7_Detail;
                            break;
                        case 13:
                            getDataTable2 = r.line8_Detail;
                            break;
                        case 14:
                            getDataTable2 = r.unknown_Detail;
                            break;
                    }
                } else {
                    switch (colIndex) {
                        case 3:
                            getDataTable2 = r.sM_SupplyNotFinished_Detail;
                            break;
                        case 4:
                            getDataTable2 = _.flatten([r.line1_Detail, r.line2_Detail, r.line3_Detail, r.line4_Detail, r.line5_Detail, r.line6_Detail, r.line7_Detail, r.line8_Detail, r.unknown_Detail]);
                            break;
                        case 5:
                            getDataTable2 = r.line1_Detail;
                            break;
                        case 6:
                            getDataTable2 = r.line2_Detail;
                            break;
                        case 7:
                            getDataTable2 = r.line3_Detail;
                            break;
                        case 8:
                            getDataTable2 = r.line4_Detail;
                            break;
                        case 9:
                            getDataTable2 = r.line5_Detail;
                            break;
                        case 10:
                            getDataTable2 = r.line6_Detail;
                            break;
                        case 11:
                            getDataTable2 = r.line7_Detail;
                            break;
                        case 12:
                            getDataTable2 = r.line8_Detail;
                            break;
                        case 13:
                            getDataTable2 = r.unknown_Detail;
                            break;
                    }
                }

                self.dataTable2();
                var list = document.getElementsByClassName('searchtable2')

                for (var i = 0; i < list.length; i++) {
                    list[i].value = "";
                    var r = _.contains([0, 1, 2, 3, 4, 5, 9, 10, 12, 13, 14, 15], i);
                    if (r) {
                        table2.column(i).search("").draw();
                    }
                }

                checkboxDue = false;
                $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                    return true;
                });
                table2.draw();

                $('#checkboxDue').prop('checked', checkboxDue);
                $('#modalShowData1').modal('show');
            });

            $('#table1 thead').on('click', 'th div', function () {
                getDataTable2 = [];
                var d = [];
                if ($(this)[0].innerText != 0) {
                    switch ($(this)[0].classList[1]) {
                        case 'sn':
                            for (var i = 0; i < getDataApi1.length; i++) {
                                d[i] = getDataApi1[i].sM_SupplyNotFinished_Detail;
                            }
                            break;
                        case 't':
                            var d1 = [];
                            var d2 = [];
                            var d3 = [];
                            var d4 = [];
                            var d5 = [];
                            var d6 = [];
                            var d7 = [];
                            var d8 = [];
                            var du = [];
                            for (var i = 0; i < getDataApi1.length; i++) {
                                d1[i] = getDataApi1[i].line1_Detail;
                                d2[i] = getDataApi1[i].line2_Detail;
                                d3[i] = getDataApi1[i].line3_Detail;
                                d4[i] = getDataApi1[i].line4_Detail;
                                d5[i] = getDataApi1[i].line5_Detail;
                                d6[i] = getDataApi1[i].line6_Detail;
                                d7[i] = getDataApi1[i].line7_Detail;
                                d8[i] = getDataApi1[i].line8_Detail;
                                du[i] = getDataApi1[i].unknown_Detail;
                            }
                            d = _.flatten([d1, d2, d3, d4, d5, d6, d7, d8, du]);
                            break;
                        case 'l1':
                            for (var i = 0; i < getDataApi1.length; i++) {
                                d[i] = getDataApi1[i].line1_Detail;
                            }
                            break;
                        case 'l2':
                            for (var i = 0; i < getDataApi1.length; i++) {
                                d[i] = getDataApi1[i].line2_Detail;
                            }
                            break;
                        case 'l3':
                            for (var i = 0; i < getDataApi1.length; i++) {
                                d[i] = getDataApi1[i].line3_Detail;
                            }
                            break;
                        case 'l4':
                            for (var i = 0; i < getDataApi1.length; i++) {
                                d[i] = getDataApi1[i].line4_Detail;
                            }
                            break;
                        case 'l5':
                            for (var i = 0; i < getDataApi1.length; i++) {
                                d[i] = getDataApi1[i].line5_Detail;
                            }
                            break;
                        case 'l6':
                            for (var i = 0; i < getDataApi1.length; i++) {
                                d[i] = getDataApi1[i].line6_Detail;
                            }
                            break;
                        case 'l7':
                            for (var i = 0; i < getDataApi1.length; i++) {
                                d[i] = getDataApi1[i].line7_Detail;
                            }
                            break;
                        case 'l8':
                            for (var i = 0; i < getDataApi1.length; i++) {
                                d[i] = getDataApi1[i].line8_Detail;
                            }
                            break;
                        case 'u':
                            for (var i = 0; i < getDataApi1.length; i++) {
                                d[i] = getDataApi1[i].unknown_Detail;
                            }
                            break;
                    }
                    if (switchInputSeq) {
                        getDataTable2 = _.flatten(d);
                    } else {
                        getDataTable2 = _.where(_.flatten(d), { sM_SEQ_Status: 'มีรอบ' });
                    }

                    self.dataTable2();
                    var list = document.getElementsByClassName('searchtable2')

                    for (var i = 0; i < list.length; i++) {
                        list[i].value = "";
                        var r = _.contains([0, 1, 2, 3, 4, 5, 9, 10, 12, 13, 14, 15], i);
                        if (r) {
                            table2.column(i).search("").draw();
                        }
                    }

                    checkboxDue = false;
                    $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                        return true;
                    });
                    table2.draw();

                    $('#checkboxDue').prop('checked', checkboxDue);
                    $('#modalShowData1').modal('show');
                }
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(13) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                var n = data[21];
                window.open('/QualityAssurance_Forms_/InspectionImage?' + n.toString(), '_blank');
            });

            this.hideLabel = function () {
                document.getElementsByClassName('bootstrap-switch-label')[0].classList.add('ng-hide');
                document.getElementsByClassName('bootstrap-switch-wrapper')[0].style.width = '42px';
                document.getElementsByClassName('bootstrap-switch-label')[1].classList.add('ng-hide');
                document.getElementsByClassName('bootstrap-switch-wrapper')[1].style.width = '85px';
                document.getElementsByClassName('bootstrap-switch-label')[2].classList.add('ng-hide');
                document.getElementsByClassName('bootstrap-switch-wrapper')[2].style.width = '65px';
            }

            self.getDataApi1();
            self.hideLabel();
        }]);