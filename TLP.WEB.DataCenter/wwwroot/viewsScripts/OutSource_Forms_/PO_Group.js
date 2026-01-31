//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var deleteData = [];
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

            var table1 = $("#table1").DataTable({
                "columnDefs": [
                    { 'targets': [0, 8], 'width': "2.5%", },
                    { 'targets': [1], 'width': "8.5%", },
                    { 'targets': [2], 'width': "9.5%", },
                    { 'targets': [3], 'width': "11.5%", },
                    { 'targets': [4], 'width': "10%", },
                    { 'targets': [5], 'width': "5.5%", },
                    { 'targets': [6], 'width': "7%", },
                    { 'targets': [7], 'width': "4.5%", },
                    { 'targets': [9], 'width': "8.5%", },
                    { 'targets': [10], 'width': "6%", },
                    { 'targets': [11, 12, 13, 14], 'width': "6%", },
                    { 'targets': [15, 16, 17, 18, 19, 20], "visible": false },
                ],
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var table2 = $("#table2").DataTable({
                "columnDefs": [
                    {
                        "targets": [13, 14, 15],
                        "visible": false
                    },
                ],
                "pageLength": 50,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            this.data = [];
            this.sendData = [];
            this.dataGroup = [];
            this.groupName = '';

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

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
                }, function (response) {
                    self.modalMessage.method = response.config.method;
                    self.modalMessage.url = response.config.method;
                    self.modalMessage.status = response.status;
                    self.modalMessage.statusText = response.statusText;
                    self.modalMessage.xhrStatus = response.xhrStatus;
                    self.modalMessage.data = response.data;
                    $('#modalError').modal('show');
                });
            }

            this.nextOut = function () {
                window.location = "/InformationTechnology/Menu";
            }

            this.getData = function (n) {
                self.newTfoot();
                document.getElementById("loading").style.display = "block";
                $('#modalGroup').modal('hide');
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OutSource/PurchaseOrderRemain/' + n
                }).then(function successCallback(response) {
                    self.groupName = n;
                    self.data = {
                        "shortName": n,
                        "remark": "",
                        "deliveredBy": "3605",
                        "receiveDate": "",
                        "oS_Recieve_DocLines": []
                    };
                    table1.clear().draw();
                    for (var i = 0; i < response.data.length; i++) {
                        table1.row.add([
                        /*0 */   "<button class=\"btn o\" id=\"b" + i + "\" style='padding: 0rem'><img id=\"i" + i + "\" src=\"../../Images/details_open.png\" /></button >",
                        /*1 */   response.data[i].purchaseOrderID,
                        /*2 */   response.data[i].purchaseOrderLine,
                        /*3 */   response.data[i].productDescription,
                        /*4 */   response.data[i].ext_ProductionOrder,
                        /*5 */   response.data[i].orderQty.toLocaleString(),
                        /*6*/    response.data[i].deliveredQty.toLocaleString(),
                        /*7*/    response.data[i].remain.toLocaleString(),
                        /*8*/    "<i class=\"fas fa-search\" id=\"s" + i + "\"style=\"font-size: 18px;cursor:Pointer;\"></i>",
                        /*9*/    "<samp style=\"color:#9932cc;font-weight: bold;\">" + response.data[i].wait_Finish.toLocaleString() + "</samp> / <samp class=\"text-red\">" + response.data[i].wait_Negative.toLocaleString() + "</samp> ",
                        /*10*/   response.data[i].wait_Remain.toLocaleString(),
                        /*11*/   response.data[i].ext_ProductionOrder != "" ? "<input type=\"text\" onkeypress=\"return event.charCode >= 48 && event.charCode <= 57\" class=\"form-control\" id=\"r" + i + "\" value=\"0\" style=\"border: 2px solid blue;text-align: right;height:auto;font-size:14px;padding:2px;\"/>" : "<input type=\"text\" class=\"form-control bb\"  style=\"border: 2px solid blue;height:auto;font-size:14px;padding:2px;\" disabled/>",
                        /*12*/   response.data[i].ext_ProductionOrder != "" ? "<input type=\"text\" onkeypress=\"return event.charCode >= 48 && event.charCode <= 57\" class=\"form-control\" id=\"n" + i + "\" value=\"0\" style=\"border: 2px solid red;text-align: right;height:auto;font-size:14px;padding:2px;\"/>" : "<input type=\"text\" class=\"form-control br\" style=\"border: 2px solid red;height:auto;font-size:14px;padding:2px;\" disabled/>",
                        /*13*/   response.data[i].ext_ProductionOrder != "" ? "<input type=\"text\" onkeypress=\"return event.charCode >= 48 && event.charCode <= 57\" class=\"form-control\" id=\"l" + i + "\" value=\"0\" style=\"border: 2px solid #e4e400;text-align: right;height:auto;font-size:14px;padding:2px;\"/>" : "<input type=\"text\" class=\"form-control by\" style=\"border: 2px solid #e4e400;height:auto;font-size:14px;padding:2px;\" disabled/>",
                        /*14*/   response.data[i].ext_ProductionOrder != "" ? "<input type=\"text\" onkeypress=\"return event.charCode >= 48 && event.charCode <= 57\" class=\"form-control\" id=\"rw" + i + "\" value=\"0\" style=\"border: 2px solid #e4e400;text-align: right;height:auto;font-size:14px;padding:2px;\"/>" : "<input type=\"text\" class=\"form-control by\" style=\"border: 2px solid #e4e400;height:auto;font-size:14px;padding:2px;\" disabled/>",
                        /*15*/   response.data[i].accountId,
                        /*16*/   response.data[i].createPurchaseOderDate,
                        /*17*/   response.data[i].productID,
                        /*18*/   response.data[i].ext_PO,
                        /*19*/   "0",
                        /*20*/   "[0,0,0,0]",
                        ]).draw(false);
                    }

                    table1.destroy();
                    table1 = $("#table1").DataTable({
                        "initComplete": function () {
                            this.api().columns().every(function () {
                                var that = this;
                                $('input.search', this.footer()).on('keyup change clear', function () {
                                    if (that.search() !== this.value) {
                                        that
                                            .search(this.value)
                                            .draw();
                                    }
                                });
                            });
                        },
                        "createdRow": function (row, data, index) {
                            if (data[4] == "") {
                                $(row).css("background-color", "#ff9797");
                            }
                        },
                        "buttons": [
                            {
                                "extend": 'excel',
                                "text": 'Excel',
                                "className": 'btn btn-primary',
                                "title": 'PO Group',
                                "exportOptions": {
                                    "columns": [1, 2, 3, 4, 5, 6, 7, 9, 10]
                                }
                            },
                            {
                                "text": 'Refresh',
                                "className": 'btn btn-info',
                                "action": function (e, dt, node, config) {
                                    self.getData(self.groupName);
                                }
                            },
                            {
                                'text': '<img src="../Images/470306.png" />',
                                'className': 'btn close-image',
                                'action': function (e, dt, node, config) {
                                    $('#modalOK').modal('show');
                                }
                            },
                        ],
                        "columnDefs": [
                            { 'targets': [0, 8], 'width': "2.5%", },
                            { 'targets': [1], 'width': "8.5%", },
                            { 'targets': [2], 'width': "9.5%", },
                            { 'targets': [3], 'width': "11.5%", },
                            { 'targets': [4], 'width': "10%", },
                            { 'targets': [5], 'width': "5.5%", },
                            { 'targets': [6], 'width': "7%", },
                            { 'targets': [7], 'width': "4.5%", },
                            { 'targets': [9], 'width': "8.5%", },
                            { 'targets': [10], 'width': "6%", },
                            { 'targets': [11, 12, 13, 14], 'width': "6%", },
                            { 'targets': [15, 16, 17, 18, 19, 20], "visible": false },
                        ],
                        "autoWidth": false,
                        "order": [[1, "asc"]],
                        "pageLength": 25,
                        "dom": "<'row'<'mb-1 ml-2'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                            "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
                    });
                    document.getElementById("loading").style.display = "none";
                }, function (response) {
                    self.modalMessage.method = response.config.method;
                    self.modalMessage.url = response.config.method;
                    self.modalMessage.status = response.status;
                    self.modalMessage.statusText = response.statusText;
                    self.modalMessage.xhrStatus = response.xhrStatus;
                    self.modalMessage.data = response.data;
                    $('#modalError').modal('show');
                    document.getElementById("loading").style.display = "none";
                });
            }

            this.postDataSAP = function () {
                $('#modalOK').modal('hide');
                document.getElementById("loading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/DUMPDATA_SAP/PurchaseOrderMonitoring/' + self.groupName
                }).then(function successCallback(response) {
                    self.getData(self.groupName);
                }, function (response) {
                    self.modalMessage.method = response.config.method;
                    self.modalMessage.url = response.config.method;
                    self.modalMessage.status = response.status;
                    self.modalMessage.statusText = response.statusText;
                    self.modalMessage.xhrStatus = response.xhrStatus;
                    self.modalMessage.data = response.data;
                    $('#modalError').modal('show');
                    document.getElementById("loading").style.display = "none";
                });
            }

            this.newTfoot = function () {
                $('#table1 tfoot th').each(function () {
                    $(this).html('<div><input class="search" type="text" placeholder="Search" style="width: 100%;background:#bdeaff" /></div>');
                });
            }

            this.SaveData = async function () {
                $('#modalPrimary').modal('hide');
                self.sendData = {
                    remark: "",
                    shortName: "",
                    receiveDate: "",
                    deliveredBy: "3605",
                    oS_Recieve_DocLines: [],
                }
                self.data.remark = document.getElementById("IRemark").value

                if (self.data.remark == "") {
                    self.data.remark = self.data.shortName
                }

                self.sendData.remark = self.data.remark;
                self.sendData.shortName = self.data.shortName;

                var storeData = [];
                var l = 0;
                storeData = self.data.oS_Recieve_DocLines;

                for (var i = 0; i < storeData.length; i++) {
                    var numberMax = storeData[i].deliveredQty;
                    var numberMin = parseInt(storeData[i].inputCrate);
                    var around = storeData[i].crateNumber;

                    for (var j = 1; j <= around; j++) {
                        var total = numberMin
                        if (j == around) {
                            total = numberMax - (numberMin * (around - 1));
                        }

                        self.sendData.oS_Recieve_DocLines[l] = {
                            "purchaseOrderId": storeData[i].purchaseOrderId,
                            "purchaseOrderLine": storeData[i].purchaseOrderLine,
                            "itemId": storeData[i].itemId,
                            "ItemDescription": storeData[i].ItemDescription,
                            "ext_ProductionOrder": storeData[i].ext_ProductionOrder,
                            "ext_PurchaseOrder": storeData[i].ext_PurchaseOrder,
                            "deliveredQty": total,
                            "docLineType": storeData[i].docLineType,
                            "docLineStatus": storeData[i].docLineStatus,
                            "accountId": storeData[i].accountId,
                        }
                        l++;
                    }
                }

                var d = new Date();
                self.sendData.receiveDate = d.toISOString()

                try {
                    const response = await $http({
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json',
                            'x-csrf-token': 'fetch'
                        },
                        data: self.sendData,
                        url: linkAPI() + '/apiTLP/OS_Recieve/CreateOs_Recieve'
                    });

                    // On success
                    $('#modalConclude').modal('hide');
                    self.data = [];
                    self.sendData = [];
                    var a = response.data;
                    var n = Base64.encode(a.toString());
                    var m = document.getElementById('xb').checked == true ? 1 : 0;
                    window.open('/viewsReport/R_PoGroupAll.html?' + m + n, '_blank');
                    self.getData(self.groupName);
                } catch (error) {
                    // On error
                    console.log(error.data);
                    self.sendData = [];
                    self.modalMessage.method = error.config.method;
                    self.modalMessage.url = error.config.url;
                    self.modalMessage.status = error.status;
                    self.modalMessage.statusText = error.statusText;
                    self.modalMessage.xhrStatus = error.xhrStatus;
                    self.modalMessage.data = error.data;
                    $('#modalError').modal('show');
                    document.getElementById("loading").style.display = "none";
                }
            }

            this.clickConclude = function () {
                self.data.oS_Recieve_DocLines = [];
                var data = table1.data();
                var l = 0;
                for (var i = 0; i < data.length; i++) {
                    if (parseInt(data[i][19]) == 1) {
                        var n = JSON.parse(data[i][20]);
                        if (n[0] != 0) {
                            var t = {
                                "id": l,
                                "status": "รับ",
                                "color": "#A3CFFF",
                                "purchaseOrderId": data[i][1],
                                "purchaseOrderLine": data[i][2],
                                "itemId": data[i][17],
                                "ItemDescription": data[i][3],
                                "ext_ProductionOrder": data[i][4],
                                "ext_PurchaseOrder": data[i][18],
                                "deliveredQty": n[0],
                                "docLineType": 1,
                                "docLineStatus": 1,
                                "accountId": data[i][15],
                                "inputCrate": n[0],
                                "crateNumber": 1,
                            }
                            self.data.oS_Recieve_DocLines[l] = t;
                            l++;
                        }
                        if (n[1] != 0) {
                            var t = {
                                "id": l,
                                "status": "NG",
                                "color": "#ff8f8f",
                                "purchaseOrderId": data[i][1],
                                "purchaseOrderLine": data[i][2],
                                "itemId": data[i][17],
                                "ItemDescription": data[i][3],
                                "ext_ProductionOrder": data[i][4],
                                "ext_PurchaseOrder": data[i][18],
                                "deliveredQty": n[1],
                                "docLineType": 3,
                                "docLineStatus": 1,
                                "accountId": data[i][15],
                                "inputCrate": n[1],
                                "crateNumber": 1,
                            }
                            self.data.oS_Recieve_DocLines[l] = t;
                            l++;
                        }
                        if (n[2] != 0) {
                            var t = {
                                "id": l,
                                "status": "ขาด",
                                "color": "#ffff76",
                                "purchaseOrderId": data[i][1],
                                "purchaseOrderLine": data[i][2],
                                "itemId": data[i][17],
                                "ItemDescription": data[i][3],
                                "ext_ProductionOrder": data[i][4],
                                "ext_PurchaseOrder": data[i][18],
                                "deliveredQty": n[2],
                                "docLineType": 0,
                                "docLineStatus": 1,
                                "accountId": data[i][15],
                                "inputCrate": n[2],
                                "crateNumber": 1,
                            }
                            self.data.oS_Recieve_DocLines[l] = t;
                            l++;
                        }
                        if (n[3] != 0) {
                            var t = {
                                "id": l,
                                "status": "คืนงาน",
                                "color": "#ffff76",
                                "purchaseOrderId": data[i][1],
                                "purchaseOrderLine": data[i][2],
                                "itemId": data[i][17],
                                "ItemDescription": data[i][3],
                                "ext_ProductionOrder": data[i][4],
                                "ext_PurchaseOrder": data[i][18],
                                "deliveredQty": n[3],
                                "docLineType": 4,
                                "docLineStatus": 1,
                                "accountId": data[i][15],
                                "inputCrate": n[3],
                                "crateNumber": 1,
                            }
                            self.data.oS_Recieve_DocLines[l] = t;
                            l++;
                        }
                    }
                }

                if (l != 0) {
                    $('#modalConclude').modal('show');
                }
            }

            this.blurCrate = function (data) {
                if (data.inputCrate == "" || parseInt(data.inputCrate) > data.deliveredQty) {
                    data.inputCrate = data.deliveredQty;
                }
                data.crateNumber = Math.ceil(data.deliveredQty / parseInt(data.inputCrate));
                if (data.deliveredQty % parseInt(data.inputCrate) !== 0) {
                    document.getElementById("checkbox-" + data.id).disabled = false;
                } else {
                    document.getElementById("checkbox-" + data.id).checked = false;
                    document.getElementById("checkbox-" + data.id).disabled = true;
                }
            }

            this.clickCrate = function (data) {
                if (document.getElementById("checkbox-" + data.id).checked) {
                    data.crateNumber = data.crateNumber - 1;
                } else {
                    data.crateNumber = data.crateNumber + 1;
                }
            }

            this.getDataDetail = function (n, m) {
                $('#modalDetails').modal('show');
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_Recieve/GetOs_RecieveDetail/' + n + "/" + m
                }).then(function successCallback(response) {
                    table2.clear().draw();
                    for (var i = 0; i < response.data.length; i++) {
                        table2.row.add([
                        /*0 */  response.data[i].oS_Recieve_DocLineWeigh_GroupPrints.length != 0 ? "<button class=\"btn o\" id=\"bd" + i + "\" style='padding: 0rem'><img id=\"id" + i + "\" src=\"../../Images/details_open.png\" /></button >" : "",
                        /*1 */  response.data[i].docLineStatus == 1 ? "<button class=\"btn btn-danger\" style='padding: 0px 5px';>Cancel</button >" : "",
                        /*2 */  response.data[i].docLineStatus == 1 ? "<button class=\"btn btn-success\" style='padding: 0px 5px'>Print </button>" : response.data[i].docLineStatus == 2 ? "<button class=\"btn btn-success\" style='padding: 0px 5px'>Print</button>" : "",
                        /*3 */  response.data[i].docId,
                        /*4 */  response.data[i].docLineStatus == 0 ? "<div style='font-weight:bold;color:red'>Cancel</div>" : response.data[i].docLineStatus == 1 ? "Prepare" : response.data[i].docLineStatus == 2 ? "<div style='font-weight:bold;color:green'>Weighed</div>" : response.data[i].docLineStatus == 3 ? "Finished" : "",
                        /*5 */  response.data[i].docLineType == 0 ? "<span class=\"badge badge-warning\" style='font-size: 14px'>งานขาด</span>" : response.data[i].docLineType == 1 ? "<span class=\"badge badge-success\" style='font-size: 14px'>ส่งงาน</span>" : response.data[i].docLineType == 2 ? "<span class=\"badge badge-danger\" style='font-size: 14px'>งานเกิน</span>" : response.data[i].docLineType == 3 ? "<span class=\"badge badge-danger\" style='font-size: 14px'>งาน NG</span>" : response.data[i].docLineType == 4 ? "<span class=\"badge badge-warning\" style='font-size: 14px'>คืนงาน</span>" : "",
                        /*6 */  response.data[i].oS_Recieve_ProcessControlLines.length != 0 ? response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docId : "",
                        /*7 */  response.data[i].oS_Recieve_ProcessControlLines.length != 0 ? response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docType == 1 ? response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 0 ? "Cancel" : response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 1 ? "รอสร้าง Notification" : response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 2 ? "รอนำเข้าข้อมูล Notification" : response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 3 ? "กำลังนำเข้าข้อมูล Notification" : response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 4 ? "Complete Notification" : "" : response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docType == 2 ? response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 0 ? "Cancel" : response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 5 ? "เตรียมส่งข้อมูลปรับให้ PC : รอส่ง" : response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 6 ? "ส่งข้อมูลปรับให้ PC : รอปรับ" : response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 7 ? "PC : ปรับแล้ว" : "" : response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docType == 3 ? response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docStatus == 6 ? "Notification NG" : "" : "" : "",
                        /*8 */  response.data[i].oS_Recieve_ProcessControlLines.length != 0 ? response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docType == 1 ? "Notification" : response.data[i].oS_Recieve_ProcessControlLines[0].oS_Recieve_ProcessControl_Header.docType == 2 ? "ปรับยอด Open PO" : "" : "",
                        /*9 */  response.data[i].docLineType == 0 || response.data[i].docLineType == 4 ? "<div style='font-weight:bold;color:green'>" + response.data[i].deliveredQty + "</div>" : response.data[i].deliveredQty,
                        /*10*/  response.data[i].weighedQty,
                        /*11*/  response.data[i].confirmQty == null ? "" : "<div style='font-weight:bold;color:green'>" + response.data[i].confirmQty + "</div>",
                        /*12*/  new Date(response.data[i].oS_Recieve_DocHeader.receiveDate).toLocaleString('pt-BR'),
                        /*13*/  response.data[i].id,
                        /*14*/  response.data[i].oS_Recieve_DocLineWeigh_GroupPrints,
                        /*15*/  response.data[i].oS_Recieve_DocLineWeighs,
                        /*16*/  response.data[i].oS_Recieve_DocHeader,
                        ]).draw(false);
                    }
                }, function (response) {
                    self.modalMessage.method = response.config.method;
                    self.modalMessage.url = response.config.method;
                    self.modalMessage.status = response.status;
                    self.modalMessage.statusText = response.statusText;
                    self.modalMessage.xhrStatus = response.xhrStatus;
                    self.modalMessage.data = response.data;
                    $('#modalError').modal('show');
                    document.getElementById("loading").style.display = "none";
                });
            }

            this.clickDelete = function () {
                $('#modalOKDetails').modal('hide');
                document.getElementById("loading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_Recieve/CancelOs_Recieve/' + deleteData[0]
                }).then(function (response) {
                    self.getDataDetail(deleteData[1], deleteData[2]);
                    self.getData(self.groupName);
                    document.getElementById("loading").style.display = "none";
                }, function (response) {
                    self.modalMessage.method = response.config.method;
                    self.modalMessage.url = response.config.method;
                    self.modalMessage.status = response.status;
                    self.modalMessage.statusText = response.statusText;
                    self.modalMessage.xhrStatus = response.xhrStatus;
                    self.modalMessage.data = response.data;
                    $('#modalError').modal('show');
                    document.getElementById("loading").style.display = "none";
                });
            }

            $('#modalGroup').modal({
                backdrop: 'static',
                keyboard: false,
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var tr = $(this).closest('tr');
                var row = table1.row(tr);

                if (document.getElementById("b" + index).className == "btn o") {
                    document.getElementById("b" + index).className = "btn c"
                    document.getElementById('i' + index).src = "../../Images/details_close.png"
                    row.child(format(data)).show();
                } else {
                    document.getElementById("b" + index).className = "btn o"
                    document.getElementById('i' + index).src = "../../Images/details_open.png"
                    row.child.hide();
                }
            });

            $('#table1 tbody').on('keyup', 'input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();

                var receive = document.getElementById("r" + index);
                var ng = document.getElementById("n" + index);
                var lack = document.getElementById("l" + index);
                var returnWork = document.getElementById("rw" + index);

                receive.addEventListener("keyup", function (event) {
                    if (event.keyCode === 13) {
                        ng.select();
                    }
                });
                ng.addEventListener("keyup", function (event) {
                    if (event.keyCode === 13) {
                        lack.select();
                    }
                });
                lack.addEventListener("keyup", function (event) {
                    if (event.keyCode === 13) {
                        returnWork.select();
                    }
                });
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(12)', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var receive = document.getElementById("r" + index);
                if (receive != null) {
                    receive.select();
                }
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(13)', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var ng = document.getElementById("n" + index);
                if (ng != null) {
                    ng.select();
                }
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(14)', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var lack = document.getElementById("l" + index);
                if (lack != null) {
                    lack.select();
                }
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(15)', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var returnWork = document.getElementById("rw" + index);
                if (returnWork != null) {
                    returnWork.select();
                }
            });

            $('#table1 tbody').on('change', 'tr td:nth-of-type(12)', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                if (document.getElementById("r" + index).value == '') {
                    document.getElementById("r" + index).value = 0;
                }
                var n = JSON.parse(data[20]);
                var d = parseInt(data[10].replace(/,/g, ''));
                n[0] = parseInt(document.getElementById("r" + index).value);
                if (n.reduce(myFunc) > d) {
                    n[0] = 0;
                    n[0] = d - n.reduce(myFunc)
                    $('#modalWarning').modal('show');
                }
                if (n.reduce(myFunc) != 0) {
                    data[19] = "1"
                }
                data[11] = "<input type=\"text\" onkeypress=\"return event.charCode >= 48 && event.charCode <= 57\" class=\"form-control\" id=\"r" + index + "\" value=\"" + n[0] + "\" style=\"border: 2px solid blue;text-align: right;height:auto;font-size:14px;padding:2px;\"/>"
                data[20] = JSON.stringify(n);
                $('#table1').dataTable().fnUpdate(data, index, undefined, false);
            });

            $('#table1 tbody').on('change', 'tr td:nth-of-type(13)', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                if (document.getElementById("n" + index).value == '') {
                    document.getElementById("n" + index).value = 0;
                }
                var n = JSON.parse(data[20]);
                var d = parseInt(data[10].replace(/,/g, ''));
                n[1] = parseInt(document.getElementById("n" + index).value);
                if (n.reduce(myFunc) > d) {
                    n[1] = 0;
                    n[1] = d - n.reduce(myFunc)
                    $('#modalWarning').modal('show');
                }
                if (n.reduce(myFunc) != 0) {
                    data[19] = "1"
                }
                data[12] = "<input type=\"text\" onkeypress=\"return event.charCode >= 48 && event.charCode <= 57\" class=\"form-control\" id=\"n" + index + "\" value=\"" + n[1] + "\" style=\"border: 2px solid red;text-align: right;height:auto;font-size:14px;padding:2px;\"/>"
                data[20] = JSON.stringify(n);
                $('#table1').dataTable().fnUpdate(data, index, undefined, false);
            });

            $('#table1 tbody').on('change', 'tr td:nth-of-type(14)', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                if (document.getElementById("l" + index).value == '') {
                    document.getElementById("l" + index).value = 0;
                }
                var n = JSON.parse(data[20]);
                var d = parseInt(data[10].replace(/,/g, ''));
                n[2] = parseInt(document.getElementById("l" + index).value);
                if (n.reduce(myFunc) > d) {
                    n[2] = 0;
                    n[2] = d - n.reduce(myFunc)
                    $('#modalWarning').modal('show');
                }
                if (n.reduce(myFunc) != 0) {
                    data[19] = "1"
                }
                data[13] = "<input type=\"text\" onkeypress=\"return event.charCode >= 48 && event.charCode <= 57\" class=\"form-control\" id=\"l" + index + "\" value=\"" + n[2] + "\" style=\"border: 2px solid #e4e400;text-align: right;height:auto;font-size:14px;padding:2px;\"/>"
                data[20] = JSON.stringify(n);
                $('#table1').dataTable().fnUpdate(data, index, undefined, false);
                var returnWork = document.getElementById("rw" + index);
            });

            $('#table1 tbody').on('change', 'tr td:nth-of-type(15)', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                if (document.getElementById("rw" + index).value == '') {
                    document.getElementById("rw" + index).value = 0;
                }
                var n = JSON.parse(data[20]);
                var d = parseInt(data[10].replace(/,/g, ''));
                n[3] = parseInt(document.getElementById("rw" + index).value);
                if (n.reduce(myFunc) > d) {
                    n[3] = 0;
                    n[3] = d - n.reduce(myFunc)
                    $('#modalWarning').modal('show');
                }
                if (n.reduce(myFunc) != 0) {
                    data[19] = "1"
                }
                data[14] = "<input type=\"text\" onkeypress=\"return event.charCode >= 48 && event.charCode <= 57\" class=\"form-control\" id=\"rw" + index + "\" value=\"" + n[3] + "\" style=\"border: 2px solid #e4e400;text-align: right;height:auto;font-size:14px;padding:2px;\"/>"
                data[20] = JSON.stringify(n);
                $('#table1').dataTable().fnUpdate(data, index, undefined, false);
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(9) i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                deleteData[1] = data[3]
                deleteData[2] = data[4]
                self.getDataDetail(data[1], data[2]);
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                var tr = $(this).closest('tr');
                var row = table2.row(tr);
                if (document.getElementById("bd" + index).className == "btn o") {
                    document.getElementById("bd" + index).className = "btn c"
                    document.getElementById('id' + index).src = "../../Images/details_close.png"
                    row.child(format2(data)).show();
                } else {
                    document.getElementById("bd" + index).className = "btn o"
                    document.getElementById('id' + index).src = "../../Images/details_open.png"
                    row.child.hide();
                }
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                deleteData[0] = data[13];
                $('#modalOKDetails').modal('show');
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(3) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                var n = Base64.encode(data[13].toString());
                window.open('/viewsReport/R_PoGroup.html?' + n, '_blank');
            });

            function format(d) {
                return '<div class="m-3"><table cellpadding="14" cellspacing="0" border="0" style="width: 100%;"><thead>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;">Account Id</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Create Purchase Order Date</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Product ID</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Ext PO</th>' +
                    '</tr></thead>' +
                    '<tbody><tr>' +
                    '<td style="text-align:center">' + d[15] + '</td>' +
                    '<td style="text-align:center">' + new Date(d[16]).toLocaleDateString("pt-BR") + '</td>' +
                    '<td style="text-align:center">' + d[17] + '</td>' +
                    '<td style="text-align:center">' + d[18] + '</td>' +
                    '</tr></tbody>' +
                    '</table></div>';
            }

            function myFunc(total, num) {
                return total + num;
            }

            function format2(d) {
                var r = '<div class="row m-3" >' +
                    '<div class="col-6 col-sm-6 col-md-6 col-lg-6 col-xl-6">' +
                    '<table border="0" style="width: 100%;"><thead>' +
                    '<tr class="bg-success">' +
                    '<th colspan="6" style="text-align:left;padding: 2px 2px 2px 2px;" class="border-success">การชั่ง</th>' +
                    '</tr>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;">Unit Weigh</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Net Weigh</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Gross Weigh</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Tare Weigh</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Qty</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Weighed Date</th>' +
                    '</tr></thead><tbody>';

                for (var i = 0; i < d[15].length; i++) {
                    r += '<tr >' +
                        '<td style="text-align:center">' + d[15][i].unitWeigh + '</td>' +
                        '<td style="text-align:center">' + d[15][i].netWeigh + '</td>' +
                        '<td style="text-align:center">' + d[15][i].grossWeigh + '</td>' +
                        '<td style="text-align:center">' + d[15][i].tareWeigh + '</td>' +
                        '<td style="text-align:center">' + d[15][i].qty + '</td>' +
                        '<td style="text-align:center">' + new Date(d[15][i].weighedDate).toLocaleString('pt-BR') + '</td>' +
                        '</tr>';
                }

                r += '</tbody></table>' +
                    '</div>' +
                    '<div class="col-6 col-sm-6 col-md-6 col-lg-6 col-xl-6">' +
                    '<table border="0" style="width: 100%;"><thead>' +
                    '<tr class="bg-success">' +
                    '<th colspan="8" style="text-align:left;padding: 2px 2px 2px 2px;" class="border-success">การพิมพ์</th>' +
                    '</tr>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;">Page</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Lot Qty</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Packing Qty</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Page Qty</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Group</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Sum Last Page</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Create Date</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Status</th>' +
                    '</tr></thead><tbody>';
                for (var i = 0; i < d[14].length; i++) {
                    r += '<tr >' +
                        '<td style="text-align:center">' + d[14][i].pageSplit + '/' + d[14][i].pageMax + '</td>' +
                        '<td style="text-align:center">' + d[14][i].lotQty + '</td>' +
                        '<td style="text-align:center">' + d[14][i].packingQty + '</td>' +
                        '<td style="text-align:center">' + d[14][i].pageQty + '</td>' +
                        '<td style="text-align:center">' + d[16].shortName + '</td>' +
                        '<td style="text-align:center">' + d[14][i].sumLastPage + '</td>' +
                        '<td style="text-align:center">' + new Date(d[14][i].createDate).toLocaleString('pt-BR') + '</td>';
                    if (d[14][i].issueDate == null && d[14][i].receiveDate == null) {
                        r += '<td style="text-align:center"></td>';
                    } else if (d[14][i].issueDate == null && d[14][i].receiveDate != null) {
                        r += '<td style="text-align:center"><span class="badge badge-primary" style="font-size:14px;">รับเข้า</span></td>';
                    } else if (d[14][i].issueDate != null && d[14][i].receiveDate != null) {
                        r += '<td style="text-align:center"><span class="badge badge-danger" style="font-size:14px;">จ่ายออก</span></td>';
                    }
                    '</tr>';
                }

                r += '</tbody></table>' +
                    '</div>' +
                    '</div>';
                return r
            }

            self.getGroup();
        }]);

