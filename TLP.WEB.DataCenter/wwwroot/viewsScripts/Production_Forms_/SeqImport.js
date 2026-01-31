//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var getDataExcel = [];
            var postData = [];

            //$('#table1 thead tr:nth-of-type(2) th').each(function (i) {
            //    //var r = _.contains([3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 19, 25], i);
            //    //if (r) {
            //    $(this).html('<input class="search" type="text" placeholder="Search" />');
            //    $('input.search', this).on('keyup change clear', function () {
            //        if (table1.column(i).search() !== this.value) {
            //            table1
            //                .column(i)
            //                .search(this.value)
            //                .draw();
            //        }
            //    });
            //    //}
            //});

            var table1 = $("#table1").DataTable({
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });


            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            document.getElementById('inputFile').addEventListener('change', function (e) {
                var selectedFile = event.target.files[0];
                if (selectedFile !== undefined) {
                    getDataExcel = [];
                    document.getElementById('labelFile').innerHTML = selectedFile.name
                    var fileReader = new FileReader();
                    fileReader.onload = function (event) {
                        var data = event.target.result;
                        var workbook = XLSX.read(data, {
                            type: "binary"
                        });
                        var pass = true;
                        workbook.SheetNames.forEach(function (y) {
                            var worksheet = workbook.Sheets[y];
                            var data1 = ['', '', '', '', ''];
                            for (z in worksheet) {
                                if (y.toUpperCase() == 'SHEET1') {
                                    switch (z) {
                                        case 'A1':
                                            if (worksheet[z].v.toUpperCase() != 'SEQNAME') {
                                                pass = false;
                                            }
                                            break;
                                        case 'B1':
                                            if (worksheet[z].v.toUpperCase() != 'PRODUCTIONORDERID') {
                                                pass = false;
                                            }
                                            break;
                                        case 'C1':
                                            if (worksheet[z].v.toUpperCase() != 'AS_PRODUCTIONORDERID') {
                                                pass = false;
                                            }
                                            break;
                                        case 'D1':
                                            if (worksheet[z].v.toUpperCase() != 'CALDATETIME') {
                                                pass = false;
                                            }
                                            break;
                                        case 'E1':
                                            if (worksheet[z].v.toUpperCase() != 'ESTIMATEDAYS') {
                                                pass = false;
                                            }
                                            break;
                                    }

                                    if (pass) {
                                        if (!_.contains(['!ref', '!merges', 'A1', 'B1', 'C1', 'D1', 'E1'], z)) {
                                            var n = z.substring(0, 1);
                                            switch (n) {
                                                case 'A': data1[0] = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                                case 'B': data1[1] = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                                case 'C': data1[2] = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                                case 'D': data1[3] = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                                case 'E': data1[4] = worksheet[z].v != '' ? worksheet[z].v : '';
                                                    getDataExcel[getDataExcel.length] = data1;
                                                    data1 = ['', '', '', '', ''];
                                                    break;
                                            }
                                        }
                                    } else {
                                        break;
                                    }
                                }
                            }
                        });
                        self.dataTable1();
                    };
                    fileReader.readAsBinaryString(selectedFile);
                }
            });

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < getDataExcel.length; i++) {
                    var col = [];
                    col[0] = getDataExcel[i][0];
                    col[1] = getDataExcel[i][1];
                    col[2] = getDataExcel[i][2];
                    col[3] = self.returnDataTable1(getDataExcel[i][3], i, 2);
                    col[4] = returnNumber(getDataExcel[i][4], 0);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
                if (getDataExcel.length != 0) {
                    document.getElementById('import').disabled = false
                }
                $scope.$apply();
            }

            this.clickSave = function () {
                document.getElementById("divLoading").style.display = "block";
                postData = [];
                if (table1.rows().data().length != 0) {
                    for (var i = 0; i < table1.rows().data().length; i++) {
                        var d = {
                            //'id': 0,
                            'seqName': table1.row(i).data()[0],
                            'productionOrderID': table1.row(i).data()[1],
                            'AS_productionOrderID': table1.row(i).data()[2],
                            'caldateTime': returnDate(table1.row(i).data()[3], 2),
                            'estimateDays': returnNumber(table1.row(i).data()[4], 2),

                            'seqActive': true,
                            //'reasonActiveChange': "",
                            'createBy': "3605",//jsonUserId;//_Layout
                            'createDate': returnDate(new Date(), 6),
                            //'changeBy': "3605",//jsonUserId;//_Layout
                            //'changeDate': returnDate(new Date(), 6),
                        }
                        postData[postData.length] = d;
                    }
                    self.postDataApi1();
                } else {
                    $('#modalNotData').modal('show');
                    document.getElementById("divLoading").style.display = "none";
                }
            }

            this.postDataApi1 = function () {
                var data = JSON.stringify(postData);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/ProductionCalSeqImport',
                    data: data,
                }).then(function successCallback(response) {
                    location.reload();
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
                })
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 2:
                        r = returnDate(((data - 25569) * 86400 * 1000), 0);
                        break;
                }
                return r;
            }

            document.getElementById("divLoading").style.display = "none";
        }]);