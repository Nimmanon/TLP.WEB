//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var excelData1 = [];
            var postData = {};
            var dataApi1 = [];
            var dataApi2 = [];
            var sendDataID = "";
            var stopTime1;
            var stopTime2;

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([2, 5], i);
                if (r) {
                    switch (i) {
                        default:
                            $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:150px" />');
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
                var r = _.contains([0, 1, 2, 9, 10], i);
                if (r) {
                    switch (i) {
                        case 9:
                            $(this).html('<div class="icheck-primary my-0"><input type="checkbox" style="width:0px" id="checkbox1"><label for="checkbox1">Not Complete</label></div>');
                            break;
                        case 10:
                            $(this).html('<div class="icheck-primary my-0"><input type="checkbox" style="width:0px" id="checkbox2"><label for="checkbox2">ข้อมูลผิดพลาด</label></div>');
                            break;
                        default:
                            $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:150px" />');
                    }

                    if (i == 9) {
                        $('#checkbox1', this).on('change', function () {
                            checkbox1 = this.checked;
                            $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                if (settings.sTableId === 'table2') {
                                    var data1 = data[12];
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
                            table2.draw();
                        });
                    } else if (i == 10) {
                        $('#checkbox2', this).on('change', function () {
                            checkbox2 = this.checked;
                            $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                if (settings.sTableId === 'table2') {
                                    var data1 = data[12];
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
                            table2.draw();
                        });
                    } else {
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
                'columnDefs': [
                    { 'targets': [6], "visible": false },
                ],
                "createdRow": function (row, data, index) {
                    var data1 = JSON.parse(data[6])
                    switch (data1.statusCode) {
                        case 0: $('td', row).eq(5).css("font-weight", "bold"); $('td', row).eq(5).css("color", "red"); break;
                        case 1: $('td', row).eq(5).css("font-weight", "bold"); $('td', row).eq(5).css("color", "#0000ff"); break;//น้ำเงิน
                        case 2: $('td', row).eq(5).css("font-weight", "bold"); $('td', row).eq(5).css("color", "#d7d700"); break;//เหลือง
                        case 3: $('td', row).eq(5).css("font-weight", "bold"); $('td', row).eq(5).css("color", "#d7d700"); break;//เหลือง
                        case 4: $('td', row).eq(5).css("font-weight", "bold"); $('td', row).eq(5).css("color", "#d7d700"); break;//เหลือง
                        case 5: $('td', row).eq(5).css("font-weight", "bold"); $('td', row).eq(5).css("color", "#ff8205"); break;//ส้ม
                        case 6: $('td', row).eq(5).css("font-weight", "bold"); $('td', row).eq(5).css("color", "#36d500"); break;//เขียว
                        case 7: $('td', row).eq(5).css("font-weight", "bold"); $('td', row).eq(5).css("color", "#ff8205"); break;//ส้ม
                    }
                },
                "buttons": [
                    {
                        'text': '<i class="fa-solid fa-arrows-rotate"></i> Refresh',
                        'className': 'btn btn-info mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            location.reload();
                        }
                    },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                'columnDefs': [
                    { 'targets': [12], "visible": false },
                ],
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
                                    if (worksheet['A6'].v.toUpperCase() != 'PRODUCTIONORDERID') {
                                        pass = false;
                                    }
                                    if (worksheet['B6'].v.toUpperCase() != 'WO') {
                                        pass = false;
                                    }
                                    if (worksheet['C6'].v.toUpperCase() != 'REMARK') {
                                        pass = false;
                                    }
                                    if (worksheet['D6'].v.toUpperCase() != 'LATESTEND') {
                                        pass = false;
                                    }
                                    if (pass) {
                                        for (var i = 7; i <= parseInt(maxNum); i++) {
                                            var worksheetA = worksheet['A' + i];
                                            var worksheetB = worksheet['B' + i];
                                            var worksheetC = worksheet['C' + i];
                                            var worksheetD = worksheet['D' + i];
                                            if (worksheetA !== undefined || worksheetB !== undefined || worksheetC !== undefined || worksheetD !== undefined) {
                                                var A = worksheetA === undefined ? "" : worksheetA.v;
                                                var B = worksheetB === undefined ? "" : worksheetB.v == "#" ? null : worksheetB.v;
                                                var C = worksheetC === undefined ? "" : worksheetC.v == "#" ? null : worksheetC.v;
                                                var D = worksheetD === undefined ? "" : worksheetD.v == "#" ? null : typeof worksheetD.v == "number" ? new Date(Math.round((worksheetD.v - 25569) * 86400 * 1000)).toISOString() : returnDate(worksheetD.v, 2);
                                                if (A == "" || D == "") {
                                                    pass = false;
                                                }
                                                excelData1[excelData1.length] = {
                                                    "productionOrderID": A,
                                                    "wo": B,
                                                    "remark": C,
                                                    "latestEnd": D,
                                                };
                                            }
                                        }
                                        if (!pass) {
                                            excelData1 = [];
                                            self.errorSave = "มีข้อมูลที่ผิดพลาดกรุณาแก้ไขให้ถูกต้อง";
                                            $('#modalErrorSave').modal('show');
                                            setTimeout(function () { $scope.$apply(); }, 10);
                                            document.getElementById("divLoading").style.display = "none";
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
                    document.getElementById("divLoading").style.display = "none";
                } catch (err) {
                    $('#modalInputExcelError').modal('show');
                    document.getElementById("divLoading").style.display = "none";
                }
            });

            $('#input2').on('click', '', function () {
                if (this.value != "") {
                    this.value = "";
                    $(this).next('.custom-file-label').html('กรุณาเลือกไฟล์');
                }
            });

            document.getElementById('input2').addEventListener('change', function (e) {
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
                                    if (worksheet['A6'].v.toUpperCase() != 'PRODUCTIONORDERID') {
                                        pass = false;
                                    }
                                    if (worksheet['B6'].v.toUpperCase() != 'WO') {
                                        pass = false;
                                    }
                                    if (worksheet['C6'].v.toUpperCase() != 'REMARK') {
                                        pass = false;
                                    }
                                    if (worksheet['D6'].v.toUpperCase() != 'LATESTEND') {
                                        pass = false;
                                    }
                                    if (pass) {
                                        for (var i = 7; i <= parseInt(maxNum); i++) {
                                            var worksheetA = worksheet['A' + i];
                                            var worksheetB = worksheet['B' + i];
                                            var worksheetC = worksheet['C' + i];
                                            var worksheetD = worksheet['D' + i];
                                            if (worksheetA !== undefined || worksheetB !== undefined || worksheetC !== undefined || worksheetD !== undefined) {
                                                var A = worksheetA === undefined ? "" : worksheetA.v;
                                                var B = worksheetB === undefined ? "" : worksheetB.v == "#" ? null : worksheetB.v;
                                                var C = worksheetC === undefined ? "" : worksheetC.v == "#" ? null : worksheetC.v;
                                                var D = worksheetD === undefined ? "" : worksheetD.v == "#" ? null : typeof worksheetD.v == "number" ? new Date(Math.round((worksheetD.v - 25569) * 86400 * 1000)).toISOString() : returnDate(worksheetD.v, 2);
                                                if (A == "" || D == "") {
                                                    pass = false;
                                                }
                                                excelData1[excelData1.length] = {
                                                    "pD_ProductionOrderUpdateFieldHeaderId": sendDataID,
                                                    "productionOrderID": A,
                                                    "wo": B,
                                                    "remark": C,
                                                    "latestEnd": D,
                                                };
                                            }
                                        }

                                        if (!pass) {
                                            var data1 = document.getElementsByName('nameInput3')
                                            data1[1].disabled = true
                                            excelData1 = [];
                                            self.errorSave = "มีข้อมูลที่ผิดพลาดกรุณาแก้ไขให้ถูกต้อง";
                                            $('#modalErrorSave').modal('show');
                                            document.getElementById("divLoading").style.display = "none";
                                        } else {
                                            var data1 = document.getElementsByName('nameInput3')
                                            if (excelData1.length != 0) {
                                                data1[1].disabled = false
                                            }
                                        }
                                        setTimeout(function () { $scope.$apply(); }, 10);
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
                    document.getElementById("divLoading").style.display = "none";
                } catch (err) {
                    $('#modalInputExcelError').modal('show');
                    document.getElementById("divLoading").style.display = "none";
                }
            });

            this.errorSave = '';
            this.dataShow = true;

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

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
                    url: linkAPI() + '/apiTLP/ProductionOrderUpdateField/Create_Doc_ProductionOrderUpdateField',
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
                    url: linkAPI() + '/apiTLP/ProductionOrderUpdateField/Import_Detail?Id=' + sendDataID,
                    data: data,
                }).then(function successCallback(response) {
                    self.getDataApi2();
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
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderUpdateField/Get_All_UpdateField'
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
                    self.dataTable1();
                    stopTime1 = setTimeout(function () {
                        self.getDataApi1();
                    }, ((5 * 60) * 1000));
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

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderUpdateField/Get_Detail_UpdateField?id=' + sendDataID
                }).then(function successCallback(response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
                    self.checkDataApi2();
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

            this.putDataApi1 = function () {
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderUpdateField/Doc_Cancel?id=' + sendDataID
                }).then(function successCallback(response) {
                    $('#modalCancel').modal('hide');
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

            this.putDataApi2 = function () {
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderUpdateField/Doc_WaitForUpdate?id=' + sendDataID
                }).then(function successCallback(response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
                    clearTimeout(stopTime2);
                    self.checkDataApi2();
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

            this.putDataApi3 = function () {
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderUpdateField/Doc_Stop?id=' + sendDataID
                }).then(function successCallback(response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
                    clearTimeout(stopTime2);
                    self.checkDataApi2();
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

            this.deleteDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderUpdateField/Import_Remove?Id=' + sendDataID,
                }).then(function successCallback(response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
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

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataApi1.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable1(dataApi1[i], i, 0);
                    col[1] = self.returnDataTable1(dataApi1[i], i, 1);
                    col[2] = dataApi1[i].documentName;
                    col[3] = returnDate(dataApi1[i].createDate, 4);
                    col[4] = returnDate(dataApi1[i].completeDate, 4);
                    col[5] = dataApi1[i].statusName;
                    col[6] = JSON.stringify(dataApi1[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.dataTable2 = function () {
                if (table2.data().length == 0) {
                    table2.clear().draw();
                    var dataTable2 = [];
                    for (var i = 0; i < dataApi2[0].detail.length; i++) {
                        var col = [];
                        col[0] = dataApi2[0].detail[i].productionOrderID;
                        col[1] = dataApi2[0].detail[i].wo;
                        col[2] = dataApi2[0].detail[i].remark;
                        col[3] = returnDate(dataApi2[0].detail[i].latestEnd, 0);
                        col[4] = dataApi2[0].detail[i].bef_ObjectID;
                        col[5] = dataApi2[0].detail[i].bef_WO;
                        col[6] = dataApi2[0].detail[i].bef_Remark;
                        col[7] = returnDate(dataApi2[0].detail[i].bef_LatestEnd, 4);
                        col[8] = returnDate(dataApi2[0].detail[i].changeDate, 4);
                        col[9] = self.returnDataTable2(dataApi2[0].detail[i].complete, i, 0);
                        col[10] = self.returnDataTable2(dataApi2[0].detail[i].errorStep, i, 1);
                        col[11] = dataApi2[0].detail[i].errorMessage
                        col[12] = JSON.stringify(dataApi2[0].detail[i]);
                        dataTable2[i] = col;
                    }
                    table2.rows.add(dataTable2).draw();
                } else {
                    var dataTable2 = [];
                    for (var i = 0; i < dataApi2[0].detail.length; i++) {
                        var col = [];
                        col[0] = dataApi2[0].detail[i].productionOrderID;
                        col[1] = dataApi2[0].detail[i].wo;
                        col[2] = dataApi2[0].detail[i].remark;
                        col[3] = returnDate(dataApi2[0].detail[i].latestEnd, 0);
                        col[4] = dataApi2[0].detail[i].bef_ObjectID;
                        col[5] = dataApi2[0].detail[i].bef_WO;
                        col[6] = dataApi2[0].detail[i].bef_Remark;
                        col[7] = returnDate(dataApi2[0].detail[i].bef_LatestEnd, 4);
                        col[8] = returnDate(dataApi2[0].detail[i].changeDate, 4);
                        col[9] = self.returnDataTable2(dataApi2[0].detail[i].complete, i, 0);
                        col[10] = self.returnDataTable2(dataApi2[0].detail[i].errorStep, i, 1);
                        col[11] = dataApi2[0].detail[i].errorMessage
                        col[12] = JSON.stringify(dataApi2[0].detail[i]);
                        $('#table2').dataTable().fnUpdate(col, i, undefined, false);
                    }
                }
            }

            this.clickNew = function () {
                var input = document.getElementsByName('nameInput1');
                input[0].value = "";
                $("#input1").next('.custom-file-label').html('กรุณาเลือกไฟล์');
                $('#modalNewData1').modal('show');
            }

            this.clickModalSave = function () {
                var input = document.getElementsByName('nameInput1');
                var mess = "";
                postData = {
                    "documentName": "",
                    "pD_ProductionOrderUpdateFieldDetails": []
                };

                if (input[0].value == "") {
                    mess = "กรุณากรอกชื่อ";
                }

                if (mess == "") {
                    postData.documentName = input[0].value;
                    postData.pD_ProductionOrderUpdateFieldDetails = excelData1
                    $('#modalSave1').modal('show');
                } else {
                    errorSave = mess;
                    $('#modalErrorSave').modal('show');
                }
            }

            this.clickSave = function () {
                $('#modalNewData1').modal('hide');
                $('#modalSave1').modal('hide');
                self.postDataApi1();
            }

            this.checkDataApi2 = function () {
                var input1 = document.getElementsByName('nameInput2');
                input1[0].value = dataApi2[0].documentName;
                input1[1].value = dataApi2[0].statusName;
                input1[2].value = returnDate(dataApi2[0].createDate, 4);
                input1[3].value = returnDate(dataApi2[0].completeDate, 4);
                input1[4].disabled = true;
                input1[5].disabled = true;
                input1[6].disabled = true;
                if (dataApi2[0].statusCode == 1 || dataApi2[0].statusCode == 4) {
                    input1[4].disabled = false;
                }
                if (dataApi2[0].statusCode == 2 || dataApi2[0].statusCode == 3) {
                    input1[5].disabled = false;
                }

                if (dataApi2[0].statusCode == 6) {
                    input1[6].disabled = false;
                }

                var run = _.where(dataApi2[0].detail, { complete: true });
                var width = run.length / dataApi2[0].detail.length * 100
                var input4 = document.getElementsByName('nameInput4');
                input4[0].style.width = width + '%';
                input4[1].innerHTML = returnNumber(width, 1) + '%';
                input4[2].innerHTML = '(' + run.length + '/' + dataApi2[0].detail.length + ')';
                self.dataTable2();
                if (dataApi2[0].statusCode == 2 || dataApi2[0].statusCode == 3) {
                    stopTime2 = setTimeout(function () {
                        self.getDataApi2();
                    }, (10 * 1000));
                }
            }

            this.clickBack = function () {
                document.getElementById("divLoading").style.display = "block";
                table2.clear().draw();
                clearTimeout(stopTime1);
                clearTimeout(stopTime2);
                self.getDataApi1();
                self.dataShow = true;
                setTimeout(function () { $scope.$apply(); }, 10);
            }

            this.clickImport = function () {
                if (excelData1.length != 0) {
                    self.postDataApi2();
                } else {
                    self.errorSave = 'กรุณาใส่ Excel';
                    $('#modalErrorSave').modal('show');
                }
            }

            this.clickCancel = function () {
                document.getElementById("divLoading").style.display = "block";
                clearTimeout(stopTime1);
                self.putDataApi1();
            }

            this.clickRemove = function () {
                if (table2.data().length != 0) {
                    $('#modalDelete2').modal('show');
                }
            }

            this.clickModalDelete2 = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalDelete2').modal('hide');
                self.deleteDataApi1();
            }

            this.clickWaitForUpdate = function () {
                document.getElementById("divLoading").style.display = "block";
                self.putDataApi2();
            }

            this.clickStop = function () {
                document.getElementById("divLoading").style.display = "block";
                self.putDataApi3();
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 12;
                var maxRow = 1;
                var dataHeader = [
                    [
                        'Production Order ID', 'WO', 'Remark', 'Latest End', 'Bef Object ID', 'Bef WO', 'Bef Remark', 'Bef Latest End', 'Change Date', 'Complete', 'Error Step', 'Error Message',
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
                    { wch: 19 },
                    { wch: 15 },
                    { wch: 50 },
                    { wch: 11 },
                    { wch: 50 },
                    { wch: 50 },
                    { wch: 50 },
                    { wch: 18 },
                    { wch: 18 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 50 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ProductionOrdersMaintain_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.statusCode == 1) {
                            r = '<button type="button" class="btn btn-warning py-0">Edit</button>';
                        } else {
                            r = '<button type="button" class="btn btn-success py-0">View</button>';
                        }
                        break;
                    case 1:
                        if (data.statusCode != 0 && data.statusCode != 3 && data.statusCode != 6) {
                            r = '<button type="button" class="btn btn-danger py-0">Cancel</button>';
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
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
                            r = '<i class="fa fa-circle-xmark text-danger" style="font-size: 20px;"></i>'
                        } else {
                            r = '<i class="fa-regular fa-circle" style="font-size: 20px;"></i>'
                        }
                        break;
                }
                return r;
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
                                { v: self.bodyExcelIf(_data[i][3], 3), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1, }, z: "dd/mm/yyyy" },
                                { v: self.bodyExcelIf(_data[i][4], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][5], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][6], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][7], 2), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1, }, z: "dd/mm/yyyy hh:mm:ss" },
                                { v: self.bodyExcelIf(_data[i][8], 2), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1, }, z: "dd/mm/yyyy hh:mm:ss" },
                                { v: self.bodyExcelIf(_data[i][9], 0), t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][10], 0), t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(_data[i][11], 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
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
                    case 2:
                        if (_data != "") {
                            var data1 = returnDate(_data, 5);
                            var data2 = new Date(data1)
                            data2 = data2.setSeconds(data2.getSeconds() - 4);
                            data = new Date(data2).toISOString();
                        }
                        break;//returnNumber(_data,2) if ? 0 : 
                    case 3:
                        if (_data != "") {
                            var data1 = returnDate(_data, 2);
                            var data2 = new Date(data1)
                            data2 = data2.setSeconds(data2.getSeconds() - 4);
                            data = new Date(data2).toISOString();
                        }
                        break;//returnNumber(_data,2) if ? 0 : 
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
                var data2 = JSON.parse(data1[6]);
                excelData1 = [];
                postData = {};
                sendDataID = data2.id;
                document.getElementById("divLoading").style.display = "block";
                self.dataShow = false;
                setTimeout(function () { $scope.$apply(); }, 10);
                clearTimeout(stopTime1);
                $("#input2").next('.custom-file-label').html('กรุณาเลือกไฟล์');
                self.getDataApi2();
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[6]);
                sendDataID = data2.id;
                $('#modalCancel').modal('show');
            });

            self.getDataApi1();
        }]);