//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {

            var self = this;
            var excelData1 = [];
            var dataApi1 = [];
            var listTable = null;
            var listTaskReport = [];

            bsCustomFileInput.init();

            $('#POID').on('click', function () {
                document.getElementsByClassName('custom-file-label')[0].innerHTML = "Choose file";
            });

            $('#input1').on('click', function () {
                document.getElementById('POID').value = "";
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
                                    if (worksheet['A1'].v.toUpperCase() != 'PRODUCTIONORDERID') {
                                        pass = false;
                                    }
                                    if (pass) {
                                        for (var i = 2; i <= parseInt(maxNum); i++) {
                                            var worksheetA = worksheet['A' + i];
                                            if (worksheetA !== undefined) {
                                                var A = worksheetA === undefined ? "" : worksheetA.v;
                                                excelData1[excelData1.length] = A;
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

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([1, 2], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: 150px;" />');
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
                    { 'targets': [7], "visible": false },
                ],
                "createdRow": function (row, data, index) {
                    $('td', row).eq(3).css("text-align", "right"); $('td', row).eq(3).css("padding-right", "4px");
                    $('td', row).eq(4).css("text-align", "right"); $('td', row).eq(4).css("padding-right", "4px");
                    $('td', row).eq(5).css("text-align", "right"); $('td', row).eq(5).css("padding-right", "4px");
                    $('td', row).eq(6).css("text-align", "right"); $('td', row).eq(6).css("padding-right", "4px");


                    if (document.getElementById('radio1').checked == true) {
                        var n1 = data[3]
                        var n2 = data[4]

                        if (n1 == "-") {
                            n1 = 0;
                        } else {
                            n1 = returnNumber(n1, 3);
                        }

                        if (n2 == "-") {
                            n2 = 0;
                        } else {
                            n2 = returnNumber(n2, 3);
                        }

                        var data = n1 - n2;
                        if (data > 0) {
                            $('td', row).eq(3).css("background-color", "#ffc107"); $('td', row).eq(3).css("color", "#000000");
                            $('td', row).eq(4).css("background-color", "#ffc107"); $('td', row).eq(4).css("color", "#000000");
                        } else if (data < 0) {
                            $('td', row).eq(3).css("background-color", "#FF0000"); $('td', row).eq(3).css("color", "#FFFFFF");
                            $('td', row).eq(4).css("background-color", "#FF0000"); $('td', row).eq(4).css("color", "#FFFFFF");
                        }
                    } else if (document.getElementById('radio2').checked == true) {
                        var n1 = data[4]
                        var n2 = data[5]

                        if (n1 == "-") {
                            n1 = 0;
                        } else {
                            n1 = returnNumber(n1, 3);
                        }

                        if (n2 == "-") {
                            n2 = 0;
                        } else {
                            n2 = returnNumber(n2, 3);
                        }

                        var data = n1 - n2;
                        if (data > 0) {
                            $('td', row).eq(4).css("background-color", "#ffc107"); $('td', row).eq(4).css("color", "#000000");
                            $('td', row).eq(5).css("background-color", "#ffc107"); $('td', row).eq(5).css("color", "#000000");
                        } else if (data < 0) {
                            $('td', row).eq(4).css("background-color", "#FF0000"); $('td', row).eq(4).css("color", "#FFFFFF");
                            $('td', row).eq(5).css("background-color", "#FF0000"); $('td', row).eq(5).css("color", "#FFFFFF");
                        }
                    } else if (document.getElementById('radio3').checked == true) {
                        var n1 = data[5]
                        var n2 = data[6]

                        if (n1 == "-") {
                            n1 = 0;
                        } else {
                            n1 = returnNumber(n1, 3);
                        }

                        if (n2 == "-") {
                            n2 = 0;
                        } else {
                            n2 = returnNumber(n2, 3);
                        }

                        var data = n1 - n2;
                        if (data > 0) {
                            $('td', row).eq(5).css("background-color", "#ffc107"); $('td', row).eq(5).css("color", "#000000");
                            $('td', row).eq(6).css("background-color", "#ffc107"); $('td', row).eq(6).css("color", "#000000");
                        } else if (data < 0) {
                            $('td', row).eq(5).css("background-color", "#FF0000"); $('td', row).eq(5).css("color", "#FFFFFF");
                            $('td', row).eq(6).css("background-color", "#FF0000"); $('td', row).eq(6).css("color", "#FFFFFF");
                        }
                    }

                },
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                'columnDefs': [
                    { 'targets': [9], "visible": false },
                ],
                "createdRow": function (row, data, index) {
                    $('td', row).eq(3).css("text-align", "left"); $('td', row).eq(3).css("padding-left", "4px");
                    $('td', row).eq(4).css("text-align", "left"); $('td', row).eq(4).css("padding-left", "4px");
                    $('td', row).eq(5).css("text-align", "right"); $('td', row).eq(5).css("padding-right", "4px");
                    $('td', row).eq(6).css("text-align", "right"); $('td', row).eq(6).css("padding-right", "4px");
                    $('td', row).eq(7).css("text-align", "right"); $('td', row).eq(7).css("padding-right", "4px");
                    $('td', row).eq(8).css("text-align", "right"); $('td', row).eq(8).css("padding-right", "4px");

                    if (data[9] == 1) {
                        $('td', row).eq(2).css("color", "#800080");
                        $('td', row).eq(3).css("color", "#800080");
                    }

                    if (data[4] == "Total") {
                        $('td', row).eq(0).css("background-color", "#e2efdb"); $('td', row).eq(0).css("color", "#ff0000"); $('td', row).eq(0).css("font-weight", "bold");
                        $('td', row).eq(1).css("background-color", "#e2efdb"); $('td', row).eq(1).css("color", "#ff0000"); $('td', row).eq(1).css("font-weight", "bold");
                        $('td', row).eq(2).css("background-color", "#e2efdb");
                        $('td', row).eq(3).css("background-color", "#e2efdb");
                        $('td', row).eq(4).css("background-color", "#e2efdb"); $('td', row).eq(4).css("color", "#ff0000"); $('td', row).eq(4).css("font-weight", "bold");
                        $('td', row).eq(5).css("background-color", "#e2efdb");
                        $('td', row).eq(6).css("background-color", "#e2efdb");
                        $('td', row).eq(7).css("background-color", "#e2efdb");
                        $('td', row).eq(8).css("background-color", "#ffc1c1");
                    }
                },
                "buttons": [
                    {
                        'text': 'Excel Task Report',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            document.getElementById("divLoading").style.display = "block";
                            setTimeout(function () {
                                $scope.$apply();
                                self.getFileExcel3();
                            }, 100);
                        }
                    }
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": -1,
                "scrollY": 'calc(100vh - 450px)',
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 p-0'tr>>",
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickPostDataApi1 = function () {
                if (document.getElementById("POID").value != "") {
                    excelData1 = [];
                    excelData1[0] = document.getElementById("POID").value;
                    self.postDataApi1();
                }
            }

            this.clickPostDataApi2 = function () {
                if (excelData1.length != 0) {
                    self.postDataApi1();
                }
            }

            this.postDataApi1 = function () {
                var data = JSON.stringify(excelData1);
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/ConfirmationWithProductionOrder',
                    data: data,
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
                    console.log(dataApi1);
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
                for (var i = 0; i < dataApi1.length; i++) {
                    var col = [];
                    col[0] = self.returnDataTable1(dataApi1[i], i, 0);
                    col[1] = dataApi1[i].productionOrderID;
                    col[2] = dataApi1[i].outputProductName;
                    col[3] = self.returnDataTable1(dataApi1[i].totalPlanedSupply, i, 1);
                    col[4] = self.returnDataTable1(dataApi1[i].totalShopfloorSupply, i, 1);
                    col[5] = self.returnDataTable1(dataApi1[i].totalConfirmSupply, i, 1);
                    col[6] = self.returnDataTable1(dataApi1[i].totalConfirmMake, i, 1);
                    col[7] = JSON.stringify(dataApi1[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();

                listTable = 0;
                self.reloadDataTable1();

                document.getElementById("divLoading").style.display = "none";
            }

            this.dataTable2 = function () {
                table2.clear().draw();
                var data1 = listTaskReport.makeViewByTaskReport;
                var dataTable2 = [];
                var listdata1 = [];
                listdata1 = _.uniq(_.pluck(data1, 'taskMakeID'));

                for (var i = 0; i < listdata1.length; i++) {
                    var listdata2 = [];
                    var sum1 = 0;
                    var sum2 = 0;
                    var sum3 = 0;
                    var sum4 = 0;
                    listdata2 = _.where(data1, { taskMakeID: listdata1[i] });
                    for (var l = 0; l < listdata2.length; l++) {
                        var col = [];
                        col[0] = listdata2[l].productionOrderID;
                        col[1] = listdata2[l].taskMakeID;
                        col[2] = listdata2[l].productID;
                        col[3] = listdata2[l].productName;
                        col[4] = listdata2[l].identifiedStockID;
                        col[5] = self.returnDataTable2(listdata2[l].plannedQuantity, l,1);
                        col[6] = self.returnDataTable2(listdata2[l].confirmQuantity, l,1);
                        col[7] = self.returnDataTable2(listdata2[l].diff, l, 1);
                        col[8] = self.returnDataTable2(listdata2[l].scarpQuantity, l, 1);
                        col[9] = listdata2[0].manualAdd;
                        dataTable2[dataTable2.length] = col;
                        sum1 += listdata2[l].plannedQuantity;
                        sum2 += listdata2[l].confirmQuantity;
                        sum3 += listdata2[l].diff;
                        sum4 += listdata2[l].scarpQuantity;
                    }
                    var col = [];
                    col[0] = listdata2[0].productionOrderID;
                    col[1] = listdata2[0].taskMakeID;
                    col[2] = "";
                    col[3] = "";
                    col[4] = "Total";
                    col[5] = self.returnDataTable2(sum1, 0,1);
                    col[6] = self.returnDataTable2(sum2, 0,1);
                    col[7] = self.returnDataTable2(sum3, 0,1);
                    col[8] = self.returnDataTable2(sum4, 0,1);
                    col[9] = 0;
                    dataTable2[dataTable2.length] = col;
                }
                table2.rows.add(dataTable2).draw();
                setTimeout(function () {
                    table2.columns.adjust();
                }, 500);
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button class="btn p-0" style="font-size: 0px;"><i class="fa fa-circle-plus text-success" style="font-size: 14px;"></i></button>';//'<i class="fa fa-circle-minus text-danger" style="font-size: 20px;"></i>'
                        break;
                    case 1:
                        if (data != 0) {
                            r = returnNumber(data, 1);
                        } else {
                            r = '-';
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data != 0) {
                            r = returnNumber(data, 0);
                        } else {
                            r = '-';
                        }
                        break;
                    case 1:
                        if (data != 0) {
                            r = returnNumber(data, 1);
                        } else {
                            r = '-';
                        }
                        break;
                }
                return r;
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button i', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var data2 = JSON.parse(data1[7]);
                listTaskReport = [];
                listTaskReport = data2;
                var td = $(this)
                td[0].className = "";
                var row = table1.row(td.closest('tr'));
                if (row.child.isShown()) {
                    row.child.hide();
                    td[0].className = "fa fa-circle-plus text-success";
                    listTable = null;
                } else {
                    if (listTable != null) {
                        table1.rows(listTable).every(function (rowIdx, tableLoop, rowLoop) {
                            var d = this.data();
                            d[0] = '<button class="btn p-0" style="font-size: 0px;"><i class="fa fa-circle-plus text-success" style="font-size: 14px;"></i></button>';
                            this.data(d)
                        })
                        table1.row(listTable).child.hide();
                    }
                    listTable = index;
                    row.child(format1(data2.reffMainProduct, index)).show();

                    $('#s' + index).bootstrapSwitch();

                    $('#s' + index).on('switchChange.bootstrapSwitch', function (event, state) {
                        table = document.getElementById('t' + index);
                        if (state) {
                            var thead = table.getElementsByTagName("thead")
                            var theadTr = thead[0].getElementsByTagName("tr");
                            theadTr[0].getElementsByTagName("th")[5].style.display = "";
                            theadTr[0].getElementsByTagName("th")[6].style.display = "";
                            theadTr[0].getElementsByTagName("th")[7].style.display = "";
                            theadTr[0].getElementsByTagName("th")[8].style.display = "";
                            theadTr[0].getElementsByTagName("th")[9].style.display = "";
                            theadTr[0].getElementsByTagName("th")[10].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[11].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[12].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[13].style.display = "none";

                            var tbody = table.getElementsByTagName("tbody")
                            var tbodyTr = tbody[0].getElementsByTagName("tr");
                            for (var i = 0; i < tbodyTr.length; i++) {
                                if (tbodyTr[i].childElementCount == 15) {
                                    tbodyTr[i].getElementsByTagName("td")[5].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[6].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[7].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[8].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[9].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[10].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[11].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[12].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[13].style.display = "none";
                                } else {
                                    tbodyTr[i].getElementsByTagName("td")[4].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[5].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[6].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[7].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[8].style.display = "";
                                }
                            }

                            var tfoot = table.getElementsByTagName("tfoot")
                            var tfootTr = tfoot[0].getElementsByTagName("tr");
                            tfootTr[0].getElementsByTagName("td")[1].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[2].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[3].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[4].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[5].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[6].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[7].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[8].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[9].style.display = "none";
                            tfootTr[1].getElementsByTagName("td")[2].style.display = "";
                            tfootTr[1].getElementsByTagName("td")[3].style.display = "";
                            tfootTr[1].getElementsByTagName("td")[4].style.display = "";
                            tfootTr[1].getElementsByTagName("td")[5].style.display = "none";
                            tfootTr[1].getElementsByTagName("td")[6].style.display = "none";
                            tfootTr[2].getElementsByTagName("td")[2].style.display = "";
                            tfootTr[2].getElementsByTagName("td")[3].style.display = "";
                            tfootTr[2].getElementsByTagName("td")[4].style.display = "";
                            tfootTr[2].getElementsByTagName("td")[5].style.display = "";
                            tfootTr[2].getElementsByTagName("td")[6].style.display = "none";
                            tfootTr[2].getElementsByTagName("td")[7].style.display = "none";
                            tfootTr[2].getElementsByTagName("td")[8].style.display = "none";
                            tfootTr[3].getElementsByTagName("td")[2].style.display = "";
                            tfootTr[3].getElementsByTagName("td")[3].style.display = "";
                            tfootTr[3].getElementsByTagName("td")[4].style.display = "";
                            tfootTr[3].getElementsByTagName("td")[5].style.display = "none";
                            tfootTr[3].getElementsByTagName("td")[6].style.display = "none";

                        } else {
                            var thead = table.getElementsByTagName("thead")
                            var theadTr = thead[0].getElementsByTagName("tr");
                            theadTr[0].getElementsByTagName("th")[5].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[6].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[7].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[8].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[9].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[10].style.display = "";
                            theadTr[0].getElementsByTagName("th")[11].style.display = "";
                            theadTr[0].getElementsByTagName("th")[12].style.display = "";
                            theadTr[0].getElementsByTagName("th")[13].style.display = "";

                            var tbody = table.getElementsByTagName("tbody")
                            var tbodyTr = tbody[0].getElementsByTagName("tr");
                            for (var i = 0; i < tbodyTr.length; i++) {
                                if (tbodyTr[i].childElementCount == 15) {
                                    tbodyTr[i].getElementsByTagName("td")[5].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[6].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[7].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[8].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[9].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[10].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[11].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[12].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[13].style.display = "";
                                } else {
                                    tbodyTr[i].getElementsByTagName("td")[4].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[5].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[6].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[7].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[8].style.display = "none";
                                }
                            }

                            var tfoot = table.getElementsByTagName("tfoot")
                            var tfootTr = tfoot[0].getElementsByTagName("tr");
                            tfootTr[0].getElementsByTagName("td")[1].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[2].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[3].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[4].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[5].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[6].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[7].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[8].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[9].style.display = "";

                            tfootTr[1].getElementsByTagName("td")[2].style.display = "none";
                            tfootTr[1].getElementsByTagName("td")[3].style.display = "none";
                            tfootTr[1].getElementsByTagName("td")[4].style.display = "none";
                            tfootTr[1].getElementsByTagName("td")[5].style.display = "";
                            tfootTr[1].getElementsByTagName("td")[6].style.display = "";

                            tfootTr[2].getElementsByTagName("td")[2].style.display = "none";
                            tfootTr[2].getElementsByTagName("td")[3].style.display = "none";
                            tfootTr[2].getElementsByTagName("td")[4].style.display = "none";
                            tfootTr[2].getElementsByTagName("td")[5].style.display = "none";
                            tfootTr[2].getElementsByTagName("td")[6].style.display = "";
                            tfootTr[2].getElementsByTagName("td")[7].style.display = "";
                            tfootTr[2].getElementsByTagName("td")[8].style.display = "";
                            tfootTr[3].getElementsByTagName("td")[2].style.display = "none";
                            tfootTr[3].getElementsByTagName("td")[3].style.display = "none";
                            tfootTr[3].getElementsByTagName("td")[4].style.display = "none";
                            tfootTr[3].getElementsByTagName("td")[5].style.display = "";
                            tfootTr[3].getElementsByTagName("td")[6].style.display = "";

                        }
                    });

                    setTimeout(function () {
                        $scope.$apply();
                    }, 100);

                    td[0].className = "fa fa-circle-minus text-danger";
                }
            });

            $('#table1 tbody').on('click', 'tr td div div div div button', function () {
                self.dataTable2();
                $('#modalTaskReport').modal('show');
            })

            this.reloadDataTable1 = function () {

                if (listTable != null) {
                    var row = table1.row(listTable);
                    table1.rows(listTable).every(function (rowIdx, tableLoop, rowLoop) {
                        var d = this.data();
                        d[0] = '<button class="btn p-0" style="font-size: 0px;"><i class="fa fa-circle-minus text-danger" style="font-size: 14px;"></i></button>';
                        this.data(d)
                    })
                    table1.row(listTable).child.hide();
                    var data1 = table1.row(listTable).data();
                    var data2 = JSON.parse(data1[7]);
                    listTaskReport = [];
                    listTaskReport = data2;
                    row.child(format1(data2.reffMainProduct, listTable)).show();
                    $('#s' + listTable).bootstrapSwitch();

                    $('#s' + listTable).on('switchChange.bootstrapSwitch', function (event, state) {
                        table = document.getElementById('t' + listTable);
                        if (state) {
                            var thead = table.getElementsByTagName("thead")
                            var theadTr = thead[0].getElementsByTagName("tr");
                            theadTr[0].getElementsByTagName("th")[5].style.display = "";
                            theadTr[0].getElementsByTagName("th")[6].style.display = "";
                            theadTr[0].getElementsByTagName("th")[7].style.display = "";
                            theadTr[0].getElementsByTagName("th")[8].style.display = "";
                            theadTr[0].getElementsByTagName("th")[9].style.display = "";
                            theadTr[0].getElementsByTagName("th")[10].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[11].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[12].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[13].style.display = "none";

                            var tbody = table.getElementsByTagName("tbody")
                            var tbodyTr = tbody[0].getElementsByTagName("tr");
                            for (var i = 0; i < tbodyTr.length; i++) {
                                if (tbodyTr[i].childElementCount == 15) {
                                    tbodyTr[i].getElementsByTagName("td")[5].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[6].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[7].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[8].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[9].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[10].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[11].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[12].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[13].style.display = "none";
                                } else {
                                    tbodyTr[i].getElementsByTagName("td")[4].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[5].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[6].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[7].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[8].style.display = "";
                                }
                            }

                            var tfoot = table.getElementsByTagName("tfoot")
                            var tfootTr = tfoot[0].getElementsByTagName("tr");
                            tfootTr[0].getElementsByTagName("td")[1].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[2].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[3].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[4].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[5].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[6].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[7].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[8].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[9].style.display = "none";
                            tfootTr[1].getElementsByTagName("td")[2].style.display = "";
                            tfootTr[1].getElementsByTagName("td")[3].style.display = "";
                            tfootTr[1].getElementsByTagName("td")[4].style.display = "";
                            tfootTr[1].getElementsByTagName("td")[5].style.display = "none";
                            tfootTr[1].getElementsByTagName("td")[6].style.display = "none";
                            tfootTr[2].getElementsByTagName("td")[2].style.display = "";
                            tfootTr[2].getElementsByTagName("td")[3].style.display = "";
                            tfootTr[2].getElementsByTagName("td")[4].style.display = "";
                            tfootTr[2].getElementsByTagName("td")[5].style.display = "";
                            tfootTr[2].getElementsByTagName("td")[6].style.display = "none";
                            tfootTr[2].getElementsByTagName("td")[7].style.display = "none";
                            tfootTr[2].getElementsByTagName("td")[8].style.display = "none";
                            tfootTr[3].getElementsByTagName("td")[2].style.display = "";
                            tfootTr[3].getElementsByTagName("td")[3].style.display = "";
                            tfootTr[3].getElementsByTagName("td")[4].style.display = "";
                            tfootTr[3].getElementsByTagName("td")[5].style.display = "none";
                            tfootTr[3].getElementsByTagName("td")[6].style.display = "none";

                        } else {
                            var thead = table.getElementsByTagName("thead")
                            var theadTr = thead[0].getElementsByTagName("tr");
                            theadTr[0].getElementsByTagName("th")[5].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[6].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[7].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[8].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[9].style.display = "none";
                            theadTr[0].getElementsByTagName("th")[10].style.display = "";
                            theadTr[0].getElementsByTagName("th")[11].style.display = "";
                            theadTr[0].getElementsByTagName("th")[12].style.display = "";
                            theadTr[0].getElementsByTagName("th")[13].style.display = "";

                            var tbody = table.getElementsByTagName("tbody")
                            var tbodyTr = tbody[0].getElementsByTagName("tr");
                            for (var i = 0; i < tbodyTr.length; i++) {
                                if (tbodyTr[i].childElementCount == 15) {
                                    tbodyTr[i].getElementsByTagName("td")[5].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[6].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[7].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[8].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[9].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[10].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[11].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[12].style.display = "";
                                    tbodyTr[i].getElementsByTagName("td")[13].style.display = "";
                                } else {
                                    tbodyTr[i].getElementsByTagName("td")[4].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[5].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[6].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[7].style.display = "none";
                                    tbodyTr[i].getElementsByTagName("td")[8].style.display = "none";
                                }
                            }

                            var tfoot = table.getElementsByTagName("tfoot")
                            var tfootTr = tfoot[0].getElementsByTagName("tr");
                            tfootTr[0].getElementsByTagName("td")[1].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[2].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[3].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[4].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[5].style.display = "none";
                            tfootTr[0].getElementsByTagName("td")[6].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[7].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[8].style.display = "";
                            tfootTr[0].getElementsByTagName("td")[9].style.display = "";

                            tfootTr[1].getElementsByTagName("td")[2].style.display = "none";
                            tfootTr[1].getElementsByTagName("td")[3].style.display = "none";
                            tfootTr[1].getElementsByTagName("td")[4].style.display = "none";
                            tfootTr[1].getElementsByTagName("td")[5].style.display = "";
                            tfootTr[1].getElementsByTagName("td")[6].style.display = "";

                            tfootTr[2].getElementsByTagName("td")[2].style.display = "none";
                            tfootTr[2].getElementsByTagName("td")[3].style.display = "none";
                            tfootTr[2].getElementsByTagName("td")[4].style.display = "none";
                            tfootTr[2].getElementsByTagName("td")[5].style.display = "none";
                            tfootTr[2].getElementsByTagName("td")[6].style.display = "";
                            tfootTr[2].getElementsByTagName("td")[7].style.display = "";
                            tfootTr[2].getElementsByTagName("td")[8].style.display = "";
                            tfootTr[3].getElementsByTagName("td")[2].style.display = "none";
                            tfootTr[3].getElementsByTagName("td")[3].style.display = "none";
                            tfootTr[3].getElementsByTagName("td")[4].style.display = "none";
                            tfootTr[3].getElementsByTagName("td")[5].style.display = "";
                            tfootTr[3].getElementsByTagName("td")[6].style.display = "";

                        }
                    });
                }
            }

            function format1(data1, data2) {
                var dPlanedSpply = 0;
                var dShopfloorSupply = 0;
                var dConfirmSupply = 0;
                var dConfirmMake = 0;
                var sPlanedSpply = 0;
                var sShopfloorSupply = 0;
                var sConfirmSupply = 0;
                var sConfirmMake = 0;

                var r = '<div class="row m-2">' +
                    '<div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 my-1">' +
                    '<div class="oneLine" style="float: left;"><div class="input-group"><input type="checkbox" id="s' + data2 + '" name="aaa" data-on-text="Detail" data-on-color="success" data-off-text="Total" data-off-color="primary"></div></div>' +
                    '<div class="oneLine" style="float: right;"><div class="input-group"><button type="button" class="btn btn-primary" style="padding: 0.1rem 0.25rem;">Make View By TaskReport</button></div></div>' +
                    '</div>' +
                    '<div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 my-1">' +
                    '<table border="0" style="width: 100%;" id="t' + data2 + '">' +
                    '<thead>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;">Reff Main Product ID</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Use Product ID</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Product Name</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Identified Stcok ID</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Manual Add</th>' +
                    '<th style="padding: 2px 2px 2px 2px;background-color: #fce5d7;display: none">Planed Supply</th>' +
                    '<th style="padding: 2px 2px 2px 2px;background-color: #fff2cd;display: none">Shopfloor Supply</th>' +
                    '<th style="padding: 2px 2px 2px 2px;background-color: #ddebf6;display: none">Confirm Supply</th>' +
                    '<th style="padding: 2px 2px 2px 2px;background-color: #e2efdb;display: none">Confirm Make</th>' +
                    '<th style="padding: 2px 2px 2px 2px;background-color: #ffe1e1;display: none">Confirm Scarp</th>' +
                    '<th style="padding: 2px 2px 2px 2px;background-color: #fce5d7;">Planed Supply</th>' +
                    '<th style="padding: 2px 2px 2px 2px;background-color: #fff2cd;">Shop Floor Supply</th>' +
                    '<th style="padding: 2px 2px 2px 2px;background-color: #ddebf6;">Confirm Supply</th>' +
                    '<th style="padding: 2px 2px 2px 2px;background-color: #e2efdb;">Confirm Make</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Notification</th>' +
                    '</tr>' +
                    '</thead>' +
                    '<tbody>';
                for (var i = 0; i < data1.length; i++) {
                    var bgc1 = ""
                    if (i % 2 == 0) {
                        bgc1 = "background-color: #e2efdb;"
                    } else {
                        bgc1 = ""
                    }

                    if (data1[i].detailOfReffMainProduct.length == 0) {
                        r += '<tr>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;' + bgc1 + '">' + data1[i].reffMainProductID + '</td>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;' + bgc1 + '">-</td>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:left;padding-left:4px;' + bgc1 + '">-</td>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:left;padding-left:4px;' + bgc1 + '">-</td>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;' + bgc1 + '">-</td>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;display: none">-</td>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;display: none">-</td>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;display: none">-</td>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;display: none">-</td>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;color:#ff0000;display: none">-</td>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;">' + self.returnFormatTable1(data1[i].totalPlanedSupply, 0, 0) + '</td>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;">' + self.returnFormatTable1(data1[i].totalShopfloorSupply, 0, 0) + '</td>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;">' + self.returnFormatTable1(data1[i].totalConfirmSupply, 0, 0) + '</td>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;">' + self.returnFormatTable1(data1[i].totalConfirmMake, 0, 0) + '</td>' +
                            '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:left;padding-left:4px">' + self.returnFormatTable1(data1[i], 3, 1) + '</td>' +
                            '</tr>';
                        sPlanedSpply = sPlanedSpply + data1[i].totalPlanedSupply;
                        sShopfloorSupply = sShopfloorSupply + data1[i].totalShopfloorSupply;
                        sConfirmSupply = sConfirmSupply + data1[i].totalConfirmSupply;
                        sConfirmMake = sConfirmMake + data1[i].totalConfirmMake;
                    } else {
                        for (var l = 0; l < data1[i].detailOfReffMainProduct.length; l++) {
                            if (l == 0) {
                                var bgc5 = ""
                                if (data1[i].detailOfReffMainProduct[l].manualAdd == 1) {
                                    bgc5 = "color: #800080;font-weight: bold;"
                                } else {
                                    bgc5 = ""
                                }

                                r += '<tr>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;' + bgc1 + '" rowspan="' + data1[i].detailOfReffMainProduct.length + '">' + data1[i].reffMainProductID + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;' + bgc1 + bgc5 + '">' + data1[i].detailOfReffMainProduct[l].productID + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:left;padding-left:4px;' + bgc1 + bgc5 + '">' + data1[i].detailOfReffMainProduct[l].productName + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:left;padding-left:4px;' + bgc1 + bgc5 + '">' + data1[i].detailOfReffMainProduct[l].identifiedStockID + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;' + bgc1 + bgc5 + '">' + data1[i].detailOfReffMainProduct[l].manualAdd + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;display: none">' + self.returnFormatTable1(data1[i].detailOfReffMainProduct[l].planedSupply, 0, 0) + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;display: none">' + self.returnFormatTable1(data1[i].detailOfReffMainProduct[l].shopfloorSupply, 0, 0) + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;display: none">' + self.returnFormatTable1(data1[i].detailOfReffMainProduct[l].confirmSupply, 0, 0) + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;display: none">' + self.returnFormatTable1(data1[i].detailOfReffMainProduct[l].confirmMake, 0, 0) + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;color:#ff0000;display: none">' + self.returnFormatTable1(data1[i].detailOfReffMainProduct[l].confirmScarp, 0, 0) + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;" rowspan="' + data1[i].detailOfReffMainProduct.length + '">' + self.returnFormatTable1(data1[i].totalPlanedSupply, 0, 0) + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;" rowspan="' + data1[i].detailOfReffMainProduct.length + '">' + self.returnFormatTable1(data1[i].totalShopfloorSupply, 0, 0) + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;" rowspan="' + data1[i].detailOfReffMainProduct.length + '">' + self.returnFormatTable1(data1[i].totalConfirmSupply, 0, 0) + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:right;padding-right:4px;" rowspan="' + data1[i].detailOfReffMainProduct.length + '">' + self.returnFormatTable1(data1[i].totalConfirmMake, 0, 0) + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;border-top: 2px solid #000000;text-align:left;padding-left:4px" rowspan="' + data1[i].detailOfReffMainProduct.length + '">' + self.returnFormatTable1(data1[i], 3, 1) + '</td>' +
                                    '</tr>';
                                sPlanedSpply = sPlanedSpply + data1[i].totalPlanedSupply;
                                sShopfloorSupply = sShopfloorSupply + data1[i].totalShopfloorSupply;
                                sConfirmSupply = sConfirmSupply + data1[i].totalConfirmSupply;
                                sConfirmMake = sConfirmMake + data1[i].totalConfirmMake;
                            } else {
                                var bgc5 = ""
                                if (data1[i].detailOfReffMainProduct[l].manualAdd == 1) {
                                    bgc5 = "color: #800080;font-weight: bold;"
                                } else {
                                    bgc5 = ""
                                }
                                r += '<tr>' +
                                    '<td style="padding: 2px 2px 2px 2px;' + bgc1 + bgc5 + '">' + data1[i].detailOfReffMainProduct[l].productID + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;text-align:left;padding-left:4px;' + bgc1 + bgc5 + '">' + data1[i].detailOfReffMainProduct[l].productName + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;text-align:left;padding-left:4px;' + bgc1 + bgc5 + '">' + data1[i].detailOfReffMainProduct[l].identifiedStockID + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;' + bgc1 + bgc5 + '">' + data1[i].detailOfReffMainProduct[l].manualAdd + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;text-align:right;padding-right:4px;display: none">' + self.returnFormatTable1(data1[i].detailOfReffMainProduct[l].planedSupply, 0, 0) + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;text-align:right;padding-right:4px;display: none">' + self.returnFormatTable1(data1[i].detailOfReffMainProduct[l].shopfloorSupply, 0, 0) + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;text-align:right;padding-right:4px;display: none">' + self.returnFormatTable1(data1[i].detailOfReffMainProduct[l].confirmSupply, 0, 0) + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;text-align:right;padding-right:4px;display: none">' + self.returnFormatTable1(data1[i].detailOfReffMainProduct[l].confirmMake, 0, 0) + '</td>' +
                                    '<td style="padding: 2px 2px 2px 2px;text-align:right;padding-right:4px;color:#ff0000;display: none">' + self.returnFormatTable1(data1[i].detailOfReffMainProduct[l].confirmScarp, 0, 0) + '</td>' +
                                    '</tr>';
                            }
                            dPlanedSpply = dPlanedSpply + data1[i].detailOfReffMainProduct[l].planedSupply;
                            dShopfloorSupply = dShopfloorSupply + data1[i].detailOfReffMainProduct[l].shopfloorSupply;
                            dConfirmSupply = dConfirmSupply + data1[i].detailOfReffMainProduct[l].confirmSupply;
                            dConfirmMake = dConfirmMake + data1[i].detailOfReffMainProduct[l].confirmMake;
                        }
                    }
                }
                r += '</tbody>' +
                    '<tfoot>';
                r += '<tr>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;border-top: 2px solid #000000;" colspan="5"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;border-top: 2px solid #000000;text-align:right;padding-right:4px;display: none"><div style="border-bottom: 1px solid;">' + self.returnFormatTable1(dPlanedSpply, 0, 0) + '</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;border-top: 2px solid #000000;text-align:right;padding-right:4px;display: none"><div style="border-bottom: 1px solid;">' + self.returnFormatTable1(dShopfloorSupply, 0, 0) + '</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;border-top: 2px solid #000000;text-align:right;padding-right:4px;display: none"><div style="border-bottom: 1px solid;">' + self.returnFormatTable1(dConfirmSupply, 0, 0) + '</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;border-top: 2px solid #000000;text-align:right;padding-right:4px;display: none"><div style="border-bottom: 1px solid;">' + self.returnFormatTable1(dConfirmMake, 0, 0) + '</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;border-top: 2px solid #000000;display: none"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;border-top: 2px solid #000000;text-align:right;padding-right:4px;"><div style="border-bottom: 1px solid;">' + self.returnFormatTable1(sPlanedSpply, 0, 0) + '</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;border-top: 2px solid #000000;text-align:right;padding-right:4px;"><div style="border-bottom: 1px solid;">' + self.returnFormatTable1(sShopfloorSupply, 0, 0) + '</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;border-top: 2px solid #000000;text-align:right;padding-right:4px;"><div style="border-bottom: 1px solid;">' + self.returnFormatTable1(sConfirmSupply, 0, 0) + '</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;border-top: 2px solid #000000;text-align:right;padding-right:4px;"><div style="border-bottom: 1px solid;">' + self.returnFormatTable1(sConfirmMake, 0, 0) + '</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;border-top: 2px solid #000000;"></td>';
                r += '</tr>';


                var d1 = sPlanedSpply - sShopfloorSupply;
                var bgc2 = "";
                if (d1 > 0) {
                    bgc2 = "background-color: #ffc107;color:#000000;";
                } else if (d1 < 0) {
                    bgc2 = "background-color: #FF0000;color:#FFFFFF;";
                } else {
                    bgc2 = "background-color: #e2efdb;color:#000000;";
                }

                r += '<tr>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;text-align:right;padding-right:4px;" colspan="4"><div style="border-bottom: 1px solid;">ผลต่างยอด Planed (ความต่างการ) กับยอด Supply ผ่าน Shopfloor</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;text-align:right;padding-right:4px;display:none;' + bgc2 + '" colspan="2"><div style="border-bottom: 1px solid;">' + self.returnFormatTable1(d1, 0, 0) + '</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;display:none;" colspan="2"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;display:none;"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;text-align:right;padding-right:4px;' + bgc2 + '" colspan="2"><div style="border-bottom: 1px solid;">' + self.returnFormatTable1(d1, 0, 0) + '</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;" colspan="2"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;text-align:left;padding-left:4px">' + self.returnFormatTable1(d1, 0, 1) + '</td>';
                r += '</tr>';
                var d2 = sShopfloorSupply - sConfirmSupply;
                var bgc3 = "";
                if (d2 > 0) {
                    bgc3 = "background-color: #ffc107;color:#000000;";
                } else if (d2 < 0) {
                    bgc3 = "background-color: #FF0000;color:#FFFFFF;";
                } else {
                    bgc3 = "background-color: #e2efdb;color:#000000;";
                }
                r += '<tr>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;text-align:right;padding-right:4px;" colspan="4"><div style="border-bottom: 1px solid;">ผลต่างยอด Supply ผ่าน Shopfloor กับยอด Supply Confirmation ใน SAP</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;display:none;"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;text-align:right;padding-right:4px;display:none;' + bgc3 + '" colspan="2"><div style="border-bottom: 1px solid;">' + self.returnFormatTable1(d2, 0, 0) + '</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;display:none;"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;display:none;"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;;text-align:right;padding-right:4px;' + bgc3 + '" colspan="2"><div style="border-bottom: 1px solid;">' + self.returnFormatTable1(d2, 0, 0) + '</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;text-align:left;padding-left:4px">' + self.returnFormatTable1(d2, 1, 1) + '</td>';
                r += '</tr>';
                var d3 = sConfirmSupply - sConfirmMake;
                var bgc4 = "";
                if (d3 > 0) {
                    bgc4 = "background-color: #ffc107;color:#000000;";
                } else if (d3 < 0) {
                    bgc4 = "background-color: #FF0000;color:#FFFFFF;";
                } else {
                    bgc4 = "background-color: #e2efdb;color:#000000;";
                }
                r += '<tr>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;text-align:right;padding-right:4px;" colspan="4"><div style="border-bottom: 1px solid;">ผลต่างยอด Supply Confirmation ใน SAP กับยอด Make Confirmation ใน SAP</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;display:none;" colspan="2"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;text-align:right;padding-right:4px;display:none;' + bgc4 + '" colspan="2"><div style="border-bottom: 1px solid;">' + self.returnFormatTable1(d3, 0, 0) + '</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;display:none;"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;"colspan="2"></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;text-align:right;padding-right:4px;' + bgc4 + '"colspan="2"><div style="border-bottom: 1px solid;">' + self.returnFormatTable1(d3, 0, 0) + '</div></td>';
                r += '<td style="padding: 2px 2px 2px 2px;border: 0px solid #000000;text-align:left;padding-left:4px">' + self.returnFormatTable1(d3, 2, 1) + '</td>';
                r += '</tr>';
                r += '</tfoot>' +
                    '</table>' +
                    '</div>' +
                    '</div>';
                return r
            };

            this.returnFormatTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data != 0) {
                            r = returnNumber(data, 1);
                        } else {
                            r = '-';
                        }
                        break;
                    case 1:
                        switch (index) {
                            case 0:
                                if (data > 0) {
                                    r = '<div style="color:#ffc107;">ยอด Supply ผ่าน Shopfloor น้อยกว่ายอดความต้องการ</div>';
                                } else if (data < 0) {
                                    r = '<div style="color:#ff0000;">ยอด Supply ผ่าน Shopfloor เกินกว่ายอดความต้องการ</div>';
                                }
                                break;
                            case 1:
                                if (data > 0) {
                                    r = '<div style="color:#ffc107;">ยอด Confirm Supply ในระบบ SAP น้อยกว่ายอดที่ระบุใน Shopfloor</div>';
                                } else if (data < 0) {
                                    r = '<div style="color:#ff0000;">ยอด Confirm Supply ในระบบ SAP เกินกว่ายอดที่ระบุใน Shopfloor</div>';
                                }
                                break;
                            case 2:
                                if (data > 0) {
                                    r = '<div style="color:#ffc107;">ยอด Confirm Make ในระบบ SAP น้อยกว่ายอดที่ระบุใน Confirm Supply</div>';
                                } else if (data < 0) {
                                    r = '<div style="color:#ff0000;">ยอด Confirm Make ในระบบ SAP เกินกว่ายอดที่ระบุใน Confirm Supply</div>';
                                }
                                break;
                            case 3:
                                var data1 = data.totalPlanedSupply - data.totalShopfloorSupply;
                                var data2 = data.totalShopfloorSupply - data.totalConfirmSupply;
                                var data3 = data.totalConfirmSupply - data.totalConfirmMake;
                                if (data1 > 0) {
                                    r += '<div style="color:#ffc107;">ยอด Supply ผ่าน Shopfloor น้อยกว่ายอดความต้องการ</div>';
                                } else if (data1 < 0) {
                                    r += '<div style="color:#ff0000;">ยอด Supply ผ่าน Shopfloor เกินกว่ายอดความต้องการ</div>';
                                }
                                if (data2 > 0) {
                                    r += '<div style="color:#ffc107;">ยอด Confirm Supply ในระบบ SAP น้อยกว่ายอดที่ระบุใน Shopfloor</div>';
                                } else if (data2 < 0) {
                                    r += '<div style="color:#ff0000;">ยอด Confirm Supply ในระบบ SAP เกินกว่ายอดที่ระบุใน Shopfloor</div>';
                                }
                                if (data3 > 0) {
                                    r += '<div style="color:#ffc107;">ยอด Confirm Make ในระบบ SAP น้อยกว่ายอดที่ระบุใน Confirm Supply</div>';
                                } else if (data3 < 0) {
                                    r += '<div style="color:#ff0000;">ยอด Confirm Make ในระบบ SAP เกินกว่ายอดที่ระบุใน Confirm Supply</div>';
                                }
                                break;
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
                    ['Production Order ID', 'Production Order Name', 'Planed Supply', 'Shopfloor Supply', 'Confirm Supply', 'Confirm Make',]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = dataApi1;
                var jsonBody = self.bodyExcelData(dataBody, 0);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 19 },
                    { wch: 50 },
                    { wch: 14 },
                    { wch: 16 },
                    { wch: 15 },
                    { wch: 14 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ExcelHeader_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel2 = function () {
                var sheet = '';
                var maxCol = 16;
                var maxRow = 1;
                var dataHeader = [
                    ['Reff Main Product ID', 'Use Product ID', 'Product Name', 'Identified Stcok ID', 'Manual Add', 'Planed Supply', 'Shopfloor Supply', 'Confirm Supply', 'Confirm Make', 'Confirm Scarp', 'Notification',]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = dataApi1;
                var jsonBody = self.bodyExcelData(dataBody, 1);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var mergeS = 1;
                var mergeE = 1;
                var merge = []
                for (var i = 0; i < dataApi1.length; i++) {
                    for (var l = 0; l < dataApi1[i].reffMainProduct.length; l++) {
                        var n = dataApi1[i].reffMainProduct[l].detailOfReffMainProduct.length
                        if (n != 1 || n != 0) {
                            mergeE = mergeE + (n - 1)
                            merge[merge.length] = {
                                s: { r: mergeS, c: 0 },
                                e: { r: mergeE, c: 0 }
                            }
                            merge[merge.length] = {
                                s: { r: mergeS, c: 10 },
                                e: { r: mergeE, c: 10 }
                            }
                            mergeE += 1;
                            mergeS = mergeE;
                        } else {
                            mergeS += 1;
                            mergeE += 1;
                        }
                    }
                };
                sheet["!merges"] = merge;
                var wscols = [//number 9, Text 50
                    { wch: 22 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 17 },
                    { wch: 12 },
                    { wch: 12 },
                    { wch: 16 },
                    { wch: 15 },
                    { wch: 14 },
                    { wch: 13 },
                    { wch: 70 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ExcelDetail_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.getFileExcel3 = function () {
                var sheet = '';
                var maxCol = 9;
                var maxRow = 1;
                var dataHeader = [
                    ['Production Order', 'Task ID', 'Input Product', 'Product Name', 'Identified Stock ID', 'Planned Quantity', 'Confirm Quantity', 'Diff', 'Scarp',]
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = listTaskReport;
                var jsonBody = self.bodyExcelData(dataBody, 2);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [//number 9, Text 50
                    { wch: 16 },
                    { wch: 7 },
                    { wch: 22 },
                    { wch: 50 },
                    { wch: 17 },
                    { wch: 16 },
                    { wch: 16 },
                    { wch: 9 },
                    { wch: 9 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'ExcelTaskReport_' + returnDate(new Date(), 8);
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

                var style4 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'left',
                        wrapText: true
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    }
                }

                var style5 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    },
                    fill: {
                        fgColor: {
                            rgb: "EBF1DE"
                        }
                    },
                    font: {
                        bold: true,
                        color: {
                            rgb: "ff0000"
                        }
                    }
                }

                var style6 = {
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    },
                    fill: {
                        fgColor: {
                            rgb: "EBF1DE"
                        }
                    }
                }

                var style7 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'left',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    },
                    fill: {
                        fgColor: {
                            rgb: "EBF1DE"
                        }
                    },
                    font: {
                        bold: true,
                        color: {
                            rgb: "ff0000"
                        }
                    }
                }

                var style8 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'right',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    },
                    fill: {
                        fgColor: {
                            rgb: "EBF1DE"
                        }
                    },
                }

                var style9 = {
                    alignment: {
                        vertical: 'center',
                        horizontal: 'right',
                    },
                    border: {
                        top: { style: "thin", color: '#000000' },
                        right: { style: "thin", color: '#000000' },
                        bottom: { style: "thin", color: '#000000' },
                        left: { style: "thin", color: '#000000' }
                    },
                    fill: {
                        fgColor: {
                            rgb: "FFC7CE"
                        }
                    },
                }

                //-----
                var data = [];
                //-----
                switch (_n) {
                    case 0:
                        for (var i = 0; i < _data.length; i++) {
                            data[i] = [
                                { v: _data[i].productionOrderID, t: "s", s: style1 },
                                { v: _data[i].outputProductName, t: "s", s: style2 },
                                { v: _data[i].totalPlanedSupply, t: "n", s: style3, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: _data[i].totalShopfloorSupply, t: "n", s: style3, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: _data[i].totalConfirmSupply, t: "n", s: style3, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: _data[i].totalConfirmMake, t: "n", s: style3, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                            ]
                        }
                        break;//Excel1Sheets1
                    case 1:
                        for (var i = 0; i < _data.length; i++) {
                            for (var l = 0; l < _data[i].reffMainProduct.length; l++) {
                                for (var j = 0; j < _data[i].reffMainProduct[l].detailOfReffMainProduct.length; j++) {
                                    data[data.length] = [
                                        { v: self.bodyExcelIf(_data[i].reffMainProduct[l].reffMainProductID, 0), t: "s", s: style1 },
                                        { v: self.bodyExcelIf(_data[i].reffMainProduct[l].detailOfReffMainProduct[j].productID, 0), t: "s", s: style1 },
                                        { v: self.bodyExcelIf(_data[i].reffMainProduct[l].detailOfReffMainProduct[j].productName, 0), t: "s", s: style2 },
                                        { v: self.bodyExcelIf(_data[i].reffMainProduct[l].detailOfReffMainProduct[j].identifiedStockID, 0), t: "s", s: style2 },
                                        { v: self.bodyExcelIf(_data[i].reffMainProduct[l].detailOfReffMainProduct[j].manualAdd, 0), t: "s", s: style1 },
                                        { v: self.bodyExcelIf(_data[i].reffMainProduct[l].detailOfReffMainProduct[j].planedSupply, 0), t: "n", s: style3, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                        { v: self.bodyExcelIf(_data[i].reffMainProduct[l].detailOfReffMainProduct[j].shopfloorSupply, 0), t: "n", s: style3, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                        { v: self.bodyExcelIf(_data[i].reffMainProduct[l].detailOfReffMainProduct[j].confirmSupply, 0), t: "n", s: style3, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                        { v: self.bodyExcelIf(_data[i].reffMainProduct[l].detailOfReffMainProduct[j].confirmMake, 0), t: "n", s: style3, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                        { v: self.bodyExcelIf(_data[i].reffMainProduct[l].detailOfReffMainProduct[j].confirmScarp, 0), t: "n", s: style3, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                        { v: self.bodyExcelIf(_data[i], 2), t: "s", s: style4 },
                                    ]
                                }
                            }
                        }
                        break;//Excel1Sheets1
                    case 2:
                        var data1 = _data.makeViewByTaskReport;
                        var listdata1 = [];
                        listdata1 = _.uniq(_.pluck(data1, 'taskMakeID'));
                        for (var i = 0; i < listdata1.length; i++) {
                            var listdata2 = [];
                            var sum1 = 0;
                            var sum2 = 0;
                            var sum3 = 0;
                            var sum4 = 0;
                            listdata2 = _.where(data1, { taskMakeID: listdata1[i] });
                            for (var l = 0; l < listdata2.length; l++) {
                                data[data.length] = [
                                    { v: self.bodyExcelIf(listdata2[l].productionOrderID, 0), t: "s", s: style1 },
                                    { v: self.bodyExcelIf(listdata2[l].taskMakeID, 0), t: "s", s: style1 },
                                    { v: self.bodyExcelIf(listdata2[l].productID, 0), t: "s", s: style1 },
                                    { v: self.bodyExcelIf(listdata2[l].productName, 0), t: "s", s: style2 },
                                    { v: self.bodyExcelIf(listdata2[l].identifiedStockID, 0), t: "s", s: style2 },
                                    { v: self.bodyExcelIf(listdata2[l].plannedQuantity, 0), t: "n", s: style3, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                    { v: self.bodyExcelIf(listdata2[l].confirmQuantity, 0), t: "n", s: style3, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                    { v: self.bodyExcelIf(listdata2[l].diff, 0), t: "n", s: style3, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                    { v: self.bodyExcelIf(listdata2[l].scarpQuantity, 0), t: "n", s: style3, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                ]
                                sum1 += listdata2[l].plannedQuantity;
                                sum2 += listdata2[l].confirmQuantity;
                                sum3 += listdata2[l].diff;
                                sum4 += listdata2[l].scarpQuantity;
                            }
                            data[data.length] = [
                                { v: self.bodyExcelIf(listdata2[0].productionOrderID, 0), t: "s", s: style5 },
                                { v: self.bodyExcelIf(listdata2[0].taskMakeID, 0), t: "s", s: style5},
                                { v: self.bodyExcelIf("", 0), t: "s", s: style6 },
                                { v: self.bodyExcelIf("", 0), t: "s", s: style6 },
                                { v: self.bodyExcelIf("Total", 0), t: "s", s: style7 },
                                { v: self.bodyExcelIf(sum1, 0), t: "n", s: style8, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: self.bodyExcelIf(sum2, 0), t: "n", s: style8, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: self.bodyExcelIf(sum3, 0), t: "n", s: style8, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                                { v: self.bodyExcelIf(sum4, 0), t: "n", s: style9, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                            ]
                        }
                        break;//Excel2Sheets1
                }
                //-----
                return data;
            }

            this.bodyExcelIf = function (_data, _n) {
                var data = "";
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
                        var data1 = _data.totalPlanedSupply - _data.totalShopfloorSupply;
                        var data2 = _data.totalShopfloorSupply - _data.totalConfirmSupply;
                        var data3 = _data.totalConfirmSupply - _data.totalConfirmMake;
                        if (data1 > 0) {
                            data += 'ยอด Supply ผ่าน Shopfloor น้อยกว่ายอดความต้องการ';
                        } else if (data1 < 0) {
                            data += 'ยอด Supply ผ่าน Shopfloor เกินกว่ายอดความต้องการ';
                        }
                        if (data2 != 0) {
                            data += '\n';
                        }
                        if (data2 > 0) {
                            data += 'ยอด Confirm Supply ในระบบ SAP น้อยกว่ายอดที่ระบุใน Shopfloor';
                        } else if (data2 < 0) {
                            data += 'ยอด Confirm Supply ในระบบ SAP เกินกว่ายอดที่ระบุใน Shopfloor';
                        }
                        if (data3 != 0) {
                            data += '\n';
                        }
                        if (data3 > 0) {
                            data += 'ยอด Confirm Make ในระบบ SAP น้อยกว่ายอดที่ระบุใน Confirm Supply';
                        } else if (data3 < 0) {
                            data += 'ยอด Confirm Make ในระบบ SAP เกินกว่ายอดที่ระบุใน Confirm Supply';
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

            $('#radio1').on('change', function () {
                self.dataTable1();
                self.reloadDataTable1();
            });

            $('#radio2').on('change', function () {
                self.dataTable1();
                self.reloadDataTable1();
            });

            $('#radio3').on('change', function () {
                self.dataTable1();
                self.reloadDataTable1();
            });

            $('#POID').on('keypress', function (e) {
                if (e.keyCode == 13) {
                    this.blur();
                    self.clickPostDataApi1();
                }
            });

            document.getElementById("divLoading").style.display = "none";

        }]);