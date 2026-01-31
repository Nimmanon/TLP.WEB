//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var dataExcel = [];

            this.dataTable = [];

            bsCustomFileInput.init();

            $('#input2').on('click', function () {
                if (this.value != "") {
                    this.value = "";
                    dataExcel = [];
                    $(this).next('.custom-file-label').html('Choose file');
                }
            });

            document.getElementById('input2').addEventListener('change', function (e) {
                try {
                    dataExcel = [];
                    var pass = true;
                    //-----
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
                                    if (worksheet['A1'].v.toUpperCase() != 'IDENTIFIEDSTOCKID') {
                                        pass = false;
                                    }
                                    if (worksheet['B1'].v.toUpperCase() != 'PRODUCTID') {
                                        pass = false;
                                    }
                                    if (worksheet['C1'].v.toUpperCase() != 'DATASTART') {
                                        pass = false;
                                    }
                                    if (pass) {
                                        for (var i = 2; i <= parseInt(maxNum); i++) {
                                            var worksheetA = worksheet['A' + i];
                                            var worksheetB = worksheet['B' + i];
                                            var worksheetC = worksheet['C' + i];
                                            if (worksheetA !== undefined || worksheetB !== undefined || worksheetC !== undefined) {
                                                var A = worksheetA === undefined ? "" : worksheetA.v;
                                                var B = worksheetB === undefined ? "" : worksheetB.v;
                                                var C = worksheetC === undefined ? "" : worksheetC.v;
                                                dataExcel.push({
                                                    "identifiedStockID": A,
                                                    "productID": B,
                                                    "dataStart": C,
                                                    "dataEnd": "",
                                                });
                                            }
                                        }
                                    } else {
                                        $('#modalInputExcelError').modal('show');
                                    }
                                } else {
                                    $('#modalInputExcelError').modal('show');
                                }
                            } catch (err) {
                                $('#modalInputExcelError').modal('show');
                            }
                        });
                    };
                    fileReader.readAsBinaryString(selectedFile);
                } catch (err) {
                    $('#modalInputExcelError').modal('show');
                }
            });

            this.clickPostDataApi1 = function () {
                self.dataTable = [];

                for (var i = 0; i < dataExcel.length; i++) {
                    self.dataTable.push({
                        "identifiedStockID": dataExcel[i].identifiedStockID,
                        "productID": dataExcel[i].productID,
                        "dataStart": dataExcel[i].identifiedStockID,
                        "dataEnd": "",
                    })
                }
            }

            this.clickPostDataApi1 = function (data, type) {
                var r;
                switch (type) {
                    case 1:
                        var d = data.split("/");
                        r = d[2] + "-" + d[1] + "-" + d[0] +"T00:00:00.1234567Z"
                        break;
                    case 2: break;
                        var d = data.split("/");
                        var n = d[2] + "-" + d[1] + "-" + d[0] + "T00:00:00.1234567Z"
                        r = new Date(n)
                        r.setFullYear(r.getFullYear() + 2).toISOString();
                    default:
                }
                return r;
            }

        }]);