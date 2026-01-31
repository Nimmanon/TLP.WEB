//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {

            var self = this;
            var sendDataTab = 0;
            var dataApi1 = [];
            var dataApi2 = [];
            var dataApi3 = [];
            var dataApi4 = [];
            var sendData1 = ["", 0];
            var excelData1 = [];
            let controller1;
            let signal1;
            let controller2;
            let signal2;
            let timeloop1;
            let timeloop2;
            let timeloop3;
            var deleteData = '';
            var array = [];
            var idName = '';

            bsCustomFileInput.init();

            $('#input1').on('click', '', function () {
                if (this.value != "") {
                    this.value = "";
                    $(this).next('.custom-file-label').html('Choose file');
                }
            });

            document.getElementById('input1').addEventListener('change', function (e) {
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
                                    if (worksheet['A1'].v.toUpperCase() != 'DELIVERYDATE') {
                                        pass = false;
                                    }
                                    if (worksheet['B1'].v.toUpperCase() != 'PERIODWEEK') {
                                        pass = false;
                                    }
                                    if (worksheet['C1'].v.toUpperCase() != 'PURCHASEORDERID') {
                                        pass = false;
                                    }
                                    if (worksheet['D1'].v.toUpperCase() != 'PURCHASEORDERITEMID') {
                                        pass = false;
                                    }
                                    if (worksheet['E1'].v.toUpperCase() != 'PRODUCTID') {
                                        pass = false;
                                    }
                                    if (worksheet['F1'].v.toUpperCase() != 'UNITID') {
                                        pass = false;
                                    }
                                    if (worksheet['G1'].v.toUpperCase() != 'CONFIRMQUANTITY') {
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
                                            if (worksheetA !== undefined || worksheetB !== undefined || worksheetC !== undefined || worksheetD !== undefined || worksheetE !== undefined || worksheetF !== undefined || worksheetG !== undefined) {
                                                var A = worksheetA === undefined ? "" : typeof worksheetA.v == "number" ? new Date(Math.round((worksheetA.v - 25569) * 86400 * 1000)).toISOString() : returnDate(worksheetA.v, 2);
                                                var B = worksheetB === undefined ? "" : worksheetB.v;
                                                var C = worksheetC === undefined ? "" : worksheetC.v;
                                                var D = worksheetD === undefined ? "" : worksheetD.v;
                                                var E = worksheetE === undefined ? "" : worksheetE.v;
                                                var F = worksheetF === undefined ? "" : worksheetF.v;
                                                var G = worksheetG === undefined ? "" : worksheetG.v;
                                                excelData1[excelData1.length] = {
                                                    "pC_BalanceMat_HeaderId": sendData1[0],
                                                    "deliveryDate": A,
                                                    "PeriodWeek": B,
                                                    "purchaseOrderId": C,
                                                    "purchaseOrderItemId": D,
                                                    "productId": E,
                                                    "unitId": F,
                                                    "confirmQuantity": G,
                                                };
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
                } catch (err) {
                    $('#modalInputExcelError').modal('show');
                }
            });

            this.searchTable1 = function () {
                $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([2], i);
                    if (r) {
                        switch (i) {
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:150px" />');
                        }
                        table1.column(i).search("").draw();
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
            }

            this.searchTable2 = function () {
                $('#table2 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([0, 2, 3, 4, 8, 9, 10, 11], i);
                    if (r) {
                        switch (i) {
                            case 0:
                                $(this).html('<div class="icheck-primary my-0"><input type="checkbox" style="width:0px" id="checkbox2"><label for="checkbox2">Data</label></div>');
                                break;
                            case 2: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:70px" />'); break;
                            case 4: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:100px" />'); break;
                            case 9: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:80px" />'); break;
                            case 11: $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:50px" />'); break;
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:150px" />');
                        }
                        if (i == 0) {
                            $.fn.dataTable.ext.search = [];
                            $('#checkbox2', this).on('change', function () {
                                checkbox2 = this.checked;
                                $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                    if (settings.sTableId === 'table2') {
                                        var data1 = data[17];
                                        if (data1 !== undefined) {
                                            var jsonText = JSON.parse(data1)
                                            if (checkbox2) {
                                                if (jsonText.confirmDetail.length != 0) {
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
                            table2.column(i).search("").draw();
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
            }

            this.searchTable3 = function () {
                $('#table3 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([0, 1, 2, 5, 6], i);
                    if (r) {
                        switch (i) {
                            default:
                                $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:150px" />');
                        }
                        table3.column(i).search("").draw();
                        $('input.search', this).on('keyup change clear', function () {
                            if (table3.column(i).search() !== this.value) {
                                table3
                                    .column(i)
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    }
                });
            }

            var table1 = $("#table1").DataTable({
                'columnDefs': [
                    { 'targets': [11], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                'columnDefs': [
                    { 'targets': [17], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table3 = $("#table3").DataTable({
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            self.searchTable1();

            this.showData1 = true;
            this.postData = {};
            this.showNameID = "";

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/BalanceRM_View/BalanceMatHeader',
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
                    self.dataTable1();
                    timeloop3 = setTimeout(function () {
                        self.getDataApi1();
                    }, 60 * 1000);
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
                var info1 = table1.page.info();
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataApi1.length; i++) {
                    var col = [];
                    col[0] = self.returnFormatTable1(dataApi1[i], i, 0);
                    col[1] = dataApi1[i].id;
                    col[2] = dataApi1[i].name;
                    col[3] = returnDate(dataApi1[i].createDate, 4);
                    col[4] = returnDate(dataApi1[i].lastChangeDate, 4);
                    col[5] = self.returnFormatTable1(dataApi1[i].dumpForecast, i, 1);
                    col[6] = self.returnFormatTable1(dataApi1[i].dumpSupply, i, 1);
                    col[7] = self.returnFormatTable1(dataApi1[i].dumpPurchaseMonitor, i, 1);
                    col[8] = self.returnFormatTable1(dataApi1[i].dumpStockOnhand, i, 1);
                    col[9] = self.returnFormatTable1(dataApi1[i].dumpQuantityConversions, i, 1);
                    col[10] = dataApi1[i].balanceForecast;
                    col[11] = JSON.stringify(dataApi1[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw(false);
                var info2 = table1.page.info();
                if (info1.page > (info2.pages - 1)) {
                    table1.page(info2.pages - 1).draw(false);
                } else {
                    table1.page(info1.page).draw(false);
                }
            }

            this.clickBack = function () {
                sendDataTab--;
                if (sendDataTab == 0) {
                    clearTimeout(timeloop1);
                    clearTimeout(timeloop2);
                    controller1.abort();
                    if (controller2 !== undefined) {
                        controller2.abort();
                    }
                    self.showData1 = true;
                    self.searchTable1();
                    self.getDataApi1();
                    setTimeout(function () { $scope.$apply(); }, 10);
                } else {
                    self.nextBackTab();
                }
            }

            this.clickNext = function () {
                sendDataTab++;
                if (sendDataTab == 3) {
                    clearTimeout(timeloop1);
                    clearTimeout(timeloop2);
                    controller1.abort();
                    controller2.abort();
                    self.showData1 = true;
                    self.searchTable1();
                    self.getDataApi1();
                    setTimeout(function () { $scope.$apply(); }, 10);
                } else {
                    self.nextBackTab();
                }
            }

            this.nextBackTab = function () {
                var li1 = document.getElementsByName('li1')
                var div1 = document.getElementsByName('div1')
                for (var i = 0; i < li1.length; i++) {
                    li1[i].classList.remove('active');
                    div1[i].classList.remove('show');
                    div1[i].classList.remove('active');
                }
                li1[sendDataTab - 1].classList.add('active');
                div1[sendDataTab - 1].classList.add('show');
                div1[sendDataTab - 1].classList.add('active');

                switch (sendDataTab) {
                    case 1:
                        document.getElementById("divLoadingTab1").style.display = "block";
                        controller1 = new AbortController();
                        signal1 = controller1.signal;
                        self.getDataApi2();
                        break;
                    case 2:
                        document.getElementById("divLoadingTab2").style.display = "block";
                        controller2 = new AbortController();
                        signal2 = controller2.signal;
                        self.getDataApi3();
                        break;
                }
                setTimeout(function () {
                    $scope.$apply();
                }, 10);
            }

            this.getDataApi2 = function () {
                fetch(linkAPI() + '/apiTLP/BalanceRM_View/BalanceMat_PurchaseOrderConfirm?HeaderId=' + sendData1[0], {
                    method: 'get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal1,
                }).then((response) => response.json())
                    .then((data) => {
                        dataApi2 = [];
                        dataApi2 = data;
                        document.getElementById('timeUP1').value = returnDate(new Date(), 4);
                        self.dataTable2();
                        timeloop1 = setTimeout(function () {
                            self.getDataApi2();
                        }, 60 * 1000);
                        document.getElementById("divLoadingTab1").style.display = "none";
                    }).catch(function (err) {
                        console.log(err);
                        document.getElementById("divLoadingTab1").style.display = "none";
                    });
            }

            this.dataTable2 = function () {
                var info1 = table2.page.info();
                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < dataApi2.length; i++) {
                    var col = [];
                    col[0] = self.returnFormatTable2(dataApi2[i], i, 0);
                    col[1] = self.returnFormatTable2(dataApi2[i], i, 1);
                    col[2] = dataApi2[i].supplierId;
                    col[3] = dataApi2[i].supplierName;
                    col[4] = dataApi2[i].purchaseOrderId;
                    col[5] = dataApi2[i].purchaseorderItemId;
                    col[6] = returnDate(dataApi2[i].purchaseOrderCreateDate, 4);
                    col[7] = returnDate(dataApi2[i].deliveryDate, 4);
                    col[8] = dataApi2[i].productId;
                    col[9] = dataApi2[i].productName;
                    col[10] = dataApi2[i].periodWeek;
                    col[11] = dataApi2[i].unitId;
                    col[12] = self.returnFormatTable2(dataApi2[i].orderedQuantity, '', 2);
                    col[13] = self.returnFormatTable2(dataApi2[i].deliveredQuantity, '', 2);
                    col[14] = self.returnFormatTable2(dataApi2[i].remainQuantity, '', 2);
                    col[15] = self.returnFormatTable2(dataApi2[i].confirmQuantity, '', 2);
                    col[16] = self.returnFormatTable2(dataApi2[i].balanceQuantity, '', 2);
                    col[17] = JSON.stringify(dataApi2[i]);
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw(false);
                for (var i = 0; i < array.length; i++) {
                    table2.row(array[i]).child.hide();
                    if (dataApi2[array[i]].confirmDetail.length != 0) {
                        table2.row(array[i]).child(format1(dataApi2[array[i]], array[i])).show();
                    }
                }
                var info2 = table2.page.info();
                if (info1.page > (info2.pages - 1)) {
                    table2.page(info2.pages - 1).draw(false);
                } else {
                    table2.page(info1.page).draw(false);
                }
            }

            this.getDataApi3 = function () {
                fetch(linkAPI() + '/apiTLP/BalanceRM_View/BalanceMat_Confirms?HeaderId=' + sendData1[0], {
                    method: 'get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    signal: signal2,
                }).then((response) => response.json())
                    .then((data) => {
                        dataApi3 = [];
                        dataApi3 = data;
                        document.getElementById('timeUP2').value = returnDate(new Date(), 4);
                        self.dataTable3();
                        timeloop2 = setTimeout(function () {
                            self.getDataApi3();
                        }, 60 * 1000);
                        document.getElementById("divLoadingTab2").style.display = "none";
                    }).catch(function (err) {
                        console.log(err);
                        document.getElementById("divLoadingTab2").style.display = "none";
                    });
            }

            this.dataTable3 = function () {
                var info1 = table3.page.info();
                table3.clear().draw();
                var dataTable3 = [];
                for (var i = 0; i < dataApi3.length; i++) {
                    var col = [];
                    col[0] = dataApi3[i].productId;
                    col[1] = dataApi3[i].productName;
                    col[2] = dataApi3[i].purchaseOrderId;
                    col[3] = dataApi3[i].purchaseorderItemId;
                    col[4] = returnDate(dataApi3[i].confirmDate, 4);
                    col[5] = dataApi3[i].periodWeek;
                    col[6] = dataApi3[i].unitId;
                    col[7] = returnNumber(dataApi3[i].confirmQuantity, 1);
                    dataTable3[i] = col;
                }
                table3.rows.add(dataTable3).draw(false);
                var info2 = table3.page.info();
                if (info1.page > (info2.pages - 1)) {
                    table3.page(info2.pages - 1).draw(false);
                } else {
                    table3.page(info1.page).draw(false);
                }
            }

            this.clickCheckSave = function () {
                var name1 = document.getElementsByName('inputName1');
                self.postData.deliveryDate = returnDate(document.getElementById('inputFDate').value, 2);
                self.postData.confirmQuantity = returnNumber(name1[5].value, 3);

                if (self.postData.confirmQuantity <= sendData1[1]) {
                    $('#modalSave1').modal('show');
                } else {
                    $('#modalError1').modal('show');
                }
            }

            this.clickSave1 = function () {
                clearTimeout(timeloop1);
                controller1.abort();
                controller1 = new AbortController();
                signal1 = controller1.signal;
                self.postDataApi1();
            }

            this.postDataApi1 = function () {
                var data = JSON.stringify(self.postData);
                $('#modalEdit').modal('hide');
                $('#modalSave1').modal('hide');
                document.getElementById("divLoadingTab1").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/BalanceRM_Data/Create_PurchaseItemConfirm?HeaderId=' + sendData1[0],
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
                });
            }

            this.clickImport = function () {
                if (excelData1.length != 0) {
                    $('#modalMessage').modal('show');
                }
            }

            this.clickSave2 = function () {
                $('#modalMessage').modal('hide');
                document.getElementById("divLoadingTab1").style.display = "block";
                self.postDataApi2();
            }

            this.postDataApi2 = function () {
                var data = JSON.stringify(excelData1);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/BalanceRM_Data/Import_PurchaseItemConfirm?HeaderId=' + sendData1[0],
                    data: data,
                }).then(function successCallback(response) {
                    excelData1 = [];
                    $('#input1').next('.custom-file-label').html('Choose file');
                    self.getDataApi2();
                }, function (response) {
                    console.log(response);
                    if (response.status == 400) {
                        self.modalMessage.method = response.config.method;
                        self.modalMessage.url = response.config.method;
                        self.modalMessage.status = response.status;
                        self.modalMessage.statusText = response.statusText;
                        self.modalMessage.xhrStatus = response.xhrStatus;
                        if (response.data.error !== undefined) {
                            self.modalMessage.data = response.data.replace('\r\n', '');
                        } else {
                            var data1 = _.keys(response.data);
                            var r = 'Excel ข้อมูลไม่ถูกต้องตรวจสอบ\r\n' + response.data;
                            //for (var i = 0; i < data1.length; i++) {
                            //    var data2 = data1[i].split('.');
                            //    if (data2[1].toUpperCase() == 'DELIVERYDATE') {
                            //        r += 'A' + data2[0] + ' : ' + response.data.errors[data1[i]][0] + '\r\n'
                            //    }
                            //    if (data2[1].toUpperCase() == 'PERIODWEEK') {
                            //        r += 'B' + data2[0] + ' : ' + response.data.errors[data1[i]][0] + '\r\n'
                            //    }
                            //    if (data2[1].toUpperCase() == 'PURCHASEORDERID') {
                            //        r += 'C' + data2[0] + ' : ' + response.data.errors[data1[i]][0] + '\r\n'
                            //    }
                            //    if (data2[1].toUpperCase() == 'PURCHASEORDERITEMID') {
                            //        r += 'D' + data2[0] + ' : ' + response.data.errors[data1[i]][0] + '\r\n'
                            //    }
                            //    if (data2[1].toUpperCase() == 'PRODUCTID') {
                            //        r += 'E' + data2[0] + ' : ' + response.data.errors[data1[i]][0] + '\r\n'
                            //    }
                            //    if (data2[1].toUpperCase() == 'UNITID') {
                            //        r += 'F' + data2[0] + ' : ' + response.data.errors[data1[i]][0] + '\r\n'
                            //    }
                            //    if (data2[1].toUpperCase() == 'CONFIRMQUANTITY') {
                            //        r += 'G' + data2[0] + ' : ' + response.data.errors[data1[i]][0] + '\r\n'
                            //    }
                            //}
                            self.modalMessage.data = r;
                        }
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
                    $('#input1').next('.custom-file-label').html('Choose file');
                    document.getElementById("divLoadingTab1").style.display = "none";
                });
            }

            this.clickRefreshAPI1 = function () {
                document.getElementById("divLoadingTab1").style.display = "block";
                clearTimeout(timeloop1);
                controller1.abort();
                controller1 = new AbortController();
                signal1 = controller1.signal;
                self.getDataApi2();
            }

            this.clickRefreshAPI2 = function () {
                document.getElementById("divLoadingTab2").style.display = "block";
                clearTimeout(timeloop2);
                controller2.abort();
                controller2 = new AbortController();
                signal2 = controller2.signal;
                self.getDataApi3();
            }

            this.clickRefreshAPI3 = function () {
                document.getElementById("divLoading").style.display = "block";
                clearTimeout(timeloop3);
                self.getDataApi1();
            }

            this.clicDelete1 = function () {
                $('#modalDelete1').modal('hide');
                self.deleteDataApi1();
            }

            this.deleteDataApi1 = function () {
                document.getElementById("divLoadingTab1").style.display = "block";
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/BalanceRM_Data/Deleate_PurchaseItemConfirm?Id=' + deleteData,
                }).then(function successCallback(response) {
                    self.clickRefreshAPI1();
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
                    document.getElementById("divLoadingTab1").style.display = "none";
                });
            }

            this.returnFormatTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button type="button" class="btn btn-warning py-0">Edit</button>';
                        break;
                    case 1:
                        switch (data) {
                            case 0: r = '<span class="badge bg-danger" style="font-size:16px">Error</span>'; break;
                            case 1: r = "Wait"; break;
                            case 2: r = "Dump Data"; break;
                            case 3: r = "Success"; break;
                        }
                        break;
                }
                return r;
            }

            this.returnFormatTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data.confirmDetail.length != 0) {
                            var a = _.contains(array, index);
                            if (a) {
                                r = '<button class="btn p-0"><i class="fa fa-circle-minus text-danger" style="font-size: 20px;"></i></button>';
                            } else {
                                r = '<button class="btn p-0"><i class="fa fa-circle-plus text-success" style="font-size: 20px;"></i></button>';
                            }
                        }
                        //if (idName != "" || idName == 0) {
                        //    if (index == idName) {
                        //        table2.row(index).child.hide();
                        //        if (data.confirmDetail.length != 0) {
                        //            table2.row(index).child(format1(data, index)).show();
                        //            idName = '';
                        //        }
                        //    }
                        //}

                        break;
                    case 1:
                        r = '<button type="button" class="btn btn-warning py-0 px-1">Confirm</button>';
                        break;
                    case 2:
                        if (data == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(data, 1);
                        }
                        break;
                }
                return r;
            }

            this.clickExcel1 = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi4()
            }

            this.getDataApi4 = function () {
                fetch(linkAPI() + '/apiTLP/BalanceRM_View/BalanceMat_Confirms?HeaderId=' + sendData1[0], {
                    method: 'get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                }).then((response) => response.json())
                    .then((data) => {
                        dataApi4 = [];
                        dataApi4 = data;
                        self.getFileExcel1_1();
                    }).catch(function (err) {
                        console.log(err);
                        document.getElementById("divLoading").style.display = "none";
                    });
            }

            this.getFileExcel1_1 = function () {
                var sheet = '';
                var maxCol = 7;
                var maxRow = 1;
                var dataHeader = [
                    [
                        'deliveryDate',
                        'PeriodWeek',
                        'purchaseOrderId',
                        'purchaseOrderItemId',
                        'productId',
                        'unitId',
                        'confirmQuantity'
                    ]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = dataApi4;
                var jsonBody = self.bodyExcelData(dataBody, 0);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 12 },
                    { wch: 13 },
                    { wch: 16 },
                    { wch: 20 },
                    { wch: 22 },
                    { wch: 10 },
                    { wch: 16 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'Template_BalanceMatPurchaseOrderConfirm_' + returnDate(new Date(), 8);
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
                var style1 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    }
                }

                var style2 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'left',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    }
                }

                var style3 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'right',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    }
                }

                //-----
                var data = [];
                //-----
                switch (_n) {
                    case 0:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: self.bodyExcelIf(returnDate(_data[i].confirmDate, 0), 4), t: "d", s: style1, z: "dd/mm/yyyy" },//;วันนี้
                                { v: "-", t: "s", s: style1, },
                                { v: self.bodyExcelIf(_data[i].purchaseOrderId, 0), t: "s", s: style1, },
                                { v: self.bodyExcelIf(_data[i].purchaseorderItemId, 0), t: "s", s: style1, },
                                { v: self.bodyExcelIf(_data[i].productId, 0), t: "s", s: style1, },
                                { v: self.bodyExcelIf(_data[i].unitId, 0), t: "s", s: style1, },
                                { v: self.bodyExcelIf(_data[i].confirmQuantity, 1), t: "n", s: style3, z: '#,##0.00;-#,##0.00;0' },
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
                        if (_data == "-") {
                            data = 0;
                        } else {
                            data = returnNumber(_data, 2);
                        }
                        break;
                    case 2:
                        if (_data != "") {
                            var data1 = new Date(returnDate(_data, 11));//เอาเวลา
                            data1.setSeconds(data1.getSeconds() - 4);
                            data = new Date(data1).toISOString();
                        } else {
                            data = "";
                        }
                        break;
                    case 3:
                        if (_data != "") {
                            data = "d";
                        } else {
                            data = "n";
                        }
                        break;
                    case 4:
                        if (_data != "") {
                            var data1 = new Date(returnDate(_data, 9));//ไม่เอาเวลา
                            data1.setSeconds(data1.getSeconds() - 4);
                            data1 = new Date(data1);
                            data1.setHours(data1.getHours() - 7);
                            data = new Date(data1).toISOString();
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

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[11]);
                self.showData1 = false;
                self.showNameID = data2.id;
                sendData1[0] = data2.id;
                sendDataTab = 1;
                array = [];
                clearTimeout(timeloop3);
                table2.clear().draw();
                table3.clear().draw();
                self.searchTable2();
                self.searchTable3();
                self.nextBackTab();
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(1) button i', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data1 = table2.row(index).data();
                var data2 = JSON.parse(data1[17]);

                var td = $(this)
                td[0].className = "";
                var row = table2.row(td.closest('tr'));
                if (row.child.isShown()) {
                    row.child.hide();
                    array = _.without(array, index);
                    td[0].className = "fa fa-circle-plus text-success";
                } else {
                    array.push(index);
                    row.child(format1(data2, index)).show();
                    td[0].className = "fa fa-circle-minus text-danger";
                }
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(2) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data1 = table2.row(index).data();
                var data2 = JSON.parse(data1[17]);
                sendData1[1] = data2.balanceQuantity;
                idName = "";
                idName = index;
                array.push(index);
                self.postData = {
                    "pC_BalanceMat_HeaderId": sendData1[0],
                    "deliveryDate": data2.deliveryDate,
                    "PeriodWeek": data2.periodWeek,
                    "purchaseOrderId": data2.purchaseOrderId,
                    "purchaseOrderItemId": data2.purchaseorderItemId,
                    "productId": data2.productId,
                    "unitId": data2.unitId,
                    "confirmQuantity": 0,
                };
                var name1 = document.getElementsByName('inputName1');
                name1[0].value = self.postData.purchaseOrderId;
                name1[1].value = self.postData.purchaseOrderItemId;
                name1[2].value = self.postData.productId;
                name1[3].value = data2.productName;
                name1[4].value = self.postData.unitId;
                name1[5].value = self.postData.confirmQuantity;

                var startDate = returnDate(new Date(), 0);

                $('#inputFDate').daterangepicker({
                    autoApply: true,
                    singleDatePicker: true,
                    showDropdowns: true,
                    startDate: startDate,
                    minDate: startDate,
                    locale: {
                        format: 'DD/MM/YYYY'
                    }
                });

                $('#modalEdit').modal('show');
            });

            $('#table2 tbody').on('click', 'tr td table tbody button', function () {
                deleteData = '';
                idName = '';
                deleteData = this.id;
                idName = this.name;
                $('#modalDelete1').modal('show');
            });

            function format1(data1, l) {
                var r = '<div class="row m-2" >' +
                    '<div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">' +
                    '<table border="0" style="width: 100%;"><thead>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;">#</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Confirm Date</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Period Week</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Confirm Quantity</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Create Date</th>' +
                    '</tr></thead><tbody>';

                for (var i = 0; i < data1.confirmDetail.length; i++) {
                    r += '<tr >' +
                        '<td style="text-align:center"><button type="button" class="btn btn-danger py-0 px-1" name="' + l + '" id="' + data1.confirmDetail[i].id + '">Delete</button></td>' +
                        '<td style="text-align:center">' + returnDate(data1.confirmDetail[i].confirmDate, 4) + '</td>' +
                        '<td style="text-align:center">' + data1.confirmDetail[i].periodWeek + '</td>' +
                        '<td style="text-align:right">' + returnNumber(data1.confirmDetail[i].confirmQuantity, 1) + '</td>' +
                        '<td style="text-align:center">' + returnDate(data1.confirmDetail[i].createDate, 4) + '</td>' +
                        '</tr>';
                }

                r += '</tbody></table>' +
                    '</div>' +
                    '</div>';
                return r
            };

            self.getDataApi1();

        }]);

