// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var dataAll = [
                {
                    "productId": "01-01-000013-000001-01",
                    "productName": "WIT-30RRA-4-M-B",
                    "unitId": "Z02",
                    "unitName": "Pcs",
                    "stockPC": 18040.0000,
                    "stockPD": 0.0,
                    "listBalanceMatDetail": [
                        { "sortBalance": 1, "balanceName": "Past Week", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 2, "balanceName": "2023M06-W25", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 3, "balanceName": "2023M06-W26", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 4, "balanceName": "2023M07-W26", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 5, "balanceName": "2023M07-W27", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 6, "balanceName": "2023M07-W28", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 7, "balanceName": "2023M07-W29", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 8, "balanceName": "2023M07-W30", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 9, "balanceName": "2023M07-W31", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 10, "balanceName": "2023M08-W31", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 11, "balanceName": "2023M08-W32", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 12, "balanceName": "2023M08-W33", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 13, "balanceName": "2023M08-W34", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 14, "balanceName": "2023M08-W35", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 15, "balanceName": "2023M09-W35", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 16, "balanceName": "2023M09-W36", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 17, "balanceName": "2023M09-W37", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 18, "balanceName": "2023M09-W38", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 19, "balanceName": "2023M09-W39", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 20, "balanceName": "2023M10-W39", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 21, "balanceName": "2023M10-W40", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 22, "balanceName": "2023M10-W41", "balanceQuantity": 18040.0000 },
                        { "sortBalance": 23, "balanceName": "Future Week", "balanceQuantity": 18040.0000 }
                    ],
                    "forecastUnconsumed": 0.0,
                    "purchaseOrderRemain": 0.0,
                    "purchaseOrderBalance": 18040.0000
                }
            ]
            var data1 = {
                columns: [],
                data: [],
                change: [],
            }

            this.returnFormatTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (data == "-") {
                            r = 0
                        } else {
                            r = returnNumber(data, 3)
                        }
                        break;
                    case "Product ID":
                        r = "<strong style='cursor:pointer'>" + data.productId + "</strong>";
                        break;
                    case "Product Name":
                        r = data.productName;
                        break;
                    case "Unit Name":
                        r = data.unitName;
                        break;
                    case "PC":
                        if (data.stockPC == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(data.stockPC, 1);
                        }
                        break;
                    case "PD":
                        if (data.stockPD == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(data.stockPD, 1);
                        }
                        break;
                    case "Forecast":
                        if (data.forecastUnconsumed == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(data.forecastUnconsumed, 1);
                        }
                        break;
                    case "Purchase Order":
                        if (data.purchaseOrderRemain == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(data.purchaseOrderRemain, 1);
                        }
                        break;
                    case "Balance":
                        if (data.purchaseOrderBalance == 0) {
                            r = "-";
                        } else {
                            r = returnNumber(data.purchaseOrderBalance, 1);
                        }
                        break;
                    case "#":
                        r = data.unitId;
                        break;
                    default:
                        var data1 = _.where(data.listBalanceMatDetail, { balanceName: col });
                        if (data1.length != 0) {
                            if (data1[0].balanceQuantity == 0) {
                                r = "-";
                            } else {
                                r = returnNumber(data1[0].balanceQuantity, 1);
                            }
                        } else {
                            r = "-";
                        }
                }
                return r;
            }

            var data2 = ["Product ID", "Product Name", "Unit Name", "PC", "PD"];
            for (var i = 0; i < dataAll.length; i++) {
                var data3 = _.pluck(dataAll[i].listBalanceMatDetail, 'balanceName');
                data2 = _.union(data2, data3);
            }

            data2 = _.union(data2, ["Forecast", "Purchase Order", "Balance", "#"]);

            for (var i = 0; i < dataAll.length; i++) {
                var data3 = [];
                for (var l = 0; l < data2.length; l++) {
                    if (l == 0) {
                        data1.change[l] = false;
                    }

                    data3[l] = self.returnFormatTable2(dataAll[i], "", data2[l])
                }
                data1.data[i] = data3;
            }

            for (var l = 0; l < data2.length; l++) {
                if (l < 5) {
                    data1.columns[l] = { "title": data2[l], };
                } else {
                    data1.columns[l] = { "title": '<div style="-webkit-transform: rotate(-90deg);-moz-transform: rotate(-90deg);-ms-transform: rotate(-90deg);-o-transform: rotate(-90deg);transform: rotate(-90deg);">' + data2[l] + '</div>', };
                }
            }

            var index1 = data1.columns.length - 1;
            table2 = $("#table2").DataTable({
                'columnDefs': [
                    { 'targets': [0], 'width': "160", },
                    { 'targets': [1], 'width': "300", },
                    { 'targets': [2], 'width': "100", },
                    { 'targets': [index1 - 3], 'width': "100", },
                    { 'targets': [index1 - 2], 'width': "100", },
                    { 'targets': [index1 - 1], 'width': "100", },
                    { 'targets': [index1], "visible": false },
                ],
                "createdRow": function (row, data) {
                    for (var i = 5; i < data.length; i++) {
                        if (returnNumber(data[i], 3) < 0) {
                            $('td', row).eq(i).addClass("bg2");
                        } else {
                            $('td', row).eq(i).addClass("bg3");
                        }
                    }
                    $('td', row).eq(0).css("text-decoration", "underline");
                    $('td', row).eq(0).css("color", "#007bff");
                    $('td', row).eq(3).addClass("bg1");
                    $('td', row).eq(4).addClass("bg1");
                },
                "fixedColumns": {
                    "left": 3,
                    "right": 3,
                },
                "orderCellsTop": true,
                "columns": data1.columns,
                "data": data1.data,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            $('#table2 thead tr').clone(true).addClass('filters').appendTo('#table2 thead');

            $('#table2 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([2, 3, 4], i);
                $(this).html('');
                if (!r) {
                    switch (i) {
                        case 0:
                            $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: 150px;" />');
                            break;
                        case 1:
                            $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: 150px;" />');
                            break;
                        case (data2.length - 4):
                            $(this).html('<div class="icheck-primary my-0"><input type="checkbox" name="table2checkbox" style="width:0px" id="table2checkbox' + i + '"><label for="table2checkbox' + i + '">แสดงค่า 0</label></div>');
                            break;
                        case (data2.length - 3):
                            $(this).html('<div class="icheck-primary my-0"><input type="checkbox" name="table2checkbox" style="width:0px" id="table2checkbox' + i + '"><label for="table2checkbox' + i + '">แสดงค่า 0</label></div>');
                            break;
                        case (data2.length - 2):
                            $(this).html('<div class="icheck-primary my-0"><input type="checkbox" name="table2checkbox" style="width:0px" id="table2checkbox' + i + '"><label for="table2checkbox' + i + '">แสดงค่า 0</label></div>');
                            break;
                        default:
                            $(this).html('<div class="icheck-primary my-0"><input type="checkbox" name="table2checkbox" style="width:0px" id="table2checkbox' + i + '"><label for="table2checkbox' + i + '">แสดงค่าติดลบ</label></div>');
                    }

                    if (i == 0 || i == 1) {
                        $('input.search', this).on('keyup change clear', function () {
                            if (table2.column(i).search() !== this.value) {
                                table2
                                    .column(i)
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    } else if (i == (data2.length - 4) || i == (data2.length - 3) || i == (data2.length - 2)) {
                        $('#table2checkbox' + i, this).on('change', function () {
                            data1.change[i] = this.checked;
                            $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                if (settings.sTableId === 'table2') {
                                    var data2 = data[i];
                                    if (data2 !== undefined) {
                                        //var jsonText = JSON.parse(data1)
                                        var jsonText = data2
                                        if (data1.change[i]) {
                                            if (jsonText == "-") {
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
                        $('#table2checkbox' + i, this).on('change', function () {
                            data1.change[i] = this.checked;
                            $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                if (settings.sTableId === 'table2') {
                                    var data2 = data[i];
                                    if (data2 !== undefined) {
                                        //var jsonText = JSON.parse(data1)
                                        var jsonText = self.returnFormatTable2(data2, '', 0)
                                        if (data1.change[i]) {
                                            if (jsonText < 0) {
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
                    }
                }
            });

            for (var l = 0; l < (data2.length - 1); l++) {
                switch (l) {
                    case 0:
                        $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#ffffff"
                        $('#table2 thead tr')[0].childNodes[l].style.position = "sticky"
                        $('#table2 thead tr')[0].childNodes[l].style.zIndex = "40"
                        $('#table2 thead tr')[1].childNodes[l].style.zIndex = "40"
                        break;
                    case 1:
                        $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#ffffff"
                        $('#table2 thead tr')[0].childNodes[l].style.position = "sticky"
                        $('#table2 thead tr')[0].childNodes[l].style.zIndex = "40"
                        $('#table2 thead tr')[1].childNodes[l].style.zIndex = "40"
                        break;
                    case 2:
                        $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#ffffff"
                        $('#table2 thead tr')[0].childNodes[l].style.position = "sticky"
                        $('#table2 thead tr')[0].childNodes[l].style.zIndex = "40"
                        $('#table2 thead tr')[1].childNodes[l].style.zIndex = "40"
                        break;
                    case 3:
                        $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#ddebf6"
                        break;
                    case 4:
                        $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#ddebf6"
                        break;
                    case 5:
                        $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#e7d9f2"
                        break;
                    case data2.length - 5:
                        $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#e7d9f2"
                        break;
                    case data2.length - 4:
                        $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#fff2cd"
                        break;
                    case data2.length - 3:
                        $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#fff2cd"
                        break;
                    case data2.length - 2:
                        $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#fff2cd"
                        break;
                    default:
                        $('#table2 thead tr')[0].childNodes[l].style.backgroundColor = "#f6f0fa"
                }
            }

            $('#table2 tbody').on('click', 'tr td:nth-of-type(1) strong', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data1 = table2.row(index).data();
                var text1 = data1[0].replace("<strong style='cursor:pointer'>", "").replace("</strong>", "")
                var data2 = {
                    "api": sendDataTab1[1], //trun Split,false Sum
                    "HeaderId": sendDataTab1[0],
                    "ProductId": text1,
                    "ProductName": data1[1],
                    "UnitId": data1[data1.length - 1],
                }

                var jsomData = JSON.stringify(data2)
                var base64Data = Base64.encode(jsomData);

                window.open('/Purchase_Forms_/BalanceMaterialDetail?' + base64Data, '_blank');
            });

            document.getElementById("divLoading").style.display = "none";
        }]);