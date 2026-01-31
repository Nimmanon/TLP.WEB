//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var dataAll = [];

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input type="text" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").removeAttr('width').DataTable({
                'initComplete': function () {
                    this.api().columns().every(function () {
                        var that = this;
                        $('input', this.footer()).on('keyup change clear', function () {
                            if (that.search() !== this.value) {
                                that
                                    .search(this.value)
                                    .draw();
                            }
                        });
                    })
                },
                'buttons': [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Production Confirm Report (Time)',
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23]
                        }
                    }, {
                        "text": 'Excel All',
                        "className": 'btn btn-info',
                        "action": function (e, dt, node, config) {
                            self.buttonClickExportExcel(this);
                        }
                    },
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'btnLeft'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickGetDataAll = function () {
                self.getDataAll();
            }

            this.getDataAll = function () {
                document.getElementById("divLoading").style.display = "block";
                var fDate = document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var tDate = document.getElementById('inputTDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionShopFloorError/' + fDate + '/' + tDate + '/' + document.getElementById('selectGraph').value,
                }).then(function successCallback(response) {
                    dataAll = response.data;
                    self.highcharts1();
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

            this.highcharts1 = function () {
                var dataTest = []
                var data = {
                    'text': [],
                    'data': [],
                }
                for (var i = 0; i < dataAll.length; i++) {
                    var n = _.pluck(dataAll[i].errorGroup, 'errorReason');
                    dataTest = _.union(dataTest, n);
                }

                for (var l = 0; l < dataTest.length; l++) {
                    var d = {
                        'name': dataTest[l],
                        'cursor': 'pointer',
                        'data': [],
                    }
                    data.data[l] = d
                }

                for (var i = 0; i < dataAll.length; i++) {
                    data.text[i] = dataAll[i].errorDate;
                    for (var l = 0; l < dataTest.length; l++) {
                        var n = _.where(dataAll[i].errorGroup, { errorReason: dataTest[l] });
                        if (n.length != 0) {
                            data.data[l].data[i] = n[0].errorCount;
                        } else {
                            data.data[l].data[i] = 0;
                        }
                    }
                }
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    }
                });
                Highcharts.chart('container', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: null
                    },
                    credits: {
                        enabled: false
                    },
                    exporting: {
                        enabled: false
                    },
                    tooltip: {
                        enabled: false
                    },
                    xAxis: {
                        categories: data.text
                    },
                    yAxis: {
                        min: 0,
                        title: {
                            text: null
                        },
                        stackLabels: {
                            enabled: true,
                            style: {
                                fontWeight: 'bold',
                                color: ( // theme
                                    Highcharts.defaultOptions.title.style &&
                                    Highcharts.defaultOptions.title.style.color
                                ) || 'gray'
                            }
                        }
                    },
                    tooltip: {
                        headerFormat: '<b>{point.x}</b><br/>',
                        pointFormat: '{series.name}: {point.y}<br/>Total: {point.stackTotal}'
                    },
                    plotOptions: {
                        column: {
                            stacking: 'normal',
                            dataLabels: {
                                enabled: true
                            }
                        },
                        series: {
                            point: {
                                events: {
                                    click: function (event) {
                                        if (this.y != 0) {
                                            { self.getDataTable1(this.category, this.series.name); }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    series: data.data
                });
            }

            this.getDataTable1 = function (n, m) {
                var dataList = _.where(dataAll, { errorDate: n });
                var dataTable = _.where(dataList[0].errorGroup, { errorReason: m });
                var dataTable1 = [];
                table1.clear().draw();
                for (var i = 0; i < dataTable[0].errorDetail.length; i++) {
                    var col = [];
                    col[0] = dataTable[0].errorDetail[i].productionOrderID;
                    col[1] = dataTable[0].errorDetail[i].productionTaskID;
                    col[2] = dataTable[0].errorDetail[i].productType;
                    col[3] = dataTable[0].errorDetail[i].mainOutputProduct;
                    col[4] = dataTable[0].errorDetail[i].operationID;
                    col[5] = dataTable[0].errorDetail[i].employeeID;
                    col[6] = returnDate(dataTable[0].errorDetail[i].errorDate, 0);
                    col[7] = dataTable[0].errorDetail[i].userWorkingTransactionLogs;
                    col[8] = dataTable[0].errorDetail[i].productionOrderSupplyTransID;
                    col[9] = dataTable[0].errorDetail[i].lineItemGroupID;
                    col[10] = dataTable[0].errorDetail[i].productID;
                    col[11] = dataTable[0].errorDetail[i].productName;
                    col[12] = returnNumber(dataTable[0].errorDetail[i].plannedQty, 7);
                    col[13] = returnNumber(dataTable[0].errorDetail[i].allocatedQty, 7);
                    col[14] = returnNumber(dataTable[0].errorDetail[i].confirmedQty, 7);
                    col[15] = returnNumber(dataTable[0].errorDetail[i].postedQty, 7);
                    col[16] = returnNumber(dataTable[0].errorDetail[i].issueQty, 7);
                    col[17] = dataTable[0].errorDetail[i].identifiedStockID;
                    col[18] = dataTable[0].errorDetail[i].logisticsAreaID;
                    col[19] = dataTable[0].errorDetail[i].replaceProductID;
                    col[20] = dataTable[0].errorDetail[i].replaceOperationID;
                    col[21] = dataTable[0].errorDetail[i].replaceActivityID;
                    col[22] = dataTable[0].errorDetail[i].productionOrderSupplyTransLogs;
                    col[23] = dataTable[0].errorDetail[i].completed;
                    dataTable1[dataTable1.length] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.buttonClickExportExcel = function (that) {
                var tab_text = '<table border="1"><thead><tr>' +
                    '<th>Production Order ID</th>' +
                    '<th>Production Task ID</th>' +
                    '<th>Product Type</th>' +
                    '<th>Main Output Product</th>' +
                    '<th>Operation ID</th>' +
                    '<th>Employee ID</th>' +
                    '<th>Error Date</th>' +
                    '<th>User Working Transaction Logs</th>' +
                    '<th>Production Order Supply Trans ID</th>' +
                    '<th>LineItem Group ID</th>' +
                    '<th>Product ID</th>' +
                    '<th>Product Name</th>' +
                    '<th>Planned Qty</th>' +
                    '<th>Allocated Qty</th>' +
                    '<th>Confirmed Qty</th>' +
                    '<th>Posted Qty</th>' +
                    '<th>Issue Qty</th>' +
                    '<th>Identified Stock ID</th>' +
                    '<th>Logistics Area ID</th>' +
                    '<th>Replace Product ID</th>' +
                    '<th>Replace Operation ID</th>' +
                    '<th>Replace Activity ID</th>' +
                    '<th>Production Order Supply Trans Logs</th>' +
                    '<th>Completed</th>' +
                    '</tr></thead><tbody>';
                for (var i = 0; i < dataAll.length; i++) {
                    for (var l = 0; l < dataAll[i].errorGroup.length; l++) {
                        for (var j = 0; j < dataAll[i].errorGroup[l].errorDetail.length; j++) {
                            tab_text += '<tr>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].productionOrderID) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].productionTaskID) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].productType) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].mainOutputProduct) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].operationID) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].employeeID) + '</td>' +
                                '<td>' + returnDate(dataAll[i].errorGroup[l].errorDetail[j].errorDate, 0) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].userWorkingTransactionLogs) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].productionOrderSupplyTransID) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].lineItemGroupID) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].productID) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].productName) + '</td>' +
                                '<td>' + returnNumber(dataAll[i].errorGroup[l].errorDetail[j].plannedQty, 7) + '</td>' +
                                '<td>' + returnNumber(dataAll[i].errorGroup[l].errorDetail[j].allocatedQty, 7) + '</td>' +
                                '<td>' + returnNumber(dataAll[i].errorGroup[l].errorDetail[j].confirmedQty, 7) + '</td>' +
                                '<td>' + returnNumber(dataAll[i].errorGroup[l].errorDetail[j].postedQty, 7) + '</td>' +
                                '<td>' + returnNumber(dataAll[i].errorGroup[l].errorDetail[j].issueQty, 7) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].identifiedStockID) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].logisticsAreaID) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].replaceProductID) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].replaceOperationID) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].replaceActivityID) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].productionOrderSupplyTransLogs) + '</td>' +
                                '<td>' + self.reText(dataAll[i].errorGroup[l].errorDetail[j].completed) + '</td>';
                            tab_text += '</tr>';
                        }
                    }
                }
                tab_text += '</tbody></table>';
                var a = document.createElement('a');
                var data_type = 'data:text/csv;charset=utf-8';
                a.href = data_type + ', ' + encodeURIComponent(tab_text);
                a.download = 'Production Confirm Report (Time).xls';
                a.click();
                return (a);
            }

            this.reText = function (n) {
                if (n != null) {
                    return n;
                } else {
                    return '';
                }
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

            document.getElementById("divLoading").style.display = "none";
        }]);