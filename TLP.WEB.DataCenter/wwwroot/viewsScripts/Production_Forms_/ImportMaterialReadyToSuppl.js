//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var excelData1 = [];
            var getDataApi1 = [];

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2, 3], i);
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
                'columnDefs': [
                    { 'targets': [4], "visible": false },
                ],
                "createdRow": function (row, data, index) {
                    var data1 = JSON.parse(data[4])
                    switch (data1.status) {
                        case 0: $('td', row).eq(0).css("font-weight", "bold"); $('td', row).eq(0).css("color", "red"); break;
                        case 1: $('td', row).eq(0).css("font-weight", "bold"); $('td', row).eq(0).css("color", "#28a745"); break;
                    }
                },
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            bsCustomFileInput.init();

            $('#input1').on('click', '', function () {
                if (this.value != "") {
                    this.value = "";
                    $(this).next('.custom-file-label').html('กรุณาเลือกไฟล์');
                }
            });

            document.getElementById('input1').addEventListener('change', function (e) {
                try {
                    document.getElementById("divLoading").style.display = "block";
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
                                    if (worksheet['A1'].v.toUpperCase() != 'AS_PRODUCTIONORDERID') {
                                        pass = false;
                                    }
                                    if (worksheet['B1'].v.toUpperCase() != 'AS_REMARK') {
                                        pass = false;
                                    }
                                    if (pass) {
                                        for (var i = 2; i <= parseInt(maxNum); i++) {
                                            var worksheetA = worksheet['A' + i];
                                            var worksheetB = worksheet['B' + i];
                                            if (worksheetA !== undefined || worksheetB !== undefined) {
                                                var A = worksheetA === undefined ? "" : worksheetA.v;
                                                var B = worksheetB === undefined ? "" : worksheetB.v;
                                                excelData1[excelData1.length] = {
                                                    "aS_ProductionOrderID": A,
                                                    "aS_Remark": B,
                                                    "createBy": "3605",
                                                };
                                            }
                                        }
                                    } else {
                                        $('#modalInputExcelError').modal('show');
                                        document.getElementById("divLoading").style.display = "none";
                                    }
                                } else {
                                    $('#modalInputExcelError').modal('show');
                                    document.getElementById("divLoading").style.display = "none";
                                }
                            } catch (err) {
                                $('#modalInputExcelError').modal('show');
                                document.getElementById("divLoading").style.display = "none";
                            }
                        });
                    };
                    fileReader.readAsBinaryString(selectedFile);

                    setTimeout(function () {
                        self.postDataApi1();
                    }, 1 * 1000);
                } catch (err) {
                    $('#modalInputExcelError').modal('show');
                    document.getElementById("divLoading").style.display = "none";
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

            this.postDataApi1 = function () {
                var data = JSON.stringify(excelData1);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/Production_MatReadyToSupplyCheck_AS',
                    data: data,
                }).then(function successCallback(response) {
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
                })
            }

            this.postDataApi2 = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalMessWarning').modal('hide');
                var data = JSON.stringify(excelData1);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/Production_MatReadyToSupplyImport_AS',
                    data: data,
                }).then(function successCallback(response) {
                    location.reload();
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

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < getDataApi1.length; i++) {
                    var col = [];
                    col[0] = getDataApi1[i].statusText;
                    col[1] = getDataApi1[i].aS_ProductionOrderID;
                    col[2] = self.returnDataTable1(getDataApi1[i], i, 0);
                    col[3] = getDataApi1[i].seq
                    col[4] = JSON.stringify(getDataApi1[i])
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
                if (getDataApi1.length != 0) {
                    document.getElementById('import').disabled = false
                }
            }

            this.clickSave = function () {
                var pass = false;
                for (var i = 0; i < getDataApi1.length; i++) {
                    if (getDataApi1[i].status == 0) {
                        pass = true;
                        var data1 = _.pluck(excelData1, 'aS_ProductionOrderID');
                        var index1 = _.indexOf(data1, getDataApi1[i].aS_ProductionOrderID);
                        excelData1.splice(index1, 1);
                    } 
                }
                if (pass) {
                    $('#modalMessWarning').modal('show');
                } else {
                    self.postDataApi2();
                }
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.status != 0) {
                            r = data.cP_ProductionOrderID
                        }
                        break;
                }
                return r;
            }

            document.getElementById("divLoading").style.display = "none";
        }]);