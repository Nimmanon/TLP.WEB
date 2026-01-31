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
            var getDataTable2 = [];
            var getHighcharts1 = [];

            var table1 = $("#table1").DataTable({
                'buttons': [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary mt-1 mr-1 mb-1',
                        "title": 'Sales_Order_Ageing_' + returnDate(new Date(), 8),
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
                        "title": 'Sales_Order_Ageing_Detail_' + returnDate(new Date(), 8),
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]
                        }
                    },
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.showDiv1 = false;
            this.showDiv2 = false;

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickShowData = function () {
                self.getDataApi1();
            }

            this.getDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Planning/SalesOrderAgeing',
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = {
                        'detail': response.data.detail,
                        'summarizeRang': [],
                    };
                    var d1 = _.union(_.pluck(_.sortBy(response.data.summarizeRang, 'accountID'), 'accountID'));
                    for (var i = 0; i < d1.length; i++) {
                        var d2 = _.where(response.data.summarizeRang, { accountID: d1[i] });
                        var d3 = {
                            'Rang30': self.returnDataTable1(d2, 30, 0),
                            'Rang60': self.returnDataTable1(d2, 60, 0),
                            'Rang90': self.returnDataTable1(d2, 90, 0),
                            'Rang120': self.returnDataTable1(d2, 120, 0),
                            'Rang150': self.returnDataTable1(d2, 150, 0),
                            'Rang180': self.returnDataTable1(d2, 180, 0),
                            'RangOver180': self.returnDataTable1(d2, '>180', 0),
                        }

                        var d4 = {
                            'Rang30': self.returnDataTable1(d2, 30, 1),
                            'Rang60': self.returnDataTable1(d2, 60, 1),
                            'Rang90': self.returnDataTable1(d2, 90, 1),
                            'Rang120': self.returnDataTable1(d2, 120, 1),
                            'Rang150': self.returnDataTable1(d2, 150, 1),
                            'Rang180': self.returnDataTable1(d2, 180, 1),
                            'RangOver180': self.returnDataTable1(d2, '>180', 1),
                        }

                        var d5 = {
                            'shotName': d2[0].shotName,
                            'accountID': d2[0].accountID,
                            'accountText': d2[0].accountText.replace("(ประเทศไทย)", "").replace("จำกัด", "").replace("(ไทยแลนด์)", "").replace("(ปร", ""),
                            'detail': [d3, d4],
                        }

                        dataApi1.summarizeRang[i] = d5;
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
                        col[1] = dataApi1.summarizeRang[i].accountID;
                        col[2] = dataApi1.summarizeRang[i].accountText;
                        col[3] = dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang30;
                        col[4] = dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang60;
                        col[5] = dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang90;
                        col[6] = dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang120;
                        col[7] = dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang150;
                        col[8] = dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang180;
                        col[9] = dataApi1.summarizeRang[i].detail[document.getElementById('group').value].RangOver180;
                        dataTable1[i] = col;
                    }
                }
                table1.rows.add(dataTable1).draw();
            }

            this.getHighcharts1 = function () {
                getHighcharts1 = {
                    'text': [
                        "30 D",
                        "60 D",
                        "90 D",
                        "120 D",
                        "150 D",
                        "180 D",
                        "Over 180 D",
                    ],
                    'data': [],
                }
                for (var i = 0; i < dataApi1.summarizeRang.length; i++) {
                    getHighcharts1.data[i] = {
                        'stack': 'Supplier',
                        'cursor': 'pointer',
                        'name': dataApi1.summarizeRang[i].shotName,
                        'data': [
                            dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang30 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang30, 3),
                            dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang60 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang60, 3),
                            dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang90 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang90, 3),
                            dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang120 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang120, 3),
                            dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang150 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang150, 3),
                            dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang180 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang180, 3),
                            dataApi1.summarizeRang[i].detail[document.getElementById('group').value].RangOver180 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].detail[document.getElementById('group').value].RangOver180, 3),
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
                    case '30 D': r = "30"; l = 0; break;
                    case '60 D': r = "60"; l = 0; break;
                    case '90 D': r = "90"; l = 0; break;
                    case '120 D': r = "120"; l = 0; break;
                    case '150 D': r = "150"; l = 0; break;
                    case '180 D': r = "180"; l = 0; break;
                    case 'Over 180 D': r = '>180'; l = 0; break;
                    default: r = headerDetail; l = 1;
                }
                if (l == 0) {
                    getDataTable2 = _.sortBy(_.where(dataApi1.detail, { ageingRang: r }), 'accountID');
                } else if (l == 1) {
                    getDataTable2 = _.sortBy(_.where(dataApi1.detail, { accountID: r }), 'accountID');
                }
                self.dataTable2();
            }

            this.dataTable2 = function () {
                var dataTable2 = [];
                table2.clear().draw();
                for (var i = 0; i < getDataTable2.length; i++) {
                    var col = [];
                    col[0] = getDataTable2[i].accountID;
                    col[1] = getDataTable2[i].accountText.replace("(ประเทศไทย)", "").replace("จำกัด", "").replace("(ไทยแลนด์)", "").replace("(ปร", "");
                    col[2] = returnDate(getDataTable2[i].createDate, 0);
                    col[3] = returnDate(getDataTable2[i].requestDate, 0);
                    col[4] = getDataTable2[i].ageing;
                    col[5] = getDataTable2[i].ageingRang;
                    col[6] = getDataTable2[i].salesOrderID;
                    col[7] = getDataTable2[i].salesOrderItemID;
                    col[8] = getDataTable2[i].productID;
                    col[9] = getDataTable2[i].productText;
                    col[10] = getDataTable2[i].orderItemID;
                    col[11] = getDataTable2[i].poNumberID;
                    col[12] = getDataTable2[i].plantID;
                    col[13] = returnNumber(getDataTable2[i].requestQuantity, 7);
                    col[14] = returnNumber(getDataTable2[i].netValue, 7);
                    col[15] = returnNumber(getDataTable2[i].invoicedQuantity, 7);
                    col[16] = returnNumber(getDataTable2[i].diffRemain, 7);
                    col[17] = returnNumber(getDataTable2[i].diffRemainNetValue, 7);
                    dataTable2[dataTable2.length] = col;
                }
                table2.rows.add(dataTable2).draw();
            }

            this.getHighcharts1Edit = function () {
                var l = null;
                switch (headerDetail) {
                    case '30 D': l = 0; break;
                    case '60 D': l = 0; break;
                    case '90 D': l = 0; break;
                    case '120 D': l = 0; break;
                    case '150 D': l = 0; break;
                    case '180 D': l = 0; break;
                    case 'Over 180 D': l = 0; break;
                    default: l = 1;
                }

                getHighcharts1 = {
                    'text': '',
                    'data': [],
                }

                if (document.getElementById('group').value == 0) {
                    getHighcharts1.text = 'Diff Remain';
                } else if (document.getElementById('group').value == 1) {
                    getHighcharts1.text = 'Diff Remain Net Value';
                }

                if (l == 0) {
                    for (var i = 0; i < dataApi1.summarizeRang.length; i++) {
                        switch (headerDetail) {
                            case '30 D':
                                getHighcharts1.data[i] = [
                                    dataApi1.summarizeRang[i].shotName,
                                    dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang30 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang30, 3),
                                ]
                                break;
                            case '60 D':
                                getHighcharts1.data[i] = [
                                    dataApi1.summarizeRang[i].shotName,
                                    dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang60 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang60, 3),
                                ]
                                break;
                            case '90 D':
                                getHighcharts1.data[i] = [
                                    dataApi1.summarizeRang[i].shotName,
                                    dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang90 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang90, 3),
                                ]
                                break;
                            case '120 D':
                                getHighcharts1.data[i] = [
                                    dataApi1.summarizeRang[i].shotName,
                                    dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang120 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang120, 3),
                                ]
                                break;
                            case '150 D':
                                getHighcharts1.data[i] = [
                                    dataApi1.summarizeRang[i].shotName,
                                    dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang150 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang150, 3),
                                ]
                                break;
                            case '180 D':
                                getHighcharts1.data[i] = [
                                    dataApi1.summarizeRang[i].shotName,
                                    dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang180 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].detail[document.getElementById('group').value].Rang180, 3),
                                ]
                                break;
                            case 'Over 180 D':
                                getHighcharts1.data[i] = [
                                    dataApi1.summarizeRang[i].shotName,
                                    dataApi1.summarizeRang[i].detail[document.getElementById('group').value].RangOver180 == '-' ? 0 : returnNumber(dataApi1.summarizeRang[i].detail[document.getElementById('group').value].RangOver180, 3),
                                ]
                                break;
                        }

                    }
                } else if (l == 1) {
                    var d1 = _.union(_.pluck(_.sortBy(dataApi1.summarizeRang, 'accountID'), 'accountID'));
                    var d2 = d1.indexOf(headerDetail);
                    var d3 = ['30 D', '60 D', '90 D', '120 D', '150 D', '180 D', 'Over 180 D']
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
                                headerDetail = null;
                                table2.clear().draw();
                                self.showDiv2 = false;
                                setTimeout(function () { $scope.$apply(); }, 10);
                                self.getHighcharts1();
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
                    case 1:
                        var d = _.where(data, { ageingRang: index.toString() });
                        if (d.length != 0) {
                            r = returnNumber(d[0].diffRemainNetValue, 7);
                        } else {
                            r = '-';
                        }
                        break;
                }
                return r;
            }

            $('#group').on('change', '', function (e) {
                if (dataApi1.length != 0) {
                    self.dataTable1();
                    if (headerDetail == null) {
                        self.getHighcharts1();
                    } else {
                        self.getHighcharts1Edit();
                    }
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

        }]);