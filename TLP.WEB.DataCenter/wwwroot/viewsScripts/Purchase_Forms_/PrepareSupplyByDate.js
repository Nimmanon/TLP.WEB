//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {

            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var dataApi1 = [];
            var dataArrayOrderID = [];
            var dataReData = ["", ""];
            var index1 = 0;
            var index2 = 1;

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15], i);
                if (r) {
                    switch (i) {
                        case 2: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:93px" />'); break;
                        case 3: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:50px" />'); break;
                        case 7: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:50px" />'); break;
                        case 8: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:70px" />'); break;
                        case 11: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:80px" />'); break;
                        case 12: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:80px" />'); break;
                        case 14: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:80px" />'); break;
                        case 15: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:100px" />'); break;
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

            var table1 = $("#table1").DataTable({
                'columnDefs': [
                    { 'targets': [17], "visible": false },
                    { "targets": [4, 5], "width": "130", },
                ],
                "createdRow": function (row, data, index) {
                    if (data[9].substring(0, 2) == "03") {
                        $('td', row).eq(9).css("color", "red");
                        $('td', row).eq(9).css("background-color", "#ffffd5");
                        $('td', row).eq(10).css("color", "red");
                        $('td', row).eq(10).css("background-color", "#ffffd5");
                        $('td', row).eq(11).css("color", "red");
                        $('td', row).eq(11).css("background-color", "#ffffd5");
                        $('td', row).eq(12).css("color", "red");
                        $('td', row).eq(12).css("background-color", "#ffffd5");
                        $('td', row).eq(13).css("color", "red");
                        $('td', row).eq(13).css("background-color", "#ffffd5");
                        $('td', row).eq(14).css("color", "red");
                        $('td', row).eq(14).css("background-color", "#ffffd5");
                        $('td', row).eq(15).css("color", "red");
                        $('td', row).eq(15).css("background-color", "#ffffd5");
                        $('td', row).eq(16).css("color", "red");
                        $('td', row).eq(16).css("background-color", "#ffffd5");
                    }

                    if (data[0] != "") {
                        index2++;
                    }

                    if ((index2 % 2) == 0) {
                        $(row).css("background-color", "#ebebeb");
                    }
                },
                'buttons': [
                    {
                        'text': '<i class="fa-solid fa-file-excel"></i> Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel1();
                            }, 100);
                        }
                    }, {
                        'text': '<i class="fa-solid fa-print"></i> Print All',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1 disabled',
                        'attr': {
                            'id': 'btnPrintAll'
                        },
                        'action': function (e, dt, node, config) {
                            self.printAll();
                        }
                    }
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mb-1' B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                'columnDefs': [
                    { 'targets': [1], "visible": false },
                ],
                "createdRow": function (row, data, index) {
                    if (data != "") {
                        $('td', row).eq(0).css("background-color", "#daffea");
                        $('td', row).eq(0).css("cursor", "pointer");
                        $('td', row).eq(0).css("text-align", "left");
                        $('td', row).eq(0).css("font-weight", "bold");
                    }
                },
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };
            this.dataApi1 = [];
            this.showData = true;

            this.clickSearchData1 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi1();
            }

            this.clickSearchData2 = function () {
                document.getElementById("divLoading").style.display = "block";
                var set2 = document.getElementsByName('set2')
                if (set2[0].value == 0) {
                    self.getDataApi2()
                } else if (set2[0].value == 1) {
                    self.getDataApi3();
                }
            }

            this.getDataApi1 = function () {
                var set1 = document.getElementsByName('set1')
                set1[0].blur();
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PrepareSupply/GetSupplyDetails_ByOrderId/' + set1[0].value,
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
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
                        self.modalMessage.data = JSON.stringify(response.data);
                        $('#modalWarning').modal('show');
                    } else {
                        self.modalMessage.method = response.config.method;
                        self.modalMessage.url = response.config.method;
                        self.modalMessage.status = response.status;
                        self.modalMessage.statusText = response.statusText;
                        self.modalMessage.xhrStatus = response.xhrStatus;
                        self.modalMessage.data = JSON.stringify(response.data);
                        $('#modalError').modal('show');
                    }
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.getDataApi2 = function () {
                var set2 = document.getElementsByName('set2')

                var fDate = document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var tDate = document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');

                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PrepareSupply/GetSupplyDetails_ByDate/' + set2[1].value + '/' + fDate + '/' + tDate,
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
                    self.dataTable1();
                    document.getElementById('btnPrintAll').classList.remove('disabled');
                    document.getElementById("divLoading").style.display = "none";
                }, function (response) {
                    console.log(response);
                    if (response.status == 400) {
                        self.modalMessage.method = response.config.method;
                        self.modalMessage.url = response.config.method;
                        self.modalMessage.status = response.status;
                        self.modalMessage.statusText = response.statusText;
                        self.modalMessage.xhrStatus = response.xhrStatus;
                        self.modalMessage.data = JSON.stringify(response.data);
                        $('#modalWarning').modal('show');
                    } else {
                        self.modalMessage.method = response.config.method;
                        self.modalMessage.url = response.config.method;
                        self.modalMessage.status = response.status;
                        self.modalMessage.statusText = response.statusText;
                        self.modalMessage.xhrStatus = response.xhrStatus;
                        self.modalMessage.data = JSON.stringify(response.data);
                        $('#modalError').modal('show');
                    }
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.getDataApi3 = function () {
                var set2 = document.getElementsByName('set2')

                var fDate = document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var tDate = document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');

                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PrepareSupply/GetSupplySumProductCategory_ByDate/' + set2[1].value + '/' + fDate + '/' + tDate,
                }).then(function successCallback(response) {
                    self.dataApi1 = [];
                    self.dataApi1 = response.data;
                    self.clickDataList1(0);
                    document.getElementById("divLoading").style.display = "none";
                }, function (response) {
                    console.log(response);
                    if (response.status == 400) {
                        self.modalMessage.method = response.config.method;
                        self.modalMessage.url = response.config.method;
                        self.modalMessage.status = response.status;
                        self.modalMessage.statusText = response.statusText;
                        self.modalMessage.xhrStatus = response.xhrStatus;
                        self.modalMessage.data = JSON.stringify(response.data);
                        $('#modalWarning').modal('show');
                    } else {
                        self.modalMessage.method = response.config.method;
                        self.modalMessage.url = response.config.method;
                        self.modalMessage.status = response.status;
                        self.modalMessage.statusText = response.statusText;
                        self.modalMessage.xhrStatus = response.xhrStatus;
                        self.modalMessage.data = JSON.stringify(response.data);
                        $('#modalError').modal('show');
                    }
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.dataTable1 = function () {
                index1 = 0;
                table1.clear().draw();
                var dataTable1 = [];
                if (dataApi1 != null && dataApi1.length != 0) {
                    dataArrayOrderID = _.union(_.pluck(dataApi1, 'productionOrderID'));
                    for (var i = 0; i < dataApi1.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(dataApi1[i], i, 0);
                        col[1] = self.returnDataTable1(dataApi1[i], i, 6);
                        col[2] = self.returnDataTable1(dataApi1[i], i, 1);
                        col[3] = dataApi1[i].productionOrderID;
                        col[4] = returnDate(dataApi1[i].productionOrderRequestedStartDate, 0);
                        col[5] = returnDate(dataApi1[i].productionOrderRequestedEndDate, 0);
                        col[6] = dataApi1[i].productName;
                        col[7] = self.returnDataTable1(dataApi1[i], i, 2);
                        col[8] = dataApi1[i].status;
                        col[9] = dataApi1[i].inputProduct;
                        col[10] = dataApi1[i].inputProductName;
                        col[11] = dataApi1[i].sourceAreaID;
                        col[12] = self.returnDataTable1(dataApi1[i], i, 3);
                        col[13] = returnNumber(dataApi1[i].plannedQty, 1);
                        col[14] = dataApi1[i].plannedUom;
                        col[15] = self.returnDataTable1(dataApi1[i], i, 4);
                        col[16] = self.returnDataTable1(dataApi1[i], i, 5);
                        col[17] = JSON.stringify(dataApi1[i]);
                        dataTable1[i] = col;
                    }
                }
                table1.rows.add(dataTable1).draw();
            }

            this.clickReData = function () {
                $('#modalReData').modal('hide');
                document.getElementById("divLoading").style.display = "block";
                self.postDataApi1();
            }

            this.postDataApi1 = function () {
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/DUMPDATA_SAP/Update_ProductionOrder_Filter?Filter=CID_CONTENT%20eq%20%27' + dataReData[0] + '%27%20',
                }).then(function successCallback(response) {
                    self.postDataApi2();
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
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/DUMPDATA_SAP/ProductData/' + dataReData[1],
                }).then(function successCallback(response) {
                    $('#modalReDataCompleted').modal('show');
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

            this.clickDataList1 = function (data1) {
                var set3 = document.getElementsByName('set3')
                if (set3.length != 0) {
                    for (var i = 0; i < set3.length; i++) {
                        set3[i].classList.remove('btn-success');
                        set3[i].classList.add('btn-default');
                    }
                    set3[data1].classList.remove('btn-default');
                    set3[data1].classList.add('btn-success');
                }
                dataApi1 = [];
                dataApi1 = self.dataApi1[data1].categoryTypeInType;
                self.dataTable2();
            }

            this.dataTable2 = function () {
                table2.clear().draw();
                var dataTable2 = [];
                if (dataApi1 != null && dataApi1.length != 0) {
                    for (var i = 0; i < dataApi1.length; i++) {
                        var col = [];
                        col[0] = dataApi1[i].inputProductCategoryName;
                        col[1] = JSON.stringify(dataApi1[i]);
                        dataTable2[i] = col;
                    }
                }
                table2.rows.add(dataTable2).draw();
            }

            this.formatTable2 = function (data1) {
                var r = '';
                r = '<table class="table table-bordered table-hover mb-0">' +
                    '<thead>' +
                    '<tr>' +
                    '<th>Production ID</th>' +
                    '<th>Production Status</th>' +
                    '<th>Production Order Requested Start Date</th>' +
                    '<th>Product ID</th>' +
                    '<th>Product Name</th>' +
                    '<th>Task ID</th>' +
                    '<th>Status</th>' +
                    '<th>Operation Type</th>' +
                    '<th>Input Product</th>' +
                    '<th>Input Product Name</th>' +
                    '<th>Source Area ID</th>' +
                    '<th>Planned Qty</th>' +
                    '<th>Planned Uom</th>' +
                    '<th>Prepare Packing</th>' +
                    '<th>Packing</th>' +
                    '</tr>' +
                    '</thead>' +
                    '<tbody>';
                for (var i = 0; i < data1.inputProductDetails.length; i++) {
                    r += '<tr>' +
                        '<td>' + data1.inputProductDetails[i].productionOrderID + '</td>' +
                        '<td>' + data1.inputProductDetails[i].productionOrderStatus + '</td>' +
                        '<td>' + returnDate(data1.inputProductDetails[i].productionOrderRequestedStartDate, 0) + '</td>' +
                        '<td>' + data1.inputProductDetails[i].productID + '</td>' +
                        '<td>' + data1.inputProductDetails[i].productName + '</td>' +
                        '<td>' + data1.inputProductDetails[i].taskID + '</td>' +
                        '<td>' + data1.inputProductDetails[i].status + '</td>' +

                        '<td style="' + self.returnDataTable2Format(data1.inputProductDetails[i], i, 0) + '">' + data1.inputProductDetails[i].operationType + '</td>' +
                        '<td style="' + self.returnDataTable2Format(data1.inputProductDetails[i], i, 0) + '">' + data1.inputProductDetails[i].inputProduct + '</td>' +
                        '<td style="text-align:left;' + self.returnDataTable2Format(data1.inputProductDetails[i], i, 0) + '">' + data1.inputProductDetails[i].inputProductName + '</td>' +
                        '<td style="' + self.returnDataTable2Format(data1.inputProductDetails[i], i, 0) + '">' + self.returnDataTable2Format(data1.inputProductDetails[i], i, 2) + '</td>' +
                        '<td style="text-align:right;' + self.returnDataTable2Format(data1.inputProductDetails[i], i, 0) + '">' + returnNumber(data1.inputProductDetails[i].plannedQty, 1) + '</td>' +
                        '<td style="' + self.returnDataTable2Format(data1.inputProductDetails[i], i, 0) + '">' + data1.inputProductDetails[i].plannedUom + '</td>' +
                        '<td style="text-align:right;' + self.returnDataTable2Format(data1.inputProductDetails[i], i, 0) + '">' + returnNumber(data1.inputProductDetails[i].preparePacking, 1) + '</td>' +
                        '<td style="color:blue;text-align:right;font-weight:bold;' + self.returnDataTable2Format(data1.inputProductDetails[i], i, 1) + '">' + returnNumber(data1.inputProductDetails[i].packing, 1) + '</td>' +
                        '</tr>';
                }
                r += '</tbody></table>'
                return r;
            }

            this.printAll = function () {
                var fDate = document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var tDate = document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var set2 = document.getElementsByName('set2')
                var n = Base64.encode(set2[1].value + '/' + fDate + '/' + tDate);
                window.open('/viewsReport/R_Purchase_PrepareSupplyByDate.html?' + n, '_blank');
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (dataArrayOrderID[index1] == data.productionOrderID) {
                            r = '<button type="button" class="btn btn-primary" style="padding:0px 5px;">Print</button>';
                        }
                        break;
                    case 1:
                        if (data.supplyStatusID == 0) {
                            r = '<span class="badge badge-info" style="font-size:14px;">' + data.supplyStatus + '</span>'
                        }
                        if (data.supplyStatusID == 1) {
                            r = '<span class="badge badge-warning" style="font-size:14px;">' + data.supplyStatus + '</span>'
                        }
                        if (data.supplyStatusID == 2) {
                            r = '<span class="badge badge-warning" style="font-size:14px;">' + data.supplyStatus + '</span>'
                        }
                        if (data.supplyStatusID == 3) {
                            r = '<span class="badge badge-danger" style="font-size:14px;">' + data.supplyStatus + '</span>'
                        }
                        break;
                    case 2:
                        if (data.taskID != 0) {
                            r = data.taskID;
                        }
                        break;
                    case 3:
                        if (data.supplyFullfillStatusID == 1) {
                            r = '<span class="badge badge-success" style="font-size:14px;">' + data.supplyFullfillStatus + '</span>'
                        }
                        if (data.supplyFullfillStatusID == 2) {
                            r = '<span class="badge badge-danger" style="font-size:14px;">' + data.supplyFullfillStatus + '</span>'
                        }
                        if (data.supplyFullfillStatusID == 3) {
                            r = '<span class="badge badge-danger" style="font-size:14px;">' + data.supplyFullfillStatus + '</span>'
                        }
                        if (data.supplyFullfillStatusID == 4) {
                            r = '<span class="badge badge-warning" style="font-size:14px;">' + data.supplyFullfillStatus + '</span>'
                        }
                        if (data.supplyFullfillStatusID == 4) {
                            r = '<span class="badge badge-info" style="font-size:14px;">' + data.supplyFullfillStatus + '</span>'
                        }
                        break;
                    case 4:
                        if (data.preparePacking != 0) {
                            r = returnNumber(data.preparePacking, 1);
                        }
                        break;
                    case 5:
                        if (data.packing != 0) {
                            r = returnNumber(data.packing, 1);
                        }
                        break;
                    case 6:
                        if (dataArrayOrderID[index1] == data.productionOrderID) {
                            r = '<button type="button" class="btn btn-info" style="padding:0px 5px;">Re Data</button>';
                            index1++;
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2Format = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.inputProduct.substring(0, 2) == "03") {
                            r = 'color:red;background-color:#ffffd5;';
                        }
                        break;
                    case 1:
                        if (data.inputProduct.substring(0, 2) == "03") {
                            r = 'background-color:#ffffd5;';
                        }
                        break;
                    case 2:
                        if (data.sourceAreaID != null) {
                            r = data.sourceAreaID;
                        }
                        break;
                }
                return r;
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 15;
                var maxRow = 1;
                var dataHeader = [
                    [
                        "Prepare Status",
                        "Order ID",
                        "Production Order Requested Start Date",
                        "Production Order Requested End Date",
                        "Product Name",
                        "Task ID",
                        "Task Status",
                        "Input Product ID",
                        "Input Product Name",
                        "Source Area ID",
                        "Supply Status",
                        "Planned Qty",
                        "Planned Uom",
                        "Prepare Packing",
                        "Packing",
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
                var wscols = [//number 10, Text 50
                    { wch: 16 },
                    { wch: 10 },
                    { wch: 36 },
                    { wch: 35 },
                    { wch: 50 },
                    { wch: 10 },
                    { wch: 11 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 14 },
                    { wch: 13 },
                    { wch: 12 },
                    { wch: 13 },
                    { wch: 15 },
                    { wch: 10 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'PrepareSupplyByDate_' + returnDate(new Date(), 8);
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
                            var data1 = JSON.parse(_data[i][17]);
                            data[i] = [
                                { v: self.bodyExcelIf(data1.supplyStatus, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productionOrderID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.productionOrderRequestedStartDate, 2), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1, }, z: "dd/mm/yyyy" },
                                { v: self.bodyExcelIf(data1.productionOrderRequestedEndDate, 2), t: "d", s: { alignment: alignmentStyle1, border: borderStyle1, }, z: "dd/mm/yyyy" },
                                { v: self.bodyExcelIf(data1.productName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.taskID, 3), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.status, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.inputProduct, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.inputProductName, 0), t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.sourceAreaID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.supplyFullfillStatus, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.plannedQty, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;" },
                                { v: self.bodyExcelIf(data1.plannedUom, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(data1.preparePacking, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;" },
                                { v: self.bodyExcelIf(data1.packing, 0), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;" },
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
                        break;
                    case 1:
                        data = returnDate(_data, 4);
                        break;
                    case 2:
                        if (_data != "" && _data != null) {
                            var data1 = new Date(_data)
                            data1 = data1.setSeconds(data1.getSeconds() - 4);
                            var data2 = new Date(data1);
                            data2 = data2.setHours(data2.getHours() - 7);
                            data = new Date(data2).toISOString();
                        }
                        break;
                    case 3:
                        if (_data != 0) {
                            data = _data;
                        } else {
                            data = "";
                        }
                        break;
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

            $("input[name=set1]").on('keyup', function (e) {
                if (e.keyCode == 13) {
                    self.clickSearchData1();
                }
            });

            $("input[name=radio1]").on('change', function () {
                var radio = document.getElementsByName('radio1')
                var set1 = document.getElementsByName('set1')
                var set2 = document.getElementsByName('set2')
                table1.clear().draw();
                table2.clear().draw();
                set1[0].value = "";
                if (radio[0].checked) {
                    document.getElementById('btnPrintAll').classList.add('disabled');
                    self.showData = true;
                    set1[0].disabled = false
                    set1[0].focus();
                    set1[1].disabled = false
                    set2[0].disabled = true
                    set2[0].selectedIndex = "0";
                    set2[1].disabled = true
                    set2[2].disabled = true
                    set2[3].disabled = true
                    set2[4].disabled = true
                } else if (radio[1].checked) {
                    set1[0].disabled = true
                    set1[1].disabled = true
                    set2[0].disabled = false
                    set2[1].disabled = false
                    set2[2].disabled = false
                    set2[3].disabled = false
                    set2[4].disabled = false
                }
                setTimeout(function () { $scope.$apply(); }, 100);
            });

            $('#select1').on('change', '', function () {
                table1.clear().draw();
                table2.clear().draw();
                self.dataApi1 = [];
                dataApi1 = [];
                switch (this.value) {
                    case '0': self.showData = true; break;
                    case '1': self.showData = false; document.getElementById('btnPrintAll').classList.add('disabled'); break;
                }
                setTimeout(function () { $scope.$apply(); }, 100);
            });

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
                minDate: document.getElementById('inputFDate').value,
                startDate: document.getElementById('inputFDate').value,
                showDropdowns: true,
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
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[17]);
                var n = Base64.encode(data2.productionOrderID.toString());
                window.open('/viewsReport/R_Purchase_PrepareSupplyByDateOrderId.html?' + n, '_blank');
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[17]);
                dataReData = ["", ""];
                dataReData[0] = data2.productionOrderID;
                dataReData[1] = data2.productID;
                $('#modalReData').modal('show');
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(1)', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data1 = table2.row(index).data();
                var data2 = JSON.parse(data1[1])
                var row = table2.row(index);

                $(this).parents('tr').removeClass('odd');
                $(this).parents('tr').removeClass('even');

                if ($(this).parents('tr').attr('class') == '') {
                    $(this).parents('tr').addClass('opne');
                    row.child(self.formatTable2(data2), ['p-0']).show();
                } else if ($(this).parents('tr').attr('class') == 'opne') {
                    $(this).parents('tr').removeClass('opne');
                    row.child.hide();
                }
            });

            document.getElementById("divLoading").style.display = "none";

        }]);