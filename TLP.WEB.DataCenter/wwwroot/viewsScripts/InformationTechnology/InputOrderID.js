//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {

            var self = this;
            var excelData1 = [];
            var getDataTable1 = [];
            var indexLoop = 0;

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([2], i);
                if (r) {
                    switch (i) {
                        default:
                            $(this).html('<input class="search" type="text" placeholder="Search"  style="max-width:150px" />');
                    }

                    $('input.search', this).on('keyup change clear', function () {
                        if (table1.column(i).search() !== this.value) {
                            table1
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
            });

            var table1 = $("#table1").DataTable({
                'columnDefs': [
                    { 'targets': [3], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 table-responsive p-0'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            bsCustomFileInput.init();

            $('#input2').on('click', function () {
                if (this.value != "") {
                    this.value = "";
                    $(this).next('.custom-file-label').html('Choose file');
                }
            });

            document.getElementById('input2').addEventListener('change', function (e) {
                try {
                    excelData1 = [];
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
                                    if (pass) {
                                        for (var i = 1; i <= parseInt(maxNum); i++) {
                                            var worksheetA = worksheet['A' + i];
                                            if (worksheetA !== undefined) {
                                                var A = worksheetA === undefined ? "" : worksheetA.v;
                                                excelData1[excelData1.length] = A;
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
                var radio = document.getElementsByName('radio1')
                var input1 = document.getElementsByName('input1')
                var input2 = document.getElementsByName('input2');
                var input3 = document.getElementsByName('input3');


                if (radio[0].checked && input1[0].value != "") {
                    excelData1 = [];
                    excelData1 = input1[0].value.split(' ');
                }

                if (excelData1.length != 0) {
                    self.loopData1();
                    radio[0].disabled = true;
                    radio[1].disabled = true;
                    input1[0].disabled = true;
                    input2[0].disabled = true;
                    input3[0].disabled = true;
                    input3[1].disabled = true;
                    setTimeout(function () {
                        $scope.$apply();
                    }, 100);
                }
            }

            this.loopData1 = function () {
                var input3 = document.getElementsByName('input3');
                var index1 = 0;
                var index2 = 0;
                getDataTable1 = [];
                indexLoop = 0;
                var dataPost = [];
                for (var i = 0; i < excelData1.length; i++) {
                    if (index2 == parseInt(input3[0].value) || i == (excelData1.length - 1)) {
                        dataPost += "CID_CONTENT eq '" + excelData1[i] + "' ";
                        var data1 = [];
                        data1[0] = i == (excelData1.length - 1) ? returnNumber((index1 * parseInt(input3[0].value) + 1), 0) + " - " + returnNumber(excelData1.length, 0) : returnNumber((index1 * parseInt(input3[0].value) + 1), 0) + " - " + returnNumber(i, 0)
                        data1[1] = dataPost
                        getDataTable1[index1] = data1;
                        index1++;
                        index2 = 0;
                        dataPost = "";
                    } else {
                        dataPost += "CID_CONTENT eq '" + excelData1[i] + "' or ";
                    }
                    index2++;
                }
                self.dataTable1();
                self.postDataApi1();
            }

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < getDataTable1.length; i++) {
                    var col = [];
                    col[0] = '<button type="button" class="btn btn-success px-1 py-0">Copy</button>';
                    col[1] = getDataTable1[i][0];
                    col[2] = 'รอ';//รอ,กำลังโหลด,เสร็จ,พบปัญหา
                    col[3] = getDataTable1[i][1];
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.postDataApi1 = function () {
                var data1 = table1.row(indexLoop).data();
                data1[2] = "กำลังโหลด"
                $('#table1').dataTable().fnUpdate(data1, indexLoop, undefined, false);

                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/DUMPDATA_SAP/Update_ProductionOrder_Filter?Filter=' + data1[3],
                }).then(function successCallback(response) {
                    var data2 = table1.row(indexLoop).data();
                    data2[2] = "เสร็จ"
                    $('#table1').dataTable().fnUpdate(data2, indexLoop, undefined, false);
                    indexLoop++;
                    if (indexLoop < table1.data().length) {
                        setTimeout(function () {
                            $scope.$apply();
                        }, 100);
                        self.postDataApi1();
                    } else {
                        self.data3 = "";
                        $('#modalPass').modal('show');
                        setTimeout(function () {
                            $scope.$apply();
                        }, 100);
                    }
                }, function (response) {
                    var data3 = table1.row(indexLoop).data();
                    data3[2] = "พบปัญหา"
                    $('#table1').dataTable().fnUpdate(data3, indexLoop, undefined, false);
                    indexLoop++;
                    if (indexLoop < table1.data().length) {
                        setTimeout(function () {
                            $scope.$apply();
                        }, 100);
                        self.postDataApi1();
                    } else {
                        self.data3 = "";
                        $('#modalPass').modal('show');
                        setTimeout(function () {
                            $scope.$apply();
                        }, 100);
                    }
                });
            }

            $("input[name=input1]").on('keypress', function (e) {
                if (e.keyCode == 13 && this.value != "") {
                    self.clickPostDataApi1();
                }
            });

            $("input[name=radio1]").on('change', function () {
                var radio = document.getElementsByName('radio1')
                var input1 = document.getElementsByName('input1')
                input1[0].value = "";
                var input2 = document.getElementsByName('input2')
                $("#input2").value = "";
                $("#input2").next('.custom-file-label').html('Choose file');
                var input3 = document.getElementsByName('input3')
                if (radio[0].checked) {
                    input1[0].disabled = false;
                    input2[0].disabled = true;
                    input1[0].focus();
                } else if (radio[1].checked) {
                    input1[0].disabled = true;
                    input2[0].disabled = false;
                }
                input3[0].disabled = false;
                input3[1].disabled = false;
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data1 = table1.row(index).data();
                var textArea = document.createElement("textarea");
                textArea.value = data1[3];
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand("Copy");
                document.body.removeChild(textArea);
            });

            document.getElementById("divLoading").style.display = "none";


        }]);