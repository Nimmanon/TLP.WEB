// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;

            this.dataTable0102 = [];

            var table3 = $("#table3").DataTable({
                'columnDefs': [
                    { 'targets': [9, 10, 11], 'visible': false, },
                    { "targets": [0], "width": "6%", },
                    { "targets": [1], "width": "8%", },
                    { "targets": [2], "width": "8%", },
                    { "targets": [3], "width": "20%", },
                    { "targets": [4], "width": "12%", },
                    { "targets": [5], "width": "14%", },
                    { "targets": [6], "width": "11%", },
                    { "targets": [7], "width": "11%", },
                    { "targets": [8], "width": "10%", },
                ],
                "autoWidth": false,
                "pageLength": 25,
                "ordering": false,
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

            this.clickGetDataTable1 = function () {
                if (document.getElementById('inputOrderID').value != '') {
                    self.getDataTable1();
                }
            }

            this.keyupOrderID = function (n) {
                if (n.keyCode == 13 && document.getElementById('inputOrderID').value != '') {
                    self.getDataTable1();
                }
            }

            this.getDataTable1 = function () {
                document.getElementById("divLoading").style.display = "block";
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrder_WorkingLog/GetWorkingLog/' + document.getElementById('inputOrderID').value,
                }).then(function successCallback(response) {
                    self.dataTable0102 = response.data.productionOrderHeaders[0]
                    self.dataTable0102.planedQty = returnNumber(self.dataTable0102.planedQty, 7);
                    self.dataTable0102.fullfillQty = returnNumber(self.dataTable0102.fullfillQty, 7);
                    self.dataTable0102.openQty = returnNumber(self.dataTable0102.openQty, 7);
                    self.dataTable0102.dumpDateTime = returnDate(self.dataTable0102.dumpDateTime, 4);
                    self.dataTable0102.earliestEnd = returnDate(self.dataTable0102.earliestEnd, 4);

                    table3.clear().draw();
                    var dataTable3 = [];
                    for (var i = 0; i < response.data.workingLog.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable3(response.data.workingLog[i], i, 0);
                        col[1] = response.data.workingLog[i].productionTaskID;
                        col[2] = response.data.workingLog[i].productionOrderID;
                        col[3] = response.data.workingLog[i].mainOutputProduct;
                        col[4] = response.data.workingLog[i].operationID;
                        col[5] = response.data.workingLog[i].confirmMainResourceID;
                        col[6] = returnNumber(response.data.workingLog[i].plannedQuantity, 7);
                        col[7] = returnNumber(response.data.workingLog[i].totalConfirmQty, 7);
                        col[8] = returnNumber(response.data.workingLog[i].remain, 7);
                        col[9] = JSON.stringify(response.data.workingLog[i].planLog_Finished);
                        col[10] = JSON.stringify(response.data.workingLog[i].planLog_InProcess);
                        col[11] = JSON.stringify(response.data.workingLog[i].workingLog);
                        dataTable3[i] = col;
                    }
                    table3.rows.add(dataTable3).draw();
                    document.getElementById('inputOrderID').value = '';
                    document.getElementById('inputOrderID').focus();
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

            this.returnDataTable3 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button class="btn o" id="t3btn' + index + '" style="padding: 0rem"><img id="t3img' + index + '" src="../../Images/details_open.png" /></button>';
                        break;
                }
                return r;
            }

            $('#table3 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table3.row($(this).parents('tr')).index();
                var data = table3.row(index).data();
                var tr = $(this).closest('tr');
                var row = table3.row(tr);
                if (document.getElementById("t3btn" + index).className == "btn o") {
                    document.getElementById("t3btn" + index).className = "btn c"
                    document.getElementById('t3img' + index).src = "../../Images/details_close.png"
                    row.child(formatTable3(data), ['bg-lightgrey']).show();
                } else {
                    document.getElementById("t3btn" + index).className = "btn o"
                    document.getElementById('t3img' + index).src = "../../Images/details_open.png"
                    row.child.hide();
                }
            });

            function formatTable3(d) {
                var d1 = JSON.parse(d[9]);
                var d2 = JSON.parse(d[10]);
                var d3 = JSON.parse(d[11]);
                var max = _.max([d1.length, d2.length]);

                var r = '<div class="row mt-3 mb-3 ml-1 mr-1" >' +
                    '<div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">' +
                    '<table class="table4 table table-bordered border-dark bg-whit mb-0">' +
                    '<thead>' +
                    '<tr class="bg-primary">' +
                    '<th>Name</th>' +
                    '<th>Logs</th>' +
                    '<th>Start Date Time</th>' +
                    '<th>End Date Time</th>' +
                    '<th>Total Time</th>' +
                    '<th>Reason</th>' +
                    '</tr>' +
                    '</thead>' +
                    '<tbody>';
                for (var i = 0; i < d3.length; i++) {
                    r += '<tr>' +
                        '<td>' + d3[i].employeeName + '</td>' +
                        '<td>' + d3[i].logs + '</td>' +
                        '<td>' + returnDate(d3[i].startDateTime, 4) + '</td>' +
                        '<td>' + returnDate(d3[i].endDateTime, 4) + '</td>' +
                        '<td>' + d3[i].totalTimeText + '</td>' +
                        '<td>' + d3[i].cancelReason + '</td>' +
                        '</tr>';
                }
                r += '</tbody>' +
                    '</table>' +
                    '</div>';
                if (max != 0) {
                    r += '<div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1">' +
                        '<table class="table5 table table-bordered border-dark bg-whit mb-0">' +
                        '<thead>' +
                        '<tr class="bg-success">' +
                        '<th>In Process</th>' +
                        '<th>Finished</th>' +
                        '</tr>' +
                        '</thead>' +
                        '<tbody>';
                    for (var i = 0; i < max; i++) {
                        r += '<tr>';
                        if (d2.length > i) {
                            r += '<td>' + d2[i].machineID + '</td>';
                        } else {
                            r += '<td></td>';
                        }
                        if (d1.length > i) {
                            r += '<td>' + d1[i].machineID + '</td>';
                        } else {
                            r += '<td></td>';
                        }
                        r += '</tr>';
                    }
                    r += '</tbody>' +
                        '</table>' +
                        '</div>';
                }
                r +=     '</div>';

                return r
            }

            document.getElementById("divLoading").style.display = "none";
        }]);
