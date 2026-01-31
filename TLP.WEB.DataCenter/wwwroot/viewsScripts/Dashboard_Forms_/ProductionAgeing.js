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

            var table1 = $("#table1").DataTable({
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
                        "className": 'btn btn-primary  mt-1 mr-1 mb-1',
                        "title": 'Production_Ageing_' + returnDate(new Date(), 8),
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
                        }
                    },
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataAll = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionAgeing',
                }).then(function successCallback(response) {
                    dataAll = response.data;
                    self.highcharts1();
                    self.highcharts2();
                    self.dataTable1();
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
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    }
                });

                var datahighcharts1 = {
                    text: [],
                    data: [{
                        name: 'FG-N',
                        color: '#AFBFFF',
                        data: []
                    }, {
                        name: 'FG-B',
                        color: '#738FFE',
                        data: []
                    }, {
                        name: 'SM-N',
                        color: '#72D572',
                        data: []
                    }, {
                        name: 'SM-B',
                        color: '#2BAF2B',
                        data: []
                    }]
                }

                datahighcharts1.text = _.pluck(dataAll.period, 'period');

                for (var i = 0; i < dataAll.period.length; i++) {

                    var d = _.where(dataAll.period[i].productCat, { productCat: "FG-N" });
                    if (d.length != 0) {
                        datahighcharts1.data[0].data[i] = d[0].production;
                    } else {
                        datahighcharts1.data[0].data[i] = 0;
                    }

                    d = _.where(dataAll.period[i].productCat, { productCat: "FG-B" });
                    if (d.length != 0) {
                        datahighcharts1.data[1].data[i] = d[0].production;
                    } else {
                        datahighcharts1.data[1].data[i] = 0;
                    }

                    d = _.where(dataAll.period[i].productCat, { productCat: "SM-N" });
                    if (d.length != 0) {
                        datahighcharts1.data[2].data[i] = d[0].production;
                    } else {
                        datahighcharts1.data[2].data[i] = 0;
                    }

                    d = _.where(dataAll.period[i].productCat, { productCat: "SM-B" });
                    if (d.length != 0) {
                        datahighcharts1.data[3].data[i] = d[0].production;
                    } else {
                        datahighcharts1.data[3].data[i] = 0;
                    }
                }

                var dataDataTable1 = {
                    columns: [{ title: "Name" }],
                    data: [],
                }

                for (var i = 0; i < datahighcharts1.text.length; i++) {
                    var d = {
                        title: datahighcharts1.text[i]
                    }
                    dataDataTable1.columns[i + 1] = d
                }

                for (var i = 0; i < datahighcharts1.data.length; i++) {
                    var d = []
                    d[0] = datahighcharts1.data[i].name;
                    for (var l = 0; l < datahighcharts1.data[i].data.length; l++) {
                        d[l + 1] = returnNumber(datahighcharts1.data[i].data[l], 7)
                    }
                    dataDataTable1.data[i] = d
                }

                $("#table2").DataTable({
                    "data": dataDataTable1.data,
                    "columns": dataDataTable1.columns,
                    "ordering": false,
                    "autoWidth": false,
                    "pageLength": -1,
                    "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
                });

                Highcharts.chart('container1', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: 'Production Ageing By Category'
                    },
                    xAxis: {
                        categories: datahighcharts1.text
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
                    legend: {
                        enabled: true,
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false,
                    },
                    tooltip: {
                        pointFormat: '<span style="color:{series.color}">{series.name}</span>: <b>{point.y}</b><br/>',
                        shared: true
                    },
                    plotOptions: {
                        column: {
                            stacking: 'normal',
                            dataLabels: {
                                enabled: true,
                            }
                        },
                    },
                    series: datahighcharts1.data
                });
            }

            this.highcharts2 = function () {
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    }
                });

                Highcharts.chart('container2', {
                    chart: {
                        type: 'column',
                        height: 537,
                    },
                    title: {
                        text: 'Production Open (0)'
                    },
                    xAxis: {
                        categories: ['Recommend End']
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
                    legend: {
                        enabled: false,
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false,
                    },
                    tooltip: {
                        pointFormat: '<span style="color:{series.color}">{series.name}</span>: <b>{point.y}</b><br/>',
                        shared: true
                    },
                    plotOptions: {
                        column: {
                            stacking: 'normal',
                            dataLabels: {
                                enabled: true,
                            }
                        },
                    },
                    series: [{
                        name: 'RecommendEnd FG',
                        color: '#455EDE',
                        data: [dataAll.recommendEnd_FG]
                    }, {
                        name: 'RecommendEnd SM',
                        color: '#0A7E07',
                        data: [dataAll.recommendEnd_SM]
                    }]
                });
            }

            this.dataTable1 = function () {
                var dataTable1 = [];
                table1.clear().draw();
                for (var i = 0; i < dataAll.detail.length; i++) {
                    var col = [];
                    col[0] = dataAll.detail[i].preriod;
                    col[1] = dataAll.detail[i].productCat;
                    col[2] = dataAll.detail[i].productionLotID;
                    col[3] = dataAll.detail[i].cust;
                    col[4] = dataAll.detail[i].wo;
                    col[5] = dataAll.detail[i].so;
                    col[6] = dataAll.detail[i].productText;
                    col[7] = dataAll.detail[i].productSpecificationID;
                    col[8] = returnNumber(dataAll.detail[i].ageing, 7);
                    col[9] = returnNumber(dataAll.detail[i].openQty, 7);
                    col[10] = returnDate(dataAll.detail[i].minPostingDate, 4);
                    dataTable1[dataTable1.length] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            self.getDataAll();
        }]);