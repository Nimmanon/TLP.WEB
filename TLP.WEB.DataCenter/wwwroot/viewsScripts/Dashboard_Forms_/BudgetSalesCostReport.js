//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var dataAll = [];

            var table1 = $("#table1").DataTable({
                "createdRow": function (row, data, index) {
                    if (data[0] == "วัตถุดิบ" || data[0] == "ค่าแรงทางตรง" || data[0] == "ค่าจ้างทำของ" || data[0] == "โสหุ้ยการผลิต" || data[0] == "ค่าใช้จ่ายขายและบริหาร") {
                        $('td', row).eq(0).css('padding-left', '10px');
                    }

                    if (data[0] == "กำไรขั้นต้น" || data[0] == "กำไรสุทธิ") {
                        $('td', row).eq(0).css('text-decoration-line', 'underline');
                        $('td', row).eq(0).css('text-decoration-style', 'double');

                        $('td', row).eq(1).css('background-color', '#D9D9D9');
                        $('td', row).eq(2).css('background-color', '#D9D9D9');
                        $('td', row).eq(3).css('background-color', '#D9D9D9');
                        $('td', row).eq(4).css('background-color', '#D9D9D9');
                        $('td', row).eq(5).css('background-color', '#D9D9D9');
                        $('td', row).eq(6).css('background-color', '#D9D9D9');
                        $('td', row).eq(7).css('background-color', '#D9D9D9');
                        $('td', row).eq(8).css('background-color', '#D9D9D9');
                        $('td', row).eq(9).css('background-color', '#D9D9D9');
                        $('td', row).eq(10).css('background-color', '#D9D9D9');
                        $('td', row).eq(11).css('background-color', '#D9D9D9');
                        $('td', row).eq(12).css('background-color', '#D9D9D9');
                    }
                },
                "columnDefs": [
                    //{ 'targets': [0], 'width': "13%" },
                    //{ 'targets': [1], 'width': "7.25%" },
                    //{ 'targets': [2], 'width': "7.25%" },
                    //{ 'targets': [3], 'width': "7.25%" },
                    //{ 'targets': [4], 'width': "7.25%" },
                    //{ 'targets': [5], 'width': "7.25%" },
                    //{ 'targets': [6], 'width': "7.25%" },
                    //{ 'targets': [7], 'width': "7.25%" },
                    //{ 'targets': [8], 'width': "7.25%" },
                    //{ 'targets': [9], 'width': "7.25%" },
                    //{ 'targets': [10], 'width': "7.25%" },
                    //{ 'targets': [11], 'width': "7.25%" },
                    //{ 'targets': [12], 'width': "7.25%" },


                    { 'targets': [0], 'width': "200" },
                    { 'targets': [1], 'width': "150" },
                    { 'targets': [2], 'width': "150" },
                    { 'targets': [3], 'width': "150" },
                    { 'targets': [4], 'width': "150" },
                    { 'targets': [5], 'width': "150" },
                    { 'targets': [6], 'width': "150" },
                    { 'targets': [7], 'width': "150" },
                    { 'targets': [8], 'width': "150" },
                    { 'targets': [9], 'width': "150" },
                    { 'targets': [10], 'width': "150" },
                    { 'targets': [11], 'width': "150" },
                    { 'targets': [12], 'width': "150" },
                ],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Budget Period',
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
                        },
                    }
                ],
                "ordering": false,
                "pageLength": -1,
                //"autoWidth": false,
                "scrollX": true,
                "scrollY": true,
                "scrollCollapse": true,
                "dom": "<'row'<'mb-1 ml-2'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            var table2 = $("#table2").DataTable({
                "createdRow": function (row, data, index) {
                    if (data[0] == "ค่าใช้จ่ายขายและบริหาร") {
                        $('td', row).eq(0).css('padding-left', '10px');
                    }

                    if (data[0] == "กำไรขั้นต้น" || data[0] == "กำไรสุทธิ") {
                        $('td', row).eq(0).css('text-decoration-line', 'underline');
                        $('td', row).eq(0).css('text-decoration-style', 'double');

                        $('td', row).eq(1).css('background-color', '#D9D9D9');
                        $('td', row).eq(2).css('background-color', '#D9D9D9');
                        $('td', row).eq(3).css('background-color', '#D9D9D9');
                        $('td', row).eq(4).css('background-color', '#D9D9D9');
                        $('td', row).eq(5).css('background-color', '#D9D9D9');
                        $('td', row).eq(6).css('background-color', '#D9D9D9');
                        $('td', row).eq(7).css('background-color', '#D9D9D9');
                        $('td', row).eq(8).css('background-color', '#D9D9D9');
                        $('td', row).eq(9).css('background-color', '#D9D9D9');
                        $('td', row).eq(10).css('background-color', '#D9D9D9');
                        $('td', row).eq(11).css('background-color', '#D9D9D9');
                        $('td', row).eq(12).css('background-color', '#D9D9D9');
                    }
                },
                "columnDefs": [
                    { 'targets': [0], 'width': "200" },
                    { 'targets': [1], 'width': "150" },
                    { 'targets': [2], 'width': "150" },
                    { 'targets': [3], 'width': "150" },
                    { 'targets': [4], 'width': "150" },
                    { 'targets': [5], 'width': "150" },
                    { 'targets': [6], 'width': "150" },
                    { 'targets': [7], 'width': "150" },
                    { 'targets': [8], 'width': "150" },
                    { 'targets': [9], 'width': "150" },
                    { 'targets': [10], 'width': "150" },
                    { 'targets': [11], 'width': "150" },
                    { 'targets': [12], 'width': "150" },
                ],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Actual Period',
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
                        },
                    }
                ],
                "ordering": false,
                "pageLength": -1,
                "scrollX": true,
                "scrollY": true,
                "scrollCollapse": true,
                "dom": "<'row'<'mb-1 ml-2 mt-2'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            this.optionYear = {
                'options': [],
                'select': {}
            };

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getYear = function () {
                var d = new Date();
                var y = 2021;
                do {
                    var r = {
                        'value': y,
                        'text': y
                    }
                    self.optionYear.options[self.optionYear.options.length] = r
                    y++;
                    if ((d.getMonth() + 1) == 12 && y == d.getFullYear()) {
                        self.optionYear.options[self.optionYear.options.length] = r
                    }
                } while (y <= d.getFullYear());
                if ((d.getMonth() + 1) == 12) {
                    self.optionYear.select = self.optionYear.options[self.optionYear.options.length - 2];
                } else {
                    self.optionYear.select = self.optionYear.options[self.optionYear.options.length - 1];
                }
            }

            this.clickGetDataAll = function () {
                self.getDataAll();
            }

            this.getDataAll = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Costing/BudgetSalesCostReport/' + self.optionYear.select.value,
                }).then(function successCallback(response) {
                    dataAll = response.data;
                    self.getDataTableHighcharts1();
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

            this.getDataTableHighcharts1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < 9; i++) {
                    var col = [];
                    col[0] = self.returnDataTable1(dataAll.budgetPeriod, i, "text")
                    col[1] = self.returnDataTable1(dataAll.budgetPeriod, i, 0)
                    col[2] = self.returnDataTable1(dataAll.budgetPeriod, i, 1)
                    col[3] = self.returnDataTable1(dataAll.budgetPeriod, i, 2)
                    col[4] = self.returnDataTable1(dataAll.budgetPeriod, i, 3)
                    col[5] = self.returnDataTable1(dataAll.budgetPeriod, i, 4)
                    col[6] = self.returnDataTable1(dataAll.budgetPeriod, i, 5)
                    col[7] = self.returnDataTable1(dataAll.budgetPeriod, i, 6)
                    col[8] = self.returnDataTable1(dataAll.budgetPeriod, i, 7)
                    col[9] = self.returnDataTable1(dataAll.budgetPeriod, i, 8)
                    col[10] = self.returnDataTable1(dataAll.budgetPeriod, i, 9)
                    col[11] = self.returnDataTable1(dataAll.budgetPeriod, i, 10)
                    col[12] = self.returnDataTable1(dataAll.budgetPeriod, i, 11)
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();

                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < 5; i++) {
                    var col = [];
                    col[0] = self.returnDataTable2(dataAll.actualPeriod, i, "text")
                    col[1] = self.returnDataTable2(dataAll.actualPeriod, i, 0)
                    col[2] = self.returnDataTable2(dataAll.actualPeriod, i, 1)
                    col[3] = self.returnDataTable2(dataAll.actualPeriod, i, 2)
                    col[4] = self.returnDataTable2(dataAll.actualPeriod, i, 3)
                    col[5] = self.returnDataTable2(dataAll.actualPeriod, i, 4)
                    col[6] = self.returnDataTable2(dataAll.actualPeriod, i, 5)
                    col[7] = self.returnDataTable2(dataAll.actualPeriod, i, 6)
                    col[8] = self.returnDataTable2(dataAll.actualPeriod, i, 7)
                    col[9] = self.returnDataTable2(dataAll.actualPeriod, i, 8)
                    col[10] = self.returnDataTable2(dataAll.actualPeriod, i, 9)
                    col[11] = self.returnDataTable2(dataAll.actualPeriod, i, 10)
                    col[12] = self.returnDataTable2(dataAll.actualPeriod, i, 11)
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw();

                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    }
                });
                var my = [];
                for (var i = 0; i < 12; i++) {
                    var y = new Date().getFullYear();
                    if (i.toString().length == 1) {
                        my[i] = '0' + (i + 1) + '.' + y
                    } else {
                        my[i] = (i + 1) + '.' + y
                    }
                }
                Highcharts.chart('container1', {
                    chart: {
                        type: 'column',
                        height: 564,
                    },
                    title: {
                        text: 'เทียบกำไรสุทธิ'
                    },
                    xAxis: {
                        categories: my,
                    },
                    yAxis: [{
                        min: 0,
                        title: {
                            text: null
                        }
                    }],
                    credits: {
                        enabled: false
                    },
                    exporting: {
                        enabled: false
                    },
                    series: [{
                        name: 'Budget กำไรสุทธิ',
                        color: 'rgba(248, 161, 63,1)',
                        data: _.pluck(dataAll.budgetPeriod, 'netProfit'),
                    }, {
                        name: 'Actual กำไรสุทธิ',
                        color: 'rgba(165,170,217,1)',
                        data: _.pluck(dataAll.actualPeriod, 'netProfit'),
                    }]
                });

                Highcharts.chart('container2', {
                    chart: {
                        type: 'column',
                    },
                    title: {
                        text: 'ต้นทุนขาย'
                    },
                    xAxis: [{
                        categories: [
                            my[0] + ' <br/> Budget กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.budgetPeriod[0].netProfit) + ' <br/> Actual กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.actualPeriod[0].netProfit),
                            my[1] + ' <br/> Budget กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.budgetPeriod[1].netProfit) + ' <br/> Actual กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.actualPeriod[1].netProfit),
                            my[2] + ' <br/> Budget กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.budgetPeriod[2].netProfit) + ' <br/> Actual กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.actualPeriod[2].netProfit),
                            my[3] + ' <br/> Budget กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.budgetPeriod[3].netProfit) + ' <br/> Actual กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.actualPeriod[3].netProfit),
                            my[4] + ' <br/> Budget กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.budgetPeriod[4].netProfit) + ' <br/> Actual กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.actualPeriod[4].netProfit),
                            my[5] + ' <br/> Budget กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.budgetPeriod[5].netProfit) + ' <br/> Actual กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.actualPeriod[5].netProfit),
                            my[6] + ' <br/> Budget กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.budgetPeriod[6].netProfit) + ' <br/> Actual กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.actualPeriod[6].netProfit),
                            my[7] + ' <br/> Budget กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.budgetPeriod[7].netProfit) + ' <br/> Actual กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.actualPeriod[7].netProfit),
                            my[8] + ' <br/> Budget กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.budgetPeriod[8].netProfit) + ' <br/> Actual กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.actualPeriod[8].netProfit),
                            my[9] + ' <br/> Budget กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.budgetPeriod[9].netProfit) + ' <br/> Actual กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.actualPeriod[9].netProfit),
                            my[10] + ' <br/> Budget กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.budgetPeriod[10].netProfit) + ' <br/> Actual กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.actualPeriod[10].netProfit),
                            my[11] + ' <br/> Budget กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.budgetPeriod[11].netProfit) + ' <br/> Actual กำไรสุทธิ : ' + self.colorTextHighcharts2(dataAll.actualPeriod[11].netProfit),
                        ],
                        labels: { rotation: -30 }
                    }],
                    yAxis: [{
                        min: 0,
                        title: {
                            text: null
                        }
                    }],
                    legend: {
                        shadow: false,
                        enabled: false
                    },
                    tooltip: {
                        shared: true
                    },
                    plotOptions: {
                        column: {
                            stacking: 'normal',
                            grouping: false,
                            shadow: false,
                            borderWidth: 0
                        }
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    series: [{
                        name: 'B ประมาณการยอดขาย ',
                        color: 'rgba(254, 243, 230,1)',
                        data: _.pluck(dataAll.budgetPeriod, 'budgetCost'),
                        pointPadding: 0.2,
                        pointPlacement: -0.2,
                        stack: 1,
                        zIndex: 0
                    }, {
                        name: 'B วัตถุดิบ',
                        color: 'rgba(255, 218, 179,1)',
                        data: _.pluck(dataAll.budgetPeriod, 'materialCost'),
                        pointPadding: 0.4,
                        pointPlacement: -0.2,
                        stack: 0
                    }, {
                        name: 'B ค่าแรงทางตรง',
                        color: 'rgba(250, 183, 107,1)',
                        data: _.pluck(dataAll.budgetPeriod, 'directLaborCost'),
                        pointPadding: 0.4,
                        pointPlacement: -0.2,
                        stack: 0
                    }, {
                        name: 'B ค่าจ้างทำของ',
                        color: 'rgba(251, 207, 157,1)',
                        data: _.pluck(dataAll.budgetPeriod, 'outsourceCost'),
                        pointPadding: 0.4,
                        pointPlacement: -0.2,
                        stack: 0
                    }, {
                        name: 'B โสหุ้ยการผลิต',
                        color: 'rgba(255, 230, 128,1)',
                        data: _.pluck(dataAll.budgetPeriod, 'overheadCost'),
                        pointPadding: 0.4,
                        pointPlacement: -0.2,
                        stack: 0
                    }, {
                        name: 'B ค่าใช้จ่ายขายและบริหาร',
                        color: 'rgba(255, 128, 128,1)',
                        data: _.pluck(dataAll.budgetPeriod, 'expensesCost'),
                        pointPadding: 0.4,
                        pointPlacement: -0.2,
                        stack: 0
                    },

                    {
                        name: 'A ยอดขายตาม Invoice ',
                        color: 'rgba(165,170,217,1)',
                        data: _.pluck(dataAll.actualPeriod, 'actualAmount'),
                        pointPadding: 0.2,
                        pointPlacement: 0.2,
                        stack: 3,
                        zIndex: 0
                    }, {
                        name: 'A รวมต้นทุนขาย',
                        color: 'rgba(155, 239, 138,1)',
                        data: _.pluck(dataAll.actualPeriod, 'totalCost'),
                        pointPadding: 0.4,
                        pointPlacement: 0.2,
                        stack: 2
                    }, {
                        name: 'A ค่าใช้จ่ายขายและบริหาร',
                        color: 'rgba(255, 128, 128,1)',
                        data: _.pluck(dataAll.actualPeriod, 'expensesCost'),
                        pointPadding: 0.4,
                        pointPlacement: 0.2,
                        stack: 2
                    }]
                });
            }

            this.colorTextHighcharts2 = function (n) {
                var r = '';
                if (n > 0) {
                    r = '<p style="color:green">' + returnNumber(n, 1) + '</p>'
                } else if (n < 0) {
                    r = '<p style="color:red">' + returnNumber(n, 1) + '</p>'
                } else {
                    r = returnNumber(n, 1);
                }
                return r;
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case "text":
                        switch (index) {
                            case 0:
                                r = "ประมาณการยอดขาย";
                                break;
                            case 1:
                                r = "วัตถุดิบ";
                                break;
                            case 2:
                                r = "ค่าแรงทางตรง";
                                break;
                            case 3:
                                r = "ค่าจ้างทำของ";
                                break;
                            case 4:
                                r = "โสหุ้ยการผลิต";
                                break;
                            case 5:
                                r = "รวมต้นทุนขาย";
                                break;
                            case 6:
                                r = "กำไรขั้นต้น";
                                break;
                            case 7:
                                r = "ค่าใช้จ่ายขายและบริหาร";
                                break;
                            case 8:
                                r = "กำไรสุทธิ";
                                break;
                        }
                        break;
                    case 0:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].budgetCost, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].materialCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].directLaborCost, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].outsourceCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].overheadCost, 1);
                                break;
                            case 5:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 6:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 7:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 8:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 1:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].budgetCost, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].materialCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].directLaborCost, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].outsourceCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].overheadCost, 1);
                                break;
                            case 5:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 6:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 7:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 8:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 2:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].budgetCost, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].materialCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].directLaborCost, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].outsourceCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].overheadCost, 1);
                                break;
                            case 5:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 6:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 7:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 8:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 3:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].budgetCost, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].materialCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].directLaborCost, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].outsourceCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].overheadCost, 1);
                                break;
                            case 5:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 6:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 7:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 8:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 4:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].budgetCost, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].materialCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].directLaborCost, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].outsourceCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].overheadCost, 1);
                                break;
                            case 5:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 6:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 7:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 8:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 5:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].budgetCost, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].materialCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].directLaborCost, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].outsourceCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].overheadCost, 1);
                                break;
                            case 5:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 6:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 7:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 8:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 6:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].budgetCost, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].materialCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].directLaborCost, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].outsourceCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].overheadCost, 1);
                                break;
                            case 5:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 6:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 7:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 8:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 7:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].budgetCost, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].materialCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].directLaborCost, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].outsourceCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].overheadCost, 1);
                                break;
                            case 5:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 6:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 7:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 8:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 8:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].budgetCost, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].materialCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].directLaborCost, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].outsourceCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].overheadCost, 1);
                                break;
                            case 5:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 6:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 7:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 8:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 9:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].budgetCost, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].materialCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].directLaborCost, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].outsourceCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].overheadCost, 1);
                                break;
                            case 5:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 6:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 7:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 8:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 10:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].budgetCost, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].materialCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].directLaborCost, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].outsourceCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].overheadCost, 1);
                                break;
                            case 5:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 6:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 7:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 8:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 11:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].budgetCost, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].materialCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].directLaborCost, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].outsourceCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].overheadCost, 1);
                                break;
                            case 5:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 6:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 7:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 8:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case "text":
                        switch (index) {
                            case 0:
                                r = "ยอดขายตาม Invoice";
                                break;
                            case 1:
                                r = "รวมต้นทุนขาย";
                                break;
                            case 2:
                                r = "กำไรขั้นต้น";
                                break;
                            case 3:
                                r = "ค่าใช้จ่ายขายและบริหาร";
                                break;
                            case 4:
                                r = "กำไรสุทธิ";
                                break;
                        }
                        break;
                    case 0:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].actualAmount, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 1:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].actualAmount, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 2:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].actualAmount, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 3:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].actualAmount, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 4:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].actualAmount, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 5:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].actualAmount, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 6:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].actualAmount, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 7:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].actualAmount, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 8:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].actualAmount, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 9:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].actualAmount, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 10:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].actualAmount, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                    case 11:
                        switch (index) {
                            case 0:
                                r = returnNumber(data[col].actualAmount, 1);
                                break;
                            case 1:
                                r = returnNumber(data[col].totalCost, 1);
                                break;
                            case 2:
                                r = returnNumber(data[col].grossProfit, 1);
                                break;
                            case 3:
                                r = returnNumber(data[col].expensesCost, 1);
                                break;
                            case 4:
                                r = returnNumber(data[col].netProfit, 1);
                                break;
                        }
                        break;
                }
                return r;
            }

            self.getYear();

            document.getElementById("divLoading").style.display = "none";

        }]);