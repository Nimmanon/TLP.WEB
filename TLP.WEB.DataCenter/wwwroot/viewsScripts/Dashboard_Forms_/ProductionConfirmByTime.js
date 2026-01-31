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

            $('#table2 tfoot th').each(function () {
                $(this).html('<div><input type="text" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").DataTable({
                'buttons': [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Production Confirm Report (Time)',
                        "exportOptions": {
                            "columns": [0, 1, 2]
                        }
                    }
                ],
                "createdRow": function (row, data, index) {
                    if (data[3] == 'N') {
                        $('td', row).eq(0).css("color", "#23CD00");
                    }
                    if (data[3] == 'O') {
                        $('td', row).eq(0).css("color", "#FF4500");
                    }
                },
                "columnDefs": [
                    { "targets": [3], "visible": false },
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'btnLeft'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            var table2 = $("#table2").DataTable({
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
                        "title": 'Production Confirm Report (Date)',
                        "exportOptions": {
                            "columns": [0, 1, 2, 3]
                        }
                    }
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'btnLeft'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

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

            this.getDataCustomer = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductData/GetAccountPay'
                }).then(function successCallback(response) {
                    var optionCustomer = $('#selectCustomer').select2({ 'width': 'calc(100% - 893.42px)' });
                    var d = [];
                    d[d.length] = {
                        'val': '',
                        'text': '----- กรุณาเลือกลูกค้า -----'
                    }
                    d[d.length] = {
                        'val': 'ALL',
                        'text': '----- ทุกลูกค้า -----'
                    }
                    for (var i = 0; i < response.data.length; i++) {
                        d[d.length] = {
                            'val': response.data[i].accountId,
                            'text': response.data[i].accountId + ' - ' + response.data[i].accountName,
                        }
                    }

                    var i = 0;
                    $.each(d, function () {
                        optionCustomer.append($("<option />").val(d[i].val).text(d[i].text));
                        i++;
                    });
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

            this.highcharts = function () {
                Highcharts.setOptions({
                    lang: {
                        thousandsSep: ','
                    }
                });
                Highcharts.chart('container', {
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
                                            { self.getDataTable(this.category); }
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
                if (dataExcel.length != 0 || $('#selectCustomer').val() != '') {
                    document.getElementById('btnSearch1').disabled = false;
                } else {
                    document.getElementById('btnSearch1').disabled = true;
                }
                document.getElementById("divLoading").style.display = "none";
            }

            this.removeHighchartsTable = function () {
                data = {
                    'text': [],
                    'column': [],
                    'spline1': [],
                    'spline2': [],
                    'spline3': [],
                }
                table1.clear().draw();
                table2.clear().draw();
                if (document.getElementById('inputDataCheckBox1').checked == true) {
                    clearTimeout(myTimeout);
                } else {
                    document.getElementById('inputDataCheckBox1').disabled = true
                }
                self.highcharts();
            }

            this.clickGetDataHighcharts1 = function () {
                self.removeHighchartsTable();
                self.getDateHighcharts();
                if ($('#selectCustomer').val() != '' && dataExcel.length != 0) {
                    self.getDataHighcharts1();
                    self.getLineHighcharts();
                } else if ($('#selectCustomer').val() != '') {
                    self.getDataHighcharts1();
                } else if (dataExcel.length != 0) {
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
                    url: linkAPI() + '/apiTLP/Dashboard_Production/ProductionConfirmReport_ViewTime/' + $('#selectCustomer').val() + '/' + document.getElementById('selectGraph').value + '/' + fDate + '/' + tDate,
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

                self.highcharts();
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
                self.highcharts();
            }

            this.getDataTable = function (n) {
                var t = _.where(dataTable, { outputDate: n });
                table1.clear().draw();
                table2.clear().draw();
                var dataTable1 = [];
                var dataTable2 = [];

                for (var i = 8; i < 24; i++) {
                    var col = [];
                    col[0] = self.returnDataTable1(t[0].outputEveryHour, i, 0);
                    col[1] = self.returnDataTable1(t[0].outputEveryHour, i, 1);
                    col[2] = self.returnDataTable1(t[0].outputEveryHour, i, 2);
                    col[3] = self.returnDataTable1(t[0].outputEveryHour, i, 3);
                    dataTable1[dataTable1.length] = col;
                }
                for (var i = 0; i < 8; i++) {
                    var col = [];
                    col[0] = self.returnDataTable1(t[0].outputEveryHour, i, 0);
                    col[1] = self.returnDataTable1(t[0].outputEveryHour, i, 1);
                    col[2] = self.returnDataTable1(t[0].outputEveryHour, i, 2);
                    col[3] = self.returnDataTable1(t[0].outputEveryHour, i, 3);
                    dataTable1[dataTable1.length] = col;
                }
                table1.rows.add(dataTable1).draw();

                for (var i = 0; i < t[0].outputDetail.length; i++) {
                    var col = [];
                    col[0] = t[0].outputDetail[i].outPutDateTime;
                    col[1] = t[0].outputDetail[i].productID;
                    col[2] = t[0].outputDetail[i].productText;
                    col[3] = returnNumber(t[0].outputDetail[i].confirmQty, 7);
                    dataTable2[i] = col;
                }
                table2.rows.add(dataTable2).draw();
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

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        switch (index) {
                            case 0 : r = 'Normal : กลางคืน B'; break;
                            case 1 : r = 'Normal : กลางคืน B'; break;
                            case 2 : r = 'Normal : กลางคืน B'; break;
                            case 3 : r = 'Normal : กลางคืน B'; break;
                            case 4 : r = 'Normal : กลางคืน B'; break;
                            case 5 : r = 'OT : กลางคืน B'; break;
                            case 6 : r = 'OT : กลางคืน B'; break;
                            case 7 : r = 'OT : กลางคืน B'; break;
                            case 8 : r = 'Normal : เช้า A'; break;
                            case 9 : r = 'Normal : เช้า A'; break;
                            case 10 : r = 'Normal : เช้า A'; break;
                            case 11 : r = 'Normal : เช้า A'; break;
                            case 12 : r = 'Normal : เช้า A'; break;
                            case 13 : r = 'Normal : เช้า A'; break;
                            case 14 : r = 'Normal : เช้า A'; break;
                            case 15 : r = 'Normal : เช้า A'; break;
                            case 16 : r = 'Normal : เช้า A'; break;
                            case 17 : r = 'OT : เช้า A'; break;
                            case 18 : r = 'OT : เช้า A'; break;
                            case 19 : r = 'OT : เช้า A'; break;
                            case 20 : r = 'Normal : กลางคืน B'; break;
                            case 21 : r = 'Normal : กลางคืน B'; break;
                            case 22 : r = 'Normal : กลางคืน B'; break;
                            case 23 : r = 'Normal : กลางคืน B'; break;
                        }
                        break;
                    case 1:
                        switch (index) {
                            case 0 : r = '00:00:00 - 01:00:00'; break;
                            case 1 : r = '01:00:00 - 02:00:00'; break;
                            case 2 : r = '02:00:00 - 03:00:00'; break;
                            case 3 : r = '03:00:00 - 04:00:00'; break;
                            case 4 : r = '04:00:00 - 05:00:00'; break;
                            case 5 : r = '05:00:00 - 06:00:00'; break;
                            case 6 : r = '06:00:00 - 07:00:00'; break;
                            case 7 : r = '07:00:00 - 08:00:00'; break;
                            case 8 : r = '08:00:00 - 09:00:00'; break;
                            case 9 : r = '09:00:00 - 10:00:00'; break;
                            case 10 : r = '10:00:00 - 11:00:00'; break;
                            case 11 : r = '11:00:00 - 12:00:00'; break;
                            case 12 : r = '12:00:00 - 13:00:00'; break;
                            case 13 : r = '13:00:00 - 14:00:00'; break;
                            case 14 : r = '14:00:00 - 15:00:00'; break;
                            case 15 : r = '15:00:00 - 16:00:00'; break;
                            case 16 : r = '16:00:00 - 17:00:00'; break;
                            case 17 : r = '17:00:00 - 18:00:00'; break;
                            case 18 : r = '18:00:00 - 19:00:00'; break;
                            case 19 : r = '19:00:00 - 20:00:00'; break;
                            case 20 : r = '20:00:00 - 21:00:00'; break;
                            case 21 : r = '21:00:00 - 22:00:00'; break;
                            case 22 : r = '22:00:00 - 23:00:00'; break;
                            case 23 : r = '23:00:00 - 00:00:00'; break;
                        }
                        break;
                    case 2:
                        var i = '';
                        if (index < 10) {
                            i = "0" + index.toString();
                        } else {
                            i = index.toString();
                        }

                        var t = _.where(data, { hour: i });

                        if (t.length != 0) {
                            r = returnNumber(t[0].confirmQty, 7);
                        }
                        break;
                    case 3:
                        switch (index) {
                            case 0 : r = 'N'; break;
                            case 1 : r = 'N'; break;
                            case 2 : r = 'N'; break;
                            case 3 : r = 'N'; break;
                            case 4 : r = 'N'; break;
                            case 5 : r = 'O'; break;
                            case 6 : r = 'O'; break;
                            case 7 : r = 'O'; break;
                            case 8 : r = 'N'; break;
                            case 9 : r = 'N'; break;
                            case 10 : r = 'N'; break;
                            case 11 : r = 'N'; break;
                            case 12 : r = 'N'; break;
                            case 13 : r = 'N'; break;
                            case 14 : r = 'N'; break;
                            case 15 : r = 'N'; break;
                            case 16 : r = 'N'; break;
                            case 17 : r = 'O'; break;
                            case 18 : r = 'O'; break;
                            case 19 : r = 'O'; break;
                            case 20 : r = 'N'; break;
                            case 21 : r = 'N'; break;
                            case 22 : r = 'N'; break;
                            case 23 : r = 'N'; break;
                        }
                        break;
                }
                return r;
            }

            input.addEventListener('change', function (e) {
                document.getElementById("divLoading").style.display = "block";
                dataExcel = [];
                self.removeHighchartsTable();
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
                self.removeHighchartsTable();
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
                self.removeHighchartsTable();
            });

            $('#selectCustomer').on('change', '', function () {
                self.removeHighchartsTable();
                self.changeData();
            });

            $('#selectGraph').on('change', '', function () {
                self.removeHighchartsTable();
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

            self.getDataCustomer();
            self.highcharts();
        }]);