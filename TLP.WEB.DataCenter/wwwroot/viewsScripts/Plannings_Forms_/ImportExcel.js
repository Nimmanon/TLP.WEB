// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;

            var fullPack = 0;
            var remainPack = 0;
            var sumPack = 0;

            this.data = {
                "remark": "",
                "createBy": "3506",
                "createDate": "",
                "pN_CustomerPackingTag_Headers": []
            };

            this.warningMessage = [];

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            var dataListPackingTag = {
                "id": '',
                "customer": '',
                "prodYYYYMM": '',
                "prodOrderId": '',
                "saleOrderId": '',
                "custOrder": '',
                "custProductId": '',
                "custProductDetail": '',
                "sapProductId": '',
                "productType": '',
                "customerSeq": '',
                "line": '',
                "shop": '',
                "uniqueRemark": '',
                "dueDate": '',
                "lotQty": '',
                "requestQty": '',
                "unitPack": '',
                "createBy": "3506",
                "createDate": '',
                "sapProductDescription": '',
                "sapProductDetail": "",
            }

            var table1 = $("#table1").DataTable({
                "buttons": [
                    {
                        'text': 'Show Data',
                        'className': 'btn btn-primary ',
                        'attr': {
                            'id': 'btnShow'
                        },
                        'action': function (e, dt, node, config) {
                            self.getDataTable1();
                        }
                    },
                    {
                        'text': 'Check',
                        'className': 'btn btn-primary disabled',
                        'attr': {
                            'id': 'btnCheck'
                        },
                        'action': function (e, dt, node, config) {
                            self.clickCheck();
                        }
                    },
                    {
                        'text': 'Import',
                        'className': 'btn btn-primary disabled',
                        'attr': {
                            'id': 'btnImport'
                        },
                        'action': function (e, dt, node, config) {
                            self.clickImport();
                        }
                    },
                ],
                "columnDefs": [
                    { 'targets': [0], 'width': "2%", },
                    { 'targets': [1], 'width': "3%", },
                    { 'targets': [2], 'width': "4%", },
                    { 'targets': [3], 'width': "4%", },
                    { 'targets': [4], 'width': "5%", },
                    { 'targets': [5], 'width': "5%", },
                    { 'targets': [6], 'width': "4%", },
                    { 'targets': [7], 'width': "6%", },
                    { 'targets': [8], 'width': "7%", },
                    { 'targets': [9], 'width': "7%", },
                    { 'targets': [10], 'width': "9%", },
                    { 'targets': [11], 'width': "5%", },
                    { 'targets': [12], 'width': "5%", },
                    { 'targets': [13], 'width': "2%", },
                    { 'targets': [14], 'width': "2%", },
                    { 'targets': [15], 'width': "3%", },
                    { 'targets': [16], 'width': "3%", },
                    { 'targets': [17], 'width': "4%", },
                    { 'targets': [18], 'width': "5%", },
                    { 'targets': [19], 'width': "3%", },
                    { 'targets': [20], 'width': "3%", },
                    { 'targets': [21], 'width': "3%", },
                    { 'targets': [22], 'width': "5%", },
                ],
                "autoWidth": false,
                "pageLength": 25,
                "ordering": false,
                "dom": "<'row'<'mb-1 ml-2 mr-2 w-100'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            var input = document.getElementById('inputFile');

            input.addEventListener('change', function (e) {

                self.data.pN_CustomerPackingTag_Headers = [];
                document.getElementById('btnCheck').classList.add('disabled');
                document.getElementById('btnImport').classList.add('disabled');
                table1.clear().draw();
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
                        for (z in worksheet) {
                            if (y.toUpperCase() == 'SHEET1') {
                                if (!_.contains(['!ref', '!merges', 'A1', 'B1', 'C1', 'D1', 'E1', 'F1', 'G1', 'H1', 'I1', 'J1', 'K1', 'L1', 'M1', 'N1', 'O1', 'P1', 'Q1'], z)) {
                                    var n = z.substring(0, 1);
                                    var m = z.substring(1);
                                    if (c != m) {
                                        self.data.pN_CustomerPackingTag_Headers[self.data.pN_CustomerPackingTag_Headers.length] = dataListPackingTag;
                                        dataListPackingTag = {
                                            "id": '',
                                            "customer": '',
                                            "prodYYYYMM": '',
                                            "prodOrderId": '',
                                            "saleOrderId": '',
                                            "custOrder": '',
                                            "custProductId": '',
                                            "custProductDetail": '',
                                            "sapProductId": '',
                                            "productType": '',
                                            "customerSeq": '',
                                            "line": '',
                                            "shop": '',
                                            "uniqueRemark": '',
                                            "dueDate": '',
                                            "lotQty": '',
                                            "requestQty": '',
                                            "unitPack": '',
                                            "createBy": "3506",
                                            "createDate": '',
                                            "sapProductDescription": '',
                                            "sapProductDetail": "",
                                        }
                                        c = m;
                                    }
                                    switch (n) {
                                        case 'A': dataListPackingTag.customer = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                        case 'B': dataListPackingTag.prodYYYYMM = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                        case 'C': dataListPackingTag.prodOrderId = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                        case 'D': dataListPackingTag.saleOrderId = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                        case 'E': dataListPackingTag.custOrder = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                        case 'F': dataListPackingTag.custProductId = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                        case 'G': dataListPackingTag.sapProductId = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                        case 'H': dataListPackingTag.sapProductDescription = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                        case 'I': dataListPackingTag.productType = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                        case 'J': dataListPackingTag.customerSeq = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                        case 'K': dataListPackingTag.line = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                        case 'L': dataListPackingTag.shop = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                        case 'M': dataListPackingTag.uniqueRemark = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                        case 'N': dataListPackingTag.dueDate = worksheet[z].w != '' ? worksheet[z].w : ''; break;
                                        case 'O': dataListPackingTag.lotQty = worksheet[z].v != '' ? worksheet[z].v : 0; break;
                                        case 'P': dataListPackingTag.requestQty = worksheet[z].v != '' ? worksheet[z].v : 0; break;
                                        case 'Q': dataListPackingTag.unitPack = worksheet[z].v != '' ? worksheet[z].v : 0; break;
                                    }
                                    if (z == maxExcelT) {
                                        self.data.pN_CustomerPackingTag_Headers[self.data.pN_CustomerPackingTag_Headers.length] = dataListPackingTag;
                                    }
                                } else if (z == '!ref') {
                                    var n = worksheet[z].split(':');
                                    maxExcelT = n[1];
                                }
                            } else {
                                break;
                            }
                        }
                    });
                };
                fileReader.readAsBinaryString(selectedFile);

            });

            this.getDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < self.data.pN_CustomerPackingTag_Headers.length; i++) {
                    self.calculate(self.data.pN_CustomerPackingTag_Headers[i].requestQty, self.data.pN_CustomerPackingTag_Headers[i].unitPack);
                    var col = [];
                    col[0] = self.returnDataTable1(self.data.pN_CustomerPackingTag_Headers[i], i, 0);
                    col[1] = self.returnDataTable1(self.data.pN_CustomerPackingTag_Headers[i], i, 1);
                    col[2] = self.data.pN_CustomerPackingTag_Headers[i].customer;
                    col[3] = self.data.pN_CustomerPackingTag_Headers[i].prodYYYYMM;
                    col[4] = self.data.pN_CustomerPackingTag_Headers[i].prodOrderId;
                    col[5] = self.data.pN_CustomerPackingTag_Headers[i].saleOrderId;
                    col[6] = self.data.pN_CustomerPackingTag_Headers[i].custOrder;
                    col[7] = self.data.pN_CustomerPackingTag_Headers[i].custProductId;
                    col[8] = self.data.pN_CustomerPackingTag_Headers[i].custProductDetail;
                    col[9] = self.data.pN_CustomerPackingTag_Headers[i].sapProductId;
                    col[10] = self.data.pN_CustomerPackingTag_Headers[i].sapProductDescription;
                    col[11] = self.data.pN_CustomerPackingTag_Headers[i].productType;
                    col[12] = self.data.pN_CustomerPackingTag_Headers[i].customerSeq;
                    col[13] = self.data.pN_CustomerPackingTag_Headers[i].line;
                    col[14] = self.data.pN_CustomerPackingTag_Headers[i].shop;
                    col[15] = self.data.pN_CustomerPackingTag_Headers[i].uniqueRemark;
                    col[16] = self.returnDataTable1(self.data.pN_CustomerPackingTag_Headers[i], i, 16);
                    col[17] = self.returnDataTable1(self.data.pN_CustomerPackingTag_Headers[i], i, 17);
                    col[18] = self.returnDataTable1(self.data.pN_CustomerPackingTag_Headers[i], i, 18);
                    col[19] = self.returnDataTable1(fullPack, i, 19);
                    col[20] = self.returnDataTable1(remainPack, i, 20);
                    col[21] = self.returnDataTable1(sumPack, i, 21);
                    col[22] = self.returnDataTable1(self.data.pN_CustomerPackingTag_Headers[i], i, 22);//self.data.pN_CustomerPackingTag_Headers[i].dueDate;
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();

                if (self.data.pN_CustomerPackingTag_Headers.length != 0) {
                    document.getElementById('btnCheck').classList.remove('disabled');
                }

                document.getElementById("divLoading").style.display = "none";
            }

            this.clickCheck = function () {
                document.getElementById("divLoading").style.display = "block";
                var d = new Date();
                self.data.createDate = d.toISOString();
                if (self.data.remark == '') {
                    $('#modalNotRemark').modal('show');
                    document.getElementById("divLoading").style.display = "none";
                } else {
                    self.warningMessage = [];
                    for (var i = 0; i < self.data.pN_CustomerPackingTag_Headers.length; i++) {
                        self.getDataSap(i, self.data.pN_CustomerPackingTag_Headers[i].sapProductId, self.data.pN_CustomerPackingTag_Headers.length);
                    }
                }
            }

            this.getDataSap = function (n, m, l) {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductData/GetProductDataTop1_Detail/' + m,
                }).then(function (response) {
                    table1.rows(n).every(function (rowIdx, tableLoop, rowLoop) {
                        var data = this.data();
                        var d = new Date();
                        var fd = new Date(d.toDateString()).getTime();
                        var td = new Date(self.data.pN_CustomerPackingTag_Headers[n].dueDate).getTime();

                        data[1] = '<i class="fas fa-check-circle" style="color:green"</i>';
                        if (response.data.length != 0 || response.data == null) {
                            //if (td < fd) {
                            //    self.warningMessage[self.warningMessage.length] = "วันที่ของ " + m + " ไม่ถูกต้อง";
                            //    data[1] = '<i class="fas fa-exclamation-circle" style="color:red"></i>';
                            //}
                            if (response.data[0].productName != "") {
                                self.data.pN_CustomerPackingTag_Headers[n].sapProductDescription = response.data[0].productName
                            } else {
                                self.warningMessage[self.warningMessage.length] = "หา Product Name ของ " + m + " ไม่เจอ";
                                data[1] = '<i class="fas fa-exclamation-circle" style="color:red"></i>';
                            }
                            if (response.data[0].productDetail != "") {
                                self.data.pN_CustomerPackingTag_Headers[n].sapProductDetail = response.data[0].productDetail;
                            } else {
                                self.warningMessage[self.warningMessage.length] = "หา Product Detail ของ " + m + " ไม่เจอ";
                                data[1] = '<i class="fas fa-exclamation-circle" style="color:red"></i>';
                            }

                            if (self.data.pN_CustomerPackingTag_Headers[n].saleOrderId == "") {
                                self.warningMessage[self.warningMessage.length] = "Sale Order ID ของ " + m + " เป็น NULL";
                                data[1] = '<i class="fas fa-exclamation-circle" style="color:red"></i>';
                            }

                            //if (parseInt(self.data.pN_CustomerPackingTag_Headers[n].lotQty) <= 0 && parseInt(self.data.pN_CustomerPackingTag_Headers[n].lotQty) > parseInt(self.data.pN_CustomerPackingTag_Headers[n].requestQty)) {
                            //    self.warningMessage[self.warningMessage.length] = "จำนวน Lot Qty ของ " + m + " ต้องมากกว่า 0 และมากกว่า  Request Qty";
                            //    data[1] = '<i class="fas fa-exclamation-circle" style="color:red"></i>';
                            //}
                            //if (parseInt(self.data.pN_CustomerPackingTag_Headers[n].requestQty) <= 0 && parseInt(self.data.pN_CustomerPackingTag_Headers[n].requestQty) > parseInt(self.data.pN_CustomerPackingTag_Headers[n].lotQty)) {
                            //    self.warningMessage[self.warningMessage.length] = "จำนวน Request Qty ของ " + m + " ต้องมากกว่า 0 และน้องกว่า Lot Qty";
                            //    data[1] = '<i class="fas fa-exclamation-circle" style="color:red"></i>';
                            //}
                            //if (parseInt(self.data.pN_CustomerPackingTag_Headers[n].unitPack) <= 0) {
                            //    self.warningMessage[self.warningMessage.length] = "จำนวน Unit Pack ของ " + m + " ต้องมากกว่า 0";
                            //    data[1] = '<i class="fas fa-exclamation-circle" style="color:red"></i>';
                            //}
                        }
                        if ((n + 1) == l) {
                            document.getElementById("divLoading").style.display = "none";
                            if (self.warningMessage.length == 0) {
                                document.getElementById('btnImport').classList.remove('disabled');
                            } else {
                                $('#modalWarningMessage').modal('show');
                            }
                        }
                        data[10] = response.data[0].productName;
                        this.data(data);
                    });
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

            this.clickImport = function () {
                var d = new Date();
                for (var i = 0; i < self.data.pN_CustomerPackingTag_Headers.length; i++) {
                    delete self.data.pN_CustomerPackingTag_Headers[i].id;
                    self.data.pN_CustomerPackingTag_Headers[i].createDate = returnDate(d, 6);
                }
                var data = JSON.stringify(self.data);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/CustomerPackingTagHeader/'
                }).then(function (response) {
                    location.reload();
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
                    return;
                });
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = index + 1;
                        self.data.pN_CustomerPackingTag_Headers[index].id = r;
                        break;
                    case 1:
                        r = '<i class="fas fa-exclamation-triangle" style="color:#f5ed00"></i>';
                        break;
                    case 16:
                        if (data.lotQty != "") {
                            r = returnNumber(data.lotQty, 7);
                        } else {
                            r = 0;
                        }
                        break;
                    case 17:
                        if (data.requestQty != "") {
                            r = returnNumber(data.requestQty, 7);
                        } else {
                            r = 0;
                        }
                        break;
                    case 18:
                        r = '<input type="text" class="form-control text-right p-0" id="t' + index + '" value="' + data.unitPack + '" onkeypress="return event.charCode >= 48 && event.charCode <= 57" onClick="this.select()">';
                        break;

                    case 19:
                        if (fullPack != "") {
                            r = returnNumber(fullPack, 7);
                        } else {
                            r = 0;
                        }
                        break;
                    case 20:
                        if (remainPack != "") {
                            r = returnNumber(remainPack, 7);
                        } else {
                            r = 0;
                        }
                        break;
                    case 21:
                        if (sumPack != "") {
                            r = returnNumber(sumPack, 7);
                        } else {
                            r = 0;
                        }
                        break;
                    case 22:
                        r = '<input type="date" class="form-control p-0" id="d' + index + '" value="' + data.dueDate + '" onkeydown="return false;">';
                        break;
                }
                return r;
            }

            this.calculate = function (n, m) {
                m = parseInt(m);
                fullPack = 0;
                remainPack = 0;
                sumPack = 0;
                var n1 = 0;
                if (n != "") {
                    n1 = parseInt(n);
                } else {
                    n1 = 0;
                }

                if (m > 0) {
                    var remain, full;
                    if (n1 <= m) {
                        remain = 0;
                        full = 1;
                    }
                    else {
                        remain = n1;
                        full = 0;
                        while (remain >= m) {
                            remain = remain - m;
                            full++;
                        }
                    }
                    fullPack = full;
                    remainPack = remain;
                    sumPack = full + (remain > 0 ? 1 : 0);
                }
            }

            $('#table1 tbody').on('keyup', 'tr td:nth-of-type(19) input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.data.pN_CustomerPackingTag_Headers[index].unitPack = document.getElementById('t' + index).value;
            });

            $('#table1 tbody').on('keyup', 'tr td:nth-of-type(23) input', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.data.pN_CustomerPackingTag_Headers[index].dueDate = document.getElementById('t' + index).dueDate;
            });

            document.getElementById("divLoading").style.display = "none";
        }]);

