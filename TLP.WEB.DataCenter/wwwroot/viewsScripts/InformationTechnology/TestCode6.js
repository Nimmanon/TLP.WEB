//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {

            Highcharts.setOptions({
                lang: {
                    decimalPoint: '.',
                    thousandsSep: ','
                }
            });

            var self = this;
            var table1 = null;
            var editDataAip1 = [];
            var dataApi1 = [
                { val1: 47399017.35, val2: 0, OD_Credit: 0, PN_Credit: 0, SL_Credit: 0, Cash: 47399017.35, Income: 108278171.53, OD_Limit: 30000000.00, PN_Limit: 30000000.00, SL_Limit: 40000000.00, Consumption: 95642851.08, },
                { val1: 60034337.80, val2: 0, OD_Credit: 0, PN_Credit: 0, SL_Credit: 0, Cash: 60034337.80, Income: 123724944.31, OD_Limit: 30000000.00, PN_Limit: 30000000.00, SL_Limit: 40000000.00, Consumption: 116724810.08, },
                { val1: 67034472.03, val2: 0, OD_Credit: 0, PN_Credit: 0, SL_Credit: 0, Cash: 67034472.03, Income: 111959697.44, OD_Limit: 30000000.00, PN_Limit: 30000000.00, SL_Limit: 40000000.00, Consumption: 109850311.57, },
                { val1: 69143857.90, val2: 0, OD_Credit: 0, PN_Credit: 0, SL_Credit: 0, Cash: 69143857.90, Income: 125832225.11, OD_Limit: 30000000.00, PN_Limit: 30000000.00, SL_Limit: 40000000.00, Consumption: 114147437.04, },
                { val1: 80828645.97, val2: 0, OD_Credit: 0, PN_Credit: 0, SL_Credit: 0, Cash: 80828645.97, Income: 108658238.90, OD_Limit: 30000000.00, PN_Limit: 30000000.00, SL_Limit: 40000000.00, Consumption: 138811834.22, },
                { val1: 50675050.65, val2: 0, OD_Credit: 0, PN_Credit: 0, SL_Credit: 0, Cash: 50675050.65, Income: 120359487.79, OD_Limit: 30000000.00, PN_Limit: 30000000.00, SL_Limit: 40000000.00, Consumption: 125906579.52, },
                { val1: 45127958.92, val2: 0, OD_Credit: 0, PN_Credit: 0, SL_Credit: 0, Cash: 45127958.92, Income: 110084878.83, OD_Limit: 30000000.00, PN_Limit: 30000000.00, SL_Limit: 40000000.00, Consumption: 119960636.18, },
                { val1: 35252201.57, val2: 0, OD_Credit: 186245.04, PN_Credit: 0, SL_Credit: 59884.99, Cash: 35252201.57, Income: 98419662.63, OD_Limit: 30000000.00, PN_Limit: 30000000.00, SL_Limit: 40000000.00, Consumption: 104551910.47, },
                { val1: 29119953.73, val2: 436799.31, OD_Credit: 0, PN_Credit: 0, SL_Credit: 0, Cash: 28683154.43, Income: 66712551.20, OD_Limit: 30000000.00, PN_Limit: 30000000.00, SL_Limit: 40000000.00, Consumption: 82150725.36, },
                { val1: 13244980.27, val2: 198674.70, OD_Credit: 0, PN_Credit: 0, SL_Credit: 0, Cash: 13046305.56, Income: 80883333.65, OD_Limit: 30000000.00, PN_Limit: 30000000.00, SL_Limit: 40000000.00, Consumption: 62887250.59, },
                { val1: 31479187.92, val2: 472187.82, OD_Credit: 0, PN_Credit: 0, SL_Credit: 0, Cash: 31007000.11, Income: 118359493.35, OD_Limit: 30000000.00, PN_Limit: 30000000.00, SL_Limit: 40000000.00, Consumption: 71568521.27, },
                { val1: 77996646.89, val2: 1169949.70, OD_Credit: 0, PN_Credit: 0, SL_Credit: 0, Cash: 76826697.19, Income: 127124747.58, OD_Limit: 30000000.00, PN_Limit: 30000000.00, SL_Limit: 40000000.00, Consumption: 70241795.17, },
            ]
            var api2 = [
                "เงินสดในมือ(ต้นเดือน)",
                "เงินเก็บสะสม 1.5%",
                "OD",
                "ตั๋วสัญญาใช้เงิน",
                "เงินกู้ยืมระยะสั้น",
                "เงินสดในมือ(หลังออม)",
                "เงินสดที่ได้รับ",
                "วงเงิน OD",
                "วงเงิน ตั๋วสัญญาใช้เงิน",
                "วงเงิน เงินกู้ยืมระยะสั้น",
                "เงินสดที่ใช้จ่าย",
            ]

            this.editDataApi1 = function () {
                editDataAip1 = [];
                for (var i = 0; i < api2.length; i++) {
                    editDataAip1[editDataAip1.length] = {
                        name: api2[i],
                        m01: self.returnDataTable1(dataApi1, 0, i),
                        m02: self.returnDataTable1(dataApi1, 1, i),
                        m03: self.returnDataTable1(dataApi1, 2, i),
                        m04: self.returnDataTable1(dataApi1, 3, i),
                        m05: self.returnDataTable1(dataApi1, 4, i),
                        m06: self.returnDataTable1(dataApi1, 5, i),
                        m07: self.returnDataTable1(dataApi1, 6, i),
                        m08: self.returnDataTable1(dataApi1, 7, i),
                        m09: self.returnDataTable1(dataApi1, 8, i),
                        m10: self.returnDataTable1(dataApi1, 9, i),
                        m11: self.returnDataTable1(dataApi1, 10, i),
                        m12: self.returnDataTable1(dataApi1, 11, i),
                    }
                }
                self.newTable1();
                self.highcharts1();
            }

            this.newTable1 = function () {
                if (table1 != null) {
                    table1.clear().draw();
                    table1.destroy();
                }
                table1 = $("#table1").DataTable({
                    'columnDefs': [
                        { 'targets': [0], "visible": false },
                    ],
                    "data": editDataAip1,
                    "columns": [
                        {
                            data: null,
                            render: function (data, type, row) {
                                return 'a';
                            },
                        },
                        { data: 'name', },
                        { data: 'm01', },
                        { data: 'm02', },
                        { data: 'm03', },
                        { data: 'm04', },
                        { data: 'm05', },
                        { data: 'm06', },
                        { data: 'm07', },
                        { data: 'm08', },
                        { data: 'm09', },
                        { data: 'm10', },
                        { data: 'm11', },
                        { data: 'm12', },
                    ],
                    "createdRow": function (row, data, index) {
                        $('td', row).eq(0).css({ 'text-align': 'left' });
                        $('td', row).eq(1).css({ 'text-align': 'right' });
                        $('td', row).eq(2).css({ 'text-align': 'right' });
                        $('td', row).eq(3).css({ 'text-align': 'right' });
                        $('td', row).eq(4).css({ 'text-align': 'right' });

                        $('td', row).eq(5).css({ 'text-align': 'right' });
                        $('td', row).eq(6).css({ 'text-align': 'right' });
                        $('td', row).eq(7).css({ 'text-align': 'right' });
                        $('td', row).eq(8).css({ 'text-align': 'right' });
                        $('td', row).eq(9).css({ 'text-align': 'right' });
                        $('td', row).eq(10).css({ 'text-align': 'right' });
                        $('td', row).eq(11).css({ 'text-align': 'right' });
                        $('td', row).eq(12).css({ 'text-align': 'right' });

                        switch (index) {
                            case 2:
                                $(row).css({ 'background-color': '#FCE4D6' });
                                break
                            case 3:
                                $(row).css({ 'background-color': '#F8CBAD' });
                                break
                            case 4:
                                $(row).css({ 'background-color': '#F4B084' });
                                break
                            case 5:
                                $(row).css({ 'background-color': '#DDEBF7' });
                                break
                            case 6:
                                $(row).css({ 'background-color': '#E2EFDA' });
                                break
                            case 7:
                                $(row).css({ 'background-color': '#FFF2CC' });
                                break
                            case 8:
                                $(row).css({ 'background-color': '#FFE699' });
                                break
                            case 9:
                                $(row).css({ 'background-color': '#E1CCF0' });
                                break
                            case 10:
                                $(row).css({ 'background-color': '#FF0000' });
                                $(row).css({ 'color': '#FFFFFF' });
                                break
                        }
                    },
                    "buttons": [
                        {
                            'text': 'Excel',
                            'className': 'btn btn-info mt-1 mr-1 mb-1',
                            'action': function (e, dt, node, config) {

                            }
                        }
                    ],
                    "orderCellsTop": true,
                    "ordering": false,
                    "autoWidth": false,
                    "pageLength": 25,
                    "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr>>",
                })
            }

            this.highcharts1 = function () {
                Highcharts.chart('container1', {
                    title: {
                        text: null,
                    },
                    xAxis: {
                        categories: ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค.",]

                    },
                    yAxis: {
                        title: {
                            text: null
                        }
                    },
                    exporting: {
                        enabled: false
                    },
                    tooltip: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    plotOptions: {
                        column: {
                            stacking: 'normal',
                            dataLabels: {
                                enabled: true
                            }
                        }
                    },
                    legend: {
                        layout: 'vertical',
                        align: 'left',
                        verticalAlign: 'middle'
                    },
                    series: [{
                        type: 'column',
                        name: self.returnHighcharts1(editDataAip1, 9, 0),
                        data: self.returnHighcharts1(editDataAip1, 9, 1),
                        color: "#E1CCF0",
                    }, {
                        type: 'column',
                        name: self.returnHighcharts1(editDataAip1, 8, 0),
                        data: self.returnHighcharts1(editDataAip1, 8, 1),
                        color: "#FFE699"
                    }, {
                        type: 'column',
                        name: self.returnHighcharts1(editDataAip1, 7, 0),
                        data: self.returnHighcharts1(editDataAip1, 7, 1),
                        color: "#FFF2CC"
                    }, {
                        type: 'column',
                        name: self.returnHighcharts1(editDataAip1, 6, 0),
                        data: self.returnHighcharts1(editDataAip1, 6, 1),
                        color: "#E2EFDA"
                    }, {
                        type: 'column',
                        name: self.returnHighcharts1(editDataAip1, 5, 0),
                        data: self.returnHighcharts1(editDataAip1, 5, 1),
                        color: "#DDEBF7"
                    }, {
                        type: 'column',
                        name: self.returnHighcharts1(editDataAip1, 4, 0),
                        data: self.returnHighcharts1(editDataAip1, 4, 1),
                        color: "#F4B084"
                    }, {
                        type: 'column',
                        name: self.returnHighcharts1(editDataAip1, 3, 0),
                        data: self.returnHighcharts1(editDataAip1, 3, 1),
                        color: "#F8CBAD"
                    }, {
                        type: 'column',
                        name: self.returnHighcharts1(editDataAip1, 2, 0),
                        data: self.returnHighcharts1(editDataAip1, 2, 1),
                        color: "#FCE4D6"
                    }, {
                        type: 'line',
                        name: self.returnHighcharts1(editDataAip1, 10, 0),
                        data: self.returnHighcharts1(editDataAip1, 10, 1),
                        color:"#FF0000"
                    }]
                });

            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = data[index].val1
                        break;
                    case 1:
                        r = data[index].val2
                        break;
                    case 2:
                        r = data[index].OD_Credit
                        break;
                    case 3:
                        r = data[index].PN_Credit
                        break;
                    case 4:
                        r = data[index].SL_Credit
                        break;
                    case 5:
                        r = data[index].Cash
                        break;
                    case 6:
                        r = data[index].Income
                        break;
                    case 7:
                        r = data[index].OD_Limit
                        break;
                    case 8:
                        r = data[index].PN_Limit
                        break;
                    case 9:
                        r = data[index].SL_Limit
                        break;
                    case 10:
                        r = data[index].Consumption
                        break;
                }
                if (r == 0) {
                    r = "-"
                } else {
                    r = returnNumber(r, 1)
                }
                return r;
            }

            this.returnHighcharts1 = function (data, index, col) {
                var r = '';
                var data1 = [];
                switch (col) {
                    case 0:
                        r = data[index].name
                        break;
                    case 1:
                        data1 = [
                            data[index].m01 == "-" ? 0 : returnNumber(data[index].m01, 3),
                            data[index].m02 == "-" ? 0 : returnNumber(data[index].m02, 3),
                            data[index].m03 == "-" ? 0 : returnNumber(data[index].m03, 3),
                            data[index].m04 == "-" ? 0 : returnNumber(data[index].m04, 3),
                            data[index].m05 == "-" ? 0 : returnNumber(data[index].m05, 3),
                            data[index].m06 == "-" ? 0 : returnNumber(data[index].m06, 3),
                            data[index].m07 == "-" ? 0 : returnNumber(data[index].m07, 3),
                            data[index].m08 == "-" ? 0 : returnNumber(data[index].m08, 3),
                            data[index].m09 == "-" ? 0 : returnNumber(data[index].m09, 3),
                            data[index].m10 == "-" ? 0 : returnNumber(data[index].m10, 3),
                            data[index].m11 == "-" ? 0 : returnNumber(data[index].m11, 3),
                            data[index].m12 == "-" ? 0 : returnNumber(data[index].m12, 3),
                        ]
                        r = data1;
                        break;
                }
                return r;
            }

            self.newTable1();
            self.editDataApi1();

            //var dataApi1 = [];
            //var dataApi2 = [];
            //let timeloop1;
            //var get1 = new XMLHttpRequest();
            //var get2 = new XMLHttpRequest();

            //this.getDataApi1 = function () {
            //    get1.open('GET', 'http://192.168.0.88:99/apiTLP/ProductionOrderWithSAP/OverView_ByDay?lastDay=15&notFinished=false', true);
            //    get1.onload = function () {
            //        if (get1.status == 200) {
            //            dataApi1 = [];
            //            dataApi1 = JSON.parse(get1.responseText);
            //            self.newTable1();
            //            timeloop1 = setTimeout(function () {
            //                self.getDataApi1();
            //            }, (5 * 1000));
            //        } else if (get1.status >= 400 && get1.status < 500) {
            //            console.log(get1);
            //            var data = JSON.parse(get1.responseText);
            //        } else if (get1.status >= 500 && get1.status < 600) {
            //            console.log(get1);
            //            var data = JSON.parse(get1.responseText);
            //        } else {
            //            console.log(get1);
            //            alert("พบปัญหาแจ้ง IT")
            //        }
            //    };
            //    get1.send();
            //}

            //this.getDataApi2 = function () {
            //    get2.open('GET', 'http://192.168.0.88:99/apiTLP/ProductionOrderWithSAP/OverView_ByDay?lastDay=15&notFinished=false', true);
            //    get2.onload = function () {
            //        if (get2.status == 200) {
            //            dataApi2 = [];
            //            dataApi2 = JSON.parse(get2.responseText);
            //            timeloop2 = setTimeout(function () {
            //                self.getDataApi2();
            //            }, (5 * 1000));
            //        } else if (get2.status >= 400 && get2.status < 500) {
            //            console.log(get2);
            //            var data = JSON.parse(get2.responseText);
            //        } else if (get2.status >= 500 && get2.status < 600) {
            //            console.log(get2);
            //            var data = JSON.parse(get2.responseText);
            //        } else {
            //            console.log(get2);
            //            alert("พบปัญหาแจ้ง IT")
            //        }
            //    };
            //    get2.send();
            //}

            //self.newTable1();
            //self.getDataApi1();
            //self.getDataApi2();

        }]);