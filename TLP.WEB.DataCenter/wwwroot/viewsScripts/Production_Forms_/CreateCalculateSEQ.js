//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var storeDataSet1 = [];
            var sendPostDataApi1 = {};
            var sendPutDataApi1 = {};
            var excelData1 = [];
            var excelData2 = [];

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: fit-content;" />');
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
                var r = _.contains([0, 1, 2], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: fit-content;" />');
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

            $('#table3 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([2, 3, 5], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: fit-content;" />');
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

            $('#table4 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: fit-content;" />');
                    $('input.search', this).on('keyup change clear', function () {
                        if (table4.column(i).search() !== this.value) {
                            table4
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
            });

            $('#table5 thead tr:nth-of-type(4) th').each(function (i) {
                var r = _.contains([1, 2, 3], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: fit-content;" />');
                    $('input.search', this).on('keyup change clear', function () {
                        if (table5.column(i).search() !== this.value) {
                            table5
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
            });

            var table1 = $("#table1").DataTable({
                "buttons": [
                    {
                        'text': 'Dump Temporary',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.checkTab2_1();
                        }
                    }, {
                        'text': 'Delete Temporary',
                        'className': 'btn btn-danger mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.checkTab2_2();
                        }
                    }, {
                        'text': '<i class="fa-solid fa-file-excel"></i> Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel1();
                            }, 100);
                        }
                    },
                ],
                "columnDefs": [
                    { 'targets': [6], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                "buttons": [
                    {
                        'text': '<i class="fa-solid fa-file-excel"></i> Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel2();
                            }, 100);
                        }
                    },
                ],
                "columnDefs": [
                    { 'targets': [10], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table3 = $("#table3").DataTable({
                "buttons": [
                    {
                        'text': '<i class="fa-solid fa-file-excel"></i> Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel3();
                            }, 100);
                        }
                    },
                ],
                "columnDefs": [
                    { 'targets': [9], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table4 = $("#table4").DataTable({
                "buttons": [
                    {
                        'text': 'Dump Supply Open',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.checkTab5_1();
                        }
                    }, {
                        'text': 'Delete Supply Open',
                        'className': 'btn btn-danger mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.checkTab5_2();
                        }
                    }, {
                        'text': '<i class="fa-solid fa-file-excel"></i> Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel4();
                            }, 100);
                        }
                    },
                ],
                "columnDefs": [
                    { 'targets': [4], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table5 = $("#table5").DataTable({
                "createdRow": function (row, data, index) {
                    if (data[6] != "-") {
                        $('td', row).eq(6).css("background-color", "#D9D9D9");
                        $('td', row).eq(6).css("color", "#C00000");
                    }
                    if (data[12] != "-") {
                        $('td', row).eq(12).css("background-color", "#D9D9D9");
                        $('td', row).eq(12).css("color", "#C00000");
                    }
                    if (data[20] != "-") {
                        $('td', row).eq(20).css("background-color", "#D9D9D9");
                        $('td', row).eq(20).css("color", "#C00000");
                    }
                    if (data[26] != "-") {
                        $('td', row).eq(26).css("background-color", "#D9D9D9");
                        $('td', row).eq(26).css("color", "#C00000");
                    }
                },
                "buttons": [
                    {
                        'text': 'Calculate Supply',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.checkTab6_1();
                        }
                    }, {
                        'text': '<i class="fa-solid fa-file-excel"></i> Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel5();
                            }, 100);
                        }
                    }, {
                        'text': 'Force Complete',
                        'className': 'btn btn-primary float-right mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.checkTab6_2();
                        }
                    },
                ],
                "columnDefs": [
                    { 'targets': [33], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            bsCustomFileInput.init();

            $('#input4').on('click', '', function () {
                if (this.value != "") {
                    this.value = "";
                    $(this).next('.custom-file-label').html('Choose file');
                }
            });

            document.getElementById('input4').addEventListener('change', function (e) {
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
                                    if (worksheet['A1'].v.toUpperCase() != 'MATERIALID') {
                                        pass = false;
                                    }
                                    if (worksheet['B1'].v.toUpperCase() != 'STORAGELOCATION') {
                                        pass = false;
                                    }
                                    if (worksheet['C1'].v.toUpperCase() != 'ONHANDSTOCK') {
                                        pass = false;
                                    }
                                    if (worksheet['D1'].v.toUpperCase() != 'ADJREMARK') {
                                        pass = false;
                                    }
                                    if (pass) {
                                        for (var i = 2; i <= parseInt(maxNum); i++) {
                                            var worksheetA = worksheet['A' + i];
                                            var worksheetB = worksheet['B' + i];
                                            var worksheetC = worksheet['C' + i];
                                            var worksheetD = worksheet['D' + i];
                                            if (worksheetA !== undefined || worksheetB !== undefined || worksheetC !== undefined || worksheetD !== undefined) {
                                                var A = worksheetA === undefined ? "" : worksheetA.v;
                                                var B = worksheetB === undefined ? "" : worksheetB.v;
                                                var C = worksheetC === undefined ? "" : worksheetC.v;
                                                var D = worksheetD === undefined ? "" : worksheetD.v;
                                                excelData1[excelData1.length] = {
                                                    "caL_SeqProduction_HeaderId": storeDataSet1[0].id,
                                                    "materialID": A,
                                                    "storageLocation": B,
                                                    "onhandStock": C,
                                                    "adjRemark": D,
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

            $('#input5').on('click', '', function () {
                if (this.value != "") {
                    this.value = "";
                    $(this).next('.custom-file-label').html('Choose file');
                }
            });

            document.getElementById('input5').addEventListener('change', function (e) {
                try {
                    var l1 = document.getElementsByName('input5')
                    excelData2 = [];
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
                                    if (worksheet['A1'].v.toUpperCase() != 'DUEDELIVERY') {
                                        pass = false;
                                    }
                                    if (worksheet['B1'].v.toUpperCase() != 'REQUESTEND') {
                                        pass = false;
                                    }
                                    if (worksheet['C1'].v.toUpperCase() != 'DOCID') {
                                        pass = false;
                                    }
                                    if (worksheet['D1'].v.toUpperCase() != 'CUSTOMERNAME') {
                                        pass = false;
                                    }
                                    if (worksheet['E1'].v.toUpperCase() != 'TAGLOCATION') {
                                        pass = false;
                                    }
                                    if (worksheet['F1'].v.toUpperCase() != 'ORDERPRODUCTTYPE') {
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
                                            if (worksheetA !== undefined ||
                                                worksheetB !== undefined ||
                                                worksheetC !== undefined ||
                                                worksheetD !== undefined ||
                                                worksheetE !== undefined ||
                                                worksheetF !== undefined) {

                                                var A = worksheetA === undefined ? "" : typeof worksheetA.v == "number" ? new Date(Math.round((worksheetA.v - 25569) * 86400 * 1000)).toISOString() : returnDate(worksheetA.v, 2);
                                                var B = worksheetB === undefined ? "" : typeof worksheetB.v == "number" ? new Date(Math.round((worksheetB.v - 25569) * 86400 * 1000)).toISOString() : returnDate(worksheetB.v, 2);
                                                var C = worksheetC === undefined ? "" : worksheetC.v;
                                                var D = worksheetD === undefined ? "" : worksheetD.v;
                                                var E = worksheetE === undefined ? "" : worksheetE.v;
                                                var F = worksheetF === undefined ? "" : worksheetF.v;

                                                excelData2[excelData2.length] = {
                                                    "caL_SeqProduction_HeaderId": storeDataSet1[0].id,
                                                    "dueDelivery": A,
                                                    "requestEnd": B,
                                                    "productionProposal": l1[0].checked,
                                                    "productionRequest": l1[1].checked,
                                                    "productionOrder": l1[2].checked,
                                                    "docID": C,
                                                    "customerName": D,
                                                    "tagLocation": E,
                                                    "orderProductType": F,
                                                }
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

            this.showNewData = true;

            this.calComplete = false;

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickNewData = function () {
                var i1 = document.getElementsByName('input1')
                for (var i = 0; i < i1.length; i++) {
                    switch (i) {
                        case 0: i1[0].value = ""; break;
                        case 1: i1[1].value = ""; break;
                        case 2: i1[2].value = ""; break;
                        case 3: i1[3].checked = false; break;
                        case 4: i1[4].value = 0; break;
                        case 5: i1[5].selectedIndex = "0"; break;
                        case 6: i1[6].selectedIndex = "0"; break;
                    }
                }
                $('#modalNewData').modal('show');
            }

            this.clickPostDataApi1 = function () {
                var i1 = document.getElementsByName('input1')
                if (i1[0].value && i1[1].value && i1[2].value) {
                    sendPostDataApi1 = {};
                    sendPostDataApi1 = {
                        "seqPeriod": i1[0].value,
                        "seqName": i1[1].value,
                        "estimateDays": i1[2].value,
                        "bomChange": i1[3].checked,
                        "bomChangeRate": i1[4].value,
                        "wH_Level1": i1[5].value,
                        "wH_Level2": i1[6].value == null ? 'NULL' : i1[6].value,
                        "calComplete": false,
                        "createBy": "3605",
                        "createDate": returnDate(new Date(), 6),
                    };
                    self.postDataApi1();
                } else {
                    $('#modalMessageText').modal('show');
                }
            }

            this.postDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var data = JSON.stringify(sendPostDataApi1);

                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Create_PlanSEQ',
                    data: data,
                }).then(function successCallback(response) {
                    storeDataSet1 = [];
                    storeDataSet1 = response.data;
                    self.showNewData = false;
                    self.clickTab1(0);
                    setTimeout(function () { $scope.$apply(); }, 100);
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
                $('#modalNewData').modal('hide');
            }

            this.clickTab1 = function (n) {
                var data1 = document.getElementsByName('li1')
                var data2 = document.getElementsByName('div1')
                for (var i = 0; i < data1.length; i++) {
                    data1[i].classList.remove('active');
                }
                for (var i = 0; i < data2.length; i++) {
                    data2[i].classList.remove('show');
                    data2[i].classList.remove('active');
                }
                data1[n].classList.add('active');
                data2[n].classList.add('show');
                data2[n].classList.add('active');
                self.tabDataAll(n);
            }

            this.clickNextTab = function (n) {
                if (n != 6) {
                    self.clickTab1(n);
                } else {
                    window.open('/Production_Forms_/ViewCalculateSEQ', '_parent');
                }
            }

            this.clickBackTab = function (n) {
                self.clickTab1(n);
            }

            this.tabDataAll = function (n) {
                switch (n) {
                    case 0: self.getDataApi1(1); break;
                    case 1: self.getDataApi1(2); break;
                    case 2: self.getDataApi1(3); break;
                    case 3: self.getDataApi1(4); break;
                    case 4: self.getDataApi1(5); break;
                    case 5: self.getDataApi1(6); break;
                }
            }

            this.getDataApi1 = function (n) {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Cal_SeqProduction_Detail?HeaderId=' + storeDataSet1[0].id + '&Tab=' + n,
                }).then(function successCallback(response) {
                    storeDataSet1 = [];
                    storeDataSet1 = response.data;
                    switch (n) {
                        case 1: self.tabInput2(); break;
                        case 2: self.tabInput3(); break;
                        case 3: self.tabInput4(); break;
                        case 4: self.tabInput5(); break;
                        case 5: self.tabInput6(); break;
                        case 6: self.tabInput7(); break;
                    }
                    self.calComplete = storeDataSet1[0].calComplete;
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

            this.tabInput2 = function () {
                var data1 = document.getElementsByName('input2');
                data1[0].value = storeDataSet1[0].seqPeriod;
                data1[1].value = storeDataSet1[0].seqName;
                data1[2].value = storeDataSet1[0].estimateDays;
                data1[3].checked = storeDataSet1[0].bomChange;
                data1[4].value = storeDataSet1[0].bomChangeRate;

                data1[5].value = storeDataSet1[0].wH_Level1;
                data1[6].value = storeDataSet1[0].wH_Level2;
                data1[7].value = storeDataSet1[0].createBy;
                data1[8].value = returnDate(storeDataSet1[0].createDate, 4);
                if (self.calComplete) {
                    data1[4].disabled = true;
                } else {
                    if (storeDataSet1[0].bomChange) {
                        data1[4].disabled = false;
                    } else {
                        data1[4].disabled = true;
                    }
                }
                setTimeout(function () { $scope.$apply(); }, 100);
            }

            this.tabInput3 = function () {
                var data1 = document.getElementsByName('input3');
                data1[0].value = storeDataSet1[0].wH_Level1;
                data1[1].checked = storeDataSet1[0].wH_Level1_Dump_Complete;
                data1[2].value = storeDataSet1[0].wH_Level2;
                data1[3].checked = storeDataSet1[0].wH_Level2_Dump_Complete;
                if (self.calComplete) {
                    table1.buttons()[0].node.classList.add('disabled')
                    table1.buttons()[1].node.classList.add('disabled')
                } else {
                    table1.buttons()[0].node.classList.remove('disabled')
                    table1.buttons()[1].node.classList.remove('disabled')
                }
                self.dataTable1();
                setTimeout(function () { $scope.$apply(); }, 100);
            }

            this.tabInput4 = function () {
                self.dataTable2();
                setTimeout(function () { $scope.$apply(); }, 100);
            }

            this.tabInput5 = function () {
                self.dataTable3();
                setTimeout(function () { $scope.$apply(); }, 100);
            }

            this.tabInput6 = function () {
                if (self.calComplete) {
                    table4.buttons()[0].node.classList.add('disabled')
                    table4.buttons()[1].node.classList.add('disabled')
                } else {
                    table4.buttons()[0].node.classList.remove('disabled')
                    table4.buttons()[1].node.classList.remove('disabled')
                }
                self.dataTable4();
                setTimeout(function () { $scope.$apply(); }, 100);
            }

            this.tabInput7 = function () {
                $('#table5 thead tr:nth-of-type(2) th').each(function (i) {
                    var r = _.contains([0, 1, 2,3], i);
                    switch (i) {
                        case 0:
                            if (storeDataSet1[0].wH_Level1 != null) {
                                $(this).html('Level 1 ' + storeDataSet1[0].wH_Level1);
                            } else {
                                $(this).html('Level 1');
                            }
                            break;
                        case 1:
                            if (storeDataSet1[0].wH_Level2 != null) {
                                $(this).html('Level 2 ' + storeDataSet1[0].wH_Level2);
                            } else {
                                $(this).html('Level 2');
                            }
                            break;
                        case 2:
                            if (storeDataSet1[0].wH_Level1 != null) {
                                $(this).html('Level 1 ' + storeDataSet1[0].wH_Level1);
                            } else {
                                $(this).html('Level 1');
                            }
                            break;
                        case 3:
                            if (storeDataSet1[0].wH_Level2 != null) {
                                $(this).html('Level 2 ' + storeDataSet1[0].wH_Level2);
                            } else {
                                $(this).html('Level 2');
                            }
                            break;
                    }
                });
                if (self.calComplete) {
                    table5.buttons()[0].node.classList.add('disabled')
                    table5.buttons()[2].node.classList.add('disabled')
                } else {
                    table5.buttons()[0].node.classList.remove('disabled')
                    table5.buttons()[2].node.classList.remove('disabled')
                }
                self.dataTable5();
                setTimeout(function () { $scope.$apply(); }, 100);
            }

            this.dataTable1 = function () {
                var data1 = storeDataSet1[0].tab2_SeqProduction_StockOnhand;
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < data1.length; i++) {
                    var col = [];
                    col[0] = data1[i].storageLocation;
                    col[1] = data1[i].materialID;
                    col[2] = data1[i].materialName;
                    col[3] = returnNumber(data1[i].onhandStock, 1);
                    col[4] = data1[i].level1;
                    col[5] = data1[i].level2;
                    col[6] = JSON.stringify(data1[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.dataTable2 = function () {
                var data1 = storeDataSet1[0].tab3_SeqProduction_StockAdjust;
                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < data1.length; i++) {
                    var col = [];
                    col[0] = data1[i].storageLocation;
                    col[1] = data1[i].materialID;
                    col[2] = data1[i].materialName;
                    col[3] = returnNumber(data1[i].onhandStock, 1);
                    col[4] = data1[i].level1;
                    col[5] = data1[i].level2;
                    col[6] = data1[i].docID;
                    col[7] = data1[i].cal;
                    col[8] = data1[i].adj;
                    col[9] = data1[i].adjRemark;
                    col[10] = JSON.stringify(data1[i]);
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw();
            }

            this.dataTable3 = function () {
                var data1 = storeDataSet1[0].tab4_SeqProduction_Order;
                table3.clear().draw();
                var dataTable3 = [];
                for (var i = 0; i < data1.length; i++) {
                    var col = [];
                    col[0] = returnDate(data1[i].dueDelivery, 0);
                    col[1] = returnDate(data1[i].requestEnd, 0);
                    col[2] = data1[i].docID;
                    col[3] = data1[i].customerName;
                    col[4] = data1[i].tagLocation;
                    col[5] = data1[i].orderProductType;
                    col[6] = data1[i].productionProposal;
                    col[7] = data1[i].productionRequest;
                    col[8] = data1[i].productionOrder;
                    col[9] = JSON.stringify(data1[i]);
                    dataTable3[i] = col;
                }
                table3.rows.add(dataTable3).draw();
            }

            this.dataTable4 = function () {
                table4.clear().draw();
                if (storeDataSet1[0].tab5_SeqProduction_SupplyOpen != null) {
                    var data1 = storeDataSet1[0].tab5_SeqProduction_SupplyOpen;
                    var dataTable4 = [];
                    for (var i = 0; i < data1.length; i++) {
                        var col = [];
                        col[0] = data1[i].inputMaterialID;
                        col[1] = data1[i].materialName;
                        col[2] = data1[i].docID;
                        col[3] = returnNumber(data1[i].open, 1);
                        col[4] = JSON.stringify(data1[i]);
                        dataTable4[i] = col;
                    }
                    table4.rows.add(dataTable4).draw();
                }
            }

            this.dataTable5 = function () {
                table5.clear().draw();
                if (storeDataSet1[0].tab6_Seq != null) {
                    var data1 = storeDataSet1[0].tab6_Seq;
                    var dataTable5 = [];
                    for (var i = 0; i < data1.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable5(storeDataSet1[0].calComplete, i, 2);
                        col[1] = data1[i].docID;
                        col[2] = data1[i].inputMaterialID;
                        col[3] = data1[i].inputMaterialName;
                        col[4] = self.returnDataTable5(data1[i].open, i, 0);
                        col[5] = self.returnDataTable5(data1[i].bomRegular_StockLevel1_Onhand, i, 0);
                        col[6] = self.returnDataTable5(data1[i].bomRegular_StockLevel1_UsedBefore, i, 0);
                        col[7] = self.returnDataTable5(data1[i].bomRegular_StockLevel1_Balance, i, 0);
                        col[8] = self.returnDataTable5(data1[i].bomRegular_StockLevel1_Use, i, 0);
                        col[9] = self.returnDataTable5(data1[i].bomRegular_StockLevel1_Remain, i, 0);
                        col[10] = self.returnDataTable5(data1[i].bomRegular_Case1, i, 1);
                        col[11] = self.returnDataTable5(data1[i].bomRegular_StockLevel2_Onhand, i, 0);
                        col[12] = self.returnDataTable5(data1[i].bomRegular_StockLevel2_UsedBefore, i, 0);
                        col[13] = self.returnDataTable5(data1[i].bomRegular_StockLevel2_Balance, i, 0);
                        col[14] = self.returnDataTable5(data1[i].bomRegular_StockLevel2_Use, i, 0);;
                        col[15] = self.returnDataTable5(data1[i].bomRegular_StockLevel2_Remain, i, 0);
                        col[16] = self.returnDataTable5(data1[i].bomRegular_Case2, i, 1);
                        col[17] = data1[i].bomChangeInputMaterialID;
                        col[18] = data1[i].bomChangeInputMaterialName;
                        col[19] = self.returnDataTable5(data1[i].bomChange_StockLevel1_Onhand, i, 0);
                        col[20] = self.returnDataTable5(data1[i].bomChange_StockLevel1_UsedBefore, i, 0);
                        col[21] = self.returnDataTable5(data1[i].bomChange_StockLevel1_Balance, i, 0);
                        col[22] = self.returnDataTable5(data1[i].bomChange_StockLevel1_Use, i, 0);
                        col[23] = self.returnDataTable5(data1[i].bomChange_StockLevel1_Remain, i, 0);
                        col[24] = self.returnDataTable5(data1[i].bomChange_Case1, i, 1);
                        col[25] = self.returnDataTable5(data1[i].bomChange_StockLevel2_Onhand, i, 0);
                        col[26] = self.returnDataTable5(data1[i].bomChange_StockLevel2_UsedBefore, i, 0);
                        col[27] = self.returnDataTable5(data1[i].bomChange_StockLevel2_Balance, i, 0);
                        col[28] = self.returnDataTable5(data1[i].bomChange_StockLevel2_Use, i, 0);
                        col[29] = self.returnDataTable5(data1[i].bomChange_StockLevel2_Remain, i, 0);
                        col[30] = self.returnDataTable5(data1[i].bomChange_Case2, i, 1);
                        col[31] = self.returnDataTable5(data1[i].notEnough, i, 0);
                        col[32] = self.returnDataTable5(data1[i].case3, i, 1);
                        col[33] = JSON.stringify(data1[i]);
                        dataTable5[i] = col;
                    }
                    table5.rows.add(dataTable5).draw();
                }
            }

            this.checkTab1 = function () {
                var i1 = document.getElementsByName('input2')
                if (i1[0].value && i1[1].value && i1[2].value) {
                    sendPutDataApi1 = {};
                    sendPutDataApi1 = {
                        "id": storeDataSet1[0].id,
                        "seqPeriod": i1[0].value,
                        "seqName": i1[1].value,
                        "estimateDays": i1[2].value,
                        "bomChange": i1[3].checked,
                        "bomChangeRate": i1[4].value,
                        "wH_Level1": i1[5].value,
                        "wH_Level2": i1[6].value == null ? 'NULL' : i1[6].value,
                        'createBy': '3605',
                    };
                    $('#modalTab1PutDataApi1').modal('show');
                } else {
                    $('#modalMessageText').modal('show');
                }
            }

            this.clickPutDataApi1 = function () {
                $('#modalTab1PutDataApi1').modal('hide');
                self.putDataApi1();
            }

            this.putDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var data = JSON.stringify(sendPutDataApi1);
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Edit_PlanSEQ',
                    data: data,
                }).then(function successCallback(response) {
                    storeDataSet1 = response.data;
                    self.tabDataAll(0);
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

            this.checkTab2_1 = function () {
                $('#modalTab2PostDataApi2').modal('show');
            }

            this.clickPostDataApi2 = function () {
                $('#modalTab2PostDataApi2').modal('hide');
                self.postDataApi2();
            }

            this.postDataApi2 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Dump_StockOnhand?HeaderId=' + storeDataSet1[0].id,
                }).then(function successCallback(response) {
                    storeDataSet1 = response.data;
                    self.tabDataAll(1);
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

            this.checkTab2_2 = function () {
                $('#modalTab2DeleteDataApi1').modal('show');
            }

            this.clickDeleteDataApi1 = function () {
                $('#modalTab2DeleteDataApi1').modal('hide');
                self.deleteDataApi1();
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
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Delete_StockOnhand?HeaderId=' + storeDataSet1[0].id,
                }).then(function successCallback(response) {
                    storeDataSet1 = response.data;
                    self.tabDataAll(1);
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

            this.checkTab3_1 = function () {
                if (excelData1.length != 0 && document.getElementById('input4').value) {
                    $('#modalTab3PostDataApi3').modal('show');
                } else {
                    $('#modalMessageFile').modal('show');
                }
            }

            this.clickPostDataApi3 = function () {
                $('#modalTab3PostDataApi3').modal('hide');
                self.postDataApi3();
            }

            this.postDataApi3 = function () {
                document.getElementById("divLoading").style.display = "block";
                var data = JSON.stringify(excelData1);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Import_StockOnhandAdj?HeaderId=' + storeDataSet1[0].id,
                    data: data,
                }).then(function successCallback(response) {
                    storeDataSet1 = response.data;
                    self.tabDataAll(2);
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

            this.checkTab3_2 = function () {
                $('#modalTab3DeleteDataApi2').modal('show');
            }

            this.clickDeleteDataApi2 = function () {
                $('#modalTab3DeleteDataApi2').modal('hide');
                self.deleteDataApi2();
            }

            this.deleteDataApi2 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Delete_StockOnhandAdj?HeaderId=' + storeDataSet1[0].id,
                }).then(function successCallback(response) {
                    storeDataSet1 = response.data;
                    self.tabDataAll(2);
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

            this.checkTab4_1 = function () {
                if (excelData2.length != 0 && document.getElementById('input5').value) {
                    $('#modalTab4PostDataApi4').modal('show');
                } else {
                    $('#modalMessageFile').modal('show');
                }
            }

            this.clickPostDataApi4 = function () {
                $('#modalTab4PostDataApi4').modal('hide');
                self.postDataApi4();
            }

            this.postDataApi4 = function () {
                document.getElementById("divLoading").style.display = "block";
                var data = JSON.stringify(excelData2);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Import_ProductionOrder?HeaderId=' + storeDataSet1[0].id,
                    data: data,
                }).then(function successCallback(response) {
                    storeDataSet1 = response.data;
                    self.tabDataAll(3);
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

            this.checkTab4_2 = function () {
                $('#modalTab4DeleteDataApi3').modal('show');
            }

            this.clickDeleteDataApi3 = function () {
                $('#modalTab4DeleteDataApi3').modal('hide');
                self.deleteDataApi3();
            }

            this.deleteDataApi3 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Delete_ProductionOrder?HeaderId=' + storeDataSet1[0].id,
                }).then(function successCallback(response) {
                    storeDataSet1 = response.data;
                    self.tabDataAll(3);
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

            this.checkTab5_1 = function () {
                $('#modalTab5PostDataApi5').modal('show');
            }

            this.clickPostDataApi5 = function () {
                $('#modalTab5PostDataApi5').modal('hide');
                self.postDataApi5();
            }

            this.postDataApi5 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Dump_SupplyOpen?HeaderId=' + storeDataSet1[0].id,
                }).then(function successCallback(response) {
                    storeDataSet1 = response.data;
                    self.tabDataAll(4);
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

            this.checkTab5_2 = function () {
                $('#modalTab5DeleteDataApi4 ').modal('show');
            }

            this.clickDeleteDataApi4 = function () {
                $('#modalTab5DeleteDataApi4 ').modal('hide');
                self.deleteDataApi4();
            }

            this.deleteDataApi4 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Delete_SupplyOpen?HeaderId=' + storeDataSet1[0].id,
                }).then(function successCallback(response) {
                    storeDataSet1 = response.data;
                    self.tabDataAll(4);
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

            this.checkTab6_1 = function () {
                $('#modalTab6PutDataApi2').modal('show');
            }

            this.clickPutDataApi2 = function () {
                $('#modalTab6PutDataApi2').modal('hide');
                self.putDataApi2();
            }

            this.putDataApi2 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Cal_PlanSEQ_Func1?HeaderId=' + storeDataSet1[0].id,
                }).then(function successCallback(response) {
                    storeDataSet1 = response.data;
                    self.tabDataAll(5);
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

            this.checkTab6_2 = function () {
                $('#modalTab6PutDataApi3').modal('show');
            }

            this.clickPutDataApi3 = function () {
                $('#modalTab6PutDataApi3').modal('hide');
                self.putDataApi3();
            }

            this.putDataApi3 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/CalProductionSEQ/Complete_PlanSEQ?HeaderId=' + storeDataSet1[0].id,
                }).then(function successCallback(response) {
                    storeDataSet1 = response.data;
                    self.calComplete = storeDataSet1[0].calComplete;
                    self.tabDataAll(5);
                    setTimeout(function () { $scope.$apply(); }, 100);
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

            this.dataPage1 = function () {
                var data1 = localStorage.getItem("dataPage1");
                if (data1) {
                    storeDataSet1 = [
                        {
                            'calComplete': false,
                            'id': data1,
                        }
                    ]
                    document.getElementById("divLoading").style.display = "block";
                    self.showNewData = false;
                    self.clickTab1(0);
                    localStorage.removeItem("dataPage1");
                    setTimeout(function () { $scope.$apply(); }, 100);
                }
            }

            this.returnDataTable5 = function (data, index, tepy) {
                var r = '';
                switch (tepy) {
                    case 0:
                        if (data == 0) {
                            r = '-';
                        } else {
                            r = returnNumber(data, 1);
                        }
                        break;
                    case 1:
                        if (data) {
                            r = "Y";
                        } else {
                            r = "X";
                        }
                        break;
                    case 2:
                        if (data) {
                            r = '<div style="display: flex;align-items: center;justify-content: center;"><input type="checkbox" onclick="return false;" checked /></div>';
                        } else {
                            r = '<div style="display: flex;align-items: center;justify-content: center;"><input type="checkbox" onclick="return false;" /></div>';
                        }
                        break;
                }
                return r;
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 6;
                var maxRow = 1;
                var dataHeader = [
                    ['Storage Location', 'Material ID', 'Material Name', 'Onhand Stock', 'Level 1', 'Level 2'],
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
                    { wch: 15 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 13 },
                    { wch: 7 },
                    { wch: 7 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'StockOnhand_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel2 = function () {
                var sheet = '';
                var maxCol = 10;
                var maxRow = 1;
                var dataHeader = [
                    ['Storage Location', 'Material ID', 'Material Name', 'Onhand Stock', 'Level 1', 'Level 2', 'Doc ID', 'Cal', 'Adj', 'Adj Remark'],
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table2.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 1);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [
                    { wch: 15 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 13 },
                    { wch: 7 },
                    { wch: 7 },
                    { wch: 7 },
                    { wch: 7 },
                    { wch: 7 },
                    { wch: 50 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'AdjustOnhand_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel3 = function () {
                var sheet = '';
                var maxCol = 9;
                var maxRow = 1;
                var dataHeader = [
                    ['Due Delivery', 'Request End', 'Doc ID', 'Customer Name', 'Tag Location', 'Order Product Type', 'Production Proposal', 'Production Request', 'Production Order',],
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table3.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 2);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [
                    { wch: 12 },
                    { wch: 12 },
                    { wch: 7 },
                    { wch: 50 },
                    { wch: 13 },
                    { wch: 18 },
                    { wch: 19 },
                    { wch: 18 },
                    { wch: 16 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ListDocument_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel4 = function () {
                var sheet = '';
                var maxCol = 4;
                var maxRow = 1;
                var dataHeader = [
                    ['Material ID', 'Material Name', 'Doc ID', 'Open',],
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table4.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 3);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 7 },
                    { wch: 13 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'SupplyOpen_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel5 = function () {
                var sheet = '';
                var maxCol = 32;
                var maxRow = 3;
                var dataHeader = [
                    ['Doc ID', 'Material ID', 'Material Name', 'Open', 'Regular', 'Change', 'Not Enough', 'Case 3'],
                    ['Level 1 ' + storeDataSet1[0].wH_Level1, 'Level 2 ' + storeDataSet1[0].wH_Level2, 'Material ID', 'Material Name', 'Level 1 ' + storeDataSet1[0].wH_Level1, 'Level 2 ' + storeDataSet1[0].wH_Level2,],
                    ['Onhand', 'Used Before', 'Balance', 'Use', 'Remain', 'Case 1', 'Onhand', 'Used Before', 'Balance', 'Use', 'Remain', 'Case 2', 'Onhand', 'Used Before', 'Balance', 'Use', 'Remain', 'Case 1', 'Onhand', 'Used Before', 'Balance', 'Use', 'Remain', 'Case 2'],
                ];
                var dataNullHeader = [
                    [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29],
                    [0, 1, 2, 3, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 19, 20, 21, 22, 23, 25, 26, 27, 28, 29, 30, 31],
                    [0, 1, 2, 3, 16, 17, 30, 31]
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table5.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 4);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var merge = [
                    //row1
                    { s: { r: 0, c: 0 }, e: { r: 2, c: 0 } },//A1:A3
                    { s: { r: 0, c: 1 }, e: { r: 2, c: 1 } },//B1:B3
                    { s: { r: 0, c: 2 }, e: { r: 2, c: 2 } },//C1:C3
                    { s: { r: 0, c: 3 }, e: { r: 2, c: 3 } },//D1:D3
                    { s: { r: 0, c: 4 }, e: { r: 0, c: 15 } },//E1:P1
                    { s: { r: 0, c: 16 }, e: { r: 0, c: 29 } },//Q1:AD1
                    { s: { r: 0, c: 30 }, e: { r: 2, c: 30 } },//AE1:AE3
                    { s: { r: 0, c: 31 }, e: { r: 2, c: 31 } },//AF1:AF3
                    //row2
                    { s: { r: 1, c: 4 }, e: { r: 1, c: 9 } },//E2:J2
                    { s: { r: 1, c: 10 }, e: { r: 1, c: 15 } },//K2:P2
                    { s: { r: 1, c: 16 }, e: { r: 2, c: 16 } },//Q2:Q3
                    { s: { r: 1, c: 17 }, e: { r: 2, c: 17 } },//R2:R3
                    { s: { r: 1, c: 18 }, e: { r: 1, c: 23 } },//S2:X2
                    { s: { r: 1, c: 24 }, e: { r: 1, c: 29 } },//Y2:AD2
                ];
                sheet["!merges"] = merge;
                var wscols = [
                    { wch: 7 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 6 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 6 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 6 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 13 },
                    { wch: 6 },
                    { wch: 13 },
                    { wch: 6 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'SupplyOpen_' + returnDate(new Date(), 8);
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
                var fontStyle1 = {
                    color: {
                        rgb: "4472C4"
                    }
                }//ตัวอักษรสีaฟ้า #4472C4
                //-----
                var data = [];
                //-----
                switch (_n) {
                    case 0:
                        for (var i = 0; i < _data.length; i++) {
                            var jsonData = JSON.parse(_data[i][6]);
                            data[i] = [
                                { v: jsonData.storageLocation, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.materialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.materialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: jsonData.onhandStock, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.level1, t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.level2, t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel1Sheets1
                    case 1:
                        for (var i = 0; i < _data.length; i++) {
                            var jsonData = JSON.parse(_data[i][10]);
                            data[i] = [
                                { v: jsonData.storageLocation, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.materialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.materialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: jsonData.onhandStock, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.level1, t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.level2, t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: self.bodyExcelIf(jsonData.docID, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.cal, t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.adj, t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.adjRemark, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel2Sheets1
                    case 2:
                        for (var i = 0; i < _data.length; i++) {
                            var jsonData = JSON.parse(_data[i][9]);
                            data[i] = [
                                { v: returnDate(jsonData.dueDelivery, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: returnDate(jsonData.requestEnd, 0), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.docID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.customerName, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.tagLocation, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.orderProductType, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.productionProposal, t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.productionRequest, t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.productionOrder, t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel3Sheets1
                    case 3:
                        for (var i = 0; i < _data.length; i++) {
                            var jsonData = JSON.parse(_data[i][4]);
                            data[i] = [
                                { v: jsonData.inputMaterialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.materialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
                                { v: jsonData.docID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.open, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                            ]
                        }
                        break;//Excel4Sheets1
                    case 4:
                        for (var i = 0; i < _data.length; i++) {
                            var jsonData = JSON.parse(_data[i][33]);
                            data[i] = [
                                { v: jsonData.docID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.inputMaterialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, font: fontStyle1, } },
                                { v: jsonData.inputMaterialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1, } },
                                { v: jsonData.open, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(jsonData.open, 0) }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },

                                { v: jsonData.bomRegular_StockLevel1_Onhand, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomRegular_StockLevel1_UsedBefore, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(jsonData.bomRegular_StockLevel1_UsedBefore, 1), fill: self.bodyExcelStyle(jsonData.bomRegular_StockLevel1_UsedBefore, 2) }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomRegular_StockLevel1_Balance, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomRegular_StockLevel1_Use, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(jsonData.bomRegular_StockLevel1_Use, 3) }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomRegular_StockLevel1_Remain, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(jsonData.bomRegular_StockLevel1_Remain, 4) }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: self.bodyExcelIf(jsonData.bomRegular_Case1,2), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },

                                { v: jsonData.bomRegular_StockLevel2_Onhand, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomRegular_StockLevel2_UsedBefore, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(jsonData.bomRegular_StockLevel2_UsedBefore, 1), fill: self.bodyExcelStyle(jsonData.bomRegular_StockLevel2_UsedBefore, 2) }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomRegular_StockLevel2_Balance, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomRegular_StockLevel2_Use, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(jsonData.bomRegular_StockLevel2_Use, 3) }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomRegular_StockLevel2_Remain, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(jsonData.bomRegular_StockLevel2_Remain, 4) }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: self.bodyExcelIf(jsonData.bomRegular_Case2, 2), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },

                                { v: jsonData.bomChangeInputMaterialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, font: fontStyle1, } },
                                { v: jsonData.bomChangeInputMaterialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, font: fontStyle1, } },

                                { v: jsonData.bomChange_StockLevel1_Onhand, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomChange_StockLevel1_UsedBefore, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(jsonData.bomChange_StockLevel1_UsedBefore, 1), fill: self.bodyExcelStyle(jsonData.bomChange_StockLevel1_UsedBefore, 2) }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomChange_StockLevel1_Balance, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomChange_StockLevel1_Use, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(jsonData.bomChange_StockLevel1_Use, 3) }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomChange_StockLevel1_Remain, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(jsonData.bomChange_StockLevel1_Remain, 4) }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: self.bodyExcelIf(jsonData.bomChange_Case1, 2), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },

                                { v: jsonData.bomChange_StockLevel2_Onhand, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomChange_StockLevel2_UsedBefore, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(jsonData.bomChange_StockLevel2_UsedBefore, 1), fill: self.bodyExcelStyle(jsonData.bomChange_StockLevel2_UsedBefore, 2) }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomChange_StockLevel2_Balance, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomChange_StockLevel2_Use, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(jsonData.bomChange_StockLevel2_Use, 3) }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: jsonData.bomChange_StockLevel2_Remain, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, font: self.bodyExcelStyle(jsonData.bomChange_StockLevel2_Remain, 4) }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: self.bodyExcelIf(jsonData.bomChange_Case2, 2), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },

                                { v: jsonData.notEnough, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\""},
                                { v: self.bodyExcelIf(jsonData.case3, 2), t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                            ]
                        }
                        break;//Excel5Sheets1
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
                        if (_data != 0) {
                            data = returnNumber(_data, 1);
                        } else {
                            data = "-";
                        }
                        break;//if ? _data.00 : -
                    case 2:
                        if (_data) {
                            data = "Y";
                        } else {
                            data = "X";
                        }
                        break;//if ? Y : X
                    //case : break;
                }
                //-----
                return data;
            }

            this.bodyExcelStyle = function (_data, _n) {
                var data = '';
                var fontStyle1 = {
                    color: {
                        rgb: "000000"
                    }
                } //ตัวอักษรสีดำ #000000
                var fontStyle2 = {
                    color: {
                        rgb: "00B050"
                    }
                } //ตัวอักษรสีเขียว #00B050
                var fontStyle3 = {
                    color: {
                        rgb: "C00000"
                    }
                } //ตัวอักษรสีแดง #C00000
                var fontStyle4 = {
                    color: {
                        rgb: "7030A0"
                    }
                } //ตัวอักษรสีม่วง #7030A0
                var fontStyle5 = {
                    color: {
                        rgb: "808080"
                    }
                } //ตัวอักษรสีเทา #808080
                var fillStyle1 = {
                    fgColor: {
                        rgb: "FFFFFF"
                    }
                } //พื้นหลังสีขาว #FFFFFF
                var fillStyle2 = {
                    fgColor: {
                        rgb: "D9D9D9"
                    }
                } //พื้นหลังสีเทา #D9D9D9
                //-----
                switch (_n) {
                    case 0:
                        data = fontStyle1
                        if (_data != 0) {
                            data = fontStyle2;
                        }
                        break;//if ? ตัวอักษรสีดำ : ตัวอักษรสีเขียว
                    case 1:
                        data = fontStyle1
                        if (_data != 0) {
                            data = fontStyle3;
                        }
                        break;//if ? ตัวอักษรสีดำ : ตัวอักษรสีแดง
                    case 2:
                        data = fillStyle1
                        if (_data != 0) {
                            data = fillStyle2;
                        }
                        break;//if ? พื้นหลังสีขาว : พื้นหลังสีเทา
                    case 3:
                        data = fillStyle1
                        if (_data != 0) {
                            data = fontStyle4;
                        }
                        break;//if ? ตัวอักษรสีดำ : ตัวอักษรสีม่วง
                    case 4:
                        data = fillStyle1
                        if (_data != 0) {
                            data = fontStyle5;
                        }
                        break;//if ? ตัวอักษรสีดำ : ตัวอักษรสีเทา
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

            $('#select1LV1').on('change', '', function () {
                var data1 = this.selectedIndex + 1;
                for (var i = 0; i < $('#select1LV2')[0].length; i++) {
                    if (data1 == i) {
                        $('#select1LV2')[0][i].disabled = true;
                    } else {
                        $('#select1LV2')[0][i].disabled = false;
                    }
                }

                if ($('#select1LV2')[0].value == this.value) {
                    $('#select1LV2')[0].selectedIndex = 0;
                }
            });

            $('#input1BomCheck').on('change', '', function () {
                if (this.checked) {
                    document.getElementById('input1BomNum').value = '100';
                    document.getElementById('input1BomNum').disabled = false;
                } else {
                    document.getElementById('input1BomNum').value = '0';
                    document.getElementById('input1BomNum').disabled = true;
                }
            });

            $('#input1BomNum').on('change', '', function () {
                if (this.value == "") {
                    this.value = 0;
                }
            });

            $('#input1BomNum').on('keyup', '', function () {
                if (this.value > 100) {
                    this.value = 100;
                }
            });

            $('#select2LV1').on('change', '', function () {
                var data1 = this.selectedIndex + 1;
                for (var i = 0; i < $('#select2LV2')[0].length; i++) {
                    if (data1 == i) {
                        $('#select2LV2')[0][i].disabled = true;
                    } else {
                        $('#select2LV2')[0][i].disabled = false;
                    }
                }

                if ($('#select2LV2')[0].value == this.value) {
                    $('#select2LV2')[0].selectedIndex = 0;
                }
            });

            $('#input2BomCheck').on('change', '', function () {
                if (this.checked) {
                    document.getElementById('input2BomNum').value = '100';
                    document.getElementById('input2BomNum').disabled = false;
                } else {
                    document.getElementById('input2BomNum').value = '0';
                    document.getElementById('input2BomNum').disabled = true;
                }
            });

            $('#input2BomNum').on('change', '', function () {
                if (this.value == "") {
                    this.value = 0;
                }
            });

            $('#input2BomNum').on('keyup', '', function () {
                if (this.value > 100) {
                    this.value = 100;
                }
            });

            $('#select3LV1').on('change', '', function () {
                var data1 = this.selectedIndex + 1;
                for (var i = 0; i < $('#select3LV2')[0].length; i++) {
                    if (data1 == i) {
                        $('#select3LV2')[0][i].disabled = true;
                    } else {
                        $('#select3LV2')[0][i].disabled = false;
                    }
                }

                if ($('#select3LV2')[0].value == this.value) {
                    $('#select3LV2')[0].selectedIndex = 0;
                }
            });

            $('#radio1').on('change', '', function () {
                if (excelData2.length != 0) {
                    for (var i = 0; i < excelData2.length; i++) {
                        excelData2[i].productionProposal = true;
                        excelData2[i].productionRequest = false;
                        excelData2[i].productionOrder = false;
                    }
                }
            });

            $('#radio2').on('change', '', function () {
                if (excelData2.length != 0) {
                    for (var i = 0; i < excelData2.length; i++) {
                        excelData2[i].productionProposal = false;
                        excelData2[i].productionRequest = true;
                        excelData2[i].productionOrder = false;
                    }
                }
            });

            $('#radio3').on('change', '', function () {
                if (excelData2.length != 0) {
                    for (var i = 0; i < excelData2.length; i++) {
                        excelData2[i].productionProposal = false;
                        excelData2[i].productionRequest = false;
                        excelData2[i].productionOrder = true;
                    }
                }
            });

            self.dataPage1();

            document.getElementById("divLoading").style.display = "none";

        }]);


