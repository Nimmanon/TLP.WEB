//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {

            Highcharts.setOptions({
                lang: {
                    thousandsSep: ','
                }
            });

            var self = this;
            var headerDetail = null;
            var dataApi1 = [];
            var getHighcharts1 = [];
            var getDataTable2 = [];
            var date = new Date();

            var table1 = $("#table1").DataTable({
                'buttons': [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary mt-1 mr-1 mb-1',
                        "title": 'Purchase_Order_Ageing_' + returnDate(new Date(), 8),
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
                        }
                    },
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            $('#table2 thead tr:nth-of-type(2) th').each(function () {
                $(this).html('<div><input class="search" type="text" placeholder="Search" /></div>');
            });

            var table2 = $("#table2").DataTable({
                'initComplete': function () {
                    this.api().columns().every(function () {
                        var that = this;
                        $('input.search', this.header()).on('keyup change clear', function () {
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
                        "className": 'btn btn-primary mt-1 mr-1 mb-1',
                        "title": 'Purchase_Order_Ageing_Detail_' + returnDate(new Date(), 8),
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
                        }
                    },
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.divShow1 = false;
            this.divShow2 = false;

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickShowData = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi1();
            }

            this.getDataApi1 = function () {
                var fDate = document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Purchase/PurchaseOrderAgeing/' + fDate + '/' + document.getElementById('group').value,
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = {
                        'detail': response.data.detail,
                        'summarizeRang': [],
                    };
                    var d1 = _.union(_.pluck(_.sortBy(response.data.summarizeRang, 'supplierID'), 'supplierID'));

                    if (document.getElementById('group').value == 'OS') {
                        for (var i = 0; i < d1.length; i++) {
                            var d2 = _.where(response.data.summarizeRang, { supplierID: d1[i] });
                            var d3 = {
                                'shotName': d2[0].shotName,
                                'supplierID': d2[0].supplierID,
                                'supplierText': d2[0].supplierText.replace("(ประเทศไทย)", "").replace("จำกัด", "").replace("(ไทยแลนด์)", "").replace("(ปร", ""),
                                'Rang1': self.returnDataTable1(d2, 15, 0),
                                'Rang2': self.returnDataTable1(d2, 30, 0),
                                'Rang3': self.returnDataTable1(d2, 45, 0),
                                'Rang4': self.returnDataTable1(d2, 60, 0),
                                'Rang5': self.returnDataTable1(d2, 75, 0),
                                'Rang6': self.returnDataTable1(d2, 90, 0),
                                'Rang7': self.returnDataTable1(d2, '>90', 0),
                            }
                            dataApi1.summarizeRang[i] = d3;
                        }
                        $('#table1 thead tr th:nth-of-type(4)').each(function () {
                            $(this).html('15 D');
                        });
                        $('#table1 thead tr th:nth-of-type(5)').each(function () {
                            $(this).html('30 D');
                        });
                        $('#table1 thead tr th:nth-of-type(6)').each(function () {
                            $(this).html('45 D');
                        });
                        $('#table1 thead tr th:nth-of-type(7)').each(function () {
                            $(this).html('60 D');
                        });
                        $('#table1 thead tr th:nth-of-type(8)').each(function () {
                            $(this).html('75 D');
                        });
                        $('#table1 thead tr th:nth-of-type(9)').each(function () {
                            $(this).html('90 D');
                        });
                        $('#table1 thead tr th:nth-of-type(10)').each(function () {
                            $(this).html('Over 90 D');
                        });

                    } else if (document.getElementById('group').value == 'RM') {
                        for (var i = 0; i < d1.length; i++) {
                            var d2 = _.where(response.data.summarizeRang, { supplierID: d1[i] });
                            var d3 = {
                                'shotName': d2[0].shotName,
                                'supplierID': d2[0].supplierID,
                                'supplierText': d2[0].supplierText.replace("(ประเทศไทย)", "").replace("จำกัด", "").replace("(ไทยแลนด์)", "").replace("(ปร", ""),
                                'Rang1': self.returnDataTable1(d2, 30, 0),
                                'Rang2': self.returnDataTable1(d2, 60, 0),
                                'Rang3': self.returnDataTable1(d2, 90, 0),
                                'Rang4': self.returnDataTable1(d2, 120, 0),
                                'Rang5': self.returnDataTable1(d2, 150, 0),
                                'Rang6': self.returnDataTable1(d2, 180, 0),
                                'Rang7': self.returnDataTable1(d2, '>180', 0),
                            }
                            dataApi1.summarizeRang[i] = d3;
                        }
                        $('#table1 thead tr th:nth-of-type(4)').each(function () {
                            $(this).html('30 D');
                        });
                        $('#table1 thead tr th:nth-of-type(5)').each(function () {
                            $(this).html('60 D');
                        });
                        $('#table1 thead tr th:nth-of-type(6)').each(function () {
                            $(this).html('90 D');
                        });
                        $('#table1 thead tr th:nth-of-type(7)').each(function () {
                            $(this).html('120 D');
                        });
                        $('#table1 thead tr th:nth-of-type(8)').each(function () {
                            $(this).html('150 D');
                        });
                        $('#table1 thead tr th:nth-of-type(9)').each(function () {
                            $(this).html('180 D');
                        });
                        $('#table1 thead tr th:nth-of-type(10)').each(function () {
                            $(this).html('Over 180 D');
                        });
                    }

                    self.showDiv1 = true;
                    self.dataTable1();

                    self.getHighcharts1();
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
                if (dataApi1.summarizeRang.length != 0) {
                    for (var i = 0; i < dataApi1.summarizeRang.length; i++) {
                        var col = [];
                        col[0] = dataApi1.summarizeRang[i].shotName;
                        col[1] = dataApi1.summarizeRang[i].supplierID;
                        col[2] = dataApi1.summarizeRang[i].supplierText;
                        col[3] = dataApi1.summarizeRang[i].Rang1;
                        col[4] = dataApi1.summarizeRang[i].Rang2;
                        col[5] = dataApi1.summarizeRang[i].Rang3;
                        col[6] = dataApi1.summarizeRang[i].Rang4;
                        col[7] = dataApi1.summarizeRang[i].Rang5;
                        col[8] = dataApi1.summarizeRang[i].Rang6;
                        col[9] = dataApi1.summarizeRang[i].Rang7;
                        dataTable1[i] = col;
                    }
                }
                table1.rows.add(dataTable1).draw();
            }

            this.getHighcharts1 = function () {
                getHighcharts1 = [];
                getHighcharts1 = {
                    'text': [],
                    'data': [],
                }
                var day = [];
                if (document.getElementById('group').value == "OS") {
                    day = [15, 30, 45, 60, 75, 90, '>90'];
                    getHighcharts1.text = [
                        "15 D",
                        "30 D",
                        "45 D",
                        "60 D",
                        "75 D",
                        "90 D",
                        "Over 90 D",
                    ]
                } else if (document.getElementById('group').value == "RM") {
                    day = [30, 60, 90, 120, 150, 180, '>180']
                    getHighcharts1.text = [
                        "30 D",
                        "60 D",
                        "90 D",
                        "120 D",
                        "150 D",
                        "180 D",
                        "Over 180 D",
                    ]
                }

                for (var i = 0; i < dataApi1.summarizeRang.length; i++) {
                    getHighcharts1.data[i] = {
                        'stack': 'Supplier',
                        'cursor': 'pointer',
                        'name': dataApi1.summarizeRang[i].supplierID,
                        'data': [
                            dataApi1.summarizeRang[i].Rang1 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].Rang1, 3),
                            dataApi1.summarizeRang[i].Rang2 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].Rang2, 3),
                            dataApi1.summarizeRang[i].Rang3 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].Rang3, 3),
                            dataApi1.summarizeRang[i].Rang4 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].Rang4, 3),
                            dataApi1.summarizeRang[i].Rang5 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].Rang5, 3),
                            dataApi1.summarizeRang[i].Rang6 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].Rang6, 3),
                            dataApi1.summarizeRang[i].Rang7 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].Rang7, 3),
                        ]
                    }
                }
                self.highcharts1();
            }

            this.highcharts1 = function () {
                Highcharts.chart('container1', {
                    chart: {
                        type: 'column',
                        height: 789,
                    },
                    title: {
                        text: null
                    },
                    xAxis: {
                        categories: getHighcharts1.text
                    },
                    yAxis: {
                        allowDecimals: false,
                        min: 0,
                        title: {
                            text: null
                        }
                    },
                    tooltip: {
                        formatter: function () {
                            return '<b>' + this.x + '</b><br/>' +
                                this.series.name + ': ' + returnNumber(this.y, 7) + '<br/>' +
                                'Total: ' + returnNumber(this.point.stackTotal, 7);
                        }
                    },
                    plotOptions: {
                        column: {
                            stacking: 'normal'
                        },
                        series: {
                            point: {
                                events: {
                                    click: function (event) {
                                        if (this.y != 0) {
                                            headerDetail = this.category;
                                            self.clickGetDetail();
                                        }
                                    }
                                }
                            }
                        }
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false,
                    },
                    series: getHighcharts1.data,
                });
            }

            this.clickGetDetail = function () {
                self.showDiv2 = true;
                self.getDataTable2();
                self.getHighcharts1Edit();
                setTimeout(function () { $scope.$apply(); }, 10);
            }

            this.getDataTable2 = function () {
                var r = ''
                var l = null;
                switch (headerDetail) {
                    case '15 D': r = "15"; l = 0; break;
                    case '30 D': r = "30"; l = 0; break;
                    case '45 D': r = "45"; l = 0; break;
                    case '60 D': r = "60"; l = 0; break;
                    case '75 D': r = "75"; l = 0; break;
                    case '90 D': r = "90"; l = 0; break;
                    case 'Over 90 D': r = '>90'; l = 0; break;
                    case '120 D': r = "120"; l = 0; break;
                    case '150 D': r = "150"; l = 0; break;
                    case '180 D': r = "180"; l = 0; break;
                    case 'Over 180 D': r = '>180'; l = 0; break;
                    default: r = headerDetail; l = 1;
                }
                if (l == 0) {
                    getDataTable2 = _.sortBy(_.where(dataApi1.detail, { ageingRang: r }), 'supplierID');
                } else if (l == 1) {
                    getDataTable2 = _.sortBy(_.where(dataApi1.detail, { supplierID: r }), 'supplierID');
                }
                self.dataTable2();
            }

            this.dataTable2 = function () {
                var dataTable2 = [];
                table2.clear().draw();
                for (var i = 0; i < getDataTable2.length; i++) {
                    var col = [];
                    col[0] = getDataTable2[i].supplierID;
                    col[1] = getDataTable2[i].supplierText;
                    col[2] = self.returnDataTable2(getDataTable2[i].purchaseOrderCreationDate, i, 2);
                    col[3] = self.returnDataTable2(getDataTable2[i].lastDeliveryDate, i, 3);
                    col[4] = getDataTable2[i].ageing;
                    col[5] = getDataTable2[i].purchaseOrderID;
                    col[6] = getDataTable2[i].purchaseOrderItemID;
                    col[7] = getDataTable2[i].productID;
                    col[8] = getDataTable2[i].productText;
                    col[9] = getDataTable2[i].productionOrderID
                    col[10] = returnNumber(getDataTable2[i].orderedQuantity, 7);
                    col[11] = returnNumber(getDataTable2[i].deliveryQuantity, 7);
                    col[12] = returnNumber(getDataTable2[i].diffRemain, 7);
                    dataTable2[dataTable2.length] = col;
                }
                table2.rows.add(dataTable2).draw();
            }

            this.getHighcharts1Edit = function () {
                var l = null;
                var r = null;
                if (document.getElementById('group').value == 'OS') {
                    switch (headerDetail) {
                        case '15 D': r = 3; l = 0; break;
                        case '30 D': r = 4; l = 0; break;
                        case '45 D': r = 5; l = 0; break;
                        case '60 D': r = 6; l = 0; break;
                        case '75 D': r = 7; l = 0; break;
                        case '90 D': r = 8; l = 0; break;
                        case 'Over 90 D': r = 9; l = 0; break;
                        default: l = 1;
                    }
                } else if (document.getElementById('group').value == 'RM') {
                    switch (headerDetail) {
                        case '30 D': r = 3; l = 0; break;
                        case '60 D': r = 4; l = 0; break;
                        case '90 D': r = 5; l = 0; break;
                        case '120 D': r = 6; l = 0; break;
                        case '150 D': r = 7; l = 0; break;
                        case '180 D': r = 8; l = 0; break;
                        case 'Over 180 D': r = 9; l = 0; break;
                        default: l = 1;
                    }
                }

                getHighcharts1 = {
                    'text': 'Diff Remain',
                    'data': [],
                }

                if (l == 0) {
                    for (var i = 0; i < table1.data().length; i++) {
                        getHighcharts1.data[i] = [
                            table1.data()[i][2],
                            table1.data()[i][r] == '-' ? 0 : returnNumber(table1.data()[i][r], 3),
                        ]
                    }
                } else if (l == 1) {
                    var d1 = _.union(_.pluck(_.sortBy(dataApi1.summarizeRang, 'supplierID'), 'supplierID'));
                    var d2 = d1.indexOf(headerDetail);
                    var d3 = [];
                    if (document.getElementById('group').value == 'OS') {
                        d3 = ['15 D', '30 D', '45 D', '60 D', '75 D', '90 D', 'Over 90 D']
                    } else if (document.getElementById('group').value == 'RM') {
                        d3 = ['30 D', '60 D', '90 D', '120 D', '150 D', '180 D', 'Over 180 D']
                    }
                        for (var i = 0; i < 7; i++) {
                            getHighcharts1.data[i] = [
                                d3[i],
                                table1.data()[d2][i + 3] == '-' ? 0 : returnNumber(table1.data()[d2][i + 3], 3),
                            ]
                        }
                }
                self.highcharts1Edit();
            }

            this.highcharts1Edit = function () {
                Highcharts.chart('container1', {
                    chart: {
                        type: 'column',
                        height: 789,
                    },
                    title: {
                        text: headerDetail,
                    },
                    xAxis: {
                        type: 'category',
                        labels: {
                            rotation: -90,
                        }
                    },
                    yAxis: {
                        min: 0,
                        title: {
                            text: null
                        }
                    },
                    legend: {
                        enabled: false
                    },
                    tooltip: {
                        pointFormat: getHighcharts1.text + ': <b>{point.y:,.2f}</b>'
                    },
                    exporting: {
                        enabled: true,
                        buttons: [{
                            text: 'Back',
                            onclick: function () {
                                table2.clear().draw();
                                self.highcharts1();
                            },
                            theme: {
                                'stroke-width': 1,
                                stroke: 'silver',
                                r: 0,
                                states: {
                                    select: {
                                        stroke: '#039',
                                        fill: '#a4edba'
                                    }
                                }
                            }
                        }]
                    },
                    plotOptions: {
                        series: {
                            borderWidth: 0,
                            dataLabels: {
                                enabled: true,
                            }
                        }
                    },
                    credits: {
                        enabled: false,
                    },
                    series: [{
                        data: getHighcharts1.data
                    }]
                });
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        var d = _.where(data, { ageingRang: index.toString() });
                        if (d.length != 0) {
                            r = returnNumber(d[0].diffRemain, 7);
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
                    case 2:
                        r = returnDate(data, 0)
                        break;
                    case 3:
                        if (data != null) {
                            r = returnDate(data, 0)
                        }
                        break;
                }
                return r;
            }

            this.returnHighcharts1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (d.length != 0) {
                            r = d[0].diffRemain;
                        } else {
                            r = 0;
                        }
                        break;
                }
                return r;
            }

            $('#inputFDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                startDate: '01/01/' + date.getFullYear(),
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#table1').on('click', 'thead th:nth-of-type(4)', function (e) {
                headerDetail = e.currentTarget.innerHTML;
                self.clickGetDetail();
            });

            $('#table1').on('click', 'thead th:nth-of-type(5)', function (e) {
                headerDetail = e.currentTarget.innerHTML;
                self.clickGetDetail();
            });

            $('#table1').on('click', 'thead th:nth-of-type(6)', function (e) {
                headerDetail = e.currentTarget.innerHTML;
                self.clickGetDetail();
            });

            $('#table1').on('click', 'thead th:nth-of-type(7)', function (e) {
                headerDetail = e.currentTarget.innerHTML;
                self.clickGetDetail();
            });

            $('#table1').on('click', 'thead th:nth-of-type(8)', function (e) {
                headerDetail = e.currentTarget.innerHTML;
                self.clickGetDetail();
            });

            $('#table1').on('click', 'thead th:nth-of-type(9)', function (e) {
                headerDetail = e.currentTarget.innerHTML;
                self.clickGetDetail();
            });

            $('#table1').on('click', 'thead th:nth-of-type(10)', function (e) {
                headerDetail = e.currentTarget.innerHTML;
                self.clickGetDetail();
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1)', function (e) {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                headerDetail = data[1];
                self.clickGetDetail();
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(2)', function (e) {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                headerDetail = data[1];
                self.clickGetDetail();
            });

            document.getElementById("divLoading").style.display = "none";

            //this.highcharts2 = function (n) {


            //    var dataList = _.where(_.sortBy(dataAll.summarizeRang, 'supplierID'), { ageingRang: r });

            //    for (var i = 0; i < dataList.length; i++) {
            //        var d = [
            //            dataList[i].supplierText,
            //            dataList[i].diffRemain,
            //        ]
            //        datahighcharts2.data[i] = d;
            //    }

            //}

        }]);