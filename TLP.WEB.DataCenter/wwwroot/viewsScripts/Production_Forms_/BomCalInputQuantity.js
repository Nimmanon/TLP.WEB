//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var getDataApi1 = [];
            var excelData1 = [];

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 2, 3, 4, 5, 6, 7, 8], i);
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
            });

            var table1 = $("#table1").DataTable({
                "buttons": [
                    //{
                    //    'text': '<i class="fa-solid fa-file-excel"></i> Excel',
                    //    'className': 'btn btn-primary mt-1 mr-1 mb-1',
                    //    'action': function (e, dt, node, config) {
                    //        document.getElementById("divLoading").style.display = "block";
                    //        setTimeout(function () {
                    //            $scope.$apply();
                    //            self.getFileExcel1();
                    //        }, 100);
                    //    }
                    //},
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'BOM Extraction',
                        "exportOptions": {
                            "columns": [0,1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
                        }
                    }
                ],
                "columnDefs": [
                    //{ 'targets': [0], 'width': "9%", },
                    //{ 'targets': [1], 'width': "4%", },
                    //{ 'targets': [2], 'width': "9%", },
                    //{ 'targets': [3], 'width': "8%", },
                    //{ 'targets': [4], 'width': "6%", },
                    //{ 'targets': [5], 'width': "9%", },
                    //{ 'targets': [6], 'width': "8%", },
                    //{ 'targets': [7], 'width': "9%", },
                    //{ 'targets': [8], 'width': "9%", },
                    //{ 'targets': [9], 'width': "6%", },
                    //{ 'targets': [10], 'width': "6%", },
                    //{ 'targets': [11], 'width': "6%", },
                    //{ 'targets': [12], 'width': "3%", },
                    //{ 'targets': [13], 'width': "8%", },
                    { 'targets': [15], "visible": false },
                ],
                "ordering": false,
                "orderCellsTop": true,
                "pageLength": 25,
                "autoWidth": false,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            bsCustomFileInput.init();

            $('#inputFile').on('click', '', function () {
                if (this.value != "") {
                    this.value = "";
                    $(this).next('.custom-file-label').html('Choose file');
                }
            });

            document.getElementById('inputFile').addEventListener('change', function (e) {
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
                                    if (worksheet['A1'].v.toUpperCase() != 'PRODUCTID') {
                                        pass = false;
                                    }
                                    if (worksheet['B1'].v.toUpperCase() != 'SORTGROUP') {
                                        pass = false;
                                    }
                                    if (worksheet['C1'].v.toUpperCase() != 'OUTPUTQUANTITY') {
                                        pass = false;
                                    }
                                    if (pass) {
                                        for (var i = 2; i <= parseInt(maxNum); i++) {
                                            var worksheetA = worksheet['A' + i];
                                            var worksheetB = worksheet['B' + i];
                                            var worksheetC = worksheet['C' + i];
                                            if (worksheetA !== undefined || worksheetB !== undefined || worksheetC !== undefined) {
                                                var A = worksheetA === undefined ? "" : worksheetA.v;
                                                var B = worksheetB === undefined ? "" : worksheetB.v;
                                                var C = worksheetC === undefined ? "" : worksheetC.v;
                                                excelData1[excelData1.length] = {
                                                    "productID": A,
                                                    "sortGroup": B,
                                                    "outputQuantity": C,
                                                };
                                            }
                                        }
                                    } else {
                                        document.getElementById('buttonShowData').disabled = true;
                                        $('#modalInputExcelError').modal('show');
                                    }
                                } else {
                                    document.getElementById('buttonShowData').disabled = true;
                                    $('#modalInputExcelError').modal('show');
                                }
                            } catch (err) {
                                document.getElementById('buttonShowData').disabled = true;
                                $('#modalInputExcelError').modal('show');
                            }
                        });
                    };
                    fileReader.readAsBinaryString(selectedFile);
                    //-----
                    document.getElementById('buttonShowData').disabled = false;
                } catch (err) {
                    document.getElementById('buttonShowData').disabled = true;
                    $('#modalInputExcelError').modal('show');
                }
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickPostDataApi1 = function () {
                self.postDataApi1();
            }

            this.postDataApi1 = function () {
                var data = JSON.stringify(excelData1);
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/ProductData/GetBomCalInputQuantity'
                }).then(function (response) {
                    getDataApi1 = [];
                    getDataApi1 = response.data;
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
                for (var i = 0; i < getDataApi1.length; i++) {
                    var col = [];
                    col[0] = getDataApi1[i].productID;
                    col[1] = getDataApi1[i].sortGroup;
                    col[2] = getDataApi1[i].productionModelID;
                    col[3] = getDataApi1[i].productionModelDescription;
                    col[4] = getDataApi1[i].productType;
                    col[5] = getDataApi1[i].bomID;
                    col[6] = getDataApi1[i].bomDescription;
                    col[7] = getDataApi1[i].inputProductID;
                    col[8] = getDataApi1[i].inputProductText;
                    col[9] = returnNumber(getDataApi1[i].outputQuantity, 0);
                    col[10] = returnNumber(getDataApi1[i].inputQuantity, 7);
                    col[11] = returnNumber(getDataApi1[i].usedQuantity, 7);
                    col[12] = getDataApi1[i].unitCode;
                    col[13] = getDataApi1[i].unitText;
                    col[14] = getDataApi1[i].errorMessage;
                    col[15] = JSON.stringify(getDataApi1[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 15;
                var maxRow = 1;
                var dataHeader = [
                    ['Product ID', 'Sort Group', 'Model ID', 'Model Description', 'Product Type', 'Bom ID', 'Bom Description', 'Product ID', 'Product Name', 'Output Quantity', 'Input Quantity', 'Used Quantity', 'Unit Code','Unit', 'Error Message'],
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table1.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 0);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [
                    { wch: 23 },
                    { wch: 10 },
                    { wch: 29 },
                    { wch: 50 },
                    { wch: 12 },
                    { wch: 24 },
                    { wch: 50 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 15 },
                    { wch: 14 },
                    { wch: 14 },
                    { wch: 10 },
                    { wch: 13 },
                    { wch: 50 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'BOMExtraction_' + returnDate(new Date(), 8);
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
                            var jsonData = JSON.parse(_data[i][15]);
                            data[i] = [
                                { v: jsonData.productID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(jsonData.sortGroup, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(jsonData.productionModelID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(jsonData.productionModelDescription, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(jsonData.productType, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(jsonData.bomID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(jsonData.bomDescription, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(jsonData.inputProductID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(jsonData.inputProductText, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: returnNumber(jsonData.outputQuantity, 0), t: "s", s: { alignment: alignmentStyle3, border: borderStyle1, } },
                                { v: returnNumber(jsonData.inputQuantity, 7), t: "s", s: { alignment: alignmentStyle3, border: borderStyle1, } },
                                { v: returnNumber(jsonData.usedQuantity, 7), t: "s", s: { alignment: alignmentStyle3, border: borderStyle1, } },
                                { v: self.bodyExcelIf(jsonData.unitCode, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(jsonData.unitText, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(jsonData.errorMessage, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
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

            document.getElementById("divLoading").style.display = "none";
        }]);