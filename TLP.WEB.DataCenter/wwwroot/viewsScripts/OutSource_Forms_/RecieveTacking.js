//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var createdRowTable1 = true;
            var DataGroup = '';
            var textUrl = '';
            var deleteData = '';
            var data = [];

            var dataColorGroup = [
                { "text": "A", "bg": "#FF0000", "color": "#ffffff" },//1
                { "text": "A1", "bg": "#FF0000", "color": "#ffffff" },//2
                { "text": "A2", "bg": "#FF0000", "color": "#ffffff" },//3
                { "text": "A3", "bg": "#FF0000", "color": "#ffffff" },//4
                { "text": "A4", "bg": "#FF0000", "color": "#ffffff" },//5
                { "text": "A5", "bg": "#FF0000", "color": "#ffffff" },//6
                { "text": "A6", "bg": "#FF0000", "color": "#ffffff" },//7
                { "text": "B", "bg": "#FFA500", "color": "#ffffff" },//8
                { "text": "C", "bg": "#00E1EA", "color": "#ffffff" },//9
                { "text": "D", "bg": "#CD1076", "color": "#ffffff" },//10
                { "text": "E", "bg": "#79E013", "color": "#ffffff" },//11
                { "text": "F", "bg": "#00008B", "color": "#ffffff" },//12
                { "text": "G", "bg": "#FF0000", "color": "#ffffff" },//13
                { "text": "H", "bg": "#79E013", "color": "#ffffff" },//14
                { "text": "I", "bg": "#00008B", "color": "#ffffff" },//15
                { "text": "J", "bg": "#FFA500", "color": "#ffffff" },//16
                { "text": "K", "bg": "#FF0000", "color": "#ffffff" },//17
                { "text": "L", "bg": "#00E1EA", "color": "#ffffff" },//18
                { "text": "M", "bg": "#79E013", "color": "#ffffff" },//19
                { "text": "N", "bg": "#00008B", "color": "#ffffff" },//20
                { "text": "O", "bg": "#FF0000", "color": "#ffffff" },//21
                { "text": "P", "bg": "#CD1076", "color": "#ffffff" },//22
                { "text": "Q", "bg": "#00E1EA", "color": "#ffffff" },//23
                { "text": "R", "bg": "#FF0000", "color": "#ffffff" }//24
            ]

            var colorGroup = [
                { "bg": "#000000", "color": "#ffffff" },//1
                { "bg": "#c0c0c0", "color": "#000000" },//2
                { "bg": "#800000", "color": "#ffffff" },//3
                { "bg": "#ff0000", "color": "#ffffff" },//4
                { "bg": "#000080", "color": "#ffffff" },//5
                { "bg": "#0000ff", "color": "#ffffff" },//6
                { "bg": "#800080", "color": "#ffffff" },//7
                { "bg": "#ff00ff", "color": "#000000" },//8
                { "bg": "#008000", "color": "#ffffff" },//9
                { "bg": "#00ff00", "color": "#000000" },//10
                { "bg": "#808000", "color": "#ffffff" },//11
                { "bg": "#ffff00", "color": "#000000" },//12
                { "bg": "#008080", "color": "#ffffff" },//13
                { "bg": "#00ffff", "color": "#000000" },//14
                { "bg": "#808080", "color": "#ffffff" },//15
                { "bg": "#ffffff", "color": "#000000" }//16
            ]

            this.dataGroup = [];
            this.body = "";
            this.Adjust = '';
            this.Cut = '';
            this.Ng = '';
            this.AdjustC = '';
            this.CutC = '';
            this.NgC = '';

            this.optionRecieve = {
                options: [
                    { 'value': '0', 'text': 'ทั้งหมด' },
                    { 'value': '1', 'text': 'ตัดยอด' }
                ],
                select: { 'value': '0', 'text': 'ทั้งหมด' }
            };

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
                "columnDefs": [
                    { 'targets': [0, 1, 2, 3, 4, 5], 'orderable': false, },
                    { 'targets': [0], 'width': "2%", },
                    { 'targets': [1], 'width': "2%", },
                    { 'targets': [2], 'width': "4.5%", },
                    { 'targets': [3], 'width': "3.5%", },
                    { 'targets': [4], 'width': "8%", },
                    { 'targets': [5], 'width': "4%", },
                    { 'targets': [6], 'width': "5%", },
                    { 'targets': [7], 'width': "6%", },
                    { 'targets': [8], 'width': "15%", },
                    { 'targets': [9], 'width': "6%", },
                    { 'targets': [10], 'width': "5%", },
                    { 'targets': [11], 'width': "4%", },
                    { 'targets': [12], 'width': "5%", },
                    { 'targets': [13], 'width': "5%", },
                    { 'targets': [14], 'width': "7%", },
                    { 'targets': [15], 'width': "7%", },
                    { 'targets': [16], 'width': "6%", },
                    { 'targets': [17], 'width': "8%", },
                    { 'targets': [18, 19, 20, 21, 22], "visible": false },
                ],
                "order": [
                    [0, "desc"],
                    [1, "desc"],
                ],
                "pageLength": 25,
                "createdRow": function (row, data, index) {
                    if (createdRowTable1 == true) {
                        $('td', row).eq(5).css("font-weight", "bold");
                        $('td', row).eq(5).css("font-size", "18px");

                        $('td', row).eq(8).css("text-align", "left");
                        $('td', row).eq(8).css("padding-left", "8px");

                        $('td', row).eq(14).css("text-align", "right");
                        $('td', row).eq(14).css("padding-right", "8px");

                        $('td', row).eq(15).css("text-align", "right");
                        $('td', row).eq(15).css("padding-right", "8px");

                        $('td', row).eq(16).css("text-align", "right");
                        $('td', row).eq(16).css("padding-right", "8px");
                    } else {
                        if (document.getElementById('checkboxTime').checked == false) {
                            $('td', row).eq(4).css("font-weight", "bold");
                            $('td', row).eq(4).css("font-size", "18px");

                            $('td', row).eq(7).css("text-align", "left");
                            $('td', row).eq(7).css("padding-left", "8px");

                            $('td', row).eq(13).css("text-align", "right");
                            $('td', row).eq(13).css("padding-right", "8px");

                            $('td', row).eq(14).css("text-align", "right");
                            $('td', row).eq(14).css("padding-right", "8px");

                            $('td', row).eq(15).css("text-align", "right");
                            $('td', row).eq(15).css("padding-right", "8px");
                        } else if (document.getElementById('checkboxTime').checked == true) {
                            $('td', row).eq(3).css("font-weight", "bold");
                            $('td', row).eq(3).css("font-size", "18px");

                            $('td', row).eq(6).css("text-align", "left");
                            $('td', row).eq(6).css("padding-left", "8px");

                            $('td', row).eq(12).css("text-align", "right");
                            $('td', row).eq(12).css("padding-right", "8px");

                            $('td', row).eq(13).css("text-align", "right");
                            $('td', row).eq(13).css("padding-right", "8px");

                            $('td', row).eq(14).css("text-align", "right");
                            $('td', row).eq(14).css("padding-right", "8px");
                        }
                    }
                },
                'buttons': [
                    {
                        'extend': 'excel',
                        'text': 'Excel',
                        'className': 'btn btn-primary',
                        "title": 'Recieve Tacking',
                        "exportOptions": {
                            "columns": [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]
                        }
                    },
                    {
                        'text': 'Refresh',
                        'className': 'btn btn-info',
                        'action': function (e, dt, node, config) {
                            data = [];
                            self.getDataTable1()
                        }
                    },
                    {
                        'text': 'Reset View All Group',
                        'className': 'btn btn-info',
                        'action': function (e, dt, node, config) {
                            DataGroup = '';
                            data = [];
                            document.getElementById('btnDis').style.display = 'none';
                            self.getDataTable1();
                        }
                    },
                ],
                "autoWidth": false,
                "dom": "<'row'<'mb-1 ml-2'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 w-100'tr>>" +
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

            this.getDataTable1 = function () {
                if (DataGroup == '') {
                    textUrl = linkAPI() + '/apiTLP/OS_Tacking/GetOs_RecieveTacking/'
                } else {
                    textUrl = linkAPI() + '/apiTLP/OS_Tacking/GetOs_RecieveTackingByGroup/' + DataGroup
                }

                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: textUrl,
                }).then(function successCallback(response) {
                    if (DataGroup != '' && response.data.length != 0) {
                        document.getElementById('btnDis').style.display = 'block';
                    } else {
                        document.getElementById('btnDis').style.display = 'none';
                    }
                    table1.clear().draw();
                    var dataTable1 = [];
                    if (self.optionRecieve.select.value == 1) {
                        for (var i = 0; i < response.data.length; i++) {
                            if (self.returnDataTable1(response.data[i], i, 'r0') == "1") {
                                var col = [];
                                col[0] = self.returnDataTable1(response.data[i], i, 0);
                                col[1] = self.returnDataTable1(response.data[i], i, 1);
                                col[2] = self.returnDataTable1(response.data[i], i, 2);
                                col[3] = self.returnDataTable1(response.data[i], i, 3);
                                col[4] = self.returnDataTable1(response.data[i], i, 4);
                                col[5] = response.data[i].oS_Recieve_DocHeader.shortName;
                                col[6] = response.data[i].purchaseOrderId;
                                col[7] = response.data[i].accountId;
                                col[8] = response.data[i].itemDescription;
                                col[9] = response.data[i].ext_ProductionOrder;
                                col[10] = response.data[i].docId;
                                col[11] = response.data[i].sendToLine;
                                col[12] = self.returnDataTable1(response.data[i], i, 12);
                                col[13] = self.returnDataTable1(response.data[i], i, 13);
                                col[14] = self.returnDataTable1(response.data[i], i, 14);
                                col[15] = self.returnDataTable1(response.data[i], i, 15);
                                col[16] = self.returnDataTable1(response.data[i], i, 16);
                                col[17] = returnDate(response.data[i].oS_Recieve_DocHeader.receiveDate, 4);
                                col[18] = JSON.stringify(response.data[i].oS_Recieve_DocLine_DocStatusChanges);
                                col[19] = JSON.stringify(response.data[i].oS_Recieve_DocLineWeigh_GroupPrints);
                                col[20] = JSON.stringify(response.data[i].oS_Recieve_DocLineWeighs);
                                col[21] = JSON.stringify(response.data[i].oS_Recieve_DocHeader);
                                col[22] = response.data[i].id;
                                dataTable1[dataTable1.length] = col;
                            }
                        }
                    } else {
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = self.returnDataTable1(response.data[i], i, 0);
                            col[1] = self.returnDataTable1(response.data[i], i, 1);
                            col[2] = self.returnDataTable1(response.data[i], i, 2);
                            col[3] = self.returnDataTable1(response.data[i], i, 3);
                            col[4] = self.returnDataTable1(response.data[i], i, 4);
                            col[5] = response.data[i].oS_Recieve_DocHeader.shortName;
                            col[6] = response.data[i].purchaseOrderId;
                            col[7] = response.data[i].accountId;
                            col[8] = response.data[i].itemDescription;
                            col[9] = response.data[i].ext_ProductionOrder;
                            col[10] = response.data[i].docId;
                            col[11] = response.data[i].sendToLine;
                            col[12] = self.returnDataTable1(response.data[i], i, 12);
                            col[13] = self.returnDataTable1(response.data[i], i, 13);
                            col[14] = self.returnDataTable1(response.data[i], i, 14);
                            col[15] = self.returnDataTable1(response.data[i], i, 15);
                            col[16] = self.returnDataTable1(response.data[i], i, 16);
                            col[17] = returnDate(response.data[i].oS_Recieve_DocHeader.receiveDate, 4);
                            col[18] = JSON.stringify(response.data[i].oS_Recieve_DocLine_DocStatusChanges);
                            col[19] = JSON.stringify(response.data[i].oS_Recieve_DocLineWeigh_GroupPrints);
                            col[20] = JSON.stringify(response.data[i].oS_Recieve_DocLineWeighs);
                            col[21] = JSON.stringify(response.data[i].oS_Recieve_DocHeader);
                            col[22] = response.data[i].id;
                            dataTable1[i] = col;
                        }
                    }
                    table1.rows.add(dataTable1).draw();
                    for (var i = 0; i < response.data.length; i++) {
                        var a = new Date().getTime();
                        var b = new Date(response.data[i].oS_Recieve_DocLine_DocStatusChanges[response.data[i].oS_Recieve_DocLine_DocStatusChanges.length - 1].changeDate).getTime();
                        var c = (a - b) / 1000
                        $('#count' + response.data[i].docId + '').timeTo(c, {
                            displayDays: 2,
                            theme: "white",
                            fontSize: 14,
                            countdownAlertLimit: 0,
                            displayCaptions: false,
                            captionSize: 14,
                            countdown: false,
                        });
                    }
                    if (document.getElementById('checkboxTime').checked == true) {
                        table1.column(2).visible(false)
                        table1.column(3).visible(false)
                        table1.column(4).visible(true)
                    } else {
                        table1.column(2).visible(true);
                        table1.column(3).visible(true);
                        table1.column(4).visible(false);
                    }
                    createdRowTable1 = false;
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

            this.clickCheck = function () {
                table1.draw();
                if (document.getElementById('checkboxTime').checked == true) {
                    table1.column(2).visible(false)
                    table1.column(3).visible(false)
                    table1.column(4).visible(true)
                } else {
                    table1.column(2).visible(true);
                    table1.column(3).visible(true);
                    table1.column(4).visible(false);
                }
            }

            this.clickReloadOption = function () {
                self.getDataTable1();
            }

            this.getGroup = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OutSource/GetOutSource'
                }).then(function successCallback(response) {
                    var l = 0;
                    var r = 0;
                    var ncolorGroup = 0;
                    self.dataGroup = [];
                    do {
                        self.dataGroup.push([0])
                        for (var i = 0; i < 5; i++) {
                            var g = { "text": "", "bg": "", "color": "" }
                            if (l != response.data.length) {
                                g.text = response.data[l].shotName
                                l++;
                                for (var idataColorGroup = 0; idataColorGroup < dataColorGroup.length; idataColorGroup++) {
                                    if (g.text == dataColorGroup[idataColorGroup].text) {
                                        g.bg = dataColorGroup[idataColorGroup].bg;
                                        g.color = dataColorGroup[idataColorGroup].color;
                                    }
                                }
                            }
                            if (g.bg == "" && g.text != "") {
                                if (ncolorGroup > 16) {
                                    ncolorGroup = 0;
                                }
                                g.bg = colorGroup[ncolorGroup].bg;
                                g.color = colorGroup[ncolorGroup].color;
                                ncolorGroup++;
                            }
                            self.dataGroup[r][i] = g;
                        }
                        r++;
                    } while (l < response.data.length)
                    $('#modalGroup').modal('show');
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

            this.getDataGroup = function (n) {
                DataGroup = '';
                DataGroup = n;
                self.getDataTable1();
                $('#modalGroup').modal('hide');
            }

            this.clickDelete = function () {
                $('#modalDeleteData').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_Recieve/CancelOs_Recieve/' + deleteData
                }).then(function (response) {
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

            this.clickPopUp = function () {
                $('#modalPopUp').modal({
                    backdrop: 'static',
                    keyboard: false
                });
                self.body = "";

                document.getElementById('ipBarCode').value = "";
                setTimeout(function () {
                    document.getElementById('ipBarCode').focus();
                }, 500);
            }

            this.clickBarCode = function (event) {
                if (event.keyCode == 13) {
                    self.body = "ไม่พบ Doc Id"
                    var d = [];
                    var temp = [];
                    for (var i = 0; i < table1.data().length; i++) {
                        temp = table1.row(i).data();
                        d[i] = temp[10].toString();
                    }
                    var barCode = document.getElementById('ipBarCode').value
                    var index = _.indexOf(d, barCode);
                    if (index >= 0) {
                        data[data.length] = temp[22];
                        var rowNode = table1.row(index).draw().node();
                        $(rowNode).closest('tr').css("background-color", "#b5f7b5");

                        table1.rows(index).every(function (rowIdx, tableLoop, rowLoop) {
                            var d = this.data();
                            d[1] = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;" id="i' + index + '" checked>';
                            this.data(d);
                        })

                        var d = JSON.parse(temp[18]);
                        var a = new Date().getTime();
                        var b = new Date(d[d.length - 1].changeDate).getTime();
                        var c = (a - b) / 1000
                        $('#count' + temp[10] + '').timeTo(c, {
                            displayDays: 2,
                            theme: "white",
                            fontSize: 14,
                            countdownAlertLimit: 0,
                            displayCaptions: false,
                            captionSize: 14,
                            countdown: false,
                        });
                        self.body = "พบ Doc Id";
                    }
                    document.getElementById('ipBarCode').value = ""
                    document.getElementById('ipBarCode').focus();
                }
            }

            this.checkData = function () {
                if (data.length != 0) {
                    $('#modalPopUp').modal('hide');
                    $('#modalConclude').modal('show');
                    document.getElementById("clickAdjustCutNg").style.display = "block"
                    document.getElementById('checkboxAdjust').checked = false
                    document.getElementById('checkboxCut').checked = false
                    document.getElementById('checkboxNg').checked = false
                    self.Adjust = "";
                    self.Cut = "";
                    self.Ng = '';
                    self.AdjustC = "";
                    self.CutC = "";
                    self.NgC = '';
                }
            }

            this.clickAdjustCutNg = function () {
                document.getElementById("clickAdjustCutNg").style.display = "none"
                self.getDataAdjust(data);
                self.getDataCut(data);
                self.getDataNg(data);
            }

            this.getDataAdjust = function (n) {
                var json = JSON.stringify(n);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: json,
                    url: linkAPI() + '/apiTLP/OS_Tacking/CreateOs_ProcessControl_Step1'
                }).then(function successCallback(response) {
                    if (response.status == 200) {
                        self.Adjust = response.data
                        self.AdjustC = '#8adbff';
                        document.getElementById('checkboxAdjust').checked = true
                    }
                    if (response.status == 204) {
                        self.Adjust = response.statusText
                        self.AdjustC = '#fff27e';
                    }
                    self.checkAdjustCutNg();
                }, function (response) {
                    if (response.status == 400) {
                        self.Adjust = response.statusText
                        self.AdjustC = '#ffb6b6';
                    }
                    self.checkAdjustCutNg();
                });
            }

            this.getDataCut = function (n) {
                var json = JSON.stringify(n);
                var json = n;
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: json,
                    url: linkAPI() + '/apiTLP/OS_Tacking/CreateOs_ProcessControl_Step2'
                }).then(function successCallback(response) {
                    if (response.status == 200) {
                        self.Cut = response.data
                        self.CutC = '#8adbff';
                        document.getElementById('checkboxCut').checked = true
                    }
                    if (response.status == 204) {
                        self.Cut = response.statusText
                        self.CutC = '#fff27e';
                    }
                    self.checkAdjustCutNg();
                }, function (response) {
                    if (response.status == 400) {
                        self.Cut = response.statusText
                        self.CutC = '#ffb6b6';
                    }
                    self.checkAdjustCutNg();
                });
            }

            this.getDataNg = function (n) {
                var json = JSON.stringify(n);
                var json = n;
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: json,
                    url: linkAPI() + '/apiTLP/OS_Tacking/CreateOs_ProcessControl_Step3'
                }).then(function successCallback(response) {
                    if (response.status == 200) {
                        self.Ng = response.data
                        self.NgC = '#8adbff';
                        document.getElementById('checkboxNg').checked = true
                    }
                    if (response.status == 204) {
                        self.Ng = response.statusText
                        self.NgC = '#fff27e';
                    }
                    self.checkAdjustCutNg();
                }, function (response) {
                    if (response.status == 400) {
                        self.Ng = response.statusText
                        self.NgC = '#ffb6b6';
                    }
                    self.checkAdjustCutNg();
                });
            }

            this.checkAdjustCutNg = function () {
                if (self.Adjust != "" && self.Cut != "" && self.Ng != "") {
                    data = [];
                    self.getDataTable1();
                }
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 'r0':
                        if (((data.docLineType == 1 || data.docLineType == 2 || data.docLineType == 3) && data.docLineStatus == 2) || ((data.docLineType == 0 || data.docLineType == 4) && data.docLineStatus == 1)) {
                            r = '1';
                        } else {
                            r = '0';
                        }
                        break;
                    case 0:
                        if (data.oS_Recieve_DocLineWeigh_GroupPrints.length != 0) {
                            r = '<button class="btn o" id="t1btn' + index + '" style="padding: 0rem"><img id="t1img' + index + '" src="../../Images/details_open.png" /></button>';
                        }
                        break;
                    case 1:
                        var pass = true;
                        //for (var i = 0; i < data.oS_Recieve_DocLineWeigh_GroupPrints.length; i++) {
                        //    if (data.oS_Recieve_DocLineWeigh_GroupPrints[i].issueDate == null && data.oS_Recieve_DocLineWeigh_GroupPrints[i].receiveDate == null) {
                        //        pass = false;
                        //    } else if (data.oS_Recieve_DocLineWeigh_GroupPrints[i].issueDate != null && data.oS_Recieve_DocLineWeigh_GroupPrints[i].receiveDate != null) {
                        //        pass = false;
                        //    }
                        //}

                        if (DataGroup != '' && pass == true) {
                            if (((data.docLineType == 1 || data.docLineType == 2 || data.docLineType == 3) && data.docLineStatus == 2) && data.oS_Recieve_DocLineWeigh_GroupPrints.length != 0 || ((data.docLineType == 0 || data.docLineType == 4) && data.docLineStatus == 1)) {
                                r = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;" id="i' + index + '">';
                            }
                        }
                        break;
                    case 2:
                        if (DataGroup != '') {
                            if (data.docLineStatus == 1) {
                                r = '<button class="btn btn-danger" style="padding:0px 5px">Cancel</button >';
                            }
                        }
                        break;
                    case 3:
                        if (data.docLineStatus == 1 || data.docLineStatus == 2) {
                            r = '<button class="btn btn-success" style="padding:0px 5px">Print</button>';
                        }
                        break;
                    case 4:
                        r = '<div style="vertical-align:middle; text-align:center;"><div id="count' + data.docId + '"></div></div>';
                        break;
                    case 12:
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
                    case 13:
                        if (data.docLineType == 0) {
                            r = '<span class="badge badge-warning" style="font-size:14px;">งานขาด</span>';
                        }
                        if (data.docLineType == 1) {
                            r = '<span class="badge badge-success" style="font-size:14px;">ส่งงาน</span>';
                        }
                        if (data.docLineType == 2) {
                            r = '<span class="badge badge-danger" style="font-size:14px;">งานเกิน</span>';
                        }
                        if (data.docLineType == 3) {
                            r = '<span class="badge badge-danger" style="font-size:14px;">งาน NG</span>';
                        }
                        if (data.docLineType == 4) {
                            r = '<span class="badge badge-warning" style="font-size:14px;">คืนงาน</span>';
                        }
                        break;
                    case 14:
                        if (data.deliveredQty != null) {
                            r = returnNumber(data.deliveredQty, 0);
                        }
                        break;
                    case 15:
                        if (data.weighedQty != null) {
                            r = returnNumber(data.weighedQty, 0);
                        }
                        break;
                    case 16:
                        if (data.confirmQty != null) {
                            r = '<div style="font-weight:bold;color:green">' + returnNumber(data.confirmQty, 0) + '</div>';
                        }
                        break;
                }
                return r;
            }

            $('#table1').on('page.dt', function () {
                setTimeout(function () {
                    $scope.$apply(function () {
                        var temp = table1.data();
                        for (var i = 0; i < temp.length; i++) {
                            var d = JSON.parse(temp[i][18]);
                            var a = new Date().getTime();
                            var b = new Date(d[d.length - 1].changeDate).getTime();
                            var c = (a - b) / 1000
                            $('#count' + temp[i][10] + '').timeTo(c, {
                                displayDays: 2,
                                theme: "white",
                                fontSize: 14,
                                countdownAlertLimit: 0,
                                displayCaptions: false,
                                captionSize: 14,
                                countdown: false,
                            });
                        }
                    });
                }, 100);
            });

            $('#table1').on('search.dt', function () {
                setTimeout(function () {
                    $scope.$apply(function () {
                        var temp = table1.data();
                        for (var i = 0; i < temp.length; i++) {
                            var d = JSON.parse(temp[i][18]);
                            var a = new Date().getTime();
                            var b = new Date(d[d.length - 1].changeDate).getTime();
                            var c = (a - b) / 1000
                            $('#count' + temp[i][10] + '').timeTo(c, {
                                displayDays: 2,
                                theme: "white",
                                fontSize: 14,
                                countdownAlertLimit: 0,
                                displayCaptions: false,
                                captionSize: 14,
                                countdown: false,
                            });
                        }
                    });
                }, 100);
            })

            $('#table1').on('length.dt', function () {
                setTimeout(function () {
                    $scope.$apply(function () {
                        var temp = table1.data();
                        for (var i = 0; i < temp.length; i++) {
                            var d = JSON.parse(temp[i][18]);
                            var a = new Date().getTime();
                            var b = new Date(d[d.length - 1].changeDate).getTime();
                            var c = (a - b) / 1000
                            $('#count' + temp[i][10] + '').timeTo(c, {
                                displayDays: 2,
                                theme: "white",
                                fontSize: 14,
                                countdownAlertLimit: 0,
                                displayCaptions: false,
                                captionSize: 14,
                                countdown: false,
                            });
                        }
                    });
                }, 100);
            });

            $('#table1 thead').on('click', 'button', function () {
                self.getGroup();
            });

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

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var temp = table1.row(index).data();
                if (document.getElementById("i" + index).checked == true) {
                    $(this).closest('tr').css("background-color", "#b5f7b5");
                    data[data.length] = temp[22];
                } else {
                    $(this).closest('tr').css("background-color", "#ffffff");
                    data = _.without(data, temp[22]);
                }
                table1.rows(index).every(function (rowIdx, tableLoop, rowLoop) {
                    var d = this.data();
                    if (document.getElementById("i" + index).checked == true) {
                        d[1] = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;" id="i' + index + '" checked>';
                    } else {
                        d[1] = '<input type="checkbox" style="margin-top:6px;width:18px;height:18px;" id="i' + index + '">';
                    }
                    this.data(d);
                })

                var d = JSON.parse(temp[18]);
                var a = new Date().getTime();
                var b = new Date(d[d.length - 1].changeDate).getTime();
                var c = (a - b) / 1000
                $('#count' + temp[10] + '').timeTo(c, {
                    displayDays: 2,
                    theme: "white",
                    fontSize: 14,
                    countdownAlertLimit: 0,
                    displayCaptions: false,
                    captionSize: 14,
                    countdown: false,
                });
            })

            $('#table1 tbody').on('click', 'tr td:nth-of-type(3) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                deleteData = data[22];
                $('#modalDeleteData').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(4) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var n = Base64.encode(data[22].toString());
                window.open('/viewsReport/R_PoGroup.html?' + n, '_blank');
            });

            function formatTable1(d) {
                var d1 = JSON.parse(d[19]);
                var d2 = JSON.parse(d[20]);
                var d3 = JSON.parse(d[21]);

                var r = '<div class="row m-3" >' +
                    '<div class="col-6 col-sm-6 col-md-6 col-lg-6 col-xl-6">' +
                    '<table border="0" style="width: 100%;padding: 2px 2px 2px 2px;"><thead>' +
                    '<tr class="bg-success">' +
                    '<th colspan="7" style="text-align:left;padding: 2px 2px 2px 2px;" class="border-success">การชั่ง</th>' +
                    '</tr>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;">Unit Weigh</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Net Weigh</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Gross Weigh</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;" >Tare Weigh</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;">Qty</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Weighed By</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Weighed Date</th>' +
                    '</tr></thead><tbody>';

                for (var i = 0; i < d2.length; i++) {
                    r += '<tr >' +
                        '<td style="text-align:center">' + d2[i].unitWeigh + '</td>' +
                        '<td style="text-align:center">' + d2[i].netWeigh + '</td>' +
                        '<td style="text-align:center">' + d2[i].grossWeigh + '</td>' +
                        '<td style="text-align:center;font-weight:normal;font-size:14px;">' + d2[i].tareWeigh + '</td>' +
                        '<td style="text-align:center;font-weight:normal;font-size:14px;">' + d2[i].qty.toLocaleString() + '</td>' +
                        '<td style="text-align:center">' + d2[i].weighedBy + '</td>' +
                        '<td style="text-align:center">' + new Date(d2[i].weighedDate).toLocaleString('pt-BR') + '</td>' +
                        '</tr>';
                }
                r += '</tbody></table>' +
                    '</div>' +
                    '<div class="col-6 col-sm-6 col-md-6 col-lg-6 col-xl-6">' +
                    '<table border="0" style="width: 100%;padding: 2px 2px 2px 2px;"><thead>' +
                    '<tr class="bg-success">' +
                    '<th colspan="8" style="text-align:left;padding: 2px 2px 2px 2px;" class="border-success">การพิมพ์</th>' +
                    '</tr>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;">Page</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Lot Qty</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Packing Qty</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;">Page Qty</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;">Group</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Sum Last Page</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Create Date</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Status</th>' +
                    '</tr></thead><tbody>';
                for (var i = 0; i < d1.length; i++) {
                    r += '<tr >' +
                        '<td style="text-align:center">' + d1[i].pageSplit + '/' + d1[i].pageMax + '</td>' +
                        '<td style="text-align:center">' + d1[i].lotQty.toLocaleString() + '</td>' +
                        '<td style="text-align:center">' + d1[i].packingQty.toLocaleString() + '</td>' +
                        '<td style="text-align:center;font-weight:normal;font-size:14px;">' + d1[i].pageQty.toLocaleString() + '</td>' +
                        '<td style="text-align:center;font-weight:normal;font-size:14px;">' + d3.shortName + '</td>' +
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

            self.getDataTable1();
        }]);

