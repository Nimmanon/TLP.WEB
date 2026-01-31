//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;

            document.getElementById('inputFile').addEventListener('change', function (e) {
                var selectedFile = event.target.files[0];
                table1.clear().draw();
                if (selectedFile !== undefined) {
                    getDataExcel = [];
                    document.getElementById('labelFile').innerHTML = selectedFile.name
                    var fileReader = new FileReader();
                    fileReader.onload = function (event) {
                        var data = event.target.result;
                        var workbook = XLSX.read(data, {
                            type: "binary"
                        });
                        pass = true;
                        workbook.SheetNames.forEach(function (y) {
                            var worksheet = workbook.Sheets[y];
                            var data1 = {
                                "productID": "",
                                "sortGroup": "",
                                "outputQuantity": "",
                            };
                            for (z in worksheet) {
                                switch (z) {
                                    case 'A1':
                                        if (worksheet[z].v.toUpperCase() != 'PRODUCTID') {
                                            pass = false;
                                        }
                                        break;
                                    case 'B1':
                                        if (worksheet[z].v.toUpperCase() != 'SORTGROUP') {
                                            pass = false;
                                        }
                                        break;
                                    case 'C1':
                                        if (worksheet[z].v.toUpperCase() != 'OUTPUTQUANTITY') {
                                            pass = false;
                                        }
                                        break;
                                }
                                if (pass) {
                                    if (!_.contains(['!ref', '!merges', 'A1', 'B1', 'C1'], z)) {
                                        var n = z.substring(0, 1);
                                        switch (n) {
                                            case 'A': data1.productID = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'B': data1.sortGroup = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'C': data1.outputQuantity = worksheet[z].v != '' ? worksheet[z].v : '';
                                                getDataExcel[getDataExcel.length] = data1;
                                                data1 = {
                                                    "productID": "",
                                                    "sortGroup": "",
                                                    "outputQuantity": "",
                                                };
                                                break;
                                        }
                                    }
                                } else {
                                    break;
                                }
                            }
                        });
                    };
                    fileReader.readAsBinaryString(selectedFile);
                }
            });

        }]);

