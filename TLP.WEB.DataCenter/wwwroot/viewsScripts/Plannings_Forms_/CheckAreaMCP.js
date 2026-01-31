//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window', "$timeout",
        function ($http, $scope, $window, $timeout) {
            var self = this;
            var user = "";
            var dataStartArea = {};
            var dataEndArea = {};
            var dataCheckTag = {
                id: null,
                labelsubindex: null,
                deliverydate: null,
                idarea: null,
                user: null,
            };

            var login = document.getElementsByName("login");
            var fdate = document.getElementsByName("fdate");
            var inputtag = document.getElementsByName("inputtag");
            var inputarea = document.getElementsByName("inputarea");
            var btnwork = document.getElementsByName("btnwork");

            this.dataGetShowArea = [];
            this.modalCheckNull = {}

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([1,2,3,4,5,6,7,10,11,12,13,14,15,17,18], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" />');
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
                buttons: [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary mt-1 mb-1',
                        "title": 'Check Area MCP',
                        "exportOptions": {
                            "columns": [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]
                        }
                    },
                ],
                columns: [
                    {
                        data: null,
                        render: function (data, type, row) {
                            return null
                        },
                    },
                    { data: 'productionOrderIDMCP' },
                    { data: 'line' },
                    { data: 'shopName' },
                    { data: 'seq' },
                    { data: 'productID' },
                    { data: 'productName' },
                    { data: 'productDetail' },
                    { data: 'qty' },
                    { data: 'labelSubIndex' },
                    { data: 'po' },
                    { data: 'poItem' },
                    { data: 'doItem' },
                    {
                        data: 'deliveryDate',
                        render: function (data) {
                            return moment(data).format("DD/MM/YYYY");
                        }
                    },
                    { data: 'deliveryTimeText' },
                    { data: 'update_ByUser' },
                    {
                        data: 'update_ByDate',
                        render: function (data) {
                            return moment(data).format("DD/MM/YYYY HH:mm:ss");
                        }
                    },
                    { data: 'statusText' },
                    { data: 'area' },
                ],
                createdRow: function (row, data, index) {
                    if (data.status == "6") {
                        $(row).addClass('rowGreen');
                    }
                },
                ordering: false,
                orderCellsTop: true,
                pageLength: 25,
                autoWidth: false,
                dom: "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table2 = $("#table2").DataTable({
                columns: [
                    {
                        data: null,
                        render: function (data, row) {
                            return '<button class="btn btn-primary" style="padding:0px 5px">ทำต่อ</button>';
                        }
                    },
                    { data: 'name' },
                    { data: 'create_ByUser' },
                    { data: 'create_ByDate' },
                ],
                ordering: false,
                orderCellsTop: true,
                pageLength: 25,
                paging: true,
                autoWidth: false,
                dom: "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Get_PackingTagMCP_User?user=' + login[0].value
                }).then(function successCallback(response) {
                    for (var i = 0; i < login.length; i++) {
                        login[i].disabled = !login[i].disabled;
                    }

                    user = login[0].value

                    return self.getDataApi2();

                }).then(function () {

                    return self.getDataApi3();

                }).then(function () {

                    self.startFormArea();

                }).catch(function (response) {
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
                let [day, month, year] = document.getElementById("inputFDate").value.split("/");
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Get_CheckAreaMCP_ShowData?item=' + `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
                }).then(function successCallback(response) {
                    inputtag[0].focus();
                    self.dataTable1(response.data);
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

            this.getDataApi3 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Get_CheckAreaMCP_ShowAreaWork'
                }).then(function successCallback(response) {

                    self.dataGetShowArea = response.data;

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

            this.postDataApi1 = function () {
                var data = JSON.stringify(dataStartArea);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Post_CheckAreaMCP_NewArea'
                }).then(function successCallback(response) {
                    dataCheckTag.idarea = response.data
                    self.endFormArea();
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

            this.postDataApi2 = function () {
                var data = JSON.stringify(dataCheckTag);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Post_CheckAreaMCP_CheckAreaConfirm'
                }).then(function successCallback(response) {

                    switch (response.data.type) {
                        case 1:
                            new Audio("/mp3/1Passed.mp3").play();
                            self.dataTable1(response.data.listData);
                            inputtag[0].disabled = false;
                            inputtag[0].select();
                            break;
                        case 2:
                            new Audio("/mp3/2AlreadyInTheSystem.mp3").play();
                            inputtag[0].disabled = false;
                            $('#modalAgain').modal('show');
                            break;
                        case 3:
                            new Audio("/mp3/3ThisTagWasNotFound.mp3").play();
                            self.modalCheckNull = {
                                do: response.data.listData.doItem,
                                deliveryDate: returnDate(response.data.listData.deliveryDate, 0),
                                deliveryTime: response.data.listData.deliveryTimeText,
                            }
                            inputtag[0].disabled = false;
                            $('#modalCheckNull').modal('show');
                            break;
                    }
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
                    inputarea[0].disabled = false;
                    inputarea[0].value = "";
                });
            }

            this.postDataApi3 = function () {
                var data = JSON.stringify(dataEndArea);
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    data: data,
                    url: linkAPI() + '/apiTLP/PackingTagMCP/Post_CheckAreaMCP_EndArea'
                }).then(function successCallback(response) {
                    self.getDataApi3();

                }).then(function () {
                    self.startFormArea();
                    inputtag[0].value = "";
                    inputtag[0].disabled = true
                    document.getElementById("divLoading").style.display = "none";
                }).catch(function (response) {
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
                });
            }

            this.keyPressUser = function (event) {
                if (event.which === 13 && login[0].value != "") {
                    self.clickGetDataApi1();
                }
            };

            this.clickGetDataApi1 = function () {
                if (login[0].value != "") {
                    document.getElementById("divLoading").style.display = "block";
                    login[0].blur();
                    self.getDataApi1();
                }
            }

            this.keyPressArea = function (event) {
                if (event.which === 13 && inputarea[0].value != "") {
                    self.clickPostDataApi1();
                }
            };

            this.clickPostDataApi1 = function () {
                if (inputarea[0].value != "") {
                    document.getElementById("divLoading").style.display = "block";
                    inputarea[0].disabled = true;

                    dataStartArea = {
                        area: inputarea[0].value,
                        user: user
                    }

                    self.postDataApi1();
                }
            }

            this.clickUnfinishedWork = function () {
                $('#modalUnfinished').modal('show');
                self.dataTable2(self.dataGetShowArea);
            }

            this.keyPressTag = function (event) {
                //0|1|2|3|4|5|6_262687_1|7|8|9|
                if (event.which !== 13 || !event.target.value.trim()) return;

                const dateInput = document.getElementById("inputFDate")?.value || "";
                const inputVal = inputtag?.[0]?.value || "";

                const [day, month, year] = dateInput.split("/");
                const dataSplit1 = inputVal.split("|");

                const playError = () => {
                    new Audio("/mp3/IncorrectTagFormat.mp3").play();
                    inputtag[0].select();
                };

                const validLengths = [7, 10, 11];
                if (!validLengths.includes(dataSplit1.length)) {
                    return playError();
                }

                const dataSplit2 = dataSplit1[6].split("_");
                if (dataSplit2.length !== 3) {
                    return playError();
                }

                inputtag[0].disabled = true;

                dataCheckTag.id = dataSplit2[1];
                dataCheckTag.labelsubindex = dataSplit2[2];
                dataCheckTag.deliverydate = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
                dataCheckTag.user = user;

                this.postDataApi2();
            };

            this.clickPostDataApi3 = function () {
                document.getElementById("divLoading").style.display = "block";
                dataEndArea = {
                    id: dataCheckTag.idarea,
                    user: user
                }
                self.postDataApi3();
            }

            this.startFormArea = function () {
                fdate[0].disabled = false;
                inputarea[0].disabled = false;
                inputarea[0].select();
                btnwork[0].hidden = false;
                btnwork[1].hidden = false;
                btnwork[2].hidden = true;
                dataCheckTag = {
                    id: null,
                    labelsubindex: null,
                    deliverydate: null,
                    idarea: null,
                    user: null,
                };
            }

            this.endFormArea = function () {
                inputarea[0].disabled = true;
                btnwork[0].hidden = true;
                btnwork[1].hidden = true;
                btnwork[2].hidden = false;
                inputtag[0].disabled = false;
                inputtag[0].focus();
            }

            this.dataTable1 = function (data) {
                table1.clear();
                table1.rows.add(data);
                table1.draw();
            }

            this.dataTable2 = function (data) {
                table2.clear();
                table2.rows.add(data);
                table2.draw();
            }

            $('#inputFDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#inputFDate').on('change', '', function () {
                document.getElementById("divLoading").style.display = "block";
                inputtag[0].value = "";
                self.getDataApi2();
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();

                dataCheckTag.idarea = data.id;
                inputarea[0].value = data.name;

                self.endFormArea();

                $('#modalUnfinished').modal('hide');
            });

            document.getElementById("divLoading").style.display = "none";

        }]);

