//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;

            var dataExcel = [];
            var dataTable = [];
            var myTimeout;

            var dataListExcel = {
                "textDate": '',
                "number": 0,
            }

            var input = document.getElementById('inputFile');

            var data = {
                'text': [],
                'column': [],
                'spline1': [],
                'spline2': [],
                'spline3': [],
            }

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.highcharts1 = function () {
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    }
                });
                Highcharts.chart('container1', {
                    title: {
                        text: null
                    },
                    xAxis: {
                        categories: data.text,
                    },
                    credits: {
                        enabled: false
                    },
                    exporting: {
                        enabled: true
                    },
                    tooltip: {
                        enabled: false
                    },
                    yAxis: {
                        title: {
                            text: null
                        }
                    },
                    lang: {
                        thousandsSep: ','
                    },
                    plotOptions: {
                        series: {
                            point: {
                                events: {
                                    click: function (event) {
                                        if (this.y != 0) {
                                            {
                                                self.highcharts2(this.category);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    series: [
                        {
                            type: 'column',
                            name: 'Confirm',
                            data: data.column,
                            cursor: 'pointer',
                            dataLabels: {
                                enabled: true
                            }
                        }, {
                            type: 'spline',
                            name: 'Plan',
                            data: data.spline1,
                        }, {
                            type: 'spline',
                            name: 'Normal',
                            data: data.spline2,
                        }, {
                            type: 'spline',
                            name: 'OT',
                            data: data.spline3,
                        }
                    ]
                });
            }

            this.changeData = function () {
                if (dataExcel.length != 0) {
                    document.getElementById('btnSearch1').disabled = false;
                } else {
                    document.getElementById('btnSearch1').disabled = true;
                }
                document.getElementById("divLoading").style.display = "none";
            }

            this.removeHighcharts = function () {
                data = {
                    'text': [],
                    'column': [],
                    'spline1': [],
                    'spline2': [],
                    'spline3': [],
                }
                if (document.getElementById('inputDataCheckBox1').checked == true) {
                    clearTimeout(myTimeout);
                } else {
                    document.getElementById('inputDataCheckBox1').disabled = true
                }
                self.highcharts1();
                self.highcharts2('');
            }

            this.clickGetDataHighcharts1 = function () {
                self.removeHighcharts();
                self.getDateHighcharts();
                if (dataExcel.length == 0) {
                    self.getDataHighcharts1();
                    self.highcharts2('');
                } else if (dataExcel.length != 0) {
                    self.getDataHighcharts1();
                    self.highcharts2('');
                    self.getLineHighcharts();
                }
                document.getElementById('inputDataCheckBox1').disabled = false
                if (document.getElementById('inputDataCheckBox1').checked == true) {
                    self.reLoad();
                }
            }

            this.getDataHighcharts1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var fDate = document.getElementById('inputFDate').value.toString().replace('/', '%2F').replace('/', '%2F');
                var tdate = returnDate(document.getElementById('inputTDate').value, 2);
                var tDate = new Date(tdate);
                tDate = tDate.setDate(tDate.getDate() + 1);
                tDate = returnDate(tDate, 0);
                tDate = tDate.toString().replace('/', '%2F').replace('/', '%2F');

                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionConfirmReport_ViewCust/ALL/' + document.getElementById('selectGraph').value + '/' + fDate + '/' + tDate,
                }).then(function successCallback(response) {
                    dataTable = response.data;
                    self.getPieceHighcharts();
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

            this.getPieceHighcharts = function () {
                for (var i = 0; i < data.text.length; i++) {
                    var c1 = _.where(dataTable, { outputDate: data.text[i] });
                    if (c1.length != 0) {
                        data.column[data.column.length] = c1[0].outputQty;
                    } else {
                        data.column[data.column.length] = 0
                    }
                    //if (dataExcel.length == 0) {
                    //    data.spline2[data.spline2.length] = 60000;
                    //    data.spline3[data.spline3.length] = 80500;
                    //}
                }
                self.highcharts1();
                self.highcharts2('');
            }

            this.getDateHighcharts = function () {
                var dateStart = returnDate(document.getElementById('inputFDate').value, 1);
                var dateStartLoop = new Date(dateStart + 'T00:00:00');
                var dateEnd = document.getElementById('inputTDate').value.replace('/', '.').replace('/', '.');
                var pass = true;
                data.text[0] = returnDate(dateStartLoop.setDate(dateStartLoop.getDate()), 0).replace('/', '.').replace('/', '.');
                do {
                    data.text[data.text.length] = returnDate(dateStartLoop.setDate(dateStartLoop.getDate() + 1), 0).replace('/', '.').replace('/', '.');
                    if (data.text[data.text.length - 1] == dateEnd) {
                        pass = false;
                    }
                } while (pass)
            }

            this.getLineHighcharts = function () {
                for (var i = 0; i < data.text.length; i++) {
                    var l1 = _.where(dataExcel, { textDate: data.text[i] });
                    if (l1.length != 0) {
                        data.spline1[data.spline1.length] = l1[0].number
                    } else {
                        data.spline1[data.spline1.length] = 0
                    }
                    data.spline2[data.spline2.length] = dataExcel[1].number;
                    data.spline3[data.spline3.length] = dataExcel[1].number + dataExcel[2].number;
                }
                self.highcharts1();
                self.highcharts2('');
            }

            this.highcharts2 = function (n) {
                var m = [];
                var m1 = [];
                var m2 = [];
                if (n != '') {
                    m = _.where(dataTable, { outputDate: n });
                    m1 = _.pluck(m[0].outputCustomer, 'cust');
                    m2 = _.pluck(m[0].outputCustomer, 'confirmQty');
                } else {
                    m1 = [];
                    m2 = [];
                }


                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    }
                });
                Highcharts.chart('container2', {
                    title: {
                        text: n
                    },
                    xAxis: {
                        categories: m1,
                    },
                    credits: {
                        enabled: false
                    },
                    exporting: {
                        enabled: true
                    },
                    tooltip: {
                        enabled: false
                    },
                    yAxis: {
                        title: {
                            text: null
                        }
                    },
                    lang: {
                        thousandsSep: ','
                    },
                    series: [
                        {
                            type: 'column',
                            name: 'Confirm',
                            showInLegend: false,
                            colorByPoint: true,
                            data: m2,
                            dataLabels: {
                                enabled: true
                            }
                        },
                        //{
                        //    type: 'spline',
                        //    name: 'Plan',
                        //    data: [],
                        //}, {
                        //    type: 'spline',
                        //    name: 'Normal',
                        //    data: [],
                        //}, {
                        //    type: 'spline',
                        //    name: 'OT',
                        //    data: [],
                        //}
                    ]
                });
            }

            this.reLoad = function () {
                clearTimeout(myTimeout);
                if (document.getElementById('inputMinute').value != 0 && document.getElementById('inputMinute').value != '') {
                    var l = (parseInt(document.getElementById('inputMinute').value) * 60 * 1000)
                    myTimeout = setTimeout(function () {
                        self.clickGetDataHighcharts1();
                    }, l);
                }
            }

            input.addEventListener('change', function (e) {
                document.getElementById("divLoading").style.display = "block";
                dataExcel = [];
                self.removeHighcharts();
                var selectedFile = event.target.files[0];
                if (typeof (selectedFile) != "undefined") {
                    document.getElementById('labelFile').innerHTML = selectedFile.name
                    var fileReader = new FileReader();
                    fileReader.onload = function (event) {
                        var data = event.target.result;
                        var workbook = XLSX.read(data, {
                            type: "binary"
                        });
                        workbook.SheetNames.forEach(function (y) {
                            var worksheet = workbook.Sheets[y];
                            var c = 1;
                            var maxExcelT = '';
                            for (z in worksheet) {
                                if (y.toUpperCase() == 'SHEET1') {
                                    if (!_.contains(['!ref', '!merges'], z)) {
                                        var n = z.substring(0, 1);
                                        var m = z.substring(1);
                                        if (c != m) {
                                            dataExcel[dataExcel.length] = dataListExcel;
                                            dataListExcel = {
                                                "textDate": '',
                                                "number": 0,
                                            }
                                            c = m;
                                        }
                                        switch (n) {
                                            case 'A': dataListExcel.textDate = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'B': dataListExcel.number = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                        }
                                        if (z == maxExcelT) {
                                            dataExcel[dataExcel.length] = dataListExcel;
                                        }
                                    } else if (z == '!ref') {
                                        var n = worksheet[z].split(':');
                                        maxExcelT = n[1];
                                    }
                                } else {
                                    break;
                                }
                            }
                        });
                    };
                    fileReader.readAsBinaryString(selectedFile);
                    setTimeout(function () { $scope.$apply(self.changeData()); }, 100);
                }
                else {
                    document.getElementById("divLoading").style.display = "none";
                }
            });

            var startDate = new Date();
            startDate = startDate.setDate(startDate.getDate() - 3);
            startDate = new Date(startDate);

            document.getElementById('inputFDate').value = returnDate(startDate, 0);

            $('#inputFDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            startDate = new Date();
            startDate = startDate.setDate(startDate.getDate() + 7);
            startDate = new Date(startDate);

            document.getElementById('inputTDate').value = returnDate(startDate, 0);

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
                self.removeHighcharts();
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

            $('#inputTDate').on('change', '', function () {
                self.removeHighcharts();
            });

            $('#selectGraph').on('change', '', function () {
                self.removeHighcharts();
            });

            $('#inputDataCheckBox1').on('change', '', function () {
                if (document.getElementById('inputMinute').value == '') {
                    document.getElementById('inputMinute').value = 0;
                }
                if (this.checked == true) {
                    document.getElementById('inputMinute').disabled = false;
                    document.getElementById('inputMinute').select();
                    self.reLoad();
                } else if (this.checked == false) {
                    document.getElementById('inputMinute').disabled = true;
                }

            });

            self.highcharts1();
            document.getElementById("divLoading").style.display = "none";
        }]);
