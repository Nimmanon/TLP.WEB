//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var postId = '';
            document.getElementById("divLoading").style.display = "none";

            var table1 = $("#table1").DataTable({
                "autoWidth": false,
                "columnDefs": [
                    { 'targets': [7], "visible": false },
                    { 'targets': [5, 6], 'orderable': false, },
                ],
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            this.selectYear = {
                'data': [],
                'index': {},
            }

            this.selectMonth = {
                'data': [
                    { 'val': 1, 'name': 'มกราคม', },
                    { 'val': 2, 'name': 'กุมภาพันธ์', },
                    { 'val': 3, 'name': 'มีนาคม', },
                    { 'val': 4, 'name': 'เมษายน', },
                    { 'val': 5, 'name': 'พฤษภาคม', },
                    { 'val': 6, 'name': 'มิถุนายน', },
                    { 'val': 7, 'name': 'กรกฎาคม', },
                    { 'val': 8, 'name': 'สิงหาคม', },
                    { 'val': 9, 'name': 'กันยายน', },
                    { 'val': 10, 'name': 'ตุลาคม', },
                    { 'val': 11, 'name': 'พฤศจิกายน', },
                    { 'val': 12, 'name': 'ธันวาคม', },
                ],
                'index': { 'val': 1, 'name': 'มกราคม', },
            }

            var year = new Date().getFullYear();

            for (var i = (year - 5); i <= (year + 5); i++) {
                var d = { 'val': i, 'name': i, };
                self.selectYear.data[self.selectYear.data.length] = d;
            }

            self.selectYear.index = self.selectYear.data[5];

            this.data = [{
                'periodYear': 0,
                'periodMonth': 0,
                'auditGroupName': '',
                'aC_PhysicalInventory_TaskDetails': [],
                'aC_PhysicalInventory_RelateLocations':[]
            }];

            var dataListRelateLocations = {
                'logisticsAreaID':'',
                'inUse': true
            }


            var dataListTaskDetails = {
                'taskID': '',
                'responsibleEmployeeID': '',
                'itemID': '',
                'logisticsAreaID': '',
                'productID': '',
                'productDescription': '',
                'zeroQuantityIndicator': '',
                'countedQuantity': '',
                'unitCode': '',
                'logisticsUnitID': '',
                'logisticsUnitQuantity': '',
                'identifiedStockID': '',
                'restrictedQuantityIndicator': '',
                'inspectionQuantityIndicator': '',
                'serialID': '',
                'serialNumberDeleteIndicator': '',
                'productCategoryID': '',
                'stdPacking': 0,
            }

            var input = document.getElementById('inputFile');

            input.addEventListener('change', function (e) {
                var selectedFile = event.target.files[0];
                document.getElementById('labelFile').innerHTML = selectedFile.name
                var fileReader = new FileReader();
                fileReader.onload = function (event) {
                    var data = event.target.result;
                    var workbook = XLSX.read(data, {
                        type: "binary"
                    });
                    workbook.SheetNames.forEach(function (y) {
                        var worksheet = workbook.Sheets[y];
                        var c = 2;
                        var maxExcelT = '';
                        var maxExcelR = '';
                        for (z in worksheet) {
                            if (y.toUpperCase() == 'PI') {
                                if (!_.contains(['!ref', '!merges', 'A1', 'B1', 'C1', 'D1', 'E1', 'F1', 'G1', 'H1', 'I1', 'J1', 'K1', 'L1', 'M1', 'N1', 'O1', 'P1', 'Q1', 'R1'], z)) {
                                    var n = z.substring(0, 1);
                                    var m = z.substring(1);
                                    if (c != m) {
                                        self.data[0].aC_PhysicalInventory_TaskDetails[self.data[0].aC_PhysicalInventory_TaskDetails.length] = dataListTaskDetails;
                                        dataListTaskDetails = {
                                            'taskID': '',
                                            'responsibleEmployeeID': '',
                                            'itemID': '',
                                            'logisticsAreaID': '',
                                            'productID': '',
                                            'productDescription': '',
                                            'zeroQuantityIndicator': '',
                                            'countedQuantity': '',
                                            'unitCode': '',
                                            'logisticsUnitID': '',
                                            'logisticsUnitQuantity': '',
                                            'identifiedStockID': '',
                                            'restrictedQuantityIndicator': '',
                                            'inspectionQuantityIndicator': '',
                                            'serialID': '',
                                            'serialNumberDeleteIndicator': '',
                                            'productCategoryID': '',
                                            'stdPacking': 0,
                                        }
                                        c = m;
                                    }
                                    switch (n) {
                                        case 'A': dataListTaskDetails.taskID = worksheet[z].v; break;
                                        case 'B': dataListTaskDetails.responsibleEmployeeID = worksheet[z].v; break;
                                        case 'C': dataListTaskDetails.itemID = worksheet[z].v; break;
                                        case 'D': dataListTaskDetails.logisticsAreaID = worksheet[z].v; break;
                                        case 'E': dataListTaskDetails.productID = worksheet[z].v; break;
                                        case 'F': dataListTaskDetails.productDescription = worksheet[z].v; break;
                                        case 'G': dataListTaskDetails.zeroQuantityIndicator = worksheet[z].v; break;
                                        case 'H': dataListTaskDetails.countedQuantity = worksheet[z].v; break;
                                        case 'I': dataListTaskDetails.unitCode = worksheet[z].v; break;
                                        case 'J': dataListTaskDetails.logisticsUnitID = worksheet[z].v; break;
                                        case 'K': dataListTaskDetails.logisticsUnitQuantity = worksheet[z].v; break;
                                        case 'L': dataListTaskDetails.identifiedStockID = worksheet[z].v; break;
                                        case 'M': dataListTaskDetails.restrictedQuantityIndicator = worksheet[z].v; break;
                                        case 'N': dataListTaskDetails.inspectionQuantityIndicator = worksheet[z].v; break;
                                        case 'O': dataListTaskDetails.serialID = worksheet[z].v; break;
                                        case 'P': dataListTaskDetails.serialNumberDeleteIndicator = worksheet[z].v; break;
                                        case 'Q': dataListTaskDetails.productCategoryID = worksheet[z].v; break;
                                        case 'R': dataListTaskDetails.stdPacking = worksheet[z].v == '' ? 0 : worksheet[z].v; break;
                                    }
                                    if (z == maxExcelT) {
                                        self.data[0].aC_PhysicalInventory_TaskDetails[self.data[0].aC_PhysicalInventory_TaskDetails.length] = dataListTaskDetails;
                                    }
                                } else if (z == '!ref') {
                                    var n = worksheet[z].split(':');
                                    maxExcelT = n[1];
                                }
                            } else if (y.toUpperCase() == 'LOCATION') {
                                if (!_.contains(['!ref', '!merges', 'A1'], z)) {
                                    var n = z.substring(0, 1);
                                    var m = z.substring(1);
                                    if (c != m) {
                                        self.data[0].aC_PhysicalInventory_RelateLocations[self.data[0].aC_PhysicalInventory_RelateLocations.length] = dataListRelateLocations;
                                        dataListRelateLocations = {
                                            'logisticsAreaID': '',
                                            'inUse': true
                                        }
                                        c = m;
                                    }
                                    switch (n) {
                                        case 'A': dataListRelateLocations.logisticsAreaID = worksheet[z].v; break;
                                    }
                                    if (z == maxExcelR) {
                                        self.data[0].aC_PhysicalInventory_RelateLocations[self.data[0].aC_PhysicalInventory_RelateLocations.length] = dataListRelateLocations;
                                    }
                                } else if (z == '!ref') {
                                    var n = worksheet[z].split(':');
                                    maxExcelR = n[1];
                                }
                            } else {
                                break;
                            }
                        }
                    });
                };
                fileReader.readAsBinaryString(selectedFile);
            });

            this.btnDisables = true;

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickViewExcel = function () {
                $('#modalExcel').modal('hide');
                self.data[0].periodYear = self.selectYear.index.val;
                self.data[0].periodMonth = self.selectMonth.index.val;
                var d = JSON.stringify(self.data)
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: d,
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Import/ImportPeriod',
                }).then(function successCallback(response) {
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
                })
            }

            this.classDisables = function () {
                r = 'btn btn-primary disabled';
                if ((self.data[0].auditGroupName != '') && (self.data[0].aC_PhysicalInventory_TaskDetails.length != 0)) {
                    r = 'btn btn-primary';
                    self.btnDisables = false;
                } else {
                    r = 'btn btn-primary disabled';
                    self.btnDisables = true;
                }
                return r;
            }

            this.getDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Import/ImportPeriod_Data',
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = response.data[i].periodYear;
                        col[1] = response.data[i].periodMonth;
                        col[2] = response.data[i].auditGroupName;
                        col[3] = response.data[i].statusName;
                        col[4] = returnDate(response.data[i].importDate, 4);
                        col[5] = self.returnDataTable1(response.data[i], i, 5);
                        col[6] = self.returnDataTable1(response.data[i], i, 6);
                        col[7] = response.data[i].id;
                        dataTable1[i] = col;
                    }
                    table1.rows.add(dataTable1).draw();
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

            this.clickPostSave = function () {
                $('#modalStart').modal('hide');
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Import/ImportPeriod_Start/' + postId,
                }).then(function successCallback(response) {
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
            }

            this.clickDeleteSave = function () {
                $('#modalDelete').modal('hide');
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PhysicalInventory_Import/ImportPeriod_Delete/' + postId,
                }).then(function successCallback(response) {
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
            }

            this.clickModalInputExcel = function () {
                $('#modalExcel').modal('show');
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 5:
                        r = '<button type="button" class="btn btn-success"  style="padding: 0px 5px">Start</button>';
                        break;
                    case 6:
                        r = '<button type="button" class="btn btn-danger"  style="padding: 0px 5px">Delete</button>';
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(6) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                postId = data[7];
                $('#modalStart').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(7) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                postId = data[7];
                $('#modalDelete').modal('show');
            });

            self.getDataTable1();

        }]);

