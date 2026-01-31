//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {

            Highcharts.setOptions({
                lang: {
                    decimalPoint: '.',
                    thousandsSep: ','
                }
            });

            var self = this;
            var dataApi1 = [];
            var dataApi2 = [];
            var dataApi3 = [];
            var dataApi4 = [];
            var dataHighchartsAll = [];
            var dataShow1 = true;
            var selectedIndex = '';

            $('#switchShow').bootstrapSwitch();

            document.getElementsByClassName('bootstrap-switch-label')[0].classList.add('ng-hide');
            document.getElementsByClassName('bootstrap-switch-wrapper')[0].style.width = '70px';

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPIMobile() +'/AccountingData/CurrentYearInvoice',
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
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

            this.getDataApi2 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPIMobile() +'/AccountingData/PurchaseOpen?SelectView=' + $('#group').val(),
                }).then(function successCallback(response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
                    self.getHighcharts();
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

            this.postDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var data = JSON.stringify(dataApi1);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPIMobile() +'/AccountingData/StockPrepareInvoice2?SelectView=' + $('#group').val(),
                    data: data,
                }).then(function successCallback(response) {
                    dataApi3 = [];
                    dataApi3 = response.data;
                    self.getHighcharts();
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

            this.postDataApi2 = function () {
                document.getElementById("divLoading").style.display = "block";
                var data = JSON.stringify(dataApi1);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPIMobile() +'/AccountingData/StockPrepareInvoice',
                    data: data,
                }).then(function successCallback(response) {
                    dataApi4 = [];
                    dataApi4 = response.data;
                    self.getHighcharts();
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

            this.getHighcharts = function () {
                dataHighchartsAll = [];
                switch (selectedIndex) {
                    case 1:
                        dataHighchartsAll[0] = "Stock FG : WH05+WH06+WH09";
                        dataHighchartsAll[1] = _.pluck(dataApi3, 'period');
                        if (dataShow1) {
                            dataHighchartsAll[2] = "Stock FG";
                            dataHighchartsAll[3] = _.pluck(dataApi3, 'end');
                            dataHighchartsAll[4] = _.pluck(dataApi3, 'inv');
                            dataHighchartsAll[5] = _.pluck(dataApi3, 'inV_Target1');
                            self.highcharts1();
                        } else {
                            dataHighchartsAll[2] = _.pluck(dataApi3, 'qty');
                            self.highcharts4();
                        }
                        break;
                    case 2:
                        dataHighchartsAll[0] = "Stock SM : WH04";
                        dataHighchartsAll[1] = _.pluck(dataApi3, 'period');
                        if (dataShow1) {
                            dataHighchartsAll[2] = "Stock SM";
                            dataHighchartsAll[3] = _.pluck(dataApi3, 'end');
                            dataHighchartsAll[4] = _.pluck(dataApi3, 'inv');
                            dataHighchartsAll[5] = _.pluck(dataApi3, 'inV_Target1');
                            self.highcharts1();
                        } else {
                            dataHighchartsAll[2] = _.pluck(dataApi3, 'qty');
                            self.highcharts4();
                        }
                        break;
                    case 3:
                        dataHighchartsAll[0] = "Stock SP : WH07";
                        dataHighchartsAll[1] = _.pluck(dataApi3, 'period');
                        if (dataShow1) {
                            dataHighchartsAll[2] = "Stock SP";
                            dataHighchartsAll[3] = _.pluck(dataApi3, 'end');
                            dataHighchartsAll[4] = _.pluck(dataApi3, 'inv');
                            dataHighchartsAll[5] = _.pluck(dataApi3, 'inV_Target1');
                            self.highcharts1();
                        } else {
                            dataHighchartsAll[2] = _.pluck(dataApi3, 'qty');
                            self.highcharts4();
                        }
                        break;
                    case 4:
                        dataHighchartsAll[0] = "Stock OS : WH03+WH04";
                        dataHighchartsAll[1] = _.pluck(dataApi3, 'period');
                        if (dataShow1) {
                            dataHighchartsAll[2] = "Stock OS";
                            dataHighchartsAll[3] = _.pluck(dataApi3, 'end');
                            dataHighchartsAll[4] = _.pluck(dataApi3, 'inv');
                            dataHighchartsAll[5] = _.pluck(dataApi3, 'inV_Target1');
                            self.highcharts1();
                        } else {
                            dataHighchartsAll[2] = _.pluck(dataApi3, 'qty');
                            self.highcharts4();
                        }
                        break;
                    case 5:
                        dataHighchartsAll[0] = "WIP Inventory";
                        dataHighchartsAll[1] = _.pluck(dataApi3, 'period');
                        if (dataShow1) {
                            dataHighchartsAll[2] = "WIP";
                            dataHighchartsAll[3] = _.pluck(dataApi3, 'end');
                            dataHighchartsAll[4] = _.pluck(dataApi3, 'inv');
                            dataHighchartsAll[5] = _.pluck(dataApi3, 'inV_Target1');
                            self.highcharts1();
                        } else {
                            dataHighchartsAll[2] = _.pluck(dataApi3, 'qty');
                            self.highcharts4();
                        }
                        break;
                    case 6:
                        dataHighchartsAll[0] = "Stock RM : WH03+WH04";
                        dataHighchartsAll[1] = _.pluck(dataApi4, 'period');
                        dataHighchartsAll[2] = "RM(PD)";
                        dataHighchartsAll[3] = "#9DC3E6";
                        if (dataShow1) {
                            dataHighchartsAll[4] = _.pluck(dataApi4, 'rmpd');
                            dataHighchartsAll[5] = _.pluck(dataApi4, 'inv');
                            dataHighchartsAll[6] = _.pluck(dataApi4, 'inV_Target1');
                            self.highcharts2();
                        } else {
                            dataHighchartsAll[4] = _.pluck(dataApi4, 'rmpD_QTY');
                            self.highcharts5();
                        }
                        break;
                    case 7:
                        dataHighchartsAll[0] = "Stock RM : WH01+WH02";
                        dataHighchartsAll[1] = _.pluck(dataApi4, 'period');
                        dataHighchartsAll[2] = "RM(PC)";
                        dataHighchartsAll[3] = "#FF9999";
                        if (dataShow1) {
                            dataHighchartsAll[4] = _.pluck(dataApi4, 'rmpc');
                            dataHighchartsAll[5] = _.pluck(dataApi4, 'inv');
                            dataHighchartsAll[6] = _.pluck(dataApi4, 'inV_Target1');
                            self.highcharts2();
                        } else {
                            dataHighchartsAll[4] = _.pluck(dataApi4, 'rmpC_QTY');
                            self.highcharts5();
                        }
                        break;
                    case 8:
                        dataHighchartsAll[0] = "OS (PO งานบ้านค้างรับ) ตามวันที่ Delivery Date"
                        dataHighchartsAll[1] = _.pluck(dataApi2, 'period');
                        if (dataShow1) {
                            dataHighchartsAll[2] = "Amount";
                        } else {
                            dataHighchartsAll[2] = "Qty";
                        }
                        var r = [];
                        for (var i = 0; i < dataApi2.length; i++) {
                            if (dataShow1) {
                                r[i] = {
                                    color: '#7CB5EC',
                                    y: dataApi2[i].openAmount
                                }
                            } else {
                                r[i] = {
                                    color: '#7CB5EC',
                                    y: dataApi2[i].openQty
                                }
                            }
                            if (i == 0 || i == (dataApi2.length - 1)) {
                                r[i].color = '#FF9999';
                            }
                        }
                        dataHighchartsAll[3] = r;
                        self.highcharts3();
                        break;
                    case 9:
                        dataHighchartsAll[0] = "RM (PO RM ค้างรับ) ตามวันที่ Delivery Date"
                        dataHighchartsAll[1] = _.pluck(dataApi2, 'period');
                        if (dataShow1) {
                            dataHighchartsAll[2] = "Amount";
                        } else {
                            dataHighchartsAll[2] = "Qty";
                        }
                        var r = [];
                        for (var i = 0; i < dataApi2.length; i++) {
                            if (dataShow1) {
                                r[i] = {
                                    color: '#7CB5EC',
                                    y: dataApi2[i].openAmount
                                }
                            } else {
                                r[i] = {
                                    color: '#7CB5EC',
                                    y: dataApi2[i].openQty
                                }
                            }
                            if (i == 0 || i == (dataApi2.length - 1)) {
                                r[i].color = '#FF9999';
                            }
                        }
                        dataHighchartsAll[3] = r;
                        self.highcharts3();
                        break;
                }
            }

            this.highcharts1 = function () {
                Highcharts.chart('container1', {
                    title: {
                        text: dataHighchartsAll[0],
                    },
                    xAxis: {
                        categories: dataHighchartsAll[1],
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 0)
                                if (this.value >= 1000) {
                                    r = returnNumber(this.value / 1000, 7) + 'k'
                                }
                                if (this.value >= 1000000) {
                                    r = returnNumber(this.value / 1000000, 7) + 'm'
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
                        name: dataHighchartsAll[2],
                        color: '#4472C4',
                        data: dataHighchartsAll[3],
                        dataLabels: {
                            enabled: true,
                            formatter: function () {
                                return Highcharts.numberFormat(this.y, 2);
                            }
                        }
                    }, {
                        type: 'column',
                        name: 'Customer INV',
                        color: '#A9D18E',
                        data: dataHighchartsAll[4],
                        dataLabels: {
                            enabled: true,
                            formatter: function () {
                                return Highcharts.numberFormat(this.y, 2);
                            }
                        }
                    }, {
                        type: 'spline',
                        name: 'Target',
                        color: '#ED7D31',
                        data: dataHighchartsAll[5],
                        dataLabels: {
                            enabled: true,
                            formatter: function () {
                                return Highcharts.numberFormat(this.y, 2);
                            }
                        },
                    }]
                });
            }

            this.highcharts2 = function () {
                Highcharts.chart('container1', {
                    title: {
                        text: dataHighchartsAll[0],
                    },
                    xAxis: {
                        categories: dataHighchartsAll[1],
                    },
                    yAxis: {
                        min: 0,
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
                        name: dataHighchartsAll[2],
                        color: dataHighchartsAll[3],
                        data: dataHighchartsAll[4],
                        dataLabels: {
                            enabled: true,
                            formatter: function () {
                                return Highcharts.numberFormat(this.y, 2);
                            }
                        }
                    }, {
                        type: 'column',
                        name: 'Customer INV',
                        color: '#A9D18E',
                        data: dataHighchartsAll[5],
                        dataLabels: {
                            enabled: true,
                            formatter: function () {
                                return Highcharts.numberFormat(this.y, 2);
                            }
                        }
                    }, {
                        type: 'spline',
                        name: 'Target',
                        color: '#ED7D31',
                        data: dataHighchartsAll[6],
                        dataLabels: {
                            enabled: true,
                            formatter: function () {
                                return Highcharts.numberFormat(this.y, 2);
                            }
                        },
                    }]
                });
            }

            this.highcharts3 = function () {
                Highcharts.chart('container1', {
                    title: {
                        text: dataHighchartsAll[0],
                    },
                    xAxis: {
                        categories: dataHighchartsAll[1],
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 0)
                                if (this.value >= 1000) {
                                    r = returnNumber(this.value / 1000, 7) + 'k'
                                }
                                if (this.value >= 1000000) {
                                    r = returnNumber(this.value / 1000000, 7) + 'm'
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
                        name: dataHighchartsAll[2],
                        data: dataHighchartsAll[3],
                        dataLabels: {
                            enabled: true,
                            formatter: function () {
                                return Highcharts.numberFormat(this.y, 2);
                            }
                        }
                    }]
                });
            }

            this.highcharts4 = function () {
                Highcharts.chart('container1', {
                    title: {
                        text: dataHighchartsAll[0],
                    },
                    xAxis: {
                        categories: dataHighchartsAll[1],
                    },
                    yAxis: {
                        title: {
                            text: null
                        },
                        labels: {
                            formatter: function () {
                                var r = returnNumber(this.value, 0)
                                if (this.value >= 1000) {
                                    r = returnNumber(this.value / 1000, 7) + 'k'
                                }
                                if (this.value >= 1000000) {
                                    r = returnNumber(this.value / 1000000, 7) + 'm'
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
                        name: 'Qty',
                        color: '#4472C4',
                        data: dataHighchartsAll[2],
                        dataLabels: {
                            enabled: true,
                            formatter: function () {
                                return Highcharts.numberFormat(this.y, 2);
                            }
                        }
                    }]
                });
            }

            this.highcharts5 = function () {
                Highcharts.chart('container1', {
                    title: {
                        text: dataHighchartsAll[0],
                    },
                    xAxis: {
                        categories: dataHighchartsAll[1],
                    },
                    yAxis: {
                        min: 0,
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
                        name: dataHighchartsAll[2],
                        color: dataHighchartsAll[3],
                        data: dataHighchartsAll[4],
                        dataLabels: {
                            enabled: true,
                            formatter: function () {
                                return Highcharts.numberFormat(this.y, 2);
                            }
                        }
                    }]
                });
            }

            this.clickApi1 = function () {
                var index = document.getElementById('group').selectedIndex;
                self.inputTarget();
                switch (index) {
                    case 1: self.postDataApi1(); break;
                    case 2: self.postDataApi1(); break;
                    case 3: self.postDataApi1(); break;
                    case 4: self.postDataApi1(); break;
                    case 5: self.postDataApi1(); break;
                    case 6: self.postDataApi2(); break;
                    case 7: self.postDataApi2(); break;
                    case 8: self.getDataApi2(); break;
                    case 9: self.getDataApi2(); break;
                }
            }

            this.inputTarget = function () {
                var target = document.getElementById('target').value
                if (target == "" || target == ".") {
                    target = 0;
                }
                for (var i = 0; i < dataApi1.length; i++) {
                    dataApi1[i].target1 = parseFloat(target);
                    dataApi1[i].target2 = 0;
                }
            }

            this.clickEnterApi1 = function (e) {
                if (e.keyCode == 13) {
                    $('#target').blur();
                    self.clickApi1();
                }
            }

            $('#group').on('change', '', function () {
                var index = document.getElementById('group').selectedIndex;
                selectedIndex = index;
                $("#switchShow").bootstrapSwitch('disabled', false);
                switch (index) {
                    case 0: document.getElementById('target').value = ""; break;
                    case 1: document.getElementById('target').value = 20; break;
                    case 2: document.getElementById('target').value = 20; break;
                    case 3: document.getElementById('target').value = 0; break;
                    case 4: document.getElementById('target').value = 0; break;
                    case 5:
                        document.getElementById('target').value = 50;
                        $("#switchShow").bootstrapSwitch('state', true);
                        $("#switchShow").bootstrapSwitch('disabled', true);
                        break;
                    case 6: document.getElementById('target').value = 30; break;
                    case 7: document.getElementById('target').value = 50; break;
                    case 8: document.getElementById('target').value = 0; break;
                    case 9: document.getElementById('target').value = 0; break;
                    default: document.getElementById('target').value = "";
                }
            });

            $('#switchShow').on('switchChange.bootstrapSwitch', function (event, state) {
                dataShow1 = state;
                self.getHighcharts();
            });

            self.getDataApi1();
        }]);