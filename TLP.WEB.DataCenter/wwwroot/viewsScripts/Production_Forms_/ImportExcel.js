//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;

            var user = "";
            var jsondata = {};
            var excellist = [];
            var detailid = "";
            var detailcancel = "";

            this.showTable = true;
            this.modalDetailError = "";
            this.modalHeaderError = "";
            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            var login = document.getElementsByName("login");
            var textinput = document.getElementsByName("textinput");

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([2, 3, 7], i);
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
                buttons: [
                    {
                        'text': 'New',
                        'className': 'btn btn-primary mt-1 mb-1',
                        enabled: false,
                        'action': function (e, dt, node, config) {
                            $('#modalNewData').modal('show');
                            textinput[0].value = "";
                            $('#inputFile').value = "";
                            $($('#inputFile')).next('.custom-file-label').html('Choose file');
                        }
                    }
                ],
                columns: [
                    {
                        data: null,
                        render: function (data, type, row) {
                            return self.returnDataTable1(row, 0);
                        }
                    },
                    {
                        data: null,
                        render: function (data, type, row) {
                            return self.returnDataTable1(row, 1);
                        }
                    },
                    { data: 'fileName' },
                    { data: 'statusName' },
                    { data: 'listAll' },
                    { data: 'listError' },
                    {
                        data: null,
                        render: function (data, type, row) {
                            return data.listPrintWait + " / " + data.listPrintFinish + " / " + data.listPrintCancel
                        }
                    },
                    { data: 'create_ByUser' },
                    {
                        data: 'create_ByDate',
                        render: function (data) {
                            return moment(data).format("DD/MM/YYYY HH:mm:ss");
                        }
                    }
                ],
                createdRow: function (row, data, index) {
                    if (data.status == 2) {
                        $(row).addClass('rowRed');
                    }
                },
                ordering: false,
                orderCellsTop: true,
                pageLength: 25,
                autoWidth: false,
                dom: "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            $('#table2 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([1,2,3,4,5,6,7,10,,11,12,14], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" />');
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

            var table2 = $("#table2").DataTable({
                buttons: [
                    {
                        text: 'กลับ',
                        className: 'btn btn-primary mt-1 mb-1',
                        'action': function (e, dt, node, config) {
                            $scope.$apply(function () {
                                self.showTable = true;
                            });

                        }
                    },
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary mt-1 mb-1',
                        "title": 'Import Excel',
                        "exportOptions": {
                            "columns": [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]
                        }
                    },
                ],
                columns: [
                    {
                        data: null,
                        render: function (data, type, row) {
                            return self.returnDataTable2(row, 0);
                        }
                    },
                    { data: 'productionOrderIDMCP' },
                    { data: 'line' },
                    { data: 'shopName' },
                    { data: 'seq' },
                    { data: 'productID' },
                    { data: 'productName' },
                    { data: 'productDetail' },
                    { data: 'labelQty' },
                    { data: 'stdPack' },
                    { data: 'productionOrderIDTLP' },
                    { data: 'statusName' },
                    { data: 'create_ByUser' },
                    {
                        data: 'create_ByDate',
                        render: function (data) {
                            return moment(data).format("DD/MM/YYYY HH:mm:ss");
                        }
                    },
                    { data: 'update_ByUser' },
                    {
                        data: 'update_ByDate',
                        render: function (data) {
                            return moment(data).format("DD/MM/YYYY HH:mm:ss");
                        }
                    },
                    { data: 'errorMessage' },
                ],
                createdRow: function (row, data, index) {
                    if (data.status == 1) {
                        $(row).addClass('rowRed');
                    }
                },
                ordering: false,
                orderCellsTop: true,
                pageLength: 25,
                autoWidth: false,
                dom: "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            bsCustomFileInput.init();

            $('#inputFile').on('click', '', function () {
                if (this.value == "") {
                    this.value = "";
                    $(this).next('.custom-file-label').html('Choose file');
                }
            });

            document.getElementById('inputFile').addEventListener('change', function (e) {
                try {
                    excellist.length = 0;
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
                                    if (worksheet['A1'].v.toUpperCase() != 'PRODUCTIONORDERIDMCP') {
                                        pass = false;
                                    }
                                    if (worksheet['B1'].v.toUpperCase() != 'LINE') {
                                        pass = false;
                                    }
                                    if (worksheet['C1'].v.toUpperCase() != 'SHOP') {
                                        pass = false;
                                    }
                                    if (worksheet['D1'].v.toUpperCase() != 'SEQ') {
                                        pass = false;
                                    }
                                    if (worksheet['E1'].v.toUpperCase() != 'MATERIALCODE') {
                                        pass = false;
                                    }
                                    if (worksheet['F1'].v.toUpperCase() != 'MATERIALDESCRIPTION') {
                                        pass = false;
                                    }
                                    if (worksheet['G1'].v.toUpperCase() != 'LABELQTY') {
                                        pass = false;
                                    }
                                    if (worksheet['H1'].v.toUpperCase() != 'PRODUCTIONORDERIDTLP') {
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
                                            if (worksheetA !== undefined ||
                                                worksheetB !== undefined ||
                                                worksheetC !== undefined ||
                                                worksheetD !== undefined ||
                                                worksheetE !== undefined ||
                                                worksheetF !== undefined ||
                                                worksheetG !== undefined ||
                                                worksheetH !== undefined) {
                                                var A = worksheetA === undefined ? "" : worksheetA.v;
                                                var B = worksheetB === undefined ? "" : worksheetB.v;
                                                var C = worksheetC === undefined ? "" : worksheetC.v;
                                                var D = worksheetD === undefined ? "" : worksheetD.v;
                                                var E = worksheetE === undefined ? "" : worksheetE.v;
                                                var F = worksheetF === undefined ? "" : worksheetF.v;
                                                var G = worksheetG === undefined ? "" : worksheetG.v;
                                                var H = worksheetH === undefined ? "" : worksheetH.v;
                                                excellist.push({
                                                    "productionOrderIDMCP": A,
                                                    "line": B,
                                                    "shopName": C,
                                                    "seq": D,
                                                    "productName": E,
                                                    "productDetail": F,
                                                    "labelQty": G,
                                                    "productionOrderIDTLP": H
                                                });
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
                    //-----
                } catch (err) {
                    $('#modalInputExcelError').modal('show');
                }
            });

            this.getDataApi1 = function () {
                var sd = document.getElementById('inputFDate').value.toString().replace('/', '%2F');
                var ed = document.getElementById('inputTDate').value.toString().replace('/', '%2F');
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PDPackingTagMCP/Get_ImportExcel_DataHeader?startDate=' + sd + '&endDate=' + ed
                }).then(function successCallback(response) {
                    self.dataTable1(response.data);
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

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PDPackingTagMCP/Get_RePackingTagMCP_User?user=' + login[0].value
                }).then(function successCallback(response) {
                    for (var i = 0; i < login.length; i++) {
                        login[i].disabled = true;
                    }
                    user = login[0].value
                    table1.button(0).enable();
                    table1.rows().invalidate().draw(false);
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

            this.getDataApi3 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PDPackingTagMCP/Get_ImportExcel_ViewDetail?headerId=' + detailid
                }).then(function successCallback(response) {
                    self.dataTable2(response.data);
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

            this.postDataApi1 = function () {
                var data = JSON.stringify(jsondata);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PDPackingTagMCP/Post_ImportExcel_ExcelTagMcp',
                    data: data,
                }).then(function successCallback(response) {
                    return self.getDataApi1();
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

            this.postDataApi2 = function () {
                var data = JSON.stringify({ id: detailcancel, user: user })
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/PDPackingTagMCP/Post_ImportExcel_HeaderCancel',
                }).then(function successCallback(response) {
                    detailcancel = "";
                    return self.getDataApi1();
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

            this.postDataApi3 = function () {
                var data = JSON.stringify({ id: detailcancel, user: user })
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/PDPackingTagMCP/Post_ImportExcel_DetailCancel',
                }).then(function successCallback(response) {
                    detailcancel = "";

                    if (response.data != null) {
                        $('#modalDetailCancelError').modal('show');
                        self.modalDetailError = response.data
                    }

                    return self.getDataApi3();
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

            this.clickGetDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi1();
            }

            this.keyPressUser = function (event) {
                if (event.which === 13) {
                    self.clickGetDataApi2();
                }
            };

            this.clickGetDataApi2 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi2();
            }

            this.clickModalSave = function () {
                if (textinput[0].value != "" || excellist.length != 0) {

                    document.getElementById("divLoading").style.display = "block";

                    jsondata = {
                        fileName: textinput[0].value,
                        user: user,
                        lists: excellist
                    }

                    $('#modalNewData').modal('hide');

                    self.postDataApi1();

                } else {
                    $('#modalInputError').modal('show');
                }
            }

            this.clickModalHeaderCancel = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalHeaderCancel').modal('hide');
                self.postDataApi2();
            }

            this.clickModalDetailCancel = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalDetailCancel').modal('hide');
                self.postDataApi3();
            }

            this.dataTable1 = function (data) {
                table1.clear();
                table1.rows.add(data);
                table1.draw();
            }

            this.dataTable2 = function (data) {
                table2.clear();
                table2.rows.add(data);
                table2.draw();
            }

            this.returnDataTable1 = function (data, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (user != "") {
                            if (![1].includes(data.status)) {
                                r = '<button class="btn btn-primary" style="padding:0px 5px">View</button>';
                            }
                        }
                        break;
                    case 1:
                        if (user != "") {
                            if (![0, 1].includes(data.status) && data.listAll != (data.listPrintFinish + data.listPrintCancel)) {
                                r = '<button class="btn btn-danger" style="padding:0px 5px">ยกเลิก</button>';
                            }
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (![0, 3].includes(data.status)) {
                            r = '<button class="btn btn-danger" style="padding:0px 5px">ยกเลิก</button>';
                        }
                        break;
                }
                return r;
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

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();

                document.getElementById("divLoading").style.display = "block";
                detailid = data.id

                $scope.$apply(function () {
                    self.showTable = false;
                });

                self.getDataApi3();

                //deleteDataID = data[17]

                //$('#modalDelete').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();

                detailcancel = data.id

                $('#modalHeaderCancel').modal('show');

            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();

                detailcancel = data.id

                $('#modalDetailCancel').modal('show');
            });

            self.getDataApi1();
        }]);