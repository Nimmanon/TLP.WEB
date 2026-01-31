
// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var dataSheet = [];
            var passImport = true;

            var table1 = $("#table1").DataTable({
                "pageLength": 25,
                "autoWidth": false,
                "createdRow": function (row, data, index) {
                    if (data[0] == "" || data[0] == null) {
                        $('td', row).eq(0).css("background-color", "#fdc2c2");
                        passImport = false;
                    }
                    if (data[1] == "" || data[1] == null) {
                        $('td', row).eq(1).css("background-color", "#fdc2c2");
                        passImport = false;
                    }
                    if (data[2] == "" || data[2] == null) {
                        $('td', row).eq(2).css("background-color", "#fdc2c2");
                        passImport = false;
                    }
                    if (data[3] == "" || data[3] == null) {
                        $('td', row).eq(3).css("background-color", "#fdc2c2");
                        passImport = false;
                    }
                    if (data[4] == "" || data[4] == null) {
                        $('td', row).eq(4).css("background-color", "#fdc2c2");
                        passImport = false;
                    }
                    if (data[5] == "" || data[5] == null) {
                        $('td', row).eq(5).css("background-color", "#fdc2c2");
                        passImport = false;
                    }
                    if (data[6] == "" || data[6] == null) {
                        $('td', row).eq(6).css("background-color", "#fdc2c2");
                        passImport = false;
                    }
                    if (data[7] == "" || data[7] == null) {
                        $('td', row).eq(7).css("background-color", "#fdc2c2");
                        passImport = false;
                    }
                    if (data[8] == "" || data[8] == null) {
                        $('td', row).eq(8).css("background-color", "#fdc2c2");
                        passImport = false;
                    }
                    if (data[9] == "" || data[9] == null) {
                        $('td', row).eq(9).css("background-color", "#fdc2c2");
                        passImport = false;
                    }
                },
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            var input = document.getElementById('inputFile');
            input.addEventListener('change', function (e) {
                dataSheet = [];
                table1.clear().draw();
                var selectedFile = event.target.files[0];
                document.getElementById('labelFile').innerHTML = selectedFile.name
                var fileReader = new FileReader();
                fileReader.onload = function (event) {
                    var data = event.target.result;

                    var workbook = XLSX.read(data, {
                        type: "binary"
                    });
                    workbook.SheetNames.forEach(sheet => {
                        let rowObject = XLSX.utils.sheet_to_row_object_array(
                            workbook.Sheets[sheet]
                        );
                        let jsonObject = JSON.stringify(rowObject, null, '\t');
                        dataSheet[dataSheet.length] = JSON.parse(jsonObject);
                    });
                };
                fileReader.readAsBinaryString(selectedFile);
                document.getElementById('ve').classList.remove("btn-default");
                document.getElementById('ve').classList.remove("disabled");
                document.getElementById('ve').classList.add("btn-primary");
            });

            this.clickViewExcel = function () {
                if (dataSheet.length != 0) {
                    document.getElementById("divLoading").style.display = "block";
                    for (var i = 0; i < dataSheet[0].length; i++) {
                        Object.assign(dataSheet[0][i], { CREATE_USER: "3506" });
                    }
                    var data = JSON.stringify(dataSheet[0]);
                    $http({
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json',
                            'x-csrf-token': 'fetch'
                        },
                        data: data,
                        url: linkAPI() + '/apiTLP/ImportDeliveryPlan/Check',
                    }).then(function successCallback(response) {
                        table1.clear().draw();
                        var dataTable1 = [];
                        if (response.data.length != 0) {
                            for (var i = 0; i < response.data.length; i++) {
                                var col = [];
                                col[0] = response.data[i].cust;
                                col[1] = response.data[i].chK_SHOTNAME;
                                col[2] = returnDate(response.data[i].dlvdate, 0);
                                col[3] = response.data[i].period;
                                col[4] = response.data[i].line;
                                col[5] = response.data[i].seq;
                                col[6] = response.data[i].po;
                                col[7] = response.data[i].itemid;
                                col[8] = response.data[i].chK_ITEMID;
                                col[9] = response.data[i].request;
                                col[10] = response.data[i].remark;
                                dataTable1[i] = col;
                            }
                        }
                        table1.rows.add(dataTable1).draw();
                        if (passImport == true) {
                            document.getElementById('ip').classList.remove("btn-default");
                            document.getElementById('ip').classList.remove("disabled");
                            document.getElementById('ip').classList.add("btn-primary");
                        }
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
            }

            this.clickImport = function () {
                if (dataSheet.length != 0) {
                    if (passImport == true) {
                        document.getElementById("divLoading").style.display = "block";
                        $http({
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'Accept': 'application/json',
                                'x-csrf-token': 'fetch'
                            },
                            data: dataSheet[0],
                            url: linkAPI() + '/apiTLP/ImportDeliveryPlan/Import',
                        }).then(function successCallback(response) {
                            dataSheet = [];
                            table1.clear().draw();
                            document.getElementById('ip').classList.remove("btn-primary");
                            document.getElementById('ip').classList.add("disabled");
                            document.getElementById('ip').classList.add("btn-default");
                            document.getElementById('ve').classList.remove("btn-primary");
                            document.getElementById('ve').classList.add("disabled");
                            document.getElementById('ve').classList.add("btn-default");
                            $('#modalSaveOK').modal('show');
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
                }
            }

            document.getElementById("divLoading").style.display = "none";
        }]);