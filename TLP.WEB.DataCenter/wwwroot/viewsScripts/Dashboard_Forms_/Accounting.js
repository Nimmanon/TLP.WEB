//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var dataApi1 = [];
            var dmonth = new Date();
            var month = dmonth.getMonth();
            var getDataTable1 = [];
            var getDataTable2 = [];
            var postDataApi1 = [];
            var getDataHighcharts1 = [null, []];
            var getDataHighcharts2 = [null, []];
            var getDataHighcharts3 = [null, []];
            var getDataHighcharts4 = [null, []];
            var getDataHighcharts5 = [null, []];
            var getDataHighcharts6 = [null, [], [], [], []];
            var postDataHighcharts1 = [[], [], [], [], [], []];

            Highcharts.setOptions({
                lang: {
                    thousandsSep: ','
                }
            });

            $('#table1 thead tr:nth-of-type(1) th').each(function () {
                var r = ['', '', '', '', '', '', '', '', '', '', '', '']
                r[month] = 'selected';
                $(this).html(
                    '<div class="w-100" style="display: flex; justify-content: space-between;">' +
                    '<button type="button" class="btn btn-default l">«</button>' +
                    '<select class="form-control w-auto">' +
                    '<option ' + r[0] + '>01.' + dmonth.getFullYear() + '</option>' +
                    '<option ' + r[1] + '>02.' + dmonth.getFullYear() + '</option>' +
                    '<option ' + r[2] + '>03.' + dmonth.getFullYear() + '</option>' +
                    '<option ' + r[3] + '>04.' + dmonth.getFullYear() + '</option>' +
                    '<option ' + r[4] + '>05.' + dmonth.getFullYear() + '</option>' +
                    '<option ' + r[5] + '>06.' + dmonth.getFullYear() + '</option>' +
                    '<option ' + r[6] + '>07.' + dmonth.getFullYear() + '</option>' +
                    '<option ' + r[7] + '>08.' + dmonth.getFullYear() + '</option>' +
                    '<option ' + r[8] + '>09.' + dmonth.getFullYear() + '</option>' +
                    '<option ' + r[9] + '>10.' + dmonth.getFullYear() + '</option>' +
                    '<option ' + r[10] + '>11.' + dmonth.getFullYear() + '</option>' +
                    '<option ' + r[11] + '>12.' + dmonth.getFullYear() + '</option>' +
                    '</select>' +
                    '<button type="button" class="btn btn-default r">»</button>' +
                    '</div>'
                );
            });

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                switch (i) {
                    case 0:
                        $(this).html('งบกำไรขาดทุน');
                        break;
                    case 1:
                        var textMonth = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม']
                        $(this).html(textMonth[month]);
                        break;
                    case 2:
                        $(this).html('%');
                        break;
                }
            });

            var table1 = $("#table1").DataTable({
                "createdRow": function (row, data, index) {
                    var r1 = _.contains([0, 1, 2, 3], index);
                    if (r1) {
                        switch (index) {
                            case 0:
                                $(row).css("background-color", "#f3ebfa");
                                break;
                            case 3:
                                $(row).css("background-color", "#f3ebfa");
                                break;
                            default:
                                $('td', row).eq(0).css('box-shadow', 'inset 10px 0 0 0px #f3ebfa');
                                $('td', row).eq(0).css('padding-left', '10px;');
                        }
                    }
                    var r2 = _.contains([4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19], index);
                    if (r2) {
                        switch (index) {
                            case 4:
                                $(row).css("background-color", "#c7e1f5");
                                break;
                            case 19:
                                $(row).css("background-color", "#c7e1f5");
                                break;
                            default:
                                $('td', row).eq(0).css('box-shadow', 'inset 10px 0 0 0px #c7e1f5');
                                $('td', row).eq(0).css('padding-left', '10px;');
                        }
                    }
                    var r3 = _.contains([21,22,23,24,25], index);
                    if (r3) {
                        switch (index) {
                            case 21:
                                $(row).css("background-color", "#e2efdb");
                                break;
                            case 25:
                                $(row).css("background-color", "#e2efdb");
                                break;
                            default:
                                $('td', row).eq(0).css('box-shadow', 'inset 10px 0 0 0px #e2efdb');
                                $('td', row).eq(0).css('padding-left', '10px;');
                        }
                    }
                    var r4 = _.contains([26,28], index);
                    if (r4) {
                        switch (index) {
                            case 26:
                                $(row).css("background-color", "#fff0cd");
                                break;
                            case 28:
                                $(row).css("background-color", "#fce5d7");
                                break;
                        }
                    }
                },
                "ordering": false,
                "autoWidth": false,
                "pageLength": -1,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'>>",
            });

            this.estimateCashLoad = true;
            this.formEstimateCash = true;

            this.peviod = {
                'data': [],
                'indexS': {},
                'indexE': {},
            }

            this.dataShow = {
                'div2_1': 0,
                'div2_2': 0,
                'div3': 0,
                'div4': 0,
                'div5': 0,
                'div6': 0,
            }

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataApi1 = function () {
                //document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPIMobile() + '/AccountingData/AccountAllData',
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
                    self.getDataTable1();
                    self.getHighcharts1();
                    self.getHighcharts2();
                    self.getHighcharts3();
                    self.getHighcharts4();
                    self.getHighcharts5();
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

            this.getDataTable1 = function () {
                //29
                var text = [
                    'รายได้จากการขาย + รายได้อื่นๆ',
                    '&emsp;- รายได้ จากการขาย',
                    '&emsp;- รายได้ อื่นๆ',
                    '<samp style="color:red">รวมมูลค่า</samp> <samp style="text-decoration: underline">รายได้</samp>',
                    'ต้นทุนขาย',
                    '&emsp;หักต้นทุนขาย + วัตถุดิบ',
                    '&emsp;&emsp;- ต้นทุนสินค้าเพื่อขาย',
                    '&emsp;&emsp;- เบิกย่อย หรือ Scarp อื่นๆ',
                    '&emsp;&emsp;- ผลต่างจากการตรวจนับ PI',
                    '&emsp;&emsp;- ต้นทุนนำเข้าวัตถุดิบ',
                    '&emsp;&emsp;- Gain / Loss',
                    '&emsp;ค่าแรงฝ่ายผลิต',
                    '&emsp;&emsp;- ค่าแรงการผลิต ทางตรง',
                    '&emsp;&emsp;- ค่าแรงการผลิต ล่วงเวลา',
                    '&emsp;&emsp;- ค่าแรงการผลิต อื่นๆ',
                    '&emsp;โสหุ้ยการผลิต',
                    '&emsp;&emsp;- ค่าเงินเดือน-บริหารร.ง.',
                    '&emsp;&emsp;- ค่าล่วงเวลา-บริหารร.ง.',
                    '&emsp;&emsp;- โสหุ้ยการผลิต อื่นๆ',
                    '<samp style="color:red">รวมมูลค่า</samp> <samp style="text-decoration: underline">ต้นทุนขาย</samp>',
                    'กำไรขั้นต้น',
                    'ค่าใช้จ่ายขายและบริหาร',
                    '&emsp;&emsp;- เงินเดือน ขายและบริหาร',
                    '&emsp;&emsp;- ค่าล่วงเวลา ขายและบริหาร',
                    '&emsp;&emsp;- ค่าใช้จ่ายขายและบริหาร อื่นๆ',
                    '<samp style="color:red">รวมมูลค่า</samp> <samp>ค่าใช้จ่ายขายและบริหาร</samp>',
                    'กำไรสุทธิก่อนภาษี',
                    'หัก : ภาษีเงินได้นิติบุคคล 20%',
                    'กำไรสุทธิหลังภาษี',
                ]

                if (month < dataApi1.costSummarize.length) {
                    var dataTable1 = dataApi1.costSummarize[month];
                    for (var i = 0; i < 29; i++) {
                        switch (i) {
                            case 1:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.costRevenue_SellNet_Amount, 1),
                                    'Perc': '',
                                }
                                break;
                            case 2:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.costRevenue_Other_Amount, 1),
                                    'Perc': '',
                                }
                                break;
                            case 3:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': '<samp style="text-decoration-line: underline; text-decoration-style: double;">' + returnNumber(dataTable1.costRevenue_Sum_Amount, 1) + '</samp>',
                                    'Perc': returnNumber(dataTable1.costRevenue_Sum_Perc, 1) + ' %',
                                }
                                break;
                            case 6:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.cogS_Sell_Amount, 1),
                                    'Perc': returnNumber(dataTable1.cogS_Sell_Perc, 1) + ' %',
                                }
                                break;
                            case 7:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.cogS_Scrap_Amount, 1),
                                    'Perc': returnNumber(dataTable1.cogS_Scrap_Perc, 1) + ' %',
                                }
                                break;
                            case 8:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.cogS_PI_Amount, 1),
                                    'Perc': returnNumber(dataTable1.cogS_PI_Perc, 1) + ' %',
                                }
                                break;
                            case 9:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.cogS_MatImport_Amount, 1),
                                    'Perc': returnNumber(dataTable1.cogS_MatImport_Perc, 1) + ' %',
                                }
                                break;
                            case 10:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.cogS_GainLoss_Amount, 1),
                                    'Perc': returnNumber(dataTable1.cogS_GainLoss_Perc, 1) + ' %',
                                }
                                break;
                            case 12:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.cogS_ProductionLabour_Direct_Amount, 1),
                                    'Perc': returnNumber(dataTable1.cogS_ProductionLabour_Direct_Perc, 1) + ' %',
                                }
                                break;
                            case 13:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.cogS_ProductionLabour_OverTime_Amount, 1),
                                    'Perc': returnNumber(dataTable1.cogS_ProductionLabour_OverTime_Perc, 1) + ' %',
                                }
                                break;
                            case 14:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.cogS_ProductionLabour_Other_Amount, 1),
                                    'Perc': returnNumber(dataTable1.cogS_ProductionLabour_Other_Perc, 1) + ' %',
                                }
                                break;
                            case 16:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.cogS_ManufacturingOverheadLabour_Direct_Amount, 1),
                                    'Perc': returnNumber(dataTable1.cogS_ManufacturingOverheadLabour_Direct_Perc, 1) + ' %',
                                }
                                break;
                            case 17:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.cogS_ManufacturingOverheadLabour_OverTime_Amount, 1),
                                    'Perc': returnNumber(dataTable1.cogS_ManufacturingOverheadLabour_OverTime_Perc, 1) + ' %',
                                }
                                break;
                            case 18:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.cogS_ManufacturingOverheadLabour_Other_Amount, 1),
                                    'Perc': returnNumber(dataTable1.cogS_ManufacturingOverheadLabour_Other_Perc, 1) + ' %',
                                }
                                break;
                            case 19:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': '<samp style="text-decoration-line: underline; text-decoration-style: double;">' + returnNumber(dataTable1.cogS_Sum_Amount, 1) + '</samp>',
                                    'Perc': returnNumber(dataTable1.cogS_Sum_Perc, 1) + ' %',
                                }
                                break;
                            case 20:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': '<samp style="text-decoration-line: underline; text-decoration-style: double;">' + returnNumber(dataTable1.grossProfit_Amount, 1) + '</samp>',
                                    'Perc': returnNumber(dataTable1.grossProfit_Perc, 1) + ' %',
                                }
                                break;
                            case 22:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.costOtherExpensesLabour_Direct_Amount, 1),
                                    'Perc': returnNumber(dataTable1.costOtherExpensesLabour_Direct_Perc, 1) + ' %',
                                }
                                break;
                            case 23:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.costOtherExpensesLabour_OverTime_Amount, 1),
                                    'Perc': returnNumber(dataTable1.costOtherExpensesLabour_OverTime_Perc, 1) + ' %',
                                }
                                break;
                            case 24:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.costOtherExpenses_Other_Amount, 1),
                                    'Perc': returnNumber(dataTable1.costOtherExpenses_Other_Perc, 1) + ' %',
                                }
                                break;
                            case 25:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': '<samp style="text-decoration-line: underline; text-decoration-style: double;">' + returnNumber(dataTable1.costOtherExpenses_Sum_Amount, 1) + '</samp>',
                                    'Perc': returnNumber(dataTable1.costOtherExpenses_Sum_Perc, 1) + ' %',
                                }
                                break;
                            case 26:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': '<samp style="text-decoration-line: underline; text-decoration-style: double;">' + returnNumber(dataTable1.netProfitBeforeTax_Amount, 1) + '</samp>',
                                    'Perc': returnNumber(dataTable1.netProfitBeforeTax_Perc, 1) + ' %',
                                }
                                break;
                            case 27:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': returnNumber(dataTable1.tax_Amount, 1),
                                    'Perc': returnNumber(dataTable1.tax_Perc, 1) + ' %',
                                }
                                break;
                            case 28:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': '<samp style="text-decoration-line: underline; text-decoration-style: double;">' + returnNumber(dataTable1.netProfitAfterTax_Amount, 1) + '</samp>',
                                    'Perc': returnNumber(dataTable1.netProfitAfterTax_Perc, 1) + ' %',
                                }
                                break;
                            default:
                                getDataTable1[i] = {
                                    'Text': text[i],
                                    'Amount': '',
                                    'Perc': '',
                                }
                        }
                    }
                } else {
                    for (var i = 0; i < 29; i++) {
                        getDataTable1[i] = {
                            'Text': text[i],
                            'Amount': '',
                            'Perc': '',
                        }
                    }
                }
                self.dataShow.div2_1 = self.returnNumber((dataApi1.grossProfit.total / dataApi1.netInvoiceVolume.total) * 100);
                self.dataTable1();
            }

            this.dataTable1 = function () {
                var dataTable1 = [];
                table1.clear().draw();
                for (var i = 0; i < getDataTable1.length; i++) {
                    var col = [];
                    col[0] = getDataTable1[i].Text;
                    col[1] = getDataTable1[i].Amount;
                    col[2] = getDataTable1[i].Perc
                    dataTable1[dataTable1.length] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.getHighcharts1 = function () {
                self.dataShow.div2_2 = self.returnNumber(dataApi1.grossProfit.total);
                getDataHighcharts1 = [null, []];

                getDataHighcharts1[0] = _.sortBy(_.pluck(dataApi1.grossProfit.period, 'mMyyyy'), function (num) {
                    var r = num.split(".");
                    var n = parseInt(r[1] + r[0]);
                    return n;
                });

                for (var i = 0; i < getDataHighcharts1[0].length; i++) {
                    var d = _.where(dataApi1.grossProfit.period, { mMyyyy: getDataHighcharts1[0][i] })
                    getDataHighcharts1[1][i] = d[0].amount
                }
                self.highcharts1();
            }

            this.highcharts1 = function () {
                Highcharts.chart('container1', {
                    chart: {
                        height: 390,
                    },
                    title: {
                        text: null,
                    },
                    xAxis: {
                        categories: getDataHighcharts1[0],
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 7)
                                if (this.value >= 1000 || this.value <= -1000) {
                                    r = returnNumber(this.value / 1000, 7) + ' k'
                                }
                                if (this.value >= 1000000 || this.value <= -1000000) {
                                    r = returnNumber(this.value / 1000000, 7) + ' m'
                                }
                                return r;
                            }
                        }
                    },
                    legend: {
                        shadow: false
                    },
                    exporting: {
                        enabled: false
                    },
                    tooltip: {
                        enabled: true
                    },
                    credits: {
                        enabled: false
                    },
                    series: [{
                        type: 'column',
                        name: 'Amount',
                        data: getDataHighcharts1[1],
                        dataLabels: {
                            enabled: true
                        }
                    }]
                });
            }

            this.getHighcharts2 = function () {
                self.dataShow.div3 = self.returnNumber(dataApi1.netInvoiceVolume.total);
                getDataHighcharts2[0] = _.sortBy(_.pluck(dataApi1.netInvoiceVolume.period, 'mMyyyy'), function (num) {
                    var r = num.split(".");
                    var n = parseInt(r[1] + r[0]);
                    return n;
                });
                for (var i = 0; i < getDataHighcharts2[0].length; i++) {
                    var d = _.where(dataApi1.netInvoiceVolume.period, { mMyyyy: getDataHighcharts2[0][i] })
                    getDataHighcharts2[1][i] = d[0].amount
                }
                self.highcharts2();
            }

            this.highcharts2 = function () {
                Highcharts.chart('container2', {
                    chart: {
                        height: 390,
                    },

                    title: {
                        text: null,
                    },
                    xAxis: {
                        categories: getDataHighcharts2[0],
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 7)
                                if (this.value >= 1000 || this.value <= -1000) {
                                    r = returnNumber(this.value / 1000, 7) + ' k'
                                }
                                if (this.value >= 1000000 || this.value <= -1000000) {
                                    r = returnNumber(this.value / 1000000, 7) + ' m'
                                }
                                return r;
                            }
                        }
                    },
                    legend: {
                        shadow: false
                    },
                    exporting: {
                        enabled: false
                    },
                    tooltip: {
                        enabled: true
                    },
                    credits: {
                        enabled: false
                    },
                    series: [{
                        type: 'column',
                        name: 'Amount',
                        data: getDataHighcharts2[1],
                        dataLabels: {
                            enabled: true
                        }
                    }]
                });
            }

            this.getHighcharts3 = function () {
                self.dataShow.div4 = self.returnNumber(dataApi1.overdueReceivables.total);
                getDataHighcharts3[0] = _.sortBy(_.pluck(dataApi1.overdueReceivables.detail, 'accountText'), function (num) {
                    var r = num.split(".");
                    var n = parseInt(r[1] + r[0]);
                    return n;
                });
                for (var i = 0; i < getDataHighcharts3[0].length; i++) {
                    var d = _.where(dataApi1.overdueReceivables.detail, { accountText: getDataHighcharts3[0][i] })
                    getDataHighcharts3[1][i] = d[0].overDueAmount
                }
                self.highcharts3();
            }

            this.highcharts3 = function () {
                Highcharts.chart('container3', {
                    chart: {
                        height: 390,
                    },
                    title: {
                        text: null,
                    },
                    xAxis: {
                        categories: getDataHighcharts3[0],
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 7)
                                if (this.value >= 1000 || this.value <= -1000) {
                                    r = returnNumber(this.value / 1000, 7) + ' k'
                                }
                                if (this.value >= 1000000 || this.value <= -1000000) {
                                    r = returnNumber(this.value / 1000000, 7) + ' m'
                                }
                                return r;
                            }
                        }
                    },
                    legend: {
                        shadow: false
                    },
                    exporting: {
                        enabled: false
                    },
                    tooltip: {
                        enabled: true
                    },
                    credits: {
                        enabled: false
                    },
                    series: [{
                        type: 'bar',
                        name: 'Amount',
                        data: getDataHighcharts3[1],
                        dataLabels: {
                            enabled: true
                        }
                    }]
                });
            }

            this.getHighcharts4 = function () {
                self.dataShow.div5 = self.returnNumber(dataApi1.directLabour.total);
                getDataHighcharts4[0] = _.sortBy(_.pluck(dataApi1.directLabour.period, 'mMyyyy'), function (num) {
                    var r = num.split(".");
                    var n = parseInt(r[1] + r[0]);
                    return n;
                });
                for (var i = 0; i < getDataHighcharts4[0].length; i++) {
                    var d = _.where(dataApi1.directLabour.period, { mMyyyy: getDataHighcharts4[0][i] })
                    getDataHighcharts4[1][i] = d[0].amount
                }
                self.highcharts4();
            }

            this.highcharts4 = function () {
                Highcharts.chart('container4', {
                    chart: {
                        height: 390,
                    },
                    title: {
                        text: null,
                    },
                    xAxis: {
                        categories: getDataHighcharts4[0],
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 7)
                                if (this.value >= 1000 || this.value <= -1000) {
                                    r = returnNumber(this.value / 1000, 7) + ' k'
                                }
                                if (this.value >= 1000000 || this.value <= -1000000) {
                                    r = returnNumber(this.value / 1000000, 7) + ' m'
                                }
                                return r;
                            }
                        }
                    },
                    legend: {
                        shadow: false
                    },
                    exporting: {
                        enabled: false
                    },
                    tooltip: {
                        enabled: true
                    },
                    credits: {
                        enabled: false
                    },
                    series: [{
                        type: 'column',
                        name: 'Amount',
                        data: getDataHighcharts4[1],
                        dataLabels: {
                            enabled: true
                        }
                    }]
                });
            }

            this.getHighcharts5 = function () {
                self.dataShow.div6 = self.returnNumber(dataApi1.supplierInvoice.total);
                getDataHighcharts5[0] = _.sortBy(_.pluck(dataApi1.supplierInvoice.period, 'mMyyyy'), function (num) {
                    var r = num.split(".");
                    var n = parseInt(r[1] + r[0]);
                    return n;
                });
                for (var i = 0; i < getDataHighcharts5[0].length; i++) {
                    var d = _.where(dataApi1.supplierInvoice.period, { mMyyyy: getDataHighcharts5[0][i] })
                    getDataHighcharts5[1][i] = d[0].amount
                }
                self.highcharts5();
            }

            this.highcharts5 = function () {
                Highcharts.chart('container5', {
                    title: {
                        text: null,
                    },
                    xAxis: {
                        categories: getDataHighcharts5[0],
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 7)
                                if (this.value >= 1000 || this.value <= -1000) {
                                    r = returnNumber(this.value / 1000, 7) + ' k'
                                }
                                if (this.value >= 1000000 || this.value <= -1000000) {
                                    r = returnNumber(this.value / 1000000, 7) + ' m'
                                }
                                return r;
                            }
                        }
                    },
                    legend: {
                        shadow: false
                    },
                    exporting: {
                        enabled: false
                    },
                    tooltip: {
                        enabled: true
                    },
                    credits: {
                        enabled: false
                    },
                    series: [{
                        type: 'column',
                        name: 'Amount',
                        data: getDataHighcharts5[1],
                        dataLabels: {
                            enabled: true
                        }
                    }]
                });
            }

            this.returnNumber = function (n) {
                if (n != '') {
                    var i = n % 1;
                    if (i == 0) {
                        n = returnNumber(n, 0)
                    } else {
                        n = returnNumber(n, 1)
                    }
                }
                return n;
            }

            this.clickGetDataApi2 = function () {
                self.estimateCashLoad = false;
                self.getDataApi2();
            }

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPIMobile() +'/AccountingData/AccountEstimateCashFlow',
                }).then(function successCallback(response) {
                    getDataTable2 = [];
                    getDataTable2 = response.data;
                    self.selectData();
                    self.estimateCashLoad = true;
                    self.formEstimateCash = false;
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
                    self.estimateCashLoad = true;
                });
            }

            this.selectData = function () {
                for (var i = 0; i < getDataTable2.length; i++) {
                    self.peviod.data[i] = {
                        'val': getDataTable2[i].row,
                        'text': getDataTable2[i].periodNetDueDate,
                        'disabled': i > 5 ? true : false,
                    }
                }
                self.peviod.indexS = self.peviod.data[0];
                self.peviod.indexE = self.peviod.data[5];
                self.getHighcharts6();
            }

            this.changeSelectS = function () {
                var n1 = _.indexOf(_.pluck(self.peviod.data, 'val'), self.peviod.indexS.val);
                var n2 = n1 + 5;
                if (n2 > (getDataTable2.length - 1)) {
                    n2 = (getDataTable2.length - 1)
                }
                for (var i = 0; i < getDataTable2.length; i++) {
                    self.peviod.data[i].disabled = true
                    if (i >= n1 && i <= n2) {
                        self.peviod.data[i].disabled = false
                    }
                }
                self.peviod.indexS = self.peviod.data[n1];
                self.peviod.indexE = self.peviod.data[n2];
                self.getHighcharts6();
            }

            this.changeSelectE = function () {
                self.getHighcharts6();
            }

            this.getHighcharts6 = function () {
                var n1 = _.indexOf(_.pluck(self.peviod.data, 'val'), self.peviod.indexS.val);
                var n2 = _.indexOf(_.pluck(self.peviod.data, 'val'), self.peviod.indexE.val);
                var r = [];
                for (var i = n1; i <= n2; i++) {
                    r[r.length] = getDataTable2[i];
                }
                getDataHighcharts6[0] = _.pluck(r, 'periodNetDueDate');
                getDataHighcharts6[1] = _.pluck(r, 'payable');
                getDataHighcharts6[2] = _.pluck(r, 'receivable');
                getDataHighcharts6[3] = _.pluck(r, 'periodNet');
                getDataHighcharts6[4] = _.pluck(r, 'endOfPeriodTrialBalance');
                self.highcharts6();
            }

            this.highcharts6 = function () {
                Highcharts.chart('container6', {
                    title: {
                        text: null,
                    },
                    xAxis: {
                        categories: getDataHighcharts6[0],
                    },
                    yAxis: {
                        title: {
                            text: null
                        }
                    },
                    legend: {
                        shadow: false
                    },
                    exporting: {
                        enabled: false
                    },
                    tooltip: {
                        enabled: true
                    },
                    credits: {
                        enabled: false
                    },
                    series: [{
                        type: 'column',
                        name: 'Payable',
                        color: '#F08080',
                        data: getDataHighcharts6[1],
                        dataLabels: {
                            enabled: true
                        }
                    }, {
                        type: 'column',
                        name: 'Receivable',
                        color: '#7EFA89',
                        data: getDataHighcharts6[2],
                        dataLabels: {
                            enabled: true
                        }
                    }, {
                        type: 'column',
                        name: 'Period Net',
                        color: '#8CC2FF',
                        data: getDataHighcharts6[3],
                        dataLabels: {
                            enabled: true
                        }
                    }, {
                        type: 'line',
                        name: 'End Of Period Trial Balance',
                        color: '#FFB82B',
                        data: getDataHighcharts6[4],
                        dataLabels: {
                            enabled: true
                        }
                    }]
                });
            }

            $('#table1 thead').on('click', 'tr th:nth-of-type(1) button.l', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                --month;
                if (month < 0) {
                    month = 0;
                }

                self.getDataTable1();

                $('#table1 thead tr:nth-of-type(1) th').each(function () {
                    var r = ['', '', '', '', '', '', '', '', '', '', '', '']
                    r[month] = 'selected';
                    $(this).html('<div class="w-100" style="display: flex; justify-content: space-between;">' +
                        '<button type="button" class="btn btn-default l">«</button>' +
                        '<select class="form-control w-auto">' +
                        '<option ' + r[0] + '>01.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[1] + '>02.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[2] + '>03.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[3] + '>04.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[4] + '>05.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[5] + '>06.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[6] + '>07.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[7] + '>08.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[8] + '>09.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[9] + '>10.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[10] + '>11.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[11] + '>12.' + dmonth.getFullYear() + '</option>' +
                        '</select>' +
                        '<button type="button" class="btn btn-default r">»</button>' +
                        '</div>');
                });

                $('#table1 thead tr:nth-of-type(2) th:nth-of-type(2)').each(function () {
                    var textMonth = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม']
                    $(this).html(textMonth[month]);
                });
            });

            $('#table1 thead').on('click', 'tr th:nth-of-type(1) button.r', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                ++month;
                if (month > 11) {
                    month = 11;
                }
                self.getDataTable1();

                $('#table1 thead tr:nth-of-type(1) th').each(function () {
                    var r = ['', '', '', '', '', '', '', '', '', '', '', '']
                    r[month] = 'selected';
                    $(this).html('<div class="w-100" style="display: flex; justify-content: space-between;">' +
                        '<button type="button" class="btn btn-default l">«</button>' +
                        '<select class="form-control w-auto">' +
                        '<option ' + r[0] + '>01.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[1] + '>02.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[2] + '>03.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[3] + '>04.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[4] + '>05.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[5] + '>06.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[6] + '>07.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[7] + '>08.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[8] + '>09.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[9] + '>10.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[10] + '>11.' + dmonth.getFullYear() + '</option>' +
                        '<option ' + r[11] + '>12.' + dmonth.getFullYear() + '</option>' +
                        '</select>' +
                        '<button type="button" class="btn btn-default r">»</button>' +
                        '</div>');
                });

                $('#table1 thead tr:nth-of-type(2) th:nth-of-type(2)').each(function () {
                    var textMonth = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม']
                    $(this).html(textMonth[month]);
                });
            });

            $('#table1 thead').on('change', 'tr th:nth-of-type(1) select', function (e) {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                month = $(this)[0].selectedIndex
                self.getDataTable1();

                $('#table1 thead tr:nth-of-type(2) th:nth-of-type(2)').each(function () {
                    var textMonth = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม']
                    $(this).html(textMonth[month]);
                });
            });

            //self.getDataApi1();

            $('#modalLogin').modal({
                backdrop: 'static',
                keyboard: false,
            });

            $('#password').on('keydown', '', function (e) {
                if (e.keyCode == 13 && document.getElementById('password').value != "") {
                    self.postDataApi1();
                }
            });

            this.clickSaveLogin = function () {
                self.postDataApi1();
            }

            this.postDataApi1 = function () {
                var data = JSON.stringify(self.userPass)
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: window.location.origin + '/Dashboard_Forms_/Login?pass=' + document.getElementById('password').value,
                }).then(function successCallback(response) {
                    $('#modalLogin').modal('hide');
                    if (response.data) {
                        self.getDataApi1();
                    } else {
                        $('#modalWarningLogin').modal('show');
                    }
                }, function (response) {
                    $('#modalWarning').modal('show');
                    console.log(response);
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            setTimeout(function () {
                $scope.$apply(function () {
                    document.getElementById('password').focus();
                });
            }, 1000);

            //document.getElementById("divLoading").style.display = "none";
        }]);