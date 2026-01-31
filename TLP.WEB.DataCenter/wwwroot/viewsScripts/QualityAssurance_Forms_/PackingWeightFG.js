// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var postData1 = [];

            this.searchTable1 = function () {
                $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([0, 1, 2, 3, 4, 12, 13], i);
                    if (r) {
                        table1.column(i).search('').draw();
                        switch (i) {
                            case 0:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:130px" />');
                                break;
                            case 1:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:90px" />');
                                break;
                            case 2:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:90px" />');
                                break;
                            case 12:
                                $(this).html('<input class="search" type="text" placeholder="Search" style="max-width:60px" />');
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

            var table1 = $("#table1").DataTable({
                'columnDefs': [
                    { 'targets': [16], "visible": false },
                ],
                "buttons": [
                    {
                        'text': 'Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.getFileExcel1();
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

            this.sendData1 = {
                "productionOrderID": "",
                "taskID": "",
                "productName": "",
                "fDate": "",
                "tDate": "",
            }

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickSearch = function () {
                document.getElementById("divLoading").style.display = "block";
                self.checkPostData1();
                self.postDataApi1();
            }

            this.checkPostData1 = function () {
                if (self.sendData1.productionOrderID == "") {
                    self.sendData1.productionOrderID = null
                }
                if (self.sendData1.taskID == "") {
                    self.sendData1.taskID = null
                }
                if (self.sendData1.productName == "") {
                    self.sendData1.productName = ""
                }
                if (document.getElementById('inputDateRadio1').checked == true) {
                    self.sendData1.fDate = document.getElementById('inputFDate').value;
                    self.sendData1.tDate = document.getElementById('inputTDate').value;
                } else {
                    self.sendData1.fDate = "";
                    self.sendData1.tDate = "";
                }
            }

            this.postDataApi1 = function () {
                var data = JSON.stringify(self.sendData1);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductData/GetPackingWeightFG',
                    data: data,
                }).then(function successCallback(response) {
                    postData1 = [];
                    postData1 = response.data;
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
                for (var i = 0; i < postData1.length; i++) {
                    var col = [];
                    col[0] = postData1[i].productionOrderID;
                    col[1] = postData1[i].refKey;
                    col[2] = postData1[i].taskID;
                    col[3] = postData1[i].productID;
                    col[4] = postData1[i].productName;
                    col[5] = postData1[i].qty_Convert + ' ชุด';
                    col[6] = returnNumber(postData1[i].qty_Adj,0);
                    col[7] = postData1[i].weight_PerUnit + ' kg.';
                    col[8] = postData1[i].weight_Net + ' kg.';
                    col[9] = postData1[i].weight_Tare + ' kg.';
                    col[10] = postData1[i].weight_Package + ' kg.';
                    col[11] = postData1[i].weight_Gross + ' kg.';
                    col[12] = postData1[i].createBy;
                    col[13] = postData1[i].createName;
                    col[14] = returnDate(postData1[i].createDate,4);
                    col[15] = self.returnDataTable1(postData1[i], i, 0);
                    col[16] = JSON.stringify(postData1[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.saveImage) {
                            r = '<a href="' + linkAPI() + '/LogWeigh/' + data.id + '.JPG" target="_blank">Link</a>'
                        }
                        break;
                }
                return r;
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 15;//s : 1
                var maxRow = 1;
                var dataHeader = [
                    [
                        'Production Order ID',
                        'Ref Key',
                        'Task ID',
                        'Product ID',
                        'Product Name',
                        'Qty Convert',
                        'Qty Adj',
                        'Weight PerUnit',
                        'Weight Net',
                        'Weight Tare',
                        'Weight Package',
                        'Weight Gross',
                        'Create By',
                        'Create Name',
                        'Create Date'
                    ]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table1.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 0);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 19 },
                    { wch: 13 },
                    { wch: 10 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 11 },
                    { wch: 10 },
                    { wch: 15 },
                    { wch: 11 },
                    { wch: 12 },
                    { wch: 15 },
                    { wch: 13 },
                    { wch: 10 },
                    { wch: 50 },
                    { wch: 18 },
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
                                { v: self.bodyExcelIf(_data[i][0], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][1], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][2], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][3], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][4], 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][5], 0), t: "s", s: { alignment: alignmentStyle3, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][6], 0), t: "s", s: { alignment: alignmentStyle3, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][7], 0), t: "s", s: { alignment: alignmentStyle3, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][8], 0), t: "s", s: { alignment: alignmentStyle3, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][9], 0), t: "s", s: { alignment: alignmentStyle3, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][10], 0), t: "s", s: { alignment: alignmentStyle3, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][11], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][12], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][13], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][14], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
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
                            data = _data.toString();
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

            $('#inputDateRadio1').on('change', '', function () {
                if (this.checked == true) {
                    document.getElementById('inputFDate').disabled = false;
                    document.getElementById('inputTDate').disabled = false;
                } else if (this.checked == false) {
                    document.getElementById('inputFDate').disabled = true;
                    document.getElementById('inputTDate').disabled = true;
                }
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            document.getElementById("divLoading").style.display = "none";
        }]);