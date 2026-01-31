//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var edr = []; //ExcelDataRaw
            var ede = []; //ExcelDataEdit
            var pass = [false, false];

            this.dg = []; //DataGroup
            this.dataTable = [];
            this.ldg = 0; //LoopDataGroup
            this.dataToken = "";
            this.messageWarning = "";
            this.messageDanger = "";
            this.isChecking = false;

            document.getElementById('input3').innerHTML = "Get Data";



            this.numberApi = 0;

            this.messagePrimary = "";



            bsCustomFileInput.init();

            $('#input1').on('click', function () {
                if (this.value != "") {
                    this.value = "";
                    $(this).next('.custom-file-label').html('Choose file');
                    edr = [];
                }
            });

            document.getElementById('input1').addEventListener('change', function (e) {
                try {
                    var selectedFile = event.target.files[0];
                    var fileReader = new FileReader();
                    fileReader.onload = function (event) {
                        var data = event.target.result;
                        var workbook = XLSX.read(data, {
                            type: "binary"
                        });
                        workbook.SheetNames.forEach(function (y) {
                            try {
                                var worksheet = workbook.Sheets[y];
                                if (y.toUpperCase() == 'SHEET1') {
                                    var n = worksheet['!ref'].split(':');
                                    var maxNum = n[1].match(/\d+/g);
                                    for (var i = 1; i <= parseInt(maxNum); i++) {
                                        var worksheetA = worksheet['A' + i];
                                        if (worksheetA !== undefined) {
                                            var A = worksheetA === undefined ? "" : worksheetA.v;
                                            edr.push(A);
                                        }
                                    }
                                } else {
                                    $scope.$apply(function () {
                                        self.messageWarning = "ไม่พบ Sheet1 ในไฟล์ Excel";
                                        $('#modalWarning').modal('show');
                                    });
                                }
                            } catch (err) {
                                $scope.$apply(function () {
                                    self.messageWarning = "ข้อมูลในไฟล์ Excel มีปัญหา";
                                    $('#modalWarning').modal('show');
                                });
                            }
                        });
                    };
                    fileReader.readAsBinaryString(selectedFile);
                } catch (err) {
                    $scope.$apply(function () {
                        self.messageWarning = "ไฟล์ Excel มีปัญหา";
                        $('#modalWarning').modal('show');
                    });
                }
            });

            this.clickPostDataApi1 = function () {
                try {
                    ede = [];
                    self.dg = [];
                    self.ldg = 0;

                    if (edr.length != 0) {
                        document.getElementById('input1').disabled = true;
                        document.getElementById('input3').disabled = true;
                        document.getElementById('input3').innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> Loading';

                        for (var i = 0; i < edr.length; i++) {
                            var txt = edr[i].split("-");
                            var x = {
                                "saleOrder": txt[1],
                                "line": txt[2],
                            }
                            ede.push(x);
                        }

                        self.dg = _.uniq(_.pluck(ede, 'saleOrder'));

                        document.getElementById('input4').disabled = false;
                        pass[0] = true;
                        self.getDataApi1();
                    }
                }
                catch (ex) {
                    document.getElementById('input1').disabled = false;
                    document.getElementById('input3').disabled = false;
                    document.getElementById('input3').innerHTML = "Get Data";
                    self.messageWarning = "พบข้อมูลที่ไม่ถูกต้องใน Excel";
                    $('#modalWarning').modal('show');
                }
            }

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/GetDeleteSpecDemand?SaleID=' + self.dg[self.ldg],
                }).then(function successCallback(response) {
                    self.editDataApi(response.data);
                    self.ldg++;
                    if (self.ldg < self.dg.length) {
                        self.getDataApi1();
                    } else {
                        pass[0] = false;
                        document.getElementById('input3').disabled = false;
                        document.getElementById('input3').innerHTML = "Get Data";
                    }
                }, function (response) {
                    if (response.status == 400) {
                        self.messageWarning = "มีปัญหากับ API : GetDeleteSpecDemand";
                        $('#modalWarning').modal('show');
                    } else {
                        self.messageDanger = "มีปัญหากับเครื่อง Server API : GetDeleteSpecDemand";
                        $('#modalDanger').modal('show');
                    }
                    pass[0] = true;
                    document.getElementById('input3').disabled = false;
                    document.getElementById('input3').innerHTML = "Get Data";
                    console.log(response);
                });
            }

            this.editDataApi = function (n) {
                var x = _.where(ede, { saleOrder: self.dg[self.ldg] });
                if (n.length > 0) {
                    var data = {
                        "objectID": null,
                        "saleOrder": self.dg[self.ldg],
                        "line": null,
                        "message": null,
                    }
                    self.dataTable.push(data)
                    for (var i = 0; i < x.length; i++) {
                        var m = _.where(n, { id: x[i].line });
                        if (m.length > 0) {
                            data = {
                                "objectID": m[0].objectId,
                                "saleOrder": null,
                                "line": x[i].line,
                                "message": null,
                            }
                        } else {
                            data = {
                                "objectID": null,
                                "saleOrder": null,
                                "line": x[i].line,
                                "message": "ไม่พบข้อมูล Line นี้",
                            }
                        }
                        self.dataTable.push(data)
                    }
                } else {
                    var data = {
                        "objectID": null,
                        "saleOrder": self.dg[self.ldg],
                        "line": null,
                        "message": "ไม่พบข้อมูล Sale นี้",
                    }
                    self.dataTable.push(data)
                }
            }

            this.clickPutDataApi1 = function () {
                if (self.dataToken == "") {
                    self.messageWarning = "กรุณาระบุ Token";
                    $('#modalWarning').modal('show');
                    return;
                }

                document.getElementById("input2").disabled = true;
                document.getElementById("input4").disabled = true;
                document.getElementById("input5").disabled = false;
                pass[1] = true;

                self.checkDataTable();
            }

            this.checkDataTable = function () {
                //if (pass[0] && self.numberApi == self.dataTable.length) {
                //    setTimeout(self.checkDataTable, 120000);
                //} else if (pass[1]) {
                    if (self.numberApi < self.dataTable.length) {
                        var data = self.dataTable[self.numberApi];
                        if (data.objectID == null) {
                            self.numberApi++;
                            self.checkDataTable();
                        } else {
                            var x = {
                                "objectID": data.objectID,
                                "line": data.line,
                            }
                            self.putDataApi2(x);
                        }
                    } else {
                        self.messagePrimary = "จบการทำงานแล้ว";
                        $('#modalPrimary').modal('show');
                    }
                //    console.log("1");
                //    setTimeout(self.checkDataTable, 5000);
                //} else {
                //    document.getElementById("input2").disabled = false;
                //    document.getElementById("input4").disabled = false;
                //}
            }

            this.putDataApi2 = function (data) {
                var json = JSON.stringify(data);
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QuerySap/PutDeleteSalesOrderDetail?Csrf=' + self.dataToken,
                    data: json,
                }).then(function successCallback(response) {
                    self.dataTable[self.numberApi].message = response.data;
                    self.numberApi++;
                    self.checkDataTable();
                }, function (response) {
                    if (response.status == 400) {
                        self.messageDanger = "w5";
                        $('#modalWarning').modal('show');
                    } else {
                        self.messageDanger = "d1";
                        $('#modalDanger').modal('show');
                    }
                    console.log(response);
                });
            }

            this.clickStopApi1 = function () {
                pass[1] = false;
                document.getElementById("input5").disabled = true;
            }

        }
    ]);