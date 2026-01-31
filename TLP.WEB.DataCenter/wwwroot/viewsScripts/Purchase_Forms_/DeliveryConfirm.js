// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;
            var mmyyyyList = [];
            var mmyyyy = null;
            var dataAll1 = [];
            var dataAll2 = [];
            var dataKeyDown = 0;

            var dataWork1 = {
                inputValue: 0,
                key: true,
                tableIndex: 0,
                confirmDate: "",
                purchaseOrderID: "",
                purchaseOrderLineItem: "",
                confirmQty: "",
                confirmTime: "",
                remark: "",
                empID: "",
            };

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2, 3, 4, 5, 6, 7, 8], i);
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
                "columnDefs": [
                    //{ 'targets': [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43], 'orderable': false, },
                    { 'targets': [0], 'width': "68", },
                    { 'targets': [1], 'width': "86", },
                    { 'targets': [2], 'width': "48", },
                    { 'targets': [3], 'width': "400", },//75
                    { 'targets': [4], 'width': "120", },//88
                    { 'targets': [5], 'width': "69", },
                    { 'targets': [6], 'width': "200", },//92
                    { 'targets': [7], 'width': "84", "type": "date-uk" },
                    { 'targets': [8], 'width': "84", "type": "date-uk" },
                    { 'targets': [9], 'width': "55", },
                    { 'targets': [10], 'width': "55", },
                    { 'targets': [11], 'width': "55", },
                    { 'targets': [12], 'width': "55", },
                    { 'targets': [13], 'width': "80", },
                    { 'targets': [14], 'width': "80", },
                    { 'targets': [15], 'width': "80", },
                    { 'targets': [16], 'width': "80", },
                    { 'targets': [17], 'width': "80", },
                    { 'targets': [18], 'width': "80", },
                    { 'targets': [19], 'width': "80", },
                    { 'targets': [20], 'width': "80", },
                    { 'targets': [21], 'width': "80", },
                    { 'targets': [22], 'width': "80", },
                    { 'targets': [23], 'width': "80", },
                    { 'targets': [24], 'width': "80", },
                    { 'targets': [25], 'width': "80", },
                    { 'targets': [26], 'width': "80", },
                    { 'targets': [27], 'width': "80", },
                    { 'targets': [28], 'width': "80", },
                    { 'targets': [29], 'width': "80", },
                    { 'targets': [30], 'width': "80", },
                    { 'targets': [31], 'width': "80", },
                    { 'targets': [32], 'width': "80", },
                    { 'targets': [33], 'width': "80", },
                    { 'targets': [34], 'width': "80", },
                    { 'targets': [35], 'width': "80", },
                    { 'targets': [36], 'width': "80", },
                    { 'targets': [37], 'width': "80", },
                    { 'targets': [38], 'width': "80", },
                    { 'targets': [39], 'width': "80", },
                    { 'targets': [40], 'width': "80", },
                    { 'targets': [41], 'width': "80", },
                    { 'targets': [42], 'width': "80", },
                    { 'targets': [43], 'width': "80", },
                    { 'targets': [44], 'width': "55", },
                    { 'targets': [45], 'width': "55", },
                    { 'targets': [46], 'width': "55", },
                    { 'targets': [47], "visible": false },
                    { 'targets': [48], "visible": false },
                ],
                "fixedColumns": {
                    "left": 5,
                    "right": 3
                },
                "buttons": [
                    {
                        text: 'Excel All',
                        className: 'btn btn-primary mt-1 mr-1 mb-1',
                        action: function (e, dt, node, config) {
                            self.newExcel1();
                        }
                    }, {
                        text: 'Excel Detail',
                        className: 'btn btn-primary mt-1 mr-1 mb-1',
                        action: function (e, dt, node, config) {
                            self.newExcel2();
                        }
                    }

                ],
                "createdRow": function (row, data, index) {
                    $('td', row).eq(11).css("left", "752.32px");
                    $('td', row).eq(11).css("position", "sticky");
                    $('td', row).eq(12).css("left", "825.35px");
                    $('td', row).eq(12).css("position", "sticky");
                },
                //"order": [[1, "asc"]],
                "ordering": false,
                "orderCellsTop": true,
                "scrollX": true,
                "scrollCollapse": true,
                "pageLength": 25,
                //"autoWidth": true,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            jQuery.extend(jQuery.fn.dataTableExt.oSort, {
                "date-uk-pre": function (a) {
                    var ukDatea = a.split("/");
                    return (ukDatea[2] + ukDatea[1] + ukDatea[0]) * 1;
                },

                "date-uk-asc": function (a, b) {
                    return a < b ? -1 : a > b ? 1 : 0;
                },

                "date-uk-desc": function (a, b) {
                    return a < b ? 1 : a > b ? -1 : 0;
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

            this.getMMYYYY = function () {
                mmyyyyList = document.getElementById('inputFDate').value.split('/');
                mmyyyy = mmyyyyList[0] + '-' + mmyyyyList[1];
            }

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PurchaseOrderConfirmView/SupplierForPoRemain/',
                }).then(function successCallback(response) {
                    dataAll1 = [];
                    dataAll1 = response.data;
                    self.select1();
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

            this.select1 = function () {
                var optionSupplier = $('#selectSupplier').select2({ 'width': '400px' });//234
                var d = [];
                d[d.length] = {
                    'val': '',
                    'text': '----- กรุณาเลือก Supplier -----'
                }
                for (var i = 0; i < dataAll1.length; i++) {
                    d[d.length] = {
                        'val': dataAll1[i].supplierID,
                        'text': dataAll1[i].supplierID + ' - ' + dataAll1[i].supplierName,
                    }
                }

                var i = 0;
                $.each(d, function () {
                    optionSupplier.append($("<option />").val(d[i].val).text(d[i].text));
                    i++;
                });
            }

            this.clickGetDataApi2 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getMMYYYY();
                self.getDataApi2();
            }

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PurchaseOrderConfirmView/PoRemainMonth/' + mmyyyy + '/' + $('#selectSupplier').val(),
                }).then(function successCallback(response) {
                    dataAll2 = [];
                    dataAll2 = response.data;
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
                for (var i = 0; i < dataAll2.purchaseorder.length; i++) {
                    var col = [];
                    col[0] = dataAll2.purchaseorder[i].shotName;
                    col[1] = dataAll2.purchaseorder[i].purchaseOrderID;
                    col[2] = dataAll2.purchaseorder[i].purchaseOrderItem;
                    col[3] = '<span class="spanDisplay" title="' + dataAll2.purchaseorder[i].productName + '"><p class="pSpace">' + dataAll2.purchaseorder[i].productName + '</p></span>';
                    col[4] = '<span class="spanDisplay" title="' + dataAll2.purchaseorder[i].categoryName + '"><p class="pSpace">' + dataAll2.purchaseorder[i].categoryName + '</p></span>';
                    col[5] = dataAll2.purchaseorder[i].supplierID;
                    col[6] = '<span class="spanDisplay" title="' + dataAll2.purchaseorder[i].supplierName + '"><p class="pSpace">' + dataAll2.purchaseorder[i].supplierName + '</p></span>';
                    col[7] = returnDate(dataAll2.purchaseorder[i].purchaseOrderCreationDate, 10);
                    col[8] = returnDate(dataAll2.purchaseorder[i].purchaseOrderDueDate, 0);
                    col[9] = self.returnDataTable1(dataAll2.purchaseorder[i].ordered, i, 'num');
                    col[10] = self.returnDataTable1(dataAll2.purchaseorder[i].delivred, i, 'num');
                    col[11] = self.returnDataTable1(dataAll2.purchaseorder[i].remain, i, 'num');
                    col[12] = self.returnDataTable1(dataAll2.purchaseorder[i].beforeMonthRemain, i, 'num');
                    col[13] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 1);
                    col[14] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 2);
                    col[15] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 3);
                    col[16] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 4);
                    col[17] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 5);
                    col[18] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 6);
                    col[19] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 7);
                    col[20] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 8);
                    col[21] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 9);
                    col[22] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 10);
                    col[23] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 11);
                    col[24] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 12);
                    col[25] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 13);
                    col[26] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 14);
                    col[27] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 15);
                    col[28] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 16);
                    col[29] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 17);
                    col[30] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 18);
                    col[31] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 19);
                    col[32] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 20);
                    col[33] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 21);
                    col[34] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 22);
                    col[35] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 23);
                    col[36] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 24);
                    col[37] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 25);
                    col[38] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 26);
                    col[39] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 27);
                    col[40] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 28);
                    col[41] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 29);
                    col[42] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 30);
                    col[43] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 31);
                    col[44] = self.returnDataTable1(dataAll2.purchaseorder[i].nextMonthRemain, i, 'num');
                    col[45] = self.returnDataTable1(dataAll2.purchaseorder[i], i, 'balance');
                    col[46] = self.returnDataTable1(dataAll2.purchaseorder[i].tba, i, 'num');
                    col[47] = JSON.stringify(dataAll2.purchaseorder[i].confirm);
                    col[48] = [dataAll2.purchaseorder[i].productName, dataAll2.purchaseorder[i].categoryName, dataAll2.purchaseorder[i].supplierName];
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.postDataApi1 = function () {
                var r = '';
                r = "ConfirmDate=" + dataWork1.confirmDate.toString().replace('/', '%2F').replace('/', '%2F').replace('/', '%2F');
                r += "&PurchaseOrderID=" + dataWork1.purchaseOrderID;
                r += "&PurchaseOrderLineItem=" + dataWork1.purchaseOrderLineItem;
                dataWork1.confirmQty == "" ? r += "&ConfirmQty=0" : r += "&ConfirmQty=" + dataWork1.confirmQty;
                r += "&EmpID=" + dataWork1.empID;

                var d4 = returnDate(dataWork1.confirmDate, 2)
                var d5 = returnNumber(dataWork1.confirmQty, 7)
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PurchaseOrderConfirm/InputConfirm?' + r,
                }).then(function successCallback(response) {
                    var d1 = document.getElementsByName('total');
                    var d2 = d1[dataWork1.tableIndex].id.split('-');
                    var d3 = _.indexOf(_.pluck(dataAll2.purchaseorder[d2[0]].confirm, 'confirmDate'), d4);
                    if (d3 >= 0) {
                        dataAll2.purchaseorder[d2[0]].confirm[d3].confirmDate = d4;
                        dataAll2.purchaseorder[d2[0]].confirm[d3].qty = d5;
                    } else {
                        dataAll2.purchaseorder[d2[0]].confirm[dataAll2.purchaseorder[d2[0]].confirm.length] = {
                            "confirmDate": d4,
                            "qty": d5,
                            "remark": "",
                            "time": "00:00:00",
                        }
                    }
                    table1.cell({ row: parseInt(d2[0]), column: 47 }).data(JSON.stringify(dataAll2.purchaseorder[d2[0]].confirm));
                    toastr.success(response.data);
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
                var r = '';
                r = "ConfirmDate=" + dataWork1.confirmDate.toString().replace('/', '%2F').replace('/', '%2F').replace('/', '%2F');
                r += "&PurchaseOrderID=" + dataWork1.purchaseOrderID;
                r += "&PurchaseOrderLineItem=" + dataWork1.purchaseOrderLineItem;
                r += "&ConfirmTime=" + dataWork1.confirmTime.toString().replace(':', '%3A').replace(':', '%3A').replace(':', '%3A');
                r += "&Remark=" + dataWork1.remark;
                r += "&EmpID=" + dataWork1.empID;
                var d4 = returnDate(dataWork1.confirmDate, 2);
                var d5 = dataWork1.confirmTime.toString();
                var d6 = dataWork1.remark;
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PurchaseOrderConfirm/EditConfirm?' + r,
                }).then(function successCallback(response) {
                    var d1 = document.getElementsByName('total');
                    var d2 = d1[dataWork1.tableIndex].id.split('-');
                    var d3 = _.indexOf(_.pluck(dataAll2.purchaseorder[d2[0]].confirm, 'confirmDate'), d4);
                    dataAll2.purchaseorder[d2[0]].confirm[d3].remark = d6;
                    dataAll2.purchaseorder[d2[0]].confirm[d3].time = d5;
                    table1.cell({ row: parseInt(d2[0]), column: 47 }).data(JSON.stringify(dataAll2.purchaseorder[d2[0]].confirm));
                    toastr.success(response.data);
                    d1[dataWork1.tableIndex].select();
                    $('#modalTimeMess').modal('hide');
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

            this.newExcel1 = function () {
                var ws_name = "SheetJS";

                var wb = new Workbook();
                var ws = self.sheet_from_array_of_arrays1();

                wb.SheetNames.push(ws_name);
                wb.Sheets[ws_name] = ws;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', bookSST: true, type: 'binary' });

                saveAs(new Blob([self.s2ab(wbout)], { type: "application/octet-stream" }), "ExcelAll.xlsx")

            }

            this.sheet_from_array_of_arrays1 = function (data) {
                var ws = {};
                var range = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } };
                var merge = [
                    { s: { r: 0, c: 0 }, e: { r: 1, c: 0 } },
                    { s: { r: 0, c: 1 }, e: { r: 1, c: 1 } },
                    { s: { r: 0, c: 2 }, e: { r: 1, c: 2 } },
                    { s: { r: 0, c: 3 }, e: { r: 1, c: 3 } },
                    { s: { r: 0, c: 4 }, e: { r: 1, c: 4 } },
                    { s: { r: 0, c: 5 }, e: { r: 1, c: 5 } },
                    { s: { r: 0, c: 6 }, e: { r: 1, c: 6 } },
                    { s: { r: 0, c: 7 }, e: { r: 1, c: 7 } },
                    { s: { r: 0, c: 8 }, e: { r: 1, c: 8 } },
                    { s: { r: 0, c: 9 }, e: { r: 1, c: 9 } },
                    { s: { r: 0, c: 10 }, e: { r: 1, c: 10 } },
                    { s: { r: 0, c: 11 }, e: { r: 1, c: 11 } },
                    { s: { r: 0, c: 12 }, e: { r: 1, c: 12 } },
                    { s: { r: 0, c: 13 }, e: { r: 0, c: 43 } },
                    { s: { r: 0, c: 44 }, e: { r: 1, c: 44 } },
                    { s: { r: 0, c: 45 }, e: { r: 1, c: 45 } },
                    { s: { r: 0, c: 46 }, e: { r: 1, c: 46 } },
                ];
                ws["!merges"] = merge;
                var wscols = [
                    { wch: 10 },
                    { wch: 8 },
                    { wch: 7 },
                    { wch: 30 },
                    { wch: 20 },
                    { wch: 10 },
                    { wch: 30 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 },
                    { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 },
                    { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 10 },
                ];
                ws['!cols'] = wscols;

                var data = [
                    ["Shot Name", "PO ID", "PO Line", "Name", "Category", "Supplier ID", "Supplier Name", "Creation Date", "Due Date", "Ordered", "Delivred", "Remain", "Before", document.getElementById('inputFDate').value, "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "Next", "Balance", "TBA",],
                    ["", "", "", "", "", "", "", "", "", "", "", "", "", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "", "", "",]
                ];
                for (var r = 0; r < data.length; r++) {
                    for (var c = 0; c < 47; c++) {
                        var cell = self.loopNewExcel(data[r][c], "head", null);
                        var cell_ref = XLSX.utils.encode_cell({ r: r, c: c });
                        range.s.r = 0;
                        range.s.c = 0;
                        range.e.r = r;
                        range.e.c = c;
                        ws[cell_ref] = cell;
                    }
                }

                var data1 = table1.rows({ search: 'applied' }).data()
                for (var r = 0; r < data1.length; r++) {
                    for (var c = 0; c < 47; c++) {
                        var cell = "";
                        switch (c) {
                            case 0: cell = self.loopNewExcel(data1[r][c], "colTC", null); break;
                            case 1: cell = self.loopNewExcel(data1[r][c], "colTC", null); break;
                            case 2: cell = self.loopNewExcel(data1[r][c], "colTC", null); break;
                            case 3: cell = self.loopNewExcel(data1[r][48][0], "colTL", null); break;
                            case 4: cell = self.loopNewExcel(data1[r][48][1], "colTL", null); break;
                            case 5: cell = self.loopNewExcel(data1[r][c], "colTC", null); break;
                            case 6: cell = self.loopNewExcel(data1[r][48][2], "colTL", null); break;
                            case 7: cell = self.loopNewExcel(data1[r][c], "colTC", null); break;
                            case 8: cell = self.loopNewExcel(data1[r][c], "colTC", null); break;
                            case 9: cell = self.loopNewExcel(data1[r][c], "colTR", null); break;
                            case 10: cell = self.loopNewExcel(data1[r][c], "colTR", null); break;
                            case 11: cell = self.loopNewExcel(data1[r][c], "colTR", null); break;
                            case 12: cell = self.loopNewExcel(data1[r][c], "colTR", null); break;
                            case 13: cell = self.loopNewExcel(data1[r][47], "colI", "01"); break;
                            case 14: cell = self.loopNewExcel(data1[r][47], "colI", "02"); break;
                            case 15: cell = self.loopNewExcel(data1[r][47], "colI", "03"); break;
                            case 16: cell = self.loopNewExcel(data1[r][47], "colI", "04"); break;
                            case 17: cell = self.loopNewExcel(data1[r][47], "colI", "05"); break;
                            case 18: cell = self.loopNewExcel(data1[r][47], "colI", "06"); break;
                            case 19: cell = self.loopNewExcel(data1[r][47], "colI", "07"); break;
                            case 20: cell = self.loopNewExcel(data1[r][47], "colI", "08"); break;
                            case 21: cell = self.loopNewExcel(data1[r][47], "colI", "09"); break;
                            case 22: cell = self.loopNewExcel(data1[r][47], "colI", "10"); break;
                            case 23: cell = self.loopNewExcel(data1[r][47], "colI", "11"); break;
                            case 24: cell = self.loopNewExcel(data1[r][47], "colI", "12"); break;
                            case 25: cell = self.loopNewExcel(data1[r][47], "colI", "13"); break;
                            case 26: cell = self.loopNewExcel(data1[r][47], "colI", "14"); break;
                            case 27: cell = self.loopNewExcel(data1[r][47], "colI", "15"); break;
                            case 28: cell = self.loopNewExcel(data1[r][47], "colI", "16"); break;
                            case 29: cell = self.loopNewExcel(data1[r][47], "colI", "17"); break;
                            case 30: cell = self.loopNewExcel(data1[r][47], "colI", "18"); break;
                            case 31: cell = self.loopNewExcel(data1[r][47], "colI", "19"); break;
                            case 32: cell = self.loopNewExcel(data1[r][47], "colI", "20"); break;
                            case 33: cell = self.loopNewExcel(data1[r][47], "colI", "21"); break;
                            case 34: cell = self.loopNewExcel(data1[r][47], "colI", "22"); break;
                            case 35: cell = self.loopNewExcel(data1[r][47], "colI", "23"); break;
                            case 36: cell = self.loopNewExcel(data1[r][47], "colI", "24"); break;
                            case 37: cell = self.loopNewExcel(data1[r][47], "colI", "25"); break;
                            case 38: cell = self.loopNewExcel(data1[r][47], "colI", "26"); break;
                            case 39: cell = self.loopNewExcel(data1[r][47], "colI", "27"); break;
                            case 40: cell = self.loopNewExcel(data1[r][47], "colI", "28"); break;
                            case 41: cell = self.loopNewExcel(data1[r][47], "colI", "29"); break;
                            case 42: cell = self.loopNewExcel(data1[r][47], "colI", "30"); break;
                            case 43: cell = self.loopNewExcel(data1[r][47], "colI", "31"); break;
                            case 44: cell = self.loopNewExcel(data1[r][c], "colTR", null); break;
                            case 45: cell = self.loopNewExcel(data1[r][c], "colTR", null); break;
                            case 46: cell = self.loopNewExcel(data1[r][c], "colTR", null); break;
                        }
                        var cell_ref = XLSX.utils.encode_cell({ r: r + 2, c: c });
                        range.s.r = 0;
                        range.s.c = 0;
                        range.e.r = r + 2;
                        range.e.c = c;
                        ws[cell_ref] = cell;

                    }
                }

                ws['!ref'] = XLSX.utils.encode_range(range);
                return ws;
            }

            this.newExcel2 = function () {
                var ws_name = "SheetJS";

                var wb = new Workbook();
                var ws = self.sheet_from_array_of_arrays2();

                wb.SheetNames.push(ws_name);
                wb.Sheets[ws_name] = ws;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', bookSST: true, type: 'binary' });

                saveAs(new Blob([self.s2ab(wbout)], { type: "application/octet-stream" }), "ExcelDetail.xlsx")

            }

            this.sheet_from_array_of_arrays2 = function (data) {
                var ws = {};
                var range = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } };
                var wscols = [
                    { wch: 10 },
                    { wch: 8 },
                    { wch: 7 },
                    { wch: 30 },
                    { wch: 20 },
                    { wch: 10 },
                    { wch: 30 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 10 },
                    { wch: 13 },
                    { wch: 10 },
                    { wch: 8 },
                    { wch: 20 },
                    { wch: 10 },
                    { wch: 10 },
                ];
                ws['!cols'] = wscols;

                var data = [
                    ["Shot Name", "PO ID", "PO Line", "Name", "Category", "Supplier ID", "Supplier Name", "Creation Date", "Due Date", "Ordered", "Delivred", "Remain", "Before", "New Date", "Qty", "Time", "Remark", "Next", "Balance", "TBA"],
                ];
                for (var r = 0; r < data.length; r++) {
                    for (var c = 0; c < 20; c++) {
                        var cell = self.loopNewExcel(data[r][c], "head", null);
                        var cell_ref = XLSX.utils.encode_cell({ r: r, c: c });
                        range.s.r = 0;
                        range.s.c = 0;
                        range.e.r = r;
                        range.e.c = c;
                        ws[cell_ref] = cell;
                    }
                }
                var r = 0;
                var data1 = table1.rows({ search: 'applied' }).data()
                for (var i = 0; i < data1.length; i++) {
                    var dataDetail = JSON.parse(data1[i][47]);
                    if (dataDetail.length != 0) {
                        for (var l = 0; l < dataDetail.length; l++) {
                            for (var c = 0; c < 20; c++) {
                                var cell = "";
                                switch (c) {
                                    case 0: cell = self.loopNewExcel(data1[i][c], "colTC", null); break;
                                    case 1: cell = self.loopNewExcel(data1[i][c], "colTC", null); break;
                                    case 2: cell = self.loopNewExcel(data1[i][c], "colTC", null); break;
                                    case 3: cell = self.loopNewExcel(data1[i][48][0], "colTL", null); break;
                                    case 4: cell = self.loopNewExcel(data1[i][48][1], "colTL", null); break;
                                    case 5: cell = self.loopNewExcel(data1[i][c], "colTC", null); break;
                                    case 6: cell = self.loopNewExcel(data1[i][48][2], "colTL", null); break;
                                    case 7: cell = self.loopNewExcel(data1[i][c], "colTC", null); break;
                                    case 8: cell = self.loopNewExcel(data1[i][c], "colTC", null); break;
                                    case 9: cell = self.loopNewExcel(data1[i][c], "colTR", null); break;
                                    case 10: cell = self.loopNewExcel(data1[i][c], "colTR", null); break;
                                    case 11: cell = self.loopNewExcel(data1[i][c], "colTR", null); break;
                                    case 12: cell = self.loopNewExcel(data1[i][c], "colTR", null); break;
                                    case 13: cell = self.loopNewExcel(returnDate(dataDetail[l].confirmDate, 0), "colTC", null); break;
                                    case 14: cell = self.loopNewExcel(returnNumber(dataDetail[l].qty, 7), "colTR", null); break;
                                    case 15: cell = self.loopNewExcel(dataDetail[l].time, "colTC", null); break;
                                    case 16: cell = self.loopNewExcel(dataDetail[l].remark, "colTC", null); break;//dataDetail[l].remark
                                    case 17: cell = self.loopNewExcel(data1[i][44], "colTR", null); break;
                                    case 18: cell = self.loopNewExcel(data1[i][45], "colTR", null); break;
                                    case 19: cell = self.loopNewExcel(data1[i][46], "colTR", null); break;
                                }
                                var cell_ref = XLSX.utils.encode_cell({ r: r + 1, c: c });

                                range.s.r = 0;
                                range.s.c = 0;
                                range.e.r = r + 1;
                                range.e.c = c;
                                ws[cell_ref] = cell;
                            }
                            r++;
                        }
                    }
                }

                ws['!ref'] = XLSX.utils.encode_range(range);
                return ws;
            }

            this.loopNewExcel = function (v, col, day) {
                var r = '';
                switch (col) {
                    case 'head':
                        r = {
                            v: v.toString(),
                            s: {
                                font: {
                                    bold: true,
                                },
                                alignment: {
                                    vertical: "center",
                                    horizontal: "center",
                                },
                                border: {
                                    top: { style: "thin", color: { auto: 1 } },
                                    right: { style: "thin", color: { auto: 1 } },
                                    bottom: { style: "thin", color: { auto: 1 } },
                                    left: { style: "thin", color: { auto: 1 } }
                                }
                            }
                        };
                        break;
                    case 'colTC':
                        if (v == null) {
                            v = "";
                        }
                        r = {
                            v: v.toString(),
                            s: {
                                alignment: {
                                    vertical: "center",
                                    horizontal: "center",
                                },
                                border: {
                                    top: { style: "thin", color: { auto: 1 } },
                                    right: { style: "thin", color: { auto: 1 } },
                                    bottom: { style: "thin", color: { auto: 1 } },
                                    left: { style: "thin", color: { auto: 1 } }
                                }
                            }
                        };
                        break;
                    case 'colTL':
                        r = {
                            v: v.toString(),
                            s: {
                                alignment: {
                                    vertical: "center",
                                    horizontal: "left",
                                },
                                border: {
                                    top: { style: "thin", color: { auto: 1 } },
                                    right: { style: "thin", color: { auto: 1 } },
                                    bottom: { style: "thin", color: { auto: 1 } },
                                    left: { style: "thin", color: { auto: 1 } }
                                }
                            }
                        };
                        break;
                    case 'colTR':
                        r = {
                            v: v.toString(),
                            s: {
                                alignment: {
                                    vertical: "center",
                                    horizontal: "right",
                                },
                                border: {
                                    top: { style: "thin", color: { auto: 1 } },
                                    right: { style: "thin", color: { auto: 1 } },
                                    bottom: { style: "thin", color: { auto: 1 } },
                                    left: { style: "thin", color: { auto: 1 } }
                                }
                            }
                        };
                        break;
                    case 'colI':
                        r = {
                            v: "",
                            s: {
                                alignment: {
                                    vertical: "center",
                                    horizontal: "right",
                                },
                                border: {
                                    top: { style: "thin", color: { auto: 1 } },
                                    right: { style: "thin", color: { auto: 1 } },
                                    bottom: { style: "thin", color: { auto: 1 } },
                                    left: { style: "thin", color: { auto: 1 } }
                                }
                            }
                        };

                        var d1 = JSON.parse(v);
                        if (d1.length != 0) {
                            var d2 = mmyyyy.split("-")
                            var d3 = _.where(d1, { confirmDate: d2[1] + "-" + d2[0] + "-" + day + "T00:00:00" });
                            if (d3.length != 0) {
                                r.v = d3[0].qty.toString();
                            }
                        }
                        break;
                }
                return r;
            }

            this.s2ab = function (s) {
                var buf = new ArrayBuffer(s.length);
                var view = new Uint8Array(buf);
                for (var i = 0; i != s.length; ++i) view[i] = s.charCodeAt(i) & 0xFF;
                return buf;
            }

            this.backNextMMYYYY = function (n) {
                var d = document.getElementById('inputFDate').value.split('/');
                d[0] = parseInt(d[0]) + n;
                if (d[0] <= 0) {
                    d[0] = "12";
                    d[1] = parseInt(d[1]) - 1;
                } else if (d[0] > 12) {
                    d[0] = "01";
                    d[1] = parseInt(d[1]) + 1;
                } else {
                    if (d[0].toString().length == 1) {
                        d[0] = "0" + d[0];
                    }
                }
                document.getElementById('inputFDate').value = d[0] + "/" + d[1]
                setTimeout(function () { $scope.$apply(); }, 10);
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 'num':
                        if (data != 0) {
                            r = returnNumber(data, 7)
                        } else if (data == 0) {
                            r = "-";
                        }
                        break;
                    case 'balance':
                        if (data.confirm.length != 0) {
                            r = returnNumber(returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3), 7);
                        } else {
                            r = returnNumber(returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3), 7);
                        }

                        if (r == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(r, 7);
                        }
                        break;
                    case 1:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 2:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 3:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 4:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 5:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 6:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 7:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 8:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 9:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 10:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 11:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 12:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 13:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 14:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 15:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 16:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 17:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 18:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 19:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 20:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 21:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 22:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 23:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 24:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 25:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 26:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 27:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 28:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 29:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 30:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                    case 31:
                        var disabled = "";
                        var value = "";
                        var id = "";

                        var splitMMYYYY = document.getElementById('inputFDate').value.split('/');
                        var maxDayMonth = new Date(parseInt(splitMMYYYY[1]), parseInt(splitMMYYYY[0]), 0).getDate();
                        id = index + '-' + col + '-' + maxDayMonth;

                        var day = col.toString();
                        if (day.length == 1) {
                            day = "0" + col.toString()
                        }
                        var whereData = _.where(data.confirm, { confirmDate: splitMMYYYY[1] + "-" + splitMMYYYY[0] + "-" + day + "T00:00:00" })
                        if (whereData.length != 0) {
                            disabled = "";
                            value = whereData[0].qty;
                            if (value == 0) {
                                disabled = "disabled";
                            }
                        }

                        var dayStart = new Date(splitMMYYYY[1], parseInt(splitMMYYYY[0] - 1), day);
                        dayStart.setHours(0, 0, 0, 0);
                        var dayCreationDate = new Date();
                        dayCreationDate.setHours(0, 0, 0, 0);
                        var sum = 0;
                        if (dayStart.getTime() < dayCreationDate.getTime() && value == "") {
                            disabled = "disabled";
                        }
                        if (data.confirm.length != 0) {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3) - returnNumber(_.reduce(_.pluck(data.confirm, 'qty'), function (memo, num) { return memo + num; }, 0), 3);
                        } else {
                            sum = returnNumber(data.remain, 3) - returnNumber(data.beforeMonthRemain, 3) - returnNumber(data.nextMonthRemain, 3);
                        }
                        if (sum == 0 && value == "") {
                            disabled = "disabled";
                        }
                        if (col <= maxDayMonth) {
                            r = '<input type="text" name="total" id="' + id + '" style="max-width:80px;text-align:right;" oninput="this.value = this.value.replace(/[^0-9.^+\-^*^/^(^)]/gi, \'\')" onClick="this.select();" autocomplete="off" value="' + value + '" ' + disabled + ' />';
                        }
                        break;
                }
                return r;
            }

            $('#inputFDate').daterangepicker({
                showDropdowns: true,
                singleDatePicker: true,
                autoUpdateInput: true,
                autoApply: true,
                locale: {
                    format: "MM/YYYY",
                }
            }).on('hide.daterangepicker', function (ev, instance) {
                var td = $(instance.container).find('.table-condensed tbody tr:nth-child(3) td:first-child');
                setTimeout(function () {
                    td.trigger('mousedown');
                }, 1);
            });

            $('#selectSupplier').on('change', '', function () {
                if (this.value == "") {
                    document.getElementById('search').disabled = true
                } else {
                    document.getElementById('search').disabled = false
                }
            });

            $('#table1 tbody').on('focusin', 'tr td input', function () {
                dataWork1 = {
                    inputValue: 0,
                    key: true,
                    tableIndex: 0,
                    confirmDate: "",
                    purchaseOrderID: "",
                    purchaseOrderLineItem: "",
                    confirmQty: "",
                    confirmTime: "",
                    remark: "",
                    empID: "",
                };
                var d1 = document.getElementsByName('total');
                var pass = true;
                do {
                    if (d1[dataWork1.tableIndex].id == this.id) {
                        pass = false;
                    } else {
                        dataWork1.tableIndex++;
                    }
                } while (pass);
                dataWork1.inputValue = this.value;
                var d3 = d1[dataWork1.tableIndex].id.split('-');
                $("div.dataTables_scrollBody").animate({ scrollLeft: 86 * parseInt(d3[1]) }, 100);
                setTimeout(function () { $scope.$apply(); }, 10);
            });

            $('#table1 tbody').on('keydown', 'tr td input', function (e) {
                if (e.keyCode == 67) {
                    dataKeyDown = this.value;
                }
            });

            $('#table1 tbody').on('keyup', 'tr td input', function (e) {
                if (e.keyCode == 13 || e.keyCode == 37 || e.keyCode == 38 || e.keyCode == 39 || e.keyCode == 40 || e.keyCode == 67) {
                    var d1 = document.getElementsByName('total');
                    var d2 = null;
                    var d3 = this.id.split('-');
                    var d4w = false;

                    var data = table1.row(parseInt(d3[0])).data();
                    var sumAllDay = 0;
                    var remain = 0;
                    var before = 0;
                    var next = 0;
                    var balance = 0;
                    var pass = true;

                    remain = returnNumber(data[11], 3)

                    if (data[12] != "-") {
                        before = returnNumber(data[12], 3)
                    }

                    if (data[44] != "-") {
                        next = returnNumber(data[44], 3)
                    }

                    balance = remain - before - next;

                    if (e.keyCode == 67) {
                        this.value = dataKeyDown;
                    }

                    try {
                        if (this.value == "") {
                            d2 = "";
                        } else {
                            d2 = eval(this.value);
                        }

                        if (d2 != "Infinity" && !isNaN(d2) && d2 >= 0) {
                            if (d2 == 0) {
                                d2 = "";
                            }
                            d1[dataWork1.tableIndex].value = d2;
                            for (var i = 1; i <= parseInt(d3[2]); i++) {
                                if (document.getElementById(d3[0] + '-' + i + '-' + d3[2]).value != "") {
                                    sumAllDay += parseFloat(document.getElementById(d3[0] + '-' + i + '-' + d3[2]).value);
                                }
                            }

                            if (sumAllDay > balance) {
                                d4w = true;
                            }

                            if ((remain - before - next - sumAllDay) <= 0) {
                                for (var i = 1; i <= parseInt(d3[2]); i++) {
                                    if (document.getElementById(d3[0] + '-' + i + '-' + d3[2]).value == "") {
                                        document.getElementById(d3[0] + '-' + i + '-' + d3[2]).disabled = true;
                                    }
                                }
                            } else {
                                for (var i = 1; i <= parseInt(d3[2]); i++) {
                                    var v1 = new Date();
                                    v1.setHours(0, 0, 0, 0);

                                    var day = i.toString();
                                    if (day.length == 1) {
                                        day = "0" + day;
                                    }
                                    var my = mmyyyy.split('-');
                                    var v2 = new Date(my[1], parseInt(my[0] - 1), day);
                                    if (v1.getTime() <= v2.getTime()) {
                                        document.getElementById(d3[0] + '-' + i + '-' + d3[2]).disabled = false;
                                    } else {
                                        if (document.getElementById(d3[0] + '-' + i + '-' + d3[2]).value == "") {
                                            document.getElementById(d3[0] + '-' + i + '-' + d3[2]).disabled = true;
                                        }
                                    }
                                }
                            }
                            var r = returnNumber((remain - before - next - sumAllDay), 7)
                            if ((remain - before - next - sumAllDay) == 0) {
                                r = "-";
                            }
                            table1.cell({ row: parseInt(d3[0]), column: 45 }).data(r);
                        } else {
                            d4w = true;
                        }

                        if (d4w) {
                            toastr.warning('กรุณาระบุจำนวนยอดให้ถูกต้อง');
                            d1[dataWork1.tableIndex].style.backgroundColor = "#ffffb8";
                            d1[dataWork1.tableIndex].select();
                            $("div.dataTables_scrollBody").animate({ scrollLeft: 86 * parseInt(d3[1]) }, 100);
                            setTimeout(function () { $scope.$apply(); }, 10);
                        }

                        if (!d4w) {
                            dataWork1.key = false;
                            d1[dataWork1.tableIndex].style.backgroundColor = null;
                            switch (e.keyCode) {
                                case 13:
                                    dataWork1.tableIndex++;
                                    do {
                                        if (dataWork1.tableIndex < d1.length) {
                                            if (d1[dataWork1.tableIndex].disabled != true) {
                                                d1[dataWork1.tableIndex].select();
                                                d3 = d1[dataWork1.tableIndex].id.split('-');
                                                $("div.dataTables_scrollBody").animate({ scrollLeft: 86 * parseInt(d3[1])}, 100);
                                                setTimeout(function () { $scope.$apply(); }, 10);
                                                pass = false;
                                            } else {
                                                dataWork1.tableIndex++;
                                            }
                                        } else {
                                            dataWork1.tableIndex = 0;
                                        }
                                    } while (pass);
                                    break;
                                case 37:
                                    dataWork1.tableIndex--;
                                    do {
                                        if (dataWork1.tableIndex > 0) {
                                            if (d1[dataWork1.tableIndex].disabled != true) {
                                                d1[dataWork1.tableIndex].select();
                                                d3 = d1[dataWork1.tableIndex].id.split('-');
                                                $("div.dataTables_scrollBody").animate({ scrollLeft: 86 * parseInt(d3[1]) }, 100);
                                                setTimeout(function () { $scope.$apply(); }, 10);
                                                pass = false;
                                            } else {
                                                dataWork1.tableIndex--;
                                            }
                                        } else {
                                            dataWork1.tableIndex = (d1.length - 1);
                                        }
                                    } while (pass);
                                    break;
                                case 38:
                                    dataWork1.tableIndex = dataWork1.tableIndex - parseInt(d3[2]);
                                    do {
                                        if (dataWork1.tableIndex < d1.length && dataWork1.tableIndex >= 0) {
                                            if (d1[dataWork1.tableIndex].disabled != true) {
                                                d1[dataWork1.tableIndex].select();
                                                pass = false;
                                            } else {
                                                dataWork1.tableIndex = dataWork1.tableIndex - parseInt(d3[2]);
                                            }
                                        } else {
                                            dataWork1.tableIndex = d1.length + dataWork1.tableIndex;
                                        }
                                    } while (pass);
                                    break;
                                case 39:
                                    dataWork1.tableIndex++;
                                    do {
                                        if (dataWork1.tableIndex < d1.length) {
                                            if (d1[dataWork1.tableIndex].disabled != true) {
                                                d1[dataWork1.tableIndex].select();
                                                d3 = d1[dataWork1.tableIndex].id.split('-');
                                                $("div.dataTables_scrollBody").animate({ scrollLeft: 86 * parseInt(d3[1]) }, 100);
                                                setTimeout(function () { $scope.$apply(); }, 10);
                                                pass = false;
                                            } else {
                                                dataWork1.tableIndex++;
                                            }
                                        } else {
                                            dataWork1.tableIndex = 0;
                                        }
                                    } while (pass);
                                    break;
                                case 40:
                                    dataWork1.tableIndex = dataWork1.tableIndex + parseInt(d3[2]);
                                    do {
                                        if (dataWork1.tableIndex < d1.length && dataWork1.tableIndex >= 0) {
                                            if (d1[dataWork1.tableIndex].disabled != true) {
                                                d1[dataWork1.tableIndex].select();
                                                pass = false;
                                            } else {
                                                dataWork1.tableIndex = dataWork1.tableIndex + parseInt(d3[2]);
                                            }
                                        } else {
                                            dataWork1.tableIndex = dataWork1.tableIndex - d1.length;
                                        }
                                    } while (pass);
                                    break;
                                case 67:
                                    if (this.value != "") {
                                        $('#modalTimeMess').modal({
                                            backdrop: 'static',
                                            keyboard: false,
                                        });

                                        setTimeout(function () {
                                            var timeMessAll = JSON.parse(data[47])
                                            document.getElementById('time1').value = "00:00";
                                            document.getElementById('note').value = "";
                                            var dt1 = d3[1];
                                            if (d3[1].length == 1) {
                                                dt1 = "0" + d3[1].toString()
                                            }
                                            var dt2 = document.getElementById('inputFDate').value.split('/');
                                            var dataWhere = _.where(timeMessAll, { confirmDate: dt2[1] + '-' + dt2[0] + '-' + dt1 + "T00:00:00" })

                                            if (dataWhere.length != 0) {
                                                document.getElementById('time1').value = dataWhere[0].time.replace(':00', '');
                                                document.getElementById('note').value = dataWhere[0].remark;
                                            }

                                            dataWork1.confirmDate = dt1 + "/" + dt2[0] + "/" + dt2[1];
                                            dataWork1.purchaseOrderID = data[1];
                                            dataWork1.purchaseOrderLineItem = data[2];

                                            document.getElementById('time1').select();
                                        }, 500);
                                    }
                                    break;
                            }
                        }
                    } catch (err) {
                        console.log(err);
                        toastr.error('กรุณาระบุข้อมูลให้ถูกต้อง');
                        d1[dataWork1.tableIndex].style.backgroundColor = "#ffd7d7";
                        d1[dataWork1.tableIndex].select();
                        $("div.dataTables_scrollBody").animate({ scrollLeft: 86 * parseInt(d3[1]) }, 100);
                        setTimeout(function () { $scope.$apply(); }, 10);
                    }
                }
            });

            $('#table1 tbody').on('focusout', 'tr td input', function () {
                var e = true;
                var d1 = document.getElementsByName('total');
                var d2 = this.value;
                var d3 = this.id.split('-');
                var d4w = false;
                var data = table1.row(parseInt(d3[0])).data();

                if (dataWork1.key) {
                    var sumAllDay = 0;
                    var remain = 0;
                    var before = 0;
                    var next = 0;
                    var balance = 0;
                    var pass = true;

                    remain = returnNumber(data[11], 3)

                    if (data[12] != "-") {
                        before = returnNumber(data[12], 3)
                    }

                    if (data[44] != "-") {
                        next = returnNumber(data[44], 3)
                    }

                    balance = remain - before - next;

                    try {
                        if (this.value == "") {
                            d2 = "";
                        } else {
                            d2 = eval(this.value);
                        }

                        if (d2 != "Infinity" && !isNaN(d2) && d2 >= 0) {
                            if (d2 == 0) {
                                d2 = "";
                            }
                            d1[dataWork1.tableIndex].value = d2;
                            for (var i = 1; i <= parseInt(d3[2]); i++) {
                                if (document.getElementById(d3[0] + '-' + i + '-' + d3[2]).value != "") {
                                    sumAllDay += parseFloat(document.getElementById(d3[0] + '-' + i + '-' + d3[2]).value);
                                }
                            }

                            if (sumAllDay > balance) {
                                d4w = true;
                            }

                            if ((remain - before - next - sumAllDay) <= 0) {
                                for (var i = 1; i <= parseInt(d3[2]); i++) {
                                    if (document.getElementById(d3[0] + '-' + i + '-' + d3[2]).value == "") {
                                        document.getElementById(d3[0] + '-' + i + '-' + d3[2]).disabled = true;
                                    }
                                }
                            } else {
                                for (var i = 1; i <= parseInt(d3[2]); i++) {
                                    var v1 = new Date();
                                    v1.setHours(0, 0, 0, 0);

                                    var day = i.toString();
                                    if (day.length == 1) {
                                        day = "0" + day;
                                    }
                                    var my = mmyyyy.split('-');
                                    var v2 = new Date(my[1], parseInt(my[0] - 1), day);
                                    if (v1.getTime() <= v2.getTime()) {
                                        document.getElementById(d3[0] + '-' + i + '-' + d3[2]).disabled = false;
                                    } else {
                                        if (document.getElementById(d3[0] + '-' + i + '-' + d3[2]).value == "") {
                                            document.getElementById(d3[0] + '-' + i + '-' + d3[2]).disabled = true;
                                        }
                                    }
                                }
                            }
                            var r = returnNumber((remain - before - next - sumAllDay), 7)
                            if ((remain - before - next - sumAllDay) == 0) {
                                r = "-";
                            }
                            table1.cell({ row: parseInt(d3[0]), column: 45 }).data(r);
                        } else {
                            d4w = true;
                        }

                        if (d4w) {
                            toastr.warning('กรุณาระบุจำนวนยอดให้ถูกต้อง');
                            e = false;
                            d1[dataWork1.tableIndex].style.backgroundColor = "#ffffb8";
                            d1[dataWork1.tableIndex].select();
                            $("div.dataTables_scrollBody").animate({ scrollLeft: 86 * parseInt(d3[1]) }, 100);
                            setTimeout(function () { $scope.$apply(); }, 10);
                        } else {
                            e = true;
                            d1[dataWork1.tableIndex].style.backgroundColor = null;
                        }
                    } catch (err) {
                        console.log(err);
                        toastr.error('กรุณาระบุข้อมูลให้ถูกต้อง');
                        e = false;
                        d1[dataWork1.tableIndex].style.backgroundColor = "#ffd7d7";
                        d1[dataWork1.tableIndex].select();
                        $("div.dataTables_scrollBody").animate({ scrollLeft: 86 * parseInt(d3[1]) }, 100);
                        setTimeout(function () { $scope.$apply(); }, 10);
                    }
                }

                if (e && dataWork1.inputValue != d2) {
                    var cd = d3[1].toString();
                    if (cd.length == 1) {
                        cd = "0" + cd;
                    }
                    dataWork1.confirmDate = cd + "/" + document.getElementById("inputFDate").value;
                    dataWork1.purchaseOrderID = data[1];
                    dataWork1.purchaseOrderLineItem = data[2];
                    if (d2 == "") {
                        dataWork1.confirmQty = 0;
                    } else {
                        dataWork1.confirmQty = d2;
                    }
                    dataWork1.empID = "3605"//jsonUserId;//_Layout
                    self.postDataApi1();
                }



            });

            $('#time1').on('keyup', '', function (e) {
                if (e.keyCode == 13) {
                    var re = /^[0-9][0-9]:[0-9][0-9]*$/;
                    if (re.test(this.value)) {
                        this.style.backgroundColor = null;
                        document.getElementById('note').select();
                    } else {
                        this.style.backgroundColor = "#ffd7d7";
                        document.getElementById('time1').select();
                    }
                }
            });

            $('#time1').on('focusout', '', function () {
                var re = /^[0-9][0-9]:[0-9][0-9]*$/;
                if (re.test(this.value)) {
                    this.style.backgroundColor = null;
                    document.getElementById('note').select();
                } else {
                    this.style.backgroundColor = "#ffd7d7";
                    document.getElementById('time1').select();
                }
            });

            $('#note').on('keyup', '', function (e) {
                if (e.keyCode == 13) {
                    dataWork1.confirmTime = document.getElementById('time1').value + ":00";
                    dataWork1.remark = document.getElementById('note').value;
                    dataWork1.empID = "3605"//jsonUserId;//_Layout
                    self.putDataApi1();
                }
            });

            $('[data-mask]').inputmask().on("focus", function () {
                var that = $(this);
                setTimeout(function () {
                    that.select();
                }, 1)
            });

            $('#leftMM').on('click', '', function () {
                self.backNextMMYYYY(-1);
            });

            $('#rightMM').on('click', '', function () {
                self.backNextMMYYYY(1);
            });

            function Workbook() {
                if (!(this instanceof Workbook)) return new Workbook();
                this.SheetNames = [];
                this.Sheets = {};
            }

            self.getDataApi1();
        }]);
