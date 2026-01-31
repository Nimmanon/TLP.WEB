// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var getId = '';
            var idName = '';
            var indexId = '';
            var deleteIndex = '';
            var deleteId = '';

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
                "createdRow": function (row, data, index) {
                    if (data[12] == "งานขาด") {
                        $('td', row).eq(9).css("background-color", "#ffffff");
                        $('td', row).eq(10).css("background-color", "#ffffc8");
                        $('td', row).eq(10).css("color", "#000000");
                        $('td', row).eq(11).css("background-color", "#ffffff");
                    }
                    if (data[12] == "คืนงาน") {
                        $('td', row).eq(9).css("background-color", "#ffffff");
                        $('td', row).eq(10).css("background-color", "#ffffc8");
                        $('td', row).eq(10).css("color", "#000000");
                        $('td', row).eq(11).css("background-color", "#48D6ED");
                        $('td', row).eq(11).css("color", "#000000");
                    }
                    if (data[12] == "NG จากกลุ่ม") {
                        $('td', row).eq(9).css("background-color", "#f7adad");
                        $('td', row).eq(9).css("color", "#000000");
                        $('td', row).eq(10).css("background-color", "#ffffc8");
                        $('td', row).eq(10).css("color", "#000000");
                        $('td', row).eq(11).css("background-color", "#ffffff");
                    }
                },
                "columnDefs": [
                    { 'targets': [0, 1], 'orderable': false, },
                    { 'targets': [0], 'width': "2%", },
                    { 'targets': [1], 'width': "8%", },
                    { 'targets': [2], 'width': "3%", },
                    { 'targets': [3], 'width': "6%", },
                    { 'targets': [4], 'width': "10%", },
                    { 'targets': [5], 'width': "9%", },
                    { 'targets': [6], 'width': "26%", },
                    { 'targets': [7], 'width': "9%", },
                    { 'targets': [8], 'width': "6%", },
                    { 'targets': [9], 'width': "7%", },
                    { 'targets': [10], 'width': "7%", },
                    { 'targets': [11], 'width': "7%", },
                    { "targets": [12, 13, 14, 15, 16, 17, 18, 19], "visible": false },
                ],
                'order': [[2, 'asc']],
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            this.modalMessageWarning = '';
            this.returnPartName = '';
            this.btnName = "Save";
            this.sumLoss = 0;
            this.data = {};
            this.dataLossMatPickingLines = [];
            this.dataNgList = [];
            this.dataNgLoss = [];
            this.dataFineList = [];
            this.dataFixList = [];
            this.dataNgTask = [];

            this.selectData = {
                'data': [
                    {
                        'val': 0,
                        'name': 'งานค้างทั้งหมด',
                    },
                    {
                        'val': 1,
                        'name': 'งานทั้งหมด',
                    },
                ],
                'index': {
                    'val': 0,
                    'name': 'งานค้างทั้งหมด',
                },
            }

            this.dataFixInlist = [
                {
                    'val': '',
                    'name': '----- เลือกการซ่อม -----',
                },
                {
                    'val': 1,
                    'name': 'ซ่อมในไลน์',
                },
                {
                    'val': 2,
                    'name': 'คืนกลุ่ม',
                },
            ];

            this.fineTypeList = [
                {
                    'val': '',
                    'name': '----- เลือกประเภทปรับ -----'
                },
                {
                    'val': 1,
                    'name': 'เบี้ยปรับ'
                },
                {
                    'val': 2,
                    'name': 'ส่วนลดเบี้ยปรับ'
                },
                {
                    'val': 3,
                    'name': 'หยอดกาว'
                },
                {
                    'val': 4,
                    'name': 'แคะ Housing'
                },
                {
                    'val': 5,
                    'name': 'งานเปียกน้ำ'
                },
                {
                    'val': 6,
                    'name': 'มีเส้นผมติดกับชิ้นงาน'
                },
                {
                    'val': 7,
                    'name': 'มีสิ่งแปลกปลอม และอื่นๆ ติดมากับชิ้นงาน'
                },
            ];

            this.db = {
                'show': true,
                'disabled': false
            }

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.selectGetData = function () {
                self.getDataTable1();
            }

            this.getCustomer = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetProductMakerAndCustomer/PD'
                }).then(function successCallback(response) {
                    var optionCustomerReturn = $('#customerReturn').select2({ 'width': 'calc(100% - 142.17px)' });
                    var d = [];
                    d[0] = {
                        'val': '',
                        'text': '----- กรุณาเลือกลูกค้า -----'
                    }
                    for (var i = 0; i < response.data.length; i++) {
                        d[i + 1] = {
                            'val': response.data[i].makerId,
                            'text': response.data[i].makerName
                        }
                    }
                    var i = 0;
                    $.each(d, function () {
                        optionCustomerReturn.append($("<option />").val(d[i].val).text(d[i].text));
                        i++;
                    });
                    self.getGroup();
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
                    var optionGroupReturn = $('#groupReturn').select2({ 'width': 'calc(100% - 112.06px)' });
                    var i = 0;
                    $.each(response.data, function () {
                        optionGroupReturn.append($("<option />").val(response.data[i].shotName).text(response.data[i].shotName));
                        i++;
                    });
                    self.getProductOS();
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

            this.getProductOS = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/OS_ProductRelate/GetProductOS'
                }).then(function successCallback(response) {
                    var optionProductIdReturn = $('#productIdReturn').select2({ 'templateSelection': formatSelection, 'width': 'calc(100% - 142.17px)' });
                    var d = [];
                    d[0] = {
                        'val': '',
                        'text': '----- กรุณาเลือกผลิตภัณฑ์ -----'
                    }
                    for (var i = 0; i < response.data.length; i++) {
                        d[i + 1] = {
                            'val': response.data[i].productId,
                            'text': response.data[i].productId + ' - ' + response.data[i].productName,
                        }
                    }
                    var i = 0;
                    $.each(d, function () {
                        optionProductIdReturn.append($("<option />").val(d[i].val).text(d[i].text));
                        i++;
                    });
                    self.getEmployee();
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

            this.getEmployee = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QueryBiosoft/GetEmployeeCombineOS'
                }).then(function successCallback(response) {
                    var optionsignReturnReturn = $('#signReturnReturn').select2({ 'width': 'calc(100% - 215.51px)' });
                    var optionsignReceiveReturn = $('#signReceiveReturn').select2({ 'width': 'calc(100% - 215.51px)' });
                    var optionsignPetitionerLoss = $('#petitionerLoss').select2({ 'width': 'calc(100% - 191.77px)' });
                    var passQa = $('#passQa').select2({ 'width': 'calc(100% - 186.19px)' });
                    var d = [];
                    d[0] = {
                        'val': '',
                        'text': '----- กรุณาเลือกลงชื่อ -----'
                    }
                    for (var i = 0; i < response.data.length; i++) {
                        d[i + 1] = {
                            'val': response.data[i].code,
                            'text': response.data[i].name
                        }
                    }
                    var i = 0;
                    $.each(d, function () {
                        optionsignReturnReturn.append($("<option />").val(d[i].val).text(d[i].text));
                        optionsignReceiveReturn.append($("<option />").val(d[i].val).text(d[i].text));
                        optionsignPetitionerLoss.append($("<option />").val(d[i].val).text(d[i].text));
                        passQa.append($("<option />").val(d[i].val).text(d[i].text));
                        i++;
                    });
                    self.getNg();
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

            this.getNg = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProblemNg/GetQA_Problem_Nglist'
                }).then(function successCallback(response) {
                    self.dataNgList[0] = {
                        'val': '',
                        'name': '----- เลือกสาเหตุ -----',
                    }
                    for (var i = 0; i < response.data.length; i++) {
                        self.dataNgList[i + 1] = {
                            'val': response.data[i].id,
                            'name': response.data[i].problemName,
                        }
                    }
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

            this.getDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var get = '';
                if (self.selectData.index.val == 0) {
                    get = linkAPI() + '/apiTLP/ProblemHeader/GetQA_ProblemHeaderNotFinish';
                } else if (self.selectData.index.val == 1) {
                    get = linkAPI() + '/apiTLP/ProblemHeader/GetQA_ProblemHeaderALL';
                }

                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: get,
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = self.returnDataTable1(response.data[i], i, 1);
                        col[2] = response.data[i].groupId;
                        col[3] = response.data[i].docId;
                        col[4] = response.data[i].reffRecieveDocId;
                        col[5] = response.data[i].reffProcessId;
                        col[6] = response.data[i].itemName;
                        col[7] = self.returnDataTable1(response.data[i], i, 7);
                        col[8] = self.returnDataTable1(response.data[i], i, 8);
                        col[9] = self.returnDataTable1(response.data[i], i, 9);
                        col[10] = self.returnDataTable1(response.data[i], i, 10);
                        col[11] = self.returnDataTable1(response.data[i], i, 11);
                        col[12] = response.data[i].docTypeName;
                        col[13] = response.data[i].docTypeId;
                        col[14] = i;
                        col[15] = JSON.stringify(response.data[i].ngList);
                        col[16] = JSON.stringify(response.data[i].lossList);
                        col[17] = JSON.stringify(response.data[i].returnList);
                        col[18] = response.data[i].docStatusName;
                        col[19] = response.data[i].id;
                        dataTable1[i] = col;
                    }
                    table1.rows.add(dataTable1).draw();
                    if (indexId != '') {
                        self.getUpData();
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
                });
            }

            this.getUpData = function () {
                var data = table1.row(indexId).data();
                var row = table1.row(indexId);

                table1.rows(indexId).every(function (rowIdx, tableLoop, rowLoop) {
                    var d = this.data();
                    d[0] = '<button class="btn t o" id="t1btn' + indexId + '" style="padding: 0px 0px"><img id="t1img' + indexId + '" src="../../Images/details_close.png" /></button>';
                    this.data(d)
                })
                //table1.$('tr.bg-info').removeClass('bg-info');
                //$(this).closest('tr').addClass('bg-info');
                row.child(formatTable1(data), ['bg-lightgrey']).show();
                //table1.$('tr.bg-info').removeClass('bg-info');
                //$(this).closest('tr').addClass('bg-info');
                //document.getElementById("b" + indexId).className = "btn t c";
                //document.getElementById('bi' + indexId).src = "../../Images/details_close.png"
                //row.child(formatTable1(data), ['bg-lightgrey']).show();
            }

            this.clickSavePassQa = function () {
                idName = document.getElementById('passQa').value
                if (idName != null || idName != '') {
                    document.getElementById("divLoading").style.display = "block";
                    $http({
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json',
                            'x-csrf-token': 'fetch'
                        },
                        url: linkAPI() + '/apiTLP/ProblemHeader/PassQA_Problem/' + getId + '/' + idName
                    }).then(function successCallback(response) {
                        $('#modalPassQa').modal('hide');
                        self.getDataTable1();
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
                } else {
                    self.modalMessageWarning = 'กรุณาเลือกผู้อนุมัติ';
                    $('#modalWarningALL').modal('show');
                }
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button class="btn t o" id="t1btn' + index + '" style="padding: 0rem"><img id="t1img' + index + '" src="../../Images/details_open.png" /></button>';
                        break;
                    case 1:
                        if (data.docStatusName != 'Finish' && data.docStatusName != 'Create') {
                            r = '<button type="button" class="btn btn-success t" style="padding: 0px 5px">จบการแก้ไขงาน</button>';
                        }
                        break;
                    case 7:
                        r = data.docStatusName;
                        if (data.docStatusName == 'Create') {
                            r = '<span class="badge badge-primary" style="font-size: 14px">Create</span>';
                        }
                        if (data.docStatusName == 'Inprocess') {
                            r = '<span class="badge" style="font-size: 14px;background-color: #FF8C00;color:#fff">Inprocess</span>';
                        }
                        if (data.docStatusName == 'Finish') {
                            r = '<span class="badge badge-success" style="font-size: 14px">Finish</span>';
                        }
                        break;
                    case 8:
                        r = data.docTypeName;
                        if (data.docTypeName == 'งานขาด') {
                            r = '<span class="badge badge-warning" style="font-size: 14px">งานขาด</span>';
                        }
                        if (data.docTypeName == 'คืนงาน') {
                            r = '<span class="badge badge-info" style="font-size: 14px">คืนงาน</span>';
                        }
                        if (data.docTypeName == 'NG จากกลุ่ม') {
                            r = '<span class="badge badge-danger" style="font-size: 14px">NG จากกลุ่ม</span>';
                        }
                        break;
                    case 9:
                        if (data.ngPass != 0 && data.ngPass != null) {
                            r = data.ngPass + " รายการ";
                        }
                        break;
                    case 10:
                        if (data.lossPass != 0 && data.lossPass != null) {
                            r = data.lossPass + " รายการ";
                        }
                        break;
                    case 11:
                        if (data.returnPass != 0 && data.returnPass != null) {
                            r = data.returnPass + " รายการ";
                        }
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button.t', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var row = table1.row(index);
                if (document.getElementById("t1btn" + index).className == "btn t o") {
                    table1.rows().every(function (rowIdx, tableLoop, rowLoop) {
                        var d = this.data();
                        d[0] = '<button class="btn t o" id="t1btn' + rowIdx + '" style="padding: 0px 0px"><img id="t1img' + rowIdx + '" src="../../Images/details_open.png" /></button>';
                        this.data(d)
                        table1.row(rowIdx).child.hide();
                    })
                    document.getElementById("t1btn" + index).className = "btn t c"
                    document.getElementById('t1img' + index).src = "../../Images/details_close.png"
                    indexId = index;
                    row.child(formatTable1(data), ['bg-lightgrey']).show();
                } else {
                    document.getElementById("t1btn" + index).className = "btn t o"
                    document.getElementById('t1img' + index).src = "../../Images/details_open.png"
                    indexId = '';
                    row.child.hide();
                }
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button.t', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                getId = data[19];
                $('#passQa').val('').trigger('change');
                $('#modalPassQa').modal('show');
            });

            function formatTable1(d) {
                var d13 = JSON.parse(d[13]);
                var d14 = JSON.parse(d[14]);
                var d15 = JSON.parse(d[15]);
                var d16 = JSON.parse(d[16]);
                var d17 = JSON.parse(d[17]);
                var d18 = d[18];
                var loop = 0;
                if (d15.length > loop) { loop = d15.length };
                if (d16.length > loop) { loop = d16.length };
                if (d17.length > loop) { loop = d17.length };

                var r = '<div class="row mt-3"><div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">' +
                    '<table class="table table-bordered" style="width: 100%;padding: 2px 2px 2px 2px;"><thead><tr>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;width:5%;background-color:#f7adad">#</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;width:20%;background-color:#f7adad">';
                if (((d13 == 1 || d13 == 2 || d13 == 3) && d15.length == 0) && d18 != 'Finish') {
                    r += '<button type="button" class="btn btn-danger" style="padding: 0px 5px" value="' + d14 + '">สร้างเอกสาร Ng</button>';
                } else {
                    r += '';
                }
                r += '</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;width:5%;background-color:#f7adad">#</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;width:5%;background-color:#f7adad">#</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;width:5%;background-color:#ffffc8">#</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;width:20%;background-color:#ffffc8">';
                if ((d13 == 1 || d13 == 2 || d13 == 3 || d13 == 4 || d13 == 5) && d18 != 'Finish') {
                    r += '<button type="button" class="btn btn-warning" style="padding: 0px 5px" value="' + d14 + '">สร้างเอกสารเบิกย่อย</button>';
                } else {
                    r += '';
                }
                r += '</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;width:5%;background-color:#ffffc8">#</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;width:5%;background-color:#48D6ED">#</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;width:20%;background-color:#48D6ED">';
                if ((d13 == 5 && d17.length == 0) && d18 != 'Finish') {
                    r += '<button type="button" class="btn btn-primary" style="padding: 0px 5px" value="' + d14 + '">สร้างเอกสาร Return</button>';
                } else {
                    r += '';
                }
                r += '</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;width:5%;background-color:#48D6ED">#</th>' +
                    '<th style="padding: 2px 2px 2px 2px;font-size:14px;width:5%;background-color:#48D6ED">คิดเงิน</th>' +
                    '</tr></thead><tbody>';
                for (var i = 0; i < loop; i++) {
                    r += '<tr>';
                    if (d15.length != 0 && i < d15.length) {
                        r += '<td><button type="button" class="btn" style="padding: 0px 5px" value="' + d14 + '-' + i + '"><i class="fas fa-search"style="font-size: 18px;"></i></button></td>' +
                            '<td>' + d15[i].docId + '</td>' +
                            '<td class="text-center"><button type="button" class="btn btn-success" style="padding: 0px 5px" value="' + d14 + '-' + i + '">NG Task</button></td>' +
                            '<td class="text-center"><button type="button" class="btn btn-success" style="padding: 0px 5px" value="' + d14 + '-' + i + '">Print</button></td>';
                    } else {
                        r += '<td></td>' +
                            '<td></td>' +
                            '<td></td>' +
                            '<td></td>';
                    }
                    if (d16.length != 0 && i < d16.length) {
                        r += '<td><button type="button" class="btn" style="padding: 0px 5px" value="' + d14 + '-' + i + '"><i class="fas fa-search"style="font-size: 18px;"></i></button></td>' +
                            '<td>' + d16[i].docId + '</td>' +
                            '<td class="text-center"><button type="button" class="btn btn-success" style="padding: 0px 5px" value="' + d14 + '-' + i + '">Print</button></td>';
                    } else {
                        r += '<td></td>' +
                            '<td></td>' +
                            '<td></td>';
                    }
                    if (d17.length != 0 && i < d17.length) {
                        r += '<td><button type="button" class="btn" style="padding: 0px 5px" value="' + d14 + '-' + i + '"><i class="fas fa-search"style="font-size: 18px;"></i></button></td>' +
                            '<td>' + d17[i].docId + '</td>' +
                            '<td class="text-center"><button type="button" class="btn btn-success" style="padding: 0px 5px" value="' + d14 + '-' + i + '">Print</button></td>' +
                            '<td><input id="' + d14 + '-' + i + '" type="checkbox" /></td>';
                    } else {
                        r += '<td></td>' +
                            '<td></td>' +
                            '<td></td>' +
                            '<td></td>';
                    }
                    r += '</tr>';
                }
                r += '</tbody></table>' +
                    '</div></div>';
                return r
            }

            function formatSelection(val) { return val.id; }

            self.getCustomer();

            //----- NG -----

            this.getNgLoss = function (n) {
                self.dataNgLoss = [];
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProblemNg/GetQA_Problem_Loss/' + n,
                }).then(function successCallback(response) {
                    for (var i = 0; i < response.data.length; i++) {
                        self.dataNgLoss[i] = {
                            'matName': response.data[i].matName,
                            'editPrice': returnNumber(response.data[i].editPrice, 5),
                            'qty': returnNumber(response.data[i].qty, 0),
                            'totalPrice': returnNumber(response.data[i].totalPrice, 5),
                            'remark': response.data[i].remark,
                        }
                    }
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

            this.getModalNg = function (n, m) {
                document.getElementById("divLoading").style.display = "block";
                var r = '';
                if (m == 0) {
                    self.btnName = "Save"
                    r = linkAPI() + '/apiTLP/ProblemNg/SyncQA_Problem_Ng/' + n;
                }
                if (m == 1) {
                    self.btnName = "Updata"
                    r = linkAPI() + '/apiTLP/ProblemNg/GetQA_Problem_Ng/' + n;
                }
                self.getNgLoss(n);
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: r,
                }).then(function successCallback(response) {
                    self.data = {};
                    var data = response.data
                    self.data = {
                        'createBy': data.createBy,
                        'createDate': data.createDate,
                        'docId': data.docId,
                        'fromLine': data.fromLine,
                        'id': data.id,
                        'ngQty': data.ngQty,
                        'pass': data.pass,
                        'passBy': data.passBy,
                        'passDate': data.passDate,
                        'priceOfOverHead_Hours': returnNumber(data.priceOfOverHead_Hours, 5),
                        'priceOfStartCost_Fix': returnNumber(data.priceOfStartCost_Fix, 5),
                        'qA_Problem_DocLine_NgFines': [],
                        'qA_Problem_DocLine_NgLines': [],
                        'qA_Problem_HeaderId': data.qA_Problem_HeaderId,
                        'remark': data.remark,
                        'totalMaterialCost': returnNumber(data.totalMaterialCost, 5),
                        'totalServicelCost': returnNumber(data.totalServicelCost, 5),
                        'totalfineCost': returnNumber(data.totalfineCost, 5),
                        'totalSummarize': returnNumber(data.totalSummarize, 5),
                    }
                    self.dataFineList = [];
                    self.dataFixList = [];
                    self.dataNgTask = [];

                    if (m == 1) {
                        for (var i = 0; i < data.qA_Problem_DocLine_NgFines.length; i++) {
                            self.dataFineList[i] = {
                                'number': i,
                                'id': data.qA_Problem_DocLine_NgFines[i].id,
                                'fineType': data.qA_Problem_DocLine_NgFines[i].fineType,
                                'fineUnitPrice': returnNumber(data.qA_Problem_DocLine_NgFines[i].fineUnitPrice, 5),
                                'fineQty': returnNumber(data.qA_Problem_DocLine_NgFines[i].fineQty, 0),
                                'total': returnNumber(data.qA_Problem_DocLine_NgFines[i].total, 5),
                            }

                            var l = 0;
                            do {
                                if (self.dataFineList[i].fineType == self.fineTypeList[l].val) {
                                    self.dataFineList[i].fineType = self.fineTypeList[l];
                                    break;
                                }
                                l++;
                            } while (true);
                        }

                        for (var i = 0; i < data.qA_Problem_DocLine_NgLines.length; i++) {
                            self.dataFixList[i] = {
                                'number': i,
                                'id': data.qA_Problem_DocLine_NgLines[i].id,
                                'cause': data.qA_Problem_DocLine_NgLines[i].qA_Problem_ListId,
                                'fixIn': data.qA_Problem_DocLine_NgLines[i].fixIn,
                                'detailNgQty': returnNumber(data.qA_Problem_DocLine_NgLines[i].detailNgQty, 0),
                            }

                            var l = 0;
                            do {
                                if (self.dataFixList[i].cause == self.dataNgList[l].val) {
                                    self.dataFixList[i].cause = self.dataNgList[l];
                                    break;
                                }
                                l++;
                            } while (true);

                            l = 0;
                            do {
                                if (self.dataFixList[i].fixIn == self.dataFixInlist[l].val) {
                                    self.dataFixList[i].fixIn = self.dataFixInlist[l];
                                    break;
                                }
                                l++;
                            } while (true);
                        }
                        for (var i = 0; i < data.qA_Problem_DocLine_NgTasks.length; i++) {
                            var date = new Date();
                            self.dataNgTask[i] = {
                                'id': i + 1,
                                'idNumber': data.qA_Problem_DocLine_NgTasks[i].id,
                                'startTime': data.qA_Problem_DocLine_NgTasks[i].startTime,
                                'endTime': data.qA_Problem_DocLine_NgTasks[i].endTime,
                                'totalTime': returnNumber(data.qA_Problem_DocLine_NgTasks[i].totalTime, 0),
                                'taskQty': returnNumber(data.qA_Problem_DocLine_NgTasks[i].taskQty, 0),
                                'taskBy': data.qA_Problem_DocLine_NgTasks[i].taskBy,
                            }
                            var date = new Date(self.dataNgTask[i].startTime);
                            self.dataNgTask[i].startTime = returnDate(date, 4)
                            if (self.dataNgTask[i].endTime != null) {
                                date = new Date(self.dataNgTask[i].endTime);
                                self.dataNgTask[i].endTime = returnDate(date, 4)
                            }
                        }
                    }
                    $('#modalNg').modal('show');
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

            this.clickModeSaveNg = function () {
                var r = '';
                if (self.data.createBy == null) { self.data.createBy = '-'; }
                if (self.data.docId == null) { self.data.docId = '-'; }

                var l = 0;
                for (var i = 0; i < self.dataFineList.length; i++) {
                    var t = true;
                    if (self.dataFineList[i].fineType.val == '') { t = false }
                    if (self.dataFineList[i].fineUnitPrice == '' || parseFloat(self.dataFineList[i].fineUnitPrice) == 0 || isNaN(parseFloat(self.dataFineList[i].fineUnitPrice)) == true) { t = false; }
                    if (self.dataFineList[i].fineQty == '' || parseFloat(self.dataFineList[i].fineQty) == 0) { t = false; }
                    if (self.dataFineList[i].total == '' || parseFloat(self.dataFineList[i].total) == 0 || isNaN(parseFloat(self.dataFineList[i].total)) == true) { t = false; }

                    if (t == true) {
                        self.data.qA_Problem_DocLine_NgFines[l] = {
                            'id': self.dataFineList[i].id,
                            'fineType': self.dataFineList[i].fineType.val,
                            'fineUnitPrice': self.dataFineList[i].fineUnitPrice,
                            'fineQty': self.dataFineList[i].fineQty,
                            'total': self.dataFineList[i].total,
                            'qA_Problem_DocLine_Ng': null,
                            'qA_Problem_DocLine_NgId': 0,
                        }
                        l++;
                    }
                }

                l = 0;
                for (var i = 0; i < self.dataFixList.length; i++) {
                    var t = true;
                    if (self.dataFixList[i].cause.val == '') { t = false }
                    if (self.dataFixList[i].fixIn.val == '') { t = false }
                    if (self.dataFixList[i].detailNgQty == '' || parseFloat(self.dataFixList[i].detailNgQty) == 0 || isNaN(parseFloat(self.dataFixList[i].detailNgQty)) == true) { t = false; }

                    if (t == true) {
                        self.data.qA_Problem_DocLine_NgLines[l] = {
                            'id': self.dataFixList[i].id,
                            'qA_Problem_ListId': self.dataFixList[i].cause.val,
                            'fixIn': self.dataFixList[i].fixIn.val,
                            'detailNgQty': self.dataFixList[i].detailNgQty,
                            'fixPass': false,
                            'fixPassBy': null,
                            'qA_Problem_DocLine_Ng': null,
                            'qA_Problem_DocLine_NgId': 0,
                            'qA_Problem_List': null,
                        }
                        l++;
                    }
                }

                if (r == '') {
                    if (self.data.qA_Problem_DocLine_NgFines.length == self.dataFineList.length && self.data.qA_Problem_DocLine_NgLines.length == self.dataFixList.length) {
                        $('#modalSaveNg').modal('show');
                    } else {
                        self.modalMessageWarning = 'ใส่ข้อมูลไม่ครบจะบันทึกข้อมูลหรือไม่';
                        $('#modalWarningSaveNg').modal('show');
                    }
                } else {
                    self.modalMessageWarning = r;
                    $('#modalWarningALL').modal('show');
                }
            }

            this.clickSaveNg = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalSaveNg').modal('hide');
                $('#modalNg').modal('hide');
                $('#modalWarningSaveNg').modal('hide');
                self.data.priceOfOverHead_Hours = parseFloat(self.data.priceOfOverHead_Hours.toString().replace(/[^0-9\.]+/g, ''))
                self.data.priceOfStartCost_Fix = parseFloat(self.data.priceOfStartCost_Fix.toString().replace(/[^0-9\.]+/g, ''))
                self.data.totalMaterialCost = parseFloat(self.data.totalMaterialCost.toString().replace(/[^0-9\.]+/g, ''))
                self.data.totalServicelCost = parseFloat(self.data.totalServicelCost.toString().replace(/[^0-9\.]+/g, ''))
                self.data.totalfineCost = parseFloat(self.data.totalfineCost.toString().replace(/[^0-9\.]+/g, ''))
                self.data.totalSummarize = parseFloat(self.data.totalSummarize.toString().replace(/[^0-9\.]+/g, ''))
                for (var i = 0; i < self.data.qA_Problem_DocLine_NgLines.length; i++) {
                    self.data.qA_Problem_DocLine_NgLines[i].detailNgQty = parseFloat(self.data.qA_Problem_DocLine_NgLines[i].detailNgQty.toString().replace(/[^0-9\.]+/g, ''))
                }
                for (var i = 0; i < self.data.qA_Problem_DocLine_NgFines.length; i++) {
                    self.data.qA_Problem_DocLine_NgFines[i].detailNgQty = parseFloat(self.data.qA_Problem_DocLine_NgFines[i].fineUnitPrice.toString().replace(/[^0-9\.]+/g, ''))
                    self.data.qA_Problem_DocLine_NgFines[i].detailNgQty = parseFloat(self.data.qA_Problem_DocLine_NgFines[i].fineQty.toString().replace(/[^0-9\.]+/g, ''))
                    self.data.qA_Problem_DocLine_NgFines[i].detailNgQty = parseFloat(self.data.qA_Problem_DocLine_NgFines[i].total.toString().replace(/[^0-9\.]+/g, ''))
                }
                var d = JSON.stringify(self.data);
                var r = '';
                var m = '';
                if (self.btnName == "Save") {
                    r = 'POST';
                    m = linkAPI() + '/apiTLP/ProblemNg/CreateQA_Problem_Ng';
                }
                if (self.btnName == "Updata") {
                    r = 'PUT';
                    m = linkAPI() + '/apiTLP/ProblemNg/UpdateQA_Problem_Ng';
                }
                $http({
                    method: r,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: m,
                    data: d,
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
                        console.log(response);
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

            this.newNgFineList = function () {
                var l = self.dataFineList.length;
                self.dataFineList[l] = {
                    'number': l,
                    'id': 0,
                    'fineType': self.fineTypeList[0],
                    'fineUnitPrice': 0,
                    'fineQty': 0,
                    'total': 0,
                }
            }

            this.newNgFixList = function () {
                var l = self.dataFixList.length;
                self.dataFixList[l] = {
                    'number': l,
                    'id': 0,
                    'cause': self.dataNgList[0],
                    'fixIn': self.dataFixInlist[0],
                    'detailNgQty': 0,
                }
            }

            this.deleteMessNgFixList = function (n, m, w) {
                deleteId = n;
                deleteIndex = m.$index;
                getId = w;
                if (deleteId == 0) {
                    self.dataFixList.splice(deleteIndex, 1);
                } else {
                    $('#modalDeleteNgFixList').modal('show');
                }
            }

            this.deleteNgFixList = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProblemNg/DeleteQA_Problem_Ng_NgLine/' + deleteId,
                }).then(function successCallback(response) {
                    self.dataFixList.splice(deleteIndex, 1);
                    self.getModalNg(getId, 1);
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

            this.deleteMessNgFineList = function (n, m, w) {
                deleteId = n;
                deleteIndex = m.$index;
                getId = w;
                if (deleteId == 0) {
                    self.dataFineList.splice(deleteIndex, 1);
                } else {
                    $('#modalDeleteNgFineList').modal('show');
                }

            }

            this.deleteNgFineList = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProblemNg/DeleteQA_Problem_Ng_Fine/' + deleteId,
                }).then(function successCallback(response) {
                    self.dataFineList.splice(deleteIndex, 1);
                    self.getModalNg(getId, 1);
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

            this.changeNgFineType = function (n) {
                self.dataFineList[n.$index].fineUnitPrice = 0;
                self.dataFineList[n.$index].fineQty = 1;
                self.dataFineList[n.$index].total = 0;

                if (self.dataFineList[n.$index].fineType.val == 3) {
                    self.dataFineList[n.$index].fineUnitPrice = '1,000';
                    self.dataFineList[n.$index].total = '1,000';
                }
                if (self.dataFineList[n.$index].fineType.val == 4) {
                    self.dataFineList[n.$index].fineUnitPrice = '100';
                    self.dataFineList[n.$index].total = '100';
                }
                if (self.dataFineList[n.$index].fineType.val == 5) {
                    self.dataFineList[n.$index].fineUnitPrice = '500';
                    self.dataFineList[n.$index].total = '500';
                }
                if (self.dataFineList[n.$index].fineType.val == 6) {
                    self.dataFineList[n.$index].fineUnitPrice = '200';
                    self.dataFineList[n.$index].total = '200';
                }
                if (self.dataFineList[n.$index].fineType.val == 7) {
                    self.dataFineList[n.$index].fineUnitPrice = '100';
                    self.dataFineList[n.$index].total = '100';
                }
            }

            this.changeNgDataPriceOfOverHead_Hours = function (n) {
                this.select();
                n = n.toString();
                n = n.replace(/[^0-9\.]+/g, '')
                if (n == '') {
                    n = "0";
                } else if (n == '.') {
                    n = "0.";
                }
                var w = '';
                var l = 0;
                for (var i = 0; i < n.length; i++) {
                    if (n[i] != '.') {
                        w += n[i];
                    }
                    if (n[i] == '.' && l == 0) {
                        w += n[i];
                        l = 1;
                    }
                }
                n = w
                if (l == 0) {
                    n = (parseInt(n)).toLocaleString()
                } else {
                    var w = n.split('.');
                    if (w[1].length > 4) {
                        n = parseFloat(n).toFixed(4)
                    }
                    w = n.split('.');
                    if (w[0] == '') {
                        w[0] = "0";
                    } else {
                        n = (parseInt(n)).toLocaleString() + "." + w[1];
                    }
                }
                self.data.priceOfOverHead_Hours = n;
            }

            this.blurNgDataPriceOfOverHead_Hours = function (n) {
                n = n.toString();
                n = n.replace(/[^0-9\.]+/g, '')
                var w = [];
                if (n[n.length - 1] == '.') {
                    w = n.split('.');
                    n = w[0]
                }
                n = (parseFloat(n)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                self.data.priceOfOverHead_Hours = n
            }

            this.changeNgDataPriceOfStartCost_Fix = function (n) {
                n = n.toString();
                n = n.replace(/[^0-9\.]+/g, '')
                if (n == '') {
                    n = "0";
                } else if (n == '.') {
                    n = "0.";
                }
                var w = '';
                var l = 0;
                for (var i = 0; i < n.length; i++) {
                    if (n[i] != '.') {
                        w += n[i];
                    }
                    if (n[i] == '.' && l == 0) {
                        w += n[i];
                        l = 1;
                    }
                }
                n = w
                if (l == 0) {
                    n = (parseFloat(n)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                } else {
                    var w = n.split('.');
                    if (w[1].length > 4) {
                        n = parseFloat(n).toFixed(4)
                    }
                    w = n.split('.');
                    if (w[0] == '') {
                        w[0] = "0";
                    } else {
                        n = (parseInt(n)).toLocaleString() + "." + w[1];
                    }
                }
                self.data.priceOfStartCost_Fix = n
            }

            this.blurNgDataPriceOfStartCost_Fix = function (n) {
                n = n.toString();
                n = n.replace(/[^0-9\.]+/g, '')
                var w = [];
                if (n[n.length - 1] == '.') {
                    w = n.split('.');
                    n = w[0]
                }
                n = (parseFloat(n)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                self.data.priceOfStartCost_Fix = n
            }

            this.changeNgDataFixListDetailNgQty = function (n, m) {
                n = n.toString();
                n = n.replace(/[^0-9\.]+/g, '')
                if (n == '') {
                    n = "0";
                } else if (n == '.') {
                    n = "0.";
                }
                var w = '';
                var l = 0;
                for (var i = 0; i < n.length; i++) {
                    if (n[i] != '.') {
                        w += n[i];
                    }
                    if (n[i] == '.' && l == 0) {
                        w += n[i];
                        l = 1;
                    }
                }
                n = w
                if (l == 0) {
                    n = (parseFloat(n)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                } else {
                    var w = n.split('.');
                    if (w[1].length > 4) {
                        n = parseFloat(n).toFixed(4)
                    }
                    w = n.split('.');
                    if (w[0] == '') {
                        w[0] = "0";
                    } else {
                        n = (parseInt(n)).toLocaleString() + "." + w[1];
                    }
                }
                self.dataFixList[m].detailNgQty = n
            }

            this.changeNgDataFineListFineUnitPrice = function (n, m) {
                if (self.dataFineList[m].fineType.val != 2) {
                    n = n.toString();
                    n = n.replace(/[^0-9\.]+/g, '')
                    if (n == '') {
                        n = "0";
                    } else if (n == '.') {
                        n = "0.";
                    }
                    var w = '';
                    var l = 0;
                    for (var i = 0; i < n.length; i++) {

                        if (n[i] != '.') {
                            w += n[i];
                        }
                        if (n[i] == '.' && l == 0) {
                            w += n[i];
                            l = 1;
                        }
                    }
                    n = w
                    if (l == 0) {
                        n = (parseFloat(n)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                    } else {
                        var w = n.split('.');
                        if (w[1].length > 4) {
                            n = parseFloat(n).toFixed(4)
                        }
                        w = n.split('.');
                        if (w[0] == '') {
                            w[0] = "0";
                        } else {
                            n = (parseInt(n)).toLocaleString() + "." + w[1];
                        }
                    }
                } else {
                    n = n.toString();
                    n = n.replace(/[^0-9\.\-]+/g, '')
                    if (n == '.') {
                        n = "0.";
                    } else if (n == '-.') {
                        n = "-0.";
                    }
                    var w = '';
                    for (var i = 0; i < n.length; i++) {
                        if (n[i] != '-') {
                            w += n[i];
                        }
                    }
                    if (n[0] == '-') {
                        w = '-' + w
                    }
                    n = w;
                    var l = 0;
                    w = '';
                    for (var i = 0; i < n.length; i++) {
                        if (n[i] != '.') {
                            w += n[i];
                        }
                        if (n[i] == '.' && l == 0) {
                            w += n[i];
                            l = 1;
                        }
                    }
                    n = w
                    if (n != '-' && n != '') {
                        if (l == 0) {
                            n = (parseFloat(n)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                        } else {
                            var w = n.split('.');
                            if (w[1].length > 4) {
                                n = parseFloat(n).toFixed(4)
                            }
                            w = n.split('.');
                            if (w[0] == '') {
                                w[0] = "0";
                            } else {
                                n = (parseInt(n)).toLocaleString() + "." + w[1];
                            }
                        }
                    }
                }
                self.dataFineList[m].fineUnitPrice = n
                if (self.dataFineList[m].fineUnitPrice != '-' && self.dataFineList[m].fineUnitPrice != '') {
                    var fineQ = (self.dataFineList[m].fineQty.toString()).replace(/[^0-9-.]/g, '')
                    var fineU = (self.dataFineList[m].fineUnitPrice.toString()).replace(/[^0-9-.]/g, '')
                    var p = parseFloat(fineQ) * parseFloat(fineU)
                    self.dataFineList[m].total = (parseFloat(p)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                }
            }

            this.blurNgDataFineListFineUnitPrice = function (n, m) {
                n = n.toString();
                n = n.replace(/[^0-9-.]+/g, '')
                var w = [];
                if (n == '' || n == '-') {
                    n = "0";
                } else if (n[n.length - 1] == '.') {
                    w = n.split('.');
                    n = w[0]
                }
                n = (parseFloat(n)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                self.dataFineList[m].fineUnitPrice = n
                if (self.dataFineList[m].fineUnitPrice != '-' && self.dataFineList[m].fineUnitPrice != '') {
                    var fineQ = (self.dataFineList[m].fineQty.toString()).replace(/[^0-9-.]/g, '')
                    var fineU = (self.dataFineList[m].fineUnitPrice.toString()).replace(/[^0-9-.]/g, '')
                    var p = parseFloat(fineQ) * parseFloat(fineU)
                    self.dataFineList[m].total = (parseFloat(p)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                }
            }

            this.changeNgDataFineListFineQty = function (n, m) {
                n = n.toString();
                n = n.replace(/[^0-9\.]+/g, '')
                if (n == '') {
                    n = "0";
                } else if (n == '.') {
                    n = "0.";
                }
                var w = '';
                var l = 0;
                for (var i = 0; i < n.length; i++) {
                    if (n[i] != '.') {
                        w += n[i];
                    }
                    if (n[i] == '.' && l == 0) {
                        w += n[i];
                        l = 1;
                    }
                }
                n = w
                if (l == 0) {
                    n = (parseFloat(n)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                } else {
                    var w = n.split('.');
                    if (w[1].length > 4) {
                        n = parseFloat(n).toFixed(4)
                    }
                    w = n.split('.');
                    if (w[0] == '') {
                        w[0] = "0";
                    } else {
                        n = (parseInt(n)).toLocaleString() + "." + w[1];
                    }
                }
                self.dataFineList[m].fineQty = n
                if (self.dataFineList[m].fineQty != '') {
                    var fineQ = (self.dataFineList[m].fineQty.toString()).replace(/[^0-9-.]/g, '')
                    var fineU = (self.dataFineList[m].fineUnitPrice.toString()).replace(/[^0-9-.]/g, '')
                    var p = parseFloat(fineQ) * parseFloat(fineU)
                    self.dataFineList[m].total = (parseFloat(p)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                }
            }

            this.deleteMessDataNgTask = function (n, m, w) {
                deleteId = n;
                deleteIndex = m.$index;
                getId = w;
                if (deleteId == 0) {
                    self.dataNgTask.splice(deleteIndex, 1);
                } else {
                    $('#modalDeleteDataNgTask').modal('show');
                }
            }

            this.deleteDataNgTask = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProblemNg/DeleteQA_Problem_Ng_NgTask/' + deleteId,
                }).then(function successCallback(response) {
                    self.dataNgTask.splice(deleteIndex, 1);
                    self.getModalNg(getId, 1);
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

            $('#table1 tbody').on('click', 'tr td table tbody tr td:nth-of-type(1) button.btn', function () {
                var v = this.value.split('-');
                var index = parseInt(v[0]);
                var number = parseInt(v[1]);
                var data = table1.row(index).data();
                var d15 = JSON.parse(data[15]);
                var d18 = data[18];

                if (d18 == 'Finish') {
                    self.db = {
                        'show': false,
                        'disabled': true
                    }
                } else {
                    self.db = {
                        'show': true,
                        'disabled': false
                    }
                }
                self.getModalNg(d15[number].id, 1);
            });

            $('#table1 tbody').on('click', 'tr td table thead tr th:nth-of-type(2) button.btn-danger', function () {
                var index = parseInt(this.value);
                var data = table1.row(index).data();
                self.getModalNg(parseInt(data[19]), 0);
            });

            $('#table1 tbody').on('click', 'tr td table tbody tr td:nth-of-type(3) button.btn', function () {
                var v = this.value.split('-');
                var index = parseInt(v[0]);
                var data = table1.row(index).data();
                var d = JSON.parse(data[15])
                var n = Base64.encode(d[0].docId);
                window.open('/OutSource_Problem_Forms_/NgTask?' + n, '_blank');
            });

            $('#table1 tbody').on('click', 'tr td table tbody tr td:nth-of-type(4) button.btn', function () {
                var v = this.value.split('-');
                var index = parseInt(v[0]);
                var number = parseInt(v[1]);
                var data = table1.row(index).data();
                var d15 = JSON.parse(data[15]);
                var r = {
                    'id': d15[number].id,
                    'DocId': data[3],
                    'ReffRecieveDocId': data[4],
                    'ReffProcessId': data[5],
                }
                var json = JSON.stringify(r)
                var n = Base64.encode(json);
                window.open('/viewsReport/R_QualityProblemNg.html?' + n, '_blank');
            });

            //----- Loss -----

            this.getModalLoss = function (n, m) {
                document.getElementById("divLoading").style.display = "block";
                var r = '';
                if (m == 0) {
                    self.btnName = "Save"
                    r = linkAPI() + '/apiTLP/ProblemLoss/SyncQA_Problem_Loss/' + n;
                }
                if (m == 1) {
                    self.btnName = "Updata"
                    r = linkAPI() + '/apiTLP/ProblemLoss/GetQA_Problem_Loss/' + n;
                }
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: r,
                }).then(function successCallback(response) {
                    self.data = {};
                    var data = {};
                    if (m == 0) { data = response.data[0] }
                    if (m == 1) { data = response.data }
                    self.sumLoss = 0;
                    self.data = {
                        'createDate': data.createDate,
                        'docId': data.docId,
                        'department': data.department,
                        'cause': data.cause,
                        'remark': data.remark,
                        'qA_Problem_DocLine_LossMatPickingLines': [],
                        'passBy': data.passBy,
                        'createBy': data.createBy,
                        'id': data.id,
                        'lossBy': data.lossBy,
                        'pass': data.pass,
                        'passDate': data.passDate,
                        'qA_Problem_HeaderId': data.qA_Problem_HeaderId,
                    }

                    if (self.data.createBy == null) {
                        self.data.createBy = '-';
                    }

                    if (m == 0) {
                        var date = new Date();
                        var currentDate = date.toLocaleDateString("fr-CA");
                        document.getElementById("createDateLoss").value = currentDate;
                    }

                    if (m == 1) {
                        var date = new Date(self.data.createDate);
                        var currentDate = date.toLocaleDateString("fr-CA");
                        document.getElementById("createDateLoss").value = currentDate;
                    }

                    document.getElementById("radioPD").checked = false;
                    document.getElementById("radioMK").checked = false;
                    document.getElementById("radioPN").checked = false;
                    document.getElementById("radioQA").checked = false;
                    document.getElementById("radioEN").checked = false;
                    if (self.data.department == "PD") {
                        document.getElementById("radioPD").checked = true;
                    }
                    if (self.data.department == "MK") {
                        document.getElementById("radioMK").checked = true;
                    }
                    if (self.data.department == "PN") {
                        document.getElementById("radioPN").checked = true;
                    }
                    if (self.data.department == "QA") {
                        document.getElementById("radioQA").checked = true;
                    }
                    if (self.data.department == "EN") {
                        document.getElementById("radioEN").checked = true;
                    }

                    self.dataLossMatPickingLines = [];
                    data.qA_Problem_DocLine_LossMatPickingLines = _.sortBy(data.qA_Problem_DocLine_LossMatPickingLines, 'lineNum')
                    for (var i = 0; i < data.qA_Problem_DocLine_LossMatPickingLines.length; i++) {
                        self.dataLossMatPickingLines[i] = {
                            'id': data.qA_Problem_DocLine_LossMatPickingLines[i].id,
                            'lineNum': data.qA_Problem_DocLine_LossMatPickingLines[i].lineNum,
                            'matName': data.qA_Problem_DocLine_LossMatPickingLines[i].matName,
                            'originPrice': data.qA_Problem_DocLine_LossMatPickingLines[i].originPrice,
                            'editPrice': data.qA_Problem_DocLine_LossMatPickingLines[i].editPrice,
                            'qty': data.qA_Problem_DocLine_LossMatPickingLines[i].qty,
                            'totalPrice': data.qA_Problem_DocLine_LossMatPickingLines[i].editPrice * data.qA_Problem_DocLine_LossMatPickingLines[i].qty,
                            'remark': data.qA_Problem_DocLine_LossMatPickingLines[i].remark,
                            'matId': data.qA_Problem_DocLine_LossMatPickingLines[i].matId,
                            'matType': data.qA_Problem_DocLine_LossMatPickingLines[i].matType,
                            'qA_Problem_DocLine_LossMatPicking': data.qA_Problem_DocLine_LossMatPickingLines[i].qA_Problem_DocLine_LossMatPicking,
                            'qA_Problem_DocLine_LossMatPickingId': data.qA_Problem_DocLine_LossMatPickingLines[i].qA_Problem_DocLine_LossMatPickingId,
                        }
                        self.sumLoss += parseFloat(self.dataLossMatPickingLines[i].totalPrice);
                        if (self.dataLossMatPickingLines[i].editPrice == null) {
                            self.dataLossMatPickingLines[i].editPrice = data.qA_Problem_DocLine_LossMatPickingLines[i].originPrice;
                        }
                        self.dataLossMatPickingLines[i].originPrice = parseFloat(self.dataLossMatPickingLines[i].originPrice).toLocaleString('en-US', { maximumFractionDigits: 4 })
                        self.dataLossMatPickingLines[i].editPrice = parseFloat(self.dataLossMatPickingLines[i].editPrice).toLocaleString('en-US', { maximumFractionDigits: 4 })
                        self.dataLossMatPickingLines[i].qty = parseInt(self.dataLossMatPickingLines[i].qty).toLocaleString('en-US', { maximumFractionDigits: 0 })
                        self.dataLossMatPickingLines[i].totalPrice = parseFloat(self.dataLossMatPickingLines[i].totalPrice).toLocaleString('en-US', { maximumFractionDigits: 4 })
                    }
                    self.sumLoss = parseFloat(self.sumLoss).toLocaleString('en-US', { maximumFractionDigits: 4 })
                    $('#petitionerLoss').val(self.data.lossBy).trigger('change');
                    $('#modalLoss').modal('show');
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

            this.clickModeSaveLoss = function () {
                var r = '';
                var date = new Date();
                date.setHours(date.getHours() + 7);
                var currentDate = date.toISOString();
                var d = currentDate.split("T");

                self.data.createDate = document.getElementById("createDateLoss").value + "T00:00:00";

                if (self.data.docId == null) {
                    self.data.docId = '-'
                }

                if (document.getElementById("radioPD").checked == true) {
                    self.data.department = document.getElementById("radioPD").value
                }
                if (document.getElementById("radioMK").checked == true) {
                    self.data.department = document.getElementById("radioMK").value
                }
                if (document.getElementById("radioPN").checked == true) {
                    self.data.department = document.getElementById("radioPN").value
                }
                if (document.getElementById("radioQA").checked == true) {
                    self.data.department = document.getElementById("radioQA").value
                }
                if (document.getElementById("radioEN").checked == true) {
                    self.data.department = document.getElementById("radioEN").value
                }

                self.data.qA_Problem_DocLine_LossMatPickingLines = self.dataLossMatPickingLines

                self.data.lossBy = document.getElementById("petitionerLoss").value

                if (self.data.department == null) { r = 'กรุณาเลือกฝ่าย'; }
                if (self.data.lossBy == '') { r = 'กรุณาเลือกผู้ทำขอเสีย'; }

                if (r == '') {
                    $('#modalSaveLoss').modal('show');
                } else {
                    self.modalMessageWarning = r;
                    $('#modalWarningALL').modal('show');
                }
            }

            this.clickSaveLoss = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalLoss').modal('hide');
                $('#modalSaveLoss').modal('hide');
                for (var i = 0; i < self.data.qA_Problem_DocLine_LossMatPickingLines.length; i++) {
                    self.data.qA_Problem_DocLine_LossMatPickingLines[i].editPrice = parseFloat(self.data.qA_Problem_DocLine_LossMatPickingLines[i].editPrice.toString().replace(/[^0-9\.]+/g, ''))
                    self.data.qA_Problem_DocLine_LossMatPickingLines[i].originPrice = parseFloat(self.data.qA_Problem_DocLine_LossMatPickingLines[i].originPrice.toString().replace(/[^0-9\.]+/g, ''))
                    self.data.qA_Problem_DocLine_LossMatPickingLines[i].qty = parseFloat(self.data.qA_Problem_DocLine_LossMatPickingLines[i].qty.toString().replace(/[^0-9\.]+/g, ''))
                }
                var d = JSON.stringify(self.data);
                var r = '';
                var m = '';
                if (self.btnName == "Save") {
                    r = 'POST';
                    m = linkAPI() + '/apiTLP/ProblemLoss/CreateQA_Problem_Loss';
                }
                if (self.btnName == "Updata") {
                    r = 'PUT';
                    m = linkAPI() + '/apiTLP/ProblemLoss/UpdateQA_Problem_Loss';
                }
                $http({
                    method: r,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: m,
                    data: d,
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

            this.changeLossDataLossMatPickingLinesEditPrice = function (n, m) {
                n = n.toString();
                n = n.replace(/[^0-9\.]+/g, '')
                if (n == '') {
                    n = "0";
                } else if (n == '.') {
                    n = "0.";
                }
                var w = '';
                var l = 0;
                for (var i = 0; i < n.length; i++) {
                    if (n[i] != '.') {
                        w += n[i];
                    }
                    if (n[i] == '.' && l == 0) {
                        w += n[i];
                        l = 1;
                    }
                }
                n = w
                if (l == 0) {
                    n = (parseFloat(n)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                } else {
                    var w = n.split('.');
                    if (w[1].length > 4) {
                        n = parseFloat(n).toFixed(4)
                    }
                    w = n.split('.');
                    if (w[0] == '') {
                        w[0] = "0";
                    } else {
                        n = (parseInt(n)).toLocaleString() + "." + w[1];
                    }
                }
                self.dataLossMatPickingLines[m - 1].editPrice = n

                if (self.dataLossMatPickingLines[m - 1].editPrice != '') {
                    var sumLoss = (self.sumLoss.toString()).replace(/[^0-9-.]/g, '')
                    var totalPrice = (self.dataLossMatPickingLines[m - 1].totalPrice.toString()).replace(/[^0-9-.]/g, '')
                    sumLoss = parseFloat(sumLoss) - parseFloat(totalPrice);
                    var fineQ = (self.dataLossMatPickingLines[m - 1].editPrice.toString()).replace(/[^0-9-.]/g, '')
                    var fineU = (self.dataLossMatPickingLines[m - 1].qty.toString()).replace(/[^0-9-.]/g, '')
                    var p = parseFloat(fineQ) * parseFloat(fineU)
                    sumLoss = parseFloat(sumLoss) + parseFloat(p)
                    self.dataLossMatPickingLines[m - 1].totalPrice = (parseFloat(p)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                    self.sumLoss = (parseFloat(sumLoss)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                }
            }

            this.blurLossDataLossMatPickingLinesEditPrice = function (n, m) {
                n = n.toString();
                n = n.replace(/[^0-9\.]+/g, '')
                var w = [];
                if (n[n.length - 1] == '.') {
                    w = n.split('.');
                    n = w[0]
                }
                n = (parseFloat(n)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                self.dataLossMatPickingLines[m - 1].editPrice = n
                if (self.dataLossMatPickingLines[m - 1].editPrice != '') {
                    var sumLoss = (self.sumLoss.toString()).replace(/[^0-9-.]/g, '')
                    var totalPrice = (self.dataLossMatPickingLines[m - 1].totalPrice.toString()).replace(/[^0-9-.]/g, '')
                    sumLoss = parseFloat(sumLoss) - parseFloat(totalPrice);
                    var fineQ = (self.dataLossMatPickingLines[m - 1].editPrice.toString()).replace(/[^0-9-.]/g, '')
                    var fineU = (self.dataLossMatPickingLines[m - 1].qty.toString()).replace(/[^0-9-.]/g, '')
                    var p = parseFloat(fineQ) * parseFloat(fineU)
                    sumLoss = parseFloat(sumLoss) + parseFloat(p)
                    self.dataLossMatPickingLines[m - 1].totalPrice = (parseFloat(p)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                    self.sumLoss = (parseFloat(sumLoss)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                }
            }

            this.changeLossDataLossMatPickingLineQty = function (n, m) {
                n = n.toString();
                n = n.replace(/[^0-9\.]+/g, '')
                if (n == '') {
                    n = "0";
                } else if (n == '.') {
                    n = "0.";
                }
                var w = '';
                var l = 0;
                for (var i = 0; i < n.length; i++) {
                    if (n[i] != '.') {
                        w += n[i];
                    }
                    if (n[i] == '.' && l == 0) {
                        w += n[i];
                        l = 1;
                    }
                }
                n = w
                if (l == 0) {
                    n = (parseFloat(n)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                } else {
                    var w = n.split('.');
                    if (w[1].length > 4) {
                        n = parseFloat(n).toFixed(4)
                    }
                    w = n.split('.');
                    if (w[0] == '') {
                        w[0] = "0";
                    } else {
                        n = (parseInt(n)).toLocaleString() + "." + w[1];
                    }
                }
                self.dataLossMatPickingLines[m - 1].qty = n
                if (self.dataLossMatPickingLines[m - 1].qty != '') {
                    var sumLoss = (self.sumLoss.toString()).replace(/[^0-9-.]/g, '')
                    var totalPrice = (self.dataLossMatPickingLines[m - 1].totalPrice.toString()).replace(/[^0-9-.]/g, '')
                    sumLoss = parseFloat(sumLoss) - parseFloat(totalPrice);
                    var fineQ = (self.dataLossMatPickingLines[m - 1].editPrice.toString()).replace(/[^0-9-.]/g, '')
                    var fineU = (self.dataLossMatPickingLines[m - 1].qty.toString()).replace(/[^0-9-.]/g, '')
                    var p = parseFloat(fineQ) * parseFloat(fineU)
                    sumLoss = parseFloat(sumLoss) + parseFloat(p)
                    self.dataLossMatPickingLines[m - 1].totalPrice = (parseFloat(p)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                    self.sumLoss = (parseFloat(sumLoss)).toLocaleString('en-US', { maximumFractionDigits: 4 })
                }
            }

            $('#table1 tbody').on('click', 'tr td table tbody tr td:nth-of-type(5) button.btn', function () {
                var v = this.value.split('-');
                var index = parseInt(v[0]);
                var number = parseInt(v[1]);
                var data = table1.row(index).data();
                var d16 = JSON.parse(data[16]);
                var d18 = data[18];
                if (d18 == 'Finish') {
                    self.db = {
                        'show': false,
                        'disabled': true
                    }
                } else {
                    self.db = {
                        'show': true,
                        'disabled': false
                    }
                }
                self.getModalLoss(d16[number].id, 1);
            });

            $('#table1 tbody').on('click', 'tr td table thead tr th:nth-of-type(6) button.btn-warning', function () {
                var index = parseInt(this.value);
                var data = table1.row(index).data();
                self.getModalLoss(parseInt(data[19]), 0);
            });

            $('#table1 tbody').on('click', 'tr td table tbody tr td:nth-of-type(7) button.btn', function () {
                var v = this.value.split('-');
                var index = parseInt(v[0]);
                var number = parseInt(v[1]);
                var data = table1.row(index).data();
                var d16 = JSON.parse(data[16]);
                var n = Base64.encode(d16[number].id.toString());
                window.open('/viewsReport/R_QualityProblemLoss.html?' + n, '_blank');
            });

            $('#createDateLoss').on('keydown', function () {
                return false;
            });

            //----- Return -----

            this.getModalReturn = function (n, m) {
                document.getElementById("divLoading").style.display = "block";
                var r = '';
                if (m == 0) {
                    self.btnName = "Save"
                    r = linkAPI() + '/apiTLP/ProblemReturn/SyncQA_Problem_Return/' + n;
                }
                if (m == 1) {
                    self.btnName = "Updata"
                    r = linkAPI() + '/apiTLP/ProblemReturn/GetQA_Problem_Return/' + n;
                }
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: r,
                }).then(function successCallback(response) {
                    self.data = {};
                    var data = response.data[0]
                    self.data = {
                        'returnDate': data.returnDate,
                        'shortName': data.shortName,
                        'so': data.so,
                        'productionOrder': data.productionOrder,
                        'productId': data.productId,
                        'accountId': data.accountId,
                        'returnQty': data.returnQty,
                        'po': data.po,
                        'oldDue': data.oldDue,
                        'newDue': data.newDue,
                        'remark': data.remark,
                        'returnBy': data.returnBy,
                        'receiveBy': data.receiveBy,
                        'createBy': data.createBy,
                        'createDate': data.createDate,
                        'docId': data.docId,
                        'id': data.id,
                        'pass': data.pass,
                        'passBy': data.passBy,
                        'passDate': data.passDate,
                        'poCreateDate': data.poCreateDate,
                        'qA_Problem_HeaderId': data.qA_Problem_HeaderId,
                    }
                    self.data.returnQty = parseInt(self.data.returnQty).toLocaleString('en-US', { maximumFractionDigits: 0 });
                    var date = new Date(self.data.returnDate);
                    var currentDate = date.toLocaleDateString("fr-CA");
                    document.getElementById("returnDate").value = currentDate;
                    $('#groupReturn').val(self.data.shortName).trigger('change');
                    $('#productIdReturn').val(self.data.productId).trigger('change');
                    var d = $('#productIdReturn').find(":selected").text();
                    var a = d.split(" - ");
                    self.returnPartName = a[1];
                    $('#customerReturn').val(self.data.accountId).trigger('change');
                    date = new Date();
                    currentDate = date.toLocaleDateString("fr-CA");
                    document.getElementById("datePOReturn").value = currentDate;
                    if (self.data.oldDue != null) {
                        date = new Date(self.data.oldDue);
                    }
                    currentDate = date.toLocaleDateString("fr-CA");
                    document.getElementById("dateStartReturn").value = currentDate;
                    if (self.data.newDue != null) {
                        date = new Date(self.data.newDue);
                    }
                    currentDate = date.toLocaleDateString("fr-CA");
                    document.getElementById("dateEndReturn").value = currentDate;
                    $('#signReturnReturn').val(self.data.returnBy).trigger('change');
                    $('#signReceiveReturn').val(self.data.receiveBy).trigger('change');
                    $('#modalReturn').modal('show');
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

            this.clickModeSaveReturn = function () {
                var r = '';
                var date = new Date();
                date.setHours(date.getHours() + 7);
                var currentDate = date.toISOString();
                var d = currentDate.split("T");
                self.data.returnDate = document.getElementById("returnDate").value + "T00:00:00";
                self.data.shortName = $('#groupReturn').val();
                self.data.productId = $('#productIdReturn').val();
                self.data.accountId = $('#customerReturn').val();
                self.data.oldDue = document.getElementById("dateStartReturn").value + "T00:00:00";
                self.data.newDue = document.getElementById("dateStartReturn").value + "T00:00:00";
                self.data.poCreateDate = document.getElementById("datePOReturn").value + "T00:00:00";
                self.data.returnBy = $('#signReturnReturn').val();
                self.data.receiveBy = $('#signReceiveReturn').val();
                if (self.data.createBy == null) {
                    self.data.createBy = '-';
                    self.data.createDate = currentDate;
                }

                if (self.data.docId == null) {
                    self.data.docId = '-';
                }

                if (self.data.accountId == '') { r = 'กรุณาเลือกลูกค้า'; }
                if (self.data.returnQty == '' || self.data.returnQty == 0) { r = 'กรุณาระบุ จำนวน'; }
                if (self.data.po == '') { r = 'กรุณาระบุ Po'; }
                if (self.data.returnBy == '') { r = 'กรุณาเลือกลงชื่อ'; }
                if (self.data.receiveBy == '') { r = 'กรุณาเลือกลงชื่อ'; }

                if (r == '') {
                    $('#modalSaveReturn').modal('show');
                } else {
                    self.modalMessageWarning = r;
                    $('#modalWarningALL').modal('show');
                }
            }

            this.clickSaveReturn = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalReturn').modal('hide');
                $('#modalSaveReturn').modal('hide');
                self.data.returnQty = parseInt(self.data.returnQty.replace(/[^0-9-.]/g, ''));
                var d = JSON.stringify(self.data);
                var r = '';
                var m = '';
                if (self.btnName == "Save") {
                    r = 'POST';
                    m = linkAPI() + '/apiTLP/ProblemReturn/CreateQA_Problem_Return';
                }
                if (self.btnName == "Updata") {
                    r = 'PUT';
                    m = linkAPI() + '/apiTLP/ProblemReturn/UpdateQA_Problem_Return';
                }
                $http({
                    method: r,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: m,
                    data: d,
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

            this.changeReturnQty = function (n) {
                n = n.replace(/[^0-9-.]/g, '');
                if (n == null || n == '') {
                    n = 0;
                }
                self.data.returnQty = parseInt(n)
                self.data.returnQty = self.data.returnQty.toLocaleString('en-US', { maximumFractionDigits: 0 })
            }

            $('#table1 tbody').on('click', 'tr td table tbody tr td:nth-of-type(8) button.btn', function () {
                var v = this.value.split('-');
                var index = parseInt(v[0]);
                var number = parseInt(v[1]);
                var data = table1.row(index).data();
                var d17 = JSON.parse(data[17]);
                var d18 = data[18];
                if (d18 == 'Finish') {
                    self.db = {
                        'show': false,
                        'disabled': true
                    }
                } else {
                    self.db = {
                        'show': true,
                        'disabled': false
                    }
                }
                self.getModalReturn(d17[number].id, 1);
            });

            $('#table1 tbody').on('click', 'tr td table thead tr th:nth-of-type(9) button.btn-primary', function () {
                var index = parseInt(this.value);
                var data = table1.row(index).data();
                self.getModalReturn(parseInt(data[19]), 0);
            });

            $('#table1 tbody').on('click', 'tr td table tbody tr td:nth-of-type(10) button.btn', function () {
                var v = this.value.split('-');
                var index = parseInt(v[0]);
                var number = parseInt(v[1]);
                var data = table1.row(index).data();
                var d17 = JSON.parse(data[17]);
                var n = Base64.encode(d17[number].id.toString());
                var m = 0;
                if (document.getElementById(this.value).checked != false) {
                    m = 1;
                }

                window.open('/viewsReport/R_QualityProblemReturn.html?' + m + n, '_blank');
            });

            $('#returnDate').on('keydown', function () {
                return false;
            });

            $('#datePOReturn').on('keydown', function () {
                return false;
            });

            $('#dateStartReturn').on('keydown', function () {
                return false;
            });

            $('#dateEndReturn').on('keydown', function () {
                return false;
            });

            $('#productIdReturn').on('change', '', function () {
                var d = $('#productIdReturn').find(":selected").text();
                var a = d.split(" - ");
                self.returnPartName = a[1];
                setTimeout(function () { $scope.$apply(); }, 100);
            });

        }]);