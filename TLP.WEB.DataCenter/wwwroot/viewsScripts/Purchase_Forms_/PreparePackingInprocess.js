// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input type="text" placeholder="Search" /></div>');
            });

            var table1 = $("#table1").DataTable({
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
                        "className": 'btn btn-primary float-left mr-2',
                        "title": 'Prepare Supply By Date',
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6]
                        }
                    }, {
                        'text': 'Refresh',
                        'className': 'btn btn-info float-left',
                        'action': function (e, dt, node, config) {
                            self.getDataTable1();
                        }
                    }, {
                        'text': 'Prepare Packing',
                        'className': 'btn btn-info float-right',
                        'action': function (e, dt, node, config) {
                            window.open('/Purchase_Forms_/DetachedPreparePacking', '_blank');
                        }
                    }
                ],
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'w-100 btnLeft'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>"
            });

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PreparePackingToShelfs/ScanTag_InProcess',
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    if (response.data != null && response.data.length != 0) {
                        for (var i = 0; i < response.data.length; i++) {
                            var col = [];
                            col[0] = response.data[i].createName;
                            col[1] = response.data[i].productionOrderID;
                            col[2] = response.data[i].inputProduct;
                            col[3] = response.data[i].inputProductName;
                            col[4] = response.data[i].toShelf;
                            col[5] = returnNumber(response.data[i].packingQty, 7);
                            col[6] = returnDate(response.data[i].startDateTime, 4);
                            dataTable1[i] = col;
                        }
                    }
                    table1.rows.add(dataTable1).draw();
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

            self.getDataTable1();

        }]);
