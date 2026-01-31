//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var excelData1 = [];
            var user = "";

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.dataTagCancel = {
                id: [],
                user: null
            }

            this.viewerror = "";

            var login = document.getElementsByName("login");
            var inputexcel = document.getElementsByName("inputexcel");

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([2,3,4,5,6,7,8,11,12,13,14,15,16,17,18], i);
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
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary mt-1 mb-1',
                        "title": 'Input Tag Mcp',
                        "exportOptions": {
                            "columns": [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,18, 20]
                        }
                    },
                    {
                        'text': 'Refresh',
                        'className': 'btn btn-primary mt-1 mb-1',
                        'action': function (e, dt, node, config) {
                            if (user != "") {
                                document.getElementById("divLoading").style.display = "block";
                                self.dataTagCancel.id = [];
                                self.getDataApi2();
                            }
                        }
                    },
                    {
                        'text': 'Cancel All',
                        'className': 'btn btn-primary mt-1 mb-1',
                        'action': function (e, dt, node, config) {
                            if (self.dataTagCancel.id.length != 0) {
                                $scope.$apply();
                                $('#modalCancel').modal('show');
                            }
                        }
                    },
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
                    { data: 'po' },
                    { data: 'poItem' },
                    { data: 'doItem' },
                    { data: 'userInput' },
                    {
                        data: 'deliveryDate',
                        render: function (data) {
                            return moment(data).format("DD/MM/YYYY");
                        }
                    },
                    { data: 'deliveryTimeText' },
                    { data: 'statusName' },
                    {
                        data: null,
                        render: function (data, type, row) {
                            return self.returnDataTable1(row, 2);
                        }
                    },
                    { data: 'errorMessage', visible: false },


                ],
                createdRow: function (row, data, index) {
                    $('td:eq(7), td:eq(8)', row).css({
                        'text-align': 'left',
                        'padding-left': '4px'
                    });

                    $('td:eq(9), td:eq(10)', row).css({
                        'text-align': 'right',
                        'padding-right': '4px'
                    });

                    if (data.statusId == "3") {
                        $(row).addClass('rowYellow');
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
                                    if (worksheet['I1'].v.toUpperCase() != 'DELIVERYDATE') {
                                        pass = false;
                                    }
                                    if (worksheet['J1'].v.toUpperCase() != 'DELIVERYTIME') {
                                        pass = false;
                                    }
                                    if (worksheet['K1'].v.toUpperCase() != 'PO') {
                                        pass = false;
                                    }
                                    if (worksheet['L1'].v.toUpperCase() != 'POITEM') {
                                        pass = false;
                                    }
                                    if (worksheet['M1'].v.toUpperCase() != 'DOITEM') {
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
                                            var worksheetI = worksheet['I' + i];
                                            var worksheetJ = worksheet['J' + i];
                                            var worksheetK = worksheet['K' + i];
                                            var worksheetL = worksheet['L' + i];
                                            var worksheetM = worksheet['M' + i];
                                            if (worksheetA !== undefined ||
                                                worksheetB !== undefined ||
                                                worksheetC !== undefined ||
                                                worksheetD !== undefined ||
                                                worksheetE !== undefined ||
                                                worksheetF !== undefined ||
                                                worksheetG !== undefined ||
                                                worksheetH !== undefined ||
                                                worksheetI !== undefined ||
                                                worksheetJ !== undefined ||
                                                worksheetK !== undefined ||
                                                worksheetL !== undefined ||
                                                worksheetM !== undefined) {
                                                var A = worksheetA === undefined ? "" : worksheetA.v;
                                                var B = worksheetB === undefined ? "" : worksheetB.v;
                                                var C = worksheetC === undefined ? "" : worksheetC.v;
                                                var D = worksheetD === undefined ? "" : worksheetD.v;
                                                var E = worksheetE === undefined ? "" : worksheetE.v;
                                                var F = worksheetF === undefined ? "" : worksheetF.v;
                                                var G = worksheetG === undefined ? "" : worksheetG.v;
                                                var H = worksheetH === undefined ? "" : worksheetH.v;
                                                var I = worksheetI === undefined ? "" : worksheetI.v;
                                                var J = worksheetJ === undefined ? "" : worksheetJ.w;
                                                var K = worksheetK === undefined ? "" : worksheetK.v;
                                                var L = worksheetL === undefined ? "" : worksheetL.v;
                                                var M = worksheetM === undefined ? "" : worksheetM.v;
                                                excelData1[excelData1.length] = {
                                                    "productionOrderIDMCP": A,
                                                    "line": B,
                                                    "shopName": C,
                                                    "seq": D,
                                                    "productName": E,
                                                    "productDetail": F,
                                                    "labelQty": G,
                                                    "productionOrderIDTLP": H,
                                                    "deliveryDate": I,
                                                    "deliveryTime": J,
                                                    "po": K,
                                                    "poItem": L,
                                                    "doItem": M,
                                                    "user": user
                                                };
                                            }
                                        }
                                    } else {
                                        inputexcel[1].disabled = true;
                                        $('#modalInputExcelError').modal('show');
                                    }
                                } else {
                                    inputexcel[1].disabled = true;
                                    $('#modalInputExcelError').modal('show');
                                }
                            } catch (err) {
                                inputexcel[1].disabled = true;
                                $('#modalInputExcelError').modal('show');
                            }
                        });
                    };
                    fileReader.readAsBinaryString(selectedFile);
                    //-----
                    inputexcel[1].disabled = false;
                } catch (err) {
                    inputexcel[1].disabled = true;
                    $('#modalInputExcelError').modal('show');
                }
            });

            this.postDataApi1 = function () {
                var data = JSON.stringify(excelData1);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Post_InputTagMcp_ExcelTagMcp'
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

            this.postDataApi2 = function () {
                self.dataTagCancel.user = user;
                var data = JSON.stringify(self.dataTagCancel);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Post_InputTagMcp_Cancel'
                }).then(function successCallback(response) {
                    self.dataTagCancel.id = [];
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

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Get_PackingTagMCP_User?user=' + login[0].value
                }).then(function successCallback(response) {
                    for (var i = 0; i < login.length; i++) {
                        login[i].disabled = true;
                    }

                    for (var i = 0; i < inputexcel.length; i++) {
                        inputexcel[i].disabled = false;
                    }

                    user = login[0].value

                    self.getDataApi2();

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
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Get_InputTagMcp_ShowData'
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

            this.clickPostDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.postDataApi1();
            }

            this.keyPressUser = function (event) {
                if (event.which === 13) {
                    this.clickGetDataApi1();
                }
            };

            this.clickGetDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi1();
            }

            this.clickPostDataApi2 = function () {
                document.getElementById("divLoading").style.display = "block";
                $('#modalCancel').modal('hide');
                self.postDataApi2();
            }

            this.dataTable1 = function (data) {
                table1.clear();
                table1.rows.add(data);
                table1.draw();
            }

            this.returnDataTable1 = function (data, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<div style="display: flex;align-items: center;justify-content: center;"><input type="checkbox" name="nameInputTable1"></div>';
                        break;
                    case 1:
                        r = '<button class="btn btn-danger" style="padding:0px 5px">Cancel</button>';
                        break;
                    case 2:
                        if (data.errorMessage != null) {
                            r = '<button class="btn btn-primary" style="padding:0px 5px">View</button>';
                        }

                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) div input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();

                if (this.checked) {
                    if (self.dataTagCancel.id.indexOf(data.id) === -1) {
                        self.dataTagCancel.id.push(data.id);
                    }
                } else {
                    var idx = self.dataTagCancel.id.indexOf(data.id);
                    if (idx !== -1) {
                        self.dataTagCancel.id.splice(idx, 1);
                    }
                }
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.dataTagCancel.id = [];
                self.dataTagCancel.id.push(data.id)
                $('#modalCancel').modal('show');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(20) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                $scope.$apply(function () {
                    self.viewerror = data.errorMessage;
                });
                $('#modalViewError').modal('show');
            });

            $('#modalCancel').on('hidden.bs.modal', function () {
                self.dataTagCancel.id = [];
            });

            document.getElementById("divLoading").style.display = "none";
        }]);

