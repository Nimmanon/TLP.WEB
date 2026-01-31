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
            var dataGetApi1 = [];
            var dataHighcharts1 = [[], []];
            var dataHighcharts2 = [[], [], []];
            var dataHighcharts3 = [[], []];
            var dataHighcharts4 = [[], [], []];
            var dataSortBy = [];
            var dataHide = ['', '', '', ''];
            var pass = false;
            var dataPO = '';

            $('#table2 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0], i);
                if (r) {
                    switch (i) {
                        default:
                            $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:100px" />');
                    }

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

            var table1 = $("#table1").DataTable({
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": -1,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive h-739px'tr>",
            });

            var table3 = $("#table3").DataTable({
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            this.divTable = true;

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.clickGetDataApi1 = function () {
                self.getDataApi1();
            }

            this.clickTotal = function () {
                document.getElementById('total').classList.add('btn-primary');
                document.getElementById('total').classList.remove('btn-default');
                document.getElementById('productionRow').classList.remove('btn-primary');
                document.getElementById('productionRow').classList.add('btn-default');
                document.getElementById('inputDataCheckBox1').disabled = true;
                document.getElementById('inputDataCheckBox1').checked = false;
                self.divTable = true;
                $('#table2 tbody tr.bg-warning').removeClass('bg-warning');
                table3.clear().draw();
                dataHide = ['', '', '', ''];
                dataPO = '';
                document.getElementById('inputPercent').disabled = true;
                document.getElementById('inputPercent').value = 0;
                for (var i = 0; i < table2.data().length; i++) {
                    var nodes1 = table2.column(1).nodes();
                    var nodes2 = table2.column(2).nodes();
                    $(nodes1[i]).css("color", "black");
                    $(nodes2[i]).css("color", "black");
                }
                self.getHighcharts1();
                self.getHighcharts2();
                self.getHighcharts3();
                self.getHighcharts4();
            }

            this.clickProductionRow = function () {
                document.getElementById('total').classList.remove('btn-primary');
                document.getElementById('total').classList.add('btn-default');
                document.getElementById('productionRow').classList.add('btn-primary');
                document.getElementById('productionRow').classList.remove('btn-default');
                document.getElementById('inputDataCheckBox1').disabled = false;
                self.divTable = false;
                dataHide = ['', '', '', ''];
                dataPO = '';
                self.getHighcharts1edit();
                self.getHighcharts2edit();
                self.getHighcharts3edit();
                self.getHighcharts4edit();
            }

            this.getDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var fDate = document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionConfirmMatAndTime/' + fDate + '/' + document.getElementById('group').value,
                }).then(function successCallback(response) {
                    dataGetApi1 = [];
                    dataGetApi1 = response.data;
                    self.showData();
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

            this.showData = function () {
                dataHide = ['', '', '', ''];
                if (self.divTable) {
                    self.getHighcharts1();
                    self.getHighcharts2();
                    self.getHighcharts3();
                    self.getHighcharts4();
                } else {
                    self.getHighcharts1edit();
                    self.getHighcharts2edit();
                    self.getHighcharts3edit();
                    self.getHighcharts4edit();
                }
                self.dataTable1();
                self.dataTable2();
            }

            this.getHighcharts1 = function () {
                dataHighcharts1 = [[], []];
                dataHighcharts1[0] = _.reduce(_.pluck(dataGetApi1.summarize, 'timePlanned'), function (memo, num) { return memo + num; }, 0);
                dataHighcharts1[1] = _.reduce(_.pluck(dataGetApi1.summarize, 'timeActual'), function (memo, num) { return memo + num; }, 0);
                self.highcharts1();
            }

            this.getHighcharts1edit = function () {
                dataHighcharts1 = [[], []];
                var r = _.where(dataGetApi1.summarize, { productionOrderID: dataPO });
                dataHighcharts1[0] = _.reduce(_.pluck(r, 'timePlanned'), function (memo, num) { return memo + num; }, 0);
                dataHighcharts1[1] = _.reduce(_.pluck(r, 'timeActual'), function (memo, num) { return memo + num; }, 0);
                self.highcharts1();
            }

            this.highcharts1 = function () {
                Highcharts.chart('container1', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: null
                    },
                    xAxis: {
                        categories: ['Full Time']
                    },
                    yAxis: [{
                        min: 0,
                        title: {
                            text: null
                        }
                    }],
                    legend: {
                        shadow: false
                    },
                    tooltip: {
                        shared: true,
                        valueDecimals: 2,
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    plotOptions: {
                        column: {
                            grouping: false,
                            shadow: false,
                            borderWidth: 0
                        }
                    },
                    series: [{
                        name: 'Planned',
                        color: 'rgba(165,170,217,1)',
                        data: [dataHighcharts1[0]],
                        pointPadding: 0.3,
                    }, {
                        name: 'Actual',
                        color: 'rgba(126,86,134,.9)',
                        data: [dataHighcharts1[1]],
                        pointPadding: 0.4,
                    }]
                });
            }

            this.getHighcharts2 = function () {
                dataHighcharts2 = [[], [], []];
                dataHighcharts2[0] = _.union(_.pluck(dataGetApi1.summarize, 'operationKey'));

                for (var i = 0; i < dataHighcharts2[0].length; i++) {
                    var dl = _.where(dataGetApi1.summarize, { operationKey: dataHighcharts2[0][i] });
                    dataHighcharts2[1][i] = _.reduce(_.pluck(dl, 'timePlanned'), function (memo, num) { return memo + num; }, 0)
                    dataHighcharts2[2][i] = _.reduce(_.pluck(dl, 'timeActual'), function (memo, num) { return memo + num; }, 0)
                }
                self.highcharts2();
            }

            this.getHighcharts2edit = function () {
                dataHighcharts2 = [[], [], []];
                dataHighcharts2[0] = _.union(_.pluck(_.where(dataGetApi1.summarize, { productionOrderID: dataPO }), 'operationKey'));

                for (var i = 0; i < dataHighcharts2[0].length; i++) {
                    var dl = _.where(_.where(dataGetApi1.summarize, { productionOrderID: dataPO }), { operationKey: dataHighcharts2[0][i] });
                    dataHighcharts2[1][i] = _.reduce(_.pluck(dl, 'timePlanned'), function (memo, num) { return memo + num; }, 0)
                    dataHighcharts2[2][i] = _.reduce(_.pluck(dl, 'timeActual'), function (memo, num) { return memo + num; }, 0)
                }
                self.highcharts2();
            }

            this.highcharts2 = function () {
                Highcharts.chart('container2', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: null
                    },
                    xAxis: {
                        categories: dataHighcharts2[0]
                    },
                    yAxis: [{
                        min: 0,
                        title: {
                            text: null
                        }
                    }],
                    legend: {
                        shadow: false
                    },
                    tooltip: {
                        shared: true,
                        valueDecimals: 2,
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    plotOptions: {
                        column: {
                            grouping: false,
                            shadow: false,
                            borderWidth: 0
                        }
                    },
                    series: [{
                        name: 'Planned',
                        color: 'rgba(165,170,217,1)',
                        data: dataHighcharts2[1],
                        pointPadding: 0.3,
                    }, {
                        name: 'Actual',
                        color: 'rgba(126,86,134,.9)',
                        data: dataHighcharts2[2],
                        pointPadding: 0.4,
                    }]
                });
            }

            this.getHighcharts3 = function () {
                dataHighcharts3 = [[], []];
                dataHighcharts3[0] = _.reduce(_.pluck(dataGetApi1.summarize, 'confirmedPlanned'), function (memo, num) { return memo + num; }, 0);
                dataHighcharts3[1] = _.reduce(_.pluck(dataGetApi1.summarize, 'confirmedTotal'), function (memo, num) { return memo + num; }, 0);
                self.highcharts3();
            }

            this.getHighcharts3edit = function () {
                dataHighcharts3 = [[], []];
                var r = _.where(dataGetApi1.summarize, { productionOrderID: dataPO });
                dataHighcharts3[0] = _.reduce(_.pluck(r, 'confirmedPlanned'), function (memo, num) { return memo + num; }, 0);
                dataHighcharts3[1] = _.reduce(_.pluck(r, 'confirmedTotal'), function (memo, num) { return memo + num; }, 0);
                self.highcharts3();
            }

            this.highcharts3 = function () {
                Highcharts.chart('container3', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: null
                    },
                    xAxis: {
                        categories: ['Full Confirmed']
                    },
                    yAxis: [{
                        min: 0,
                        title: {
                            text: null
                        }
                    }],
                    legend: {
                        shadow: false
                    },
                    tooltip: {
                        shared: true,
                        valueDecimals: 2,
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    plotOptions: {
                        column: {
                            grouping: false,
                            shadow: false,
                            borderWidth: 0
                        }
                    },
                    series: [{
                        name: 'Planned',
                        color: 'rgba(165,170,217,1)',
                        data: [dataHighcharts3[0]],
                        pointPadding: 0.3,
                    }, {
                        name: 'Total',
                        color: 'rgba(126,86,134,.9)',
                        data: [dataHighcharts3[1]],
                        pointPadding: 0.4,
                    }]
                });
            }

            this.getHighcharts4 = function () {
                dataHighcharts4 = [[], [], []];
                dataHighcharts4[0] = _.union(_.pluck(dataGetApi1.summarize, 'operationKey'));

                for (var i = 0; i < dataHighcharts4[0].length; i++) {
                    var dl = _.where(dataGetApi1.summarize, { operationKey: dataHighcharts4[0][i] });
                    dataHighcharts4[1][i] = _.reduce(_.pluck(dl, 'confirmedTotal'), function (memo, num) { return memo + num; }, 0)
                    dataHighcharts4[2][i] = _.reduce(_.pluck(dl, 'confirmedPlanned'), function (memo, num) { return memo + num; }, 0)
                }
                self.highcharts4();
            }

            this.getHighcharts4edit = function () {
                dataHighcharts4 = [[], [], []];
                dataHighcharts4[0] = _.union(_.pluck(_.where(dataGetApi1.summarize, { productionOrderID: dataPO }), 'operationKey'));

                for (var i = 0; i < dataHighcharts4[0].length; i++) {
                    var dl = _.where(_.where(dataGetApi1.summarize, { productionOrderID: dataPO }), { operationKey: dataHighcharts4[0][i] });
                    dataHighcharts4[1][i] = _.reduce(_.pluck(dl, 'confirmedTotal'), function (memo, num) { return memo + num; }, 0)
                    dataHighcharts4[2][i] = _.reduce(_.pluck(dl, 'confirmedPlanned'), function (memo, num) { return memo + num; }, 0)
                }
                self.highcharts4();
            }

            this.highcharts4 = function () {
                Highcharts.chart('container4', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: null
                    },
                    xAxis: {
                        categories: dataHighcharts4[0]
                    },
                    yAxis: [{
                        min: 0,
                        title: {
                            text: null
                        }
                    }],
                    legend: {
                        shadow: false
                    },
                    tooltip: {
                        shared: true,
                        valueDecimals: 2,
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    plotOptions: {
                        column: {
                            grouping: false,
                            shadow: false,
                            borderWidth: 0
                        }
                    },
                    series: [{
                        name: 'Planned',
                        color: 'rgba(165,170,217,1)',
                        data: dataHighcharts4[1],
                        pointPadding: 0.3,
                    }, {
                        name: 'Total',
                        color: 'rgba(126,86,134,.9)',
                        data: dataHighcharts4[2],
                        pointPadding: 0.4,
                    }]
                });
            }

            this.dataTable1 = function () {
                var dataTable1 = [];
                dataSortBy = _.sortBy(dataGetApi1.detail, 'productionOrderID', 'taskID');

                table1.clear().draw();
                for (var i = 0; i < dataSortBy.length; i++) {
                    var col = [];
                    pass = false;
                    col[0] = self.returnDataTable1(dataSortBy[i], i, 0);
                    col[1] = self.returnDataTable1(dataSortBy[i], i, 1);
                    col[2] = self.returnDataTable1(dataSortBy[i], i, 2);
                    col[3] = self.returnDataTable1(dataSortBy[i], i, 3);
                    col[4] = dataSortBy[i].inputProductID;
                    col[5] = dataSortBy[i].inputProductText;
                    col[6] = returnNumber(dataSortBy[i].ordersPlanned, 0);
                    col[7] = returnNumber(dataSortBy[i].ordersFulfilled, 0);
                    col[8] = returnNumber(dataSortBy[i].ordersOpen, 0);
                    col[9] = returnNumber(dataSortBy[i].timePlanned, 0);
                    col[10] = returnNumber(dataSortBy[i].timeActual, 0);
                    col[11] = returnNumber(dataSortBy[i].confirmedPlanned, 0);
                    col[12] = returnNumber(dataSortBy[i].confirmedTotal, 0);
                    col[13] = returnNumber(dataSortBy[i].confirmedOpen, 0);
                    col[14] = returnNumber(dataSortBy[i].confirmedDiff, 0);
                    dataTable1[dataTable1.length] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.dataTable2 = function () {
                var dataTable2 = [];
                table2.clear().draw();
                for (var i = 0; i < dataGetApi1.order.length; i++) {
                    var col = [];
                    pass = false;
                    col[0] = dataGetApi1.order[i].productionOrderID;
                    col[1] = returnNumber(dataGetApi1.order[i].diffPercentTime, 1);
                    col[2] = returnNumber(dataGetApi1.order[i].diffPercentConfirmed, 1);
                    dataTable2[dataTable2.length] = col;
                }
                table2.rows.add(dataTable2).draw();
            }

            this.dataTable3 = function () {
                var dataTable3 = [];
                dataSortBy = _.sortBy(_.where(dataGetApi1.detail, { productionOrderID: dataPO }), 'productionOrderID', 'taskID');

                table3.clear().draw();
                for (var i = 0; i < dataSortBy.length; i++) {
                    var col = [];
                    pass = false;
                    col[0] = self.returnDataTable1(dataSortBy[i], i, 0);
                    col[1] = self.returnDataTable1(dataSortBy[i], i, 1);
                    col[2] = self.returnDataTable1(dataSortBy[i], i, 2);
                    col[3] = self.returnDataTable1(dataSortBy[i], i, 3);
                    col[4] = dataSortBy[i].inputProductID;
                    col[5] = dataSortBy[i].inputProductText;
                    col[6] = returnNumber(dataSortBy[i].ordersPlanned, 7);
                    col[7] = returnNumber(dataSortBy[i].ordersFulfilled, 7);
                    col[8] = returnNumber(dataSortBy[i].ordersOpen, 7);
                    col[9] = returnNumber(dataSortBy[i].timePlanned, 7);
                    col[10] = returnNumber(dataSortBy[i].timeActual, 7);
                    col[11] = returnNumber(dataSortBy[i].confirmedPlanned, 7);
                    col[12] = returnNumber(dataSortBy[i].confirmedTotal, 7);
                    col[13] = returnNumber(dataSortBy[i].confirmedOpen, 7);
                    col[14] = returnNumber(dataSortBy[i].confirmedDiff, 7);
                    dataTable3[dataTable3.length] = col;
                }
                table3.rows.add(dataTable3).draw();
            }

            this.textColor = function (n) {
                var r = '';
                if (returnNumber(n, 3) <= parseFloat(document.getElementById('inputPercent').value) && returnNumber(n, 3) >= parseFloat(document.getElementById('inputPercent').value * -1)) {
                    r = "green";
                } else {
                    r = "red";
                }
                return r;
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        if (dataHide[0] != data.productionOrderID || pass == true) {
                            dataHide[0] = data.productionOrderID;
                            r = data.productionOrderID;
                            pass = true;
                        }
                        break;
                    case 1:
                        if (dataHide[1] != data.productionStatusText || pass == true) {
                            dataHide[1] = data.productionStatusText;
                            r = data.productionStatusText;
                            pass = true;
                        }
                        break;
                    case 2:
                        if (dataHide[2] != data.taskID || pass == true) {
                            dataHide[2] = data.taskID;
                            r = data.taskID;
                            pass = true;
                        }
                        break;
                    case 3:
                        if (dataHide[3] != data.operationKey || pass == true) {
                            dataHide[3] = data.operationKey;
                            r = data.operationKey;
                            pass = true;
                        }
                        break;
                }
                return r;
            }

            //this.getFileExcel5 = function () {
            //    var sheet = '';
            //    var maxCol = 15;//s=1
            //    var maxRow = 1;//s=1
            //    var dataHeader = [
            //        ['Production Order ID', 'Production Status', 'Task ID', 'Operation Key', 'Input Product ID', 'Input Product', 'Orders Planned', 'Orders Fulfilled', 'Orders Open', 'Time Planned (วินาที)', 'Time Actual (วินาที)', 'Confirmed Planned', 'Confirmed Total', 'Confirmed Open', 'Confirmed Diff',]
            //    ];
            //    var dataNullHeader = [
            //        []
            //    ];//s:0
            //    var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
            //    var dataBody = table1.rows({ search: 'applied' }).data();
            //    var jsonBody = self.bodyExcelData(dataBody, 0);
            //    var ws = _.flatten([jsonHeader, jsonBody], 2);
            //    sheet = XLSX.utils.aoa_to_sheet(ws);
            //    //var wscols = [
            //    //    { wch: 7 },
            //    //    { wch: 22 },
            //    //    { wch: 50 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 6 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 6 },
            //    //    { wch: 22 },
            //    //    { wch: 50 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 6 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 13 },
            //    //    { wch: 6 },
            //    //    { wch: 13 },
            //    //    { wch: 6 },
            //    //];
            //    //sheet['!cols'] = wscols;
            //    var wb = XLSX.utils.book_new();
            //    wb.SheetNames.push("Sheet1");
            //    wb.Sheets["Sheet1"] = sheet;
            //    var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
            //    var nameFile = 'ProductionConfirmMatAndTimeยอดรวม_' + returnDate(new Date(), 8);
            //    saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
            //    document.getElementById("divLoading").style.display = "none";
            //}

            //this.headerExcelData = function (_data, _null, _r, _c, _n) {
            //    var alignmentStyle1 = {
            //        vertical: 'center',
            //        horizontal: 'center',
            //    }//ตรงกลางช่อง 
            //    var fontStyle1 = {
            //        bold: 'true'
            //    }//ตัวหนา
            //    var borderStyle1 = {
            //        top: { style: "thin", color: '#000000' },
            //        right: { style: "thin", color: '#000000' },
            //        bottom: { style: "thin", color: '#000000' },
            //        left: { style: "thin", color: '#000000' }
            //    }//เส้นรอบกรอบ
            //    var borderStyle2 = {
            //        top: { style: "thin", color: '#000000' },
            //        right: { style: "thin", color: '#000000' },
            //        bottom: { style: "medium", color: '#000000' },
            //        left: { style: "thin", color: '#000000' }
            //    }//เส้นรอบกรอบล่างหนา
            //    //-----
            //    var data = [];
            //    //-----
            //    switch (_n) {
            //        //case 1: break;
            //        default:
            //            for (var i = 0; i < _r; i++) {
            //                var r = [];
            //                var j = 0;
            //                for (var l = 0; l < _c; l++) {
            //                    var n = false;
            //                    if (_null[i].length != 0) {
            //                        n = _.contains(_null[i], l);
            //                    }
            //                    if (n) {
            //                        if (i == (_r - 1)) {
            //                            r[l] = { v: "", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle2, } };
            //                        } else {
            //                            r[l] = { v: "", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
            //                        }
            //                    } else {
            //                        if (i == (_r - 1)) {
            //                            r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle2, } };
            //                        } else {
            //                            r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
            //                        }
            //                        j++
            //                    }
            //                }
            //                data[i] = r
            //            }
            //    }
            //    //-----
            //    return data;
            //}

            //this.bodyExcelData = function (_data, _n) {
            //    var alignmentStyle1 = {
            //        vertical: 'center',
            //        horizontal: 'center',
            //    }//ตรงกลางช่อง
            //    var alignmentStyle2 = {
            //        vertical: 'center',
            //        horizontal: 'left',
            //    }//ตรงกลางซ้าย
            //    var alignmentStyle3 = {
            //        vertical: 'center',
            //        horizontal: 'right',
            //    }//ตรงกลางขวา
            //    var borderStyle1 = {
            //        top: { style: "thin", color: '#000000' },
            //        right: { style: "thin", color: '#000000' },
            //        bottom: { style: "thin", color: '#000000' },
            //        left: { style: "thin", color: '#000000' }
            //    }//เส้นรอบกรอบ
            //    var fontStyle1 = {
            //        color: {
            //            rgb: "4472C4"
            //        }
            //    }//ตัวอักษรสีaฟ้า #4472C4
            //    //-----
            //    var data = [];
            //    //-----
            //    switch (_n) {
            //        case 0:
            //            for (var i = 0; i < _data.length; i++) {
            //                var jsonData = JSON.parse(_data[i][6]);
            //                data[i] = [
            //                    { v: jsonData.storageLocation, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
            //                    { v: jsonData.materialID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
            //                    { v: jsonData.materialName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, } },
            //                    { v: jsonData.onhandStock, t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
            //                    { v: jsonData.level1, t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
            //                    { v: jsonData.level2, t: "b", s: { alignment: alignmentStyle1, border: borderStyle1, } },
            //                ]
            //            }
            //            break;//Excel1Sheets1
            //    }
            //    //-----
            //    return data;
            //}

            //this.bodyExcelIf = function (_data, _n) {
            //    var data;
            //    //-----
            //    switch (_n) {
            //        case 0:
            //            if (_data != null) {
            //                data = _data;
            //            } else {
            //                data = "";
            //            }
            //            break;//if ? _data : ""
            //        case 1:
            //            if (_data != 0) {
            //                data = returnNumber(_data, 1);
            //            } else {
            //                data = "-";
            //            }
            //            break;//if ? _data.00 : -
            //        case 2:
            //            if (_data) {
            //                data = "Y";
            //            } else {
            //                data = "X";
            //            }
            //            break;//if ? Y : X
            //        //case : break;
            //    }
            //    //-----
            //    return data;
            //}

            //this.bodyExcelStyle = function (_data, _n) {
            //    var data = '';
            //    var fontStyle1 = {
            //        color: {
            //            rgb: "000000"
            //        }
            //    } //ตัวอักษรสีดำ #000000
            //    var fontStyle2 = {
            //        color: {
            //            rgb: "00B050"
            //        }
            //    } //ตัวอักษรสีเขียว #00B050
            //    var fontStyle3 = {
            //        color: {
            //            rgb: "C00000"
            //        }
            //    } //ตัวอักษรสีแดง #C00000
            //    var fontStyle4 = {
            //        color: {
            //            rgb: "7030A0"
            //        }
            //    } //ตัวอักษรสีม่วง #7030A0
            //    var fontStyle5 = {
            //        color: {
            //            rgb: "808080"
            //        }
            //    } //ตัวอักษรสีเทา #808080
            //    var fillStyle1 = {
            //        fgColor: {
            //            rgb: "FFFFFF"
            //        }
            //    } //พื้นหลังสีขาว #FFFFFF
            //    var fillStyle2 = {
            //        fgColor: {
            //            rgb: "D9D9D9"
            //        }
            //    } //พื้นหลังสีเทา #D9D9D9
            //    //-----
            //    switch (_n) {
            //        case 0:
            //            data = fontStyle1
            //            if (_data != 0) {
            //                data = fontStyle2;
            //            }
            //            break;//if ? ตัวอักษรสีดำ : ตัวอักษรสีเขียว
            //        case 1:
            //            data = fontStyle1
            //            if (_data != 0) {
            //                data = fontStyle3;
            //            }
            //            break;//if ? ตัวอักษรสีดำ : ตัวอักษรสีแดง
            //        case 2:
            //            data = fillStyle1
            //            if (_data != 0) {
            //                data = fillStyle2;
            //            }
            //            break;//if ? พื้นหลังสีขาว : พื้นหลังสีเทา
            //        case 3:
            //            data = fillStyle1
            //            if (_data != 0) {
            //                data = fontStyle4;
            //            }
            //            break;//if ? ตัวอักษรสีดำ : ตัวอักษรสีม่วง
            //        case 4:
            //            data = fillStyle1
            //            if (_data != 0) {
            //                data = fontStyle5;
            //            }
            //            break;//if ? ตัวอักษรสีดำ : ตัวอักษรสีเทา
            //    }
            //    //-----
            //    return data;
            //}

            function s2ab(s) {
                var buf = new ArrayBuffer(s.length);
                var view = new Uint8Array(buf);
                for (var i = 0; i < s.length; i++) view[i] = s.charCodeAt(i) & 0xFF;
                return buf;
            }

            $('#inputFDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#table2 tbody').on('click', 'tr', function () {
                var index = table2.row($(this)).index();
                var data = table2.row(index).data();
                if (data !== undefined) {
                    dataPO = '';
                    dataPO = data[0];
                    $('#table2 tbody tr.bg-warning').removeClass('bg-warning');
                    $(this).addClass('bg-warning');
                    self.dataTable3();
                    self.getHighcharts1edit();
                    self.getHighcharts2edit();
                    self.getHighcharts3edit();
                    self.getHighcharts4edit();
                }
            });

            $('#inputDataCheckBox1').on('change', '', function () {
                if (this.checked == true) {
                    document.getElementById('inputPercent').disabled = false;
                    document.getElementById('inputPercent').select();
                    for (var i = 0; i < table2.data().length; i++) {
                        var nodes1 = table2.column(1).nodes();
                        var nodes2 = table2.column(2).nodes();
                        $(nodes1[i]).css("color", self.textColor(table2.data()[i][1]));
                        $(nodes2[i]).css("color", self.textColor(table2.data()[i][2]));
                    }
                } else {
                    document.getElementById('inputPercent').disabled = true;
                    document.getElementById('inputPercent').value = 0;
                    for (var i = 0; i < table2.data().length; i++) {
                        var nodes1 = table2.column(1).nodes();
                        var nodes2 = table2.column(2).nodes();
                        $(nodes1[i]).css("color", "black");
                        $(nodes2[i]).css("color", "black");
                    }
                }
            });

            $('#inputPercent').on('keypress', '', function (e) {
                if (e.charCode == 13 && this.value != '') {
                    for (var i = 0; i < table2.data().length; i++) {
                        var nodes1 = table2.column(1).nodes();
                        var nodes2 = table2.column(2).nodes();
                        $(nodes1[i]).css("color", self.textColor(table2.data()[i][1]));
                        $(nodes2[i]).css("color", self.textColor(table2.data()[i][2]));
                    }
                }
            });

            document.getElementById("divLoading").style.display = "none";

        }]);