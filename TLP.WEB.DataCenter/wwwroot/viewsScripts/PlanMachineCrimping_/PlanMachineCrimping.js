//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            Highcharts.setOptions({
                lang: {
                    thousandsSep: ','
                },
            });

            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var dataApi1 = [];
            var dataApi2 = [];
            var dataApi3 = [];
            var dataApi4 = [];
            var dataDrop = ['', ''];
            var sendData1 = ['', '']; //id,name
            var sendData2 = ['', false, false]; //id(Detail),up,down
            var sendData3 = {};
            var sendData4 = {};
            var myTimeLoopRemark;
            var myTimeLoopPage;
            var timeToastr;
            var numberToastr = 0;
            var dateTable3 = null;

            $('#table1 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: fit-content;" />');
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

            $('#table2 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([0, 1, 2, 3, 4, 6], i);
                if (r) {
                    $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: fit-content;" />');
                    $('input.search', this).on('keyup change clear', function () {
                        if (table2.column(i).search() !== this.value) {
                            table2
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
            });

            $('#table3 thead tr:nth-of-type(2) th').each(function (i) {
                var r = _.contains([1, 2, 3, 5, 7, 9], i);
                if (r) {
                    switch (i) {
                        case 1: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: 60px;" />'); break;
                        case 2: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: 70px;" />'); break;
                        case 5: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: 50px;" />'); break;
                        case 7: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: 110px;" />'); break;
                        case 9: $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: 100px;" />'); break;
                        default:
                            $(this).html('<input class="search" type="text" placeholder="Search" style="max-width: 150px;" />');
                    }

                    $('input.search', this).on('keyup change clear', function () {
                        if (table3.column(i).search() !== this.value) {
                            table3
                                .column(i)
                                .search(this.value)
                                .draw();
                        }
                    });
                }
            });

            var table1 = $("#table1").DataTable({
                "columnDefs": [
                    { 'targets': [5], "visible": false },
                ],
                "createdRow": function (row, data, dataIndex, cells) {
                    $(row).attr('draggable', 'true');
                },
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": -1,
                "scrollY": 'calc(100vh - 450px)',
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 p-0'tr>>",
            });

            var table2 = $("#table2").DataTable({
                "columnDefs": [
                    { 'targets': [9], "visible": false },
                ],
                "buttons": [
                    {
                        "extend": 'excel',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "title": 'Search Data',
                        "exportOptions": {
                            "columns": [0, 1, 2, 3, 4, 5, 6, 7]
                        }
                    }],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table3 = $("#table3").DataTable({
                "buttons": [
                    {
                        'text': '<i class="fa-solid fa-chevron-left"></i>',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.clickLeftTable3();
                        }
                    }, {
                        'text': 'Excel',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.getFileExcel1();
                        }
                    }, {
                        'text': 'Print All',
                        'className': 'btn btn-primary mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.clickPrintAll();
                        }
                    }, {
                        'text': '<i class="fa-solid fa-chevron-right"></i>',
                        'className': 'btn btn-primary mt-1 mb-1 ml-1 float-right',
                        'action': function (e, dt, node, config) {
                            self.clickRightTable3();
                        }
                    }, {
                        'text': 'Print',
                        'className': 'btn btn-primary mt-1 mb-1 ml-1 float-right disabled',
                        'attr': {
                            'id': 'printNumber'
                        },
                        'action': function (e, dt, node, config) {
                            self.clickPrintNumber();
                        }
                    },

                ],
                "createdRow": function (row, data, index) {
                    var _data = JSON.parse(data[14])
                    if (_data.provoke) {
                        $(row).css("background-color", "#ffff9c");
                    }
                    if (_data.urgent) {
                        $(row).css("background-color", "#ffc6c6");
                    }
                },
                "columnDefs": [
                    { 'targets': [10, 14], "visible": false },
                ],
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": 10,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B<'textbtnred'>><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            var table4 = $("#table4").DataTable({
                "orderCellsTop": true,
                "ordering": false,
                "autoWidth": false,
                "pageLength": -1,
                "scrollY": 108,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>",
            });

            $('<div class="input-group"><div class= "input-group-prepend"><span class="input-group-text">จาก</span></div>' +
                '<input type="text" class="form-control mr-2" style="width:100px" id="printF" onkeypress="return event.charCode >= 48 && event.charCode <= 57"><div class="input-group-prepend"><span class="input-group-text">ถึง</span>' +
                '</div><input type="text" class="form-control mr-2" style="width:100px" id="printT" onkeypress="return event.charCode >= 48 && event.charCode <= 57"></div>').appendTo(".textbtnred");

            this.dataShow1 = returnDate(new Date(), 4);
            this.dataShow2 = [];
            this.dataShow3 = "";
            this.swapTd = true;
            this.dataShow4 = [];
            this.selectNumber = [];

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PlanCrimping_ActionManagement/GetMachineSlotEmpty/' + $("#selectData1").val(),
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
                    self.getSelect2Data1();
                    self.getDataApi2();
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
                });
            }

            this.getSelect2Data1 = function () {
                $("#select2Data1").empty();
                var option1 = $('#select2Data1').select2({ 'width': 'calc(100% - 81.86px)' });
                var option2 = $('#select2Data2').select2({ 'width': 'calc(100% - 159.45px)' });
                var data1 = [];
                for (var i = 0; i < dataApi1.length; i++) {
                    if (i == 0) {
                        data1[data1.length] = {
                            'val': dataApi1[i].machine,
                            'text': dataApi1[i].machineName + ' (' + dataApi1[i].slotEmpty + ')',
                        }
                    } else {
                        data1[data1.length] = {
                            'val': dataApi1[i].machine,
                            'text': dataApi1[i].machine + ' : ' + dataApi1[i].machineName + ' (' + dataApi1[i].slotEmpty + ')',
                        }
                    }
                }
                var i = 0;
                $.each(data1, function () {
                    option1.append($("<option />").val(data1[i].val).text(data1[i].text));
                    option2.append($("<option />").val(data1[i].val).text(data1[i].text));
                    i++;
                });
            }

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PlanCrimping_ActionManagement/GetManagementPlan/' + $("#selectData1").val(),
                }).then(function successCallback(response) {
                    dataApi2 = [];
                    dataApi2 = response.data;
                    self.editGetDataApi1();
                    clearTimeout(myTimeLoopPage);
                    self.putDataApi5();
                    myTimeLoopPage = setTimeout(function () {
                        self.getDataApi2();
                    }, (60 * 1000));
                    self.dataShow1 = new Date().toLocaleString('pt-BR');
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
                });
            }

            this.putDataApi5 = function () {
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PlanCrimping_ActionManagement/GetManagementPlan_AleartMessage/true',
                }).then(function successCallback(response) {
                    dataApi4 = [];
                    dataApi4 = response.data;
                    self.loopShowToastr();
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

            this.loopShowToastr = function () {
                if (numberToastr >= dataApi4.length) {
                    numberToastr = 0
                    clearTimeout(timeToastr);
                } else {
                    var d = dataApi4[numberToastr]
                    if (d.planStatus == 3) {
                        toastr.warning(
                            '<div>Order ID : ' + d.productionOrderID + '</div>' +
                            '<div>Task ID : ' + d.taskID + '</div>' +
                            '<div>Machine ID : ' + d.productionOrderID + '</div>' +
                            '<div>Product Name : ' + d.productionOrderID + '</div>');
                    } else if (d.planStatus == 4) {
                        toastr.success(
                            '<div>Order ID : ' + d.productionOrderID + '</div>' +
                            '<div>Task ID : ' + d.taskID + '</div>' +
                            '<div>Machine ID : ' + d.productionOrderID + '</div>' +
                            '<div>Product Name : ' + d.productionOrderID + '</div>');
                    }
                    numberToastr++;
                    clearTimeout(timeToastr);
                    timeToastr = setTimeout(function () { $scope.$apply(self.loopShowToastr()); }, 3000);
                }
            }

            this.editGetDataApi1 = function () {
                self.dataShow2 = [];
                for (var i = 1; i < dataApi2.length; i++) {
                    self.dataShow2[self.dataShow2.length] = {
                        "id": dataApi2[i].machine.id,
                        "macName": dataApi2[i].machine.macName,
                        "errorStatus": dataApi2[i].machine.errorStatus,
                        "sum": 0,
                        "planDetail": [],
                    }
                    var sum = 0;
                    for (var l = 0; l < dataApi2[i].planDetail.length; l++) {
                        self.dataShow2[self.dataShow2.length - 1].planDetail[l] = {
                            "actualOn": dataApi2[i].planDetail[l].actualOn,
                            "aleartMessage": dataApi2[i].planDetail[l].aleartMessage,
                            "createDate": dataApi2[i].planDetail[l].createDate,
                            "cust": dataApi2[i].planDetail[l].cust,
                            "dueDate": returnDate(dataApi2[i].planDetail[l].dueDate, 0),
                            "finishedAuto": dataApi2[i].planDetail[l].finishedAuto,
                            "finishedDate": dataApi2[i].planDetail[l].finishedDate,
                            "id": dataApi2[i].planDetail[l].id,
                            "machineID": dataApi2[i].planDetail[l].machineID,
                            "operationID": dataApi2[i].planDetail[l].operationID,
                            "planStatus": dataApi2[i].planDetail[l].planStatus,
                            "planTime_Minute": dataApi2[i].planDetail[l].planTime_Minute,
                            "planTime_Second": dataApi2[i].planDetail[l].planTime_Second,
                            "planTime_SumIndex": dataApi2[i].planDetail[l].planTime_SumIndex,
                            "planed": returnNumber(dataApi2[i].planDetail[l].planed, 0),
                            "printPlanDetail": dataApi2[i].planDetail[l].printPlanDetail,
                            "priorityIndex": dataApi2[i].planDetail[l].priorityIndex,
                            "productName": dataApi2[i].planDetail[l].productName,
                            "productionOrderID": dataApi2[i].planDetail[l].productionOrderID,
                            "provoke": dataApi2[i].planDetail[l].provoke,
                            "provokeRemark": dataApi2[i].planDetail[l].provokeRemark,//
                            "remark": dataApi2[i].planDetail[l].remark,//
                            "requestPlanEND": dataApi2[i].planDetail[l].requestPlanEND,
                            "taskID": dataApi2[i].planDetail[l].taskID,
                            "urgent": dataApi2[i].planDetail[l].urgent,
                        }
                        sum = sum + dataApi2[i].planDetail[l].planed;
                    }
                    self.dataShow2[self.dataShow2.length - 1].sum = returnNumber(sum, 0)
                }

                self.dataTable1();
                self.dataTable3();
                //clearTimeout(myTimeLoopRemark);
                //self.timeLoopRemark();
            }

            this.clickGetDataHighcharts1 = function () {
                sendData3 = {
                    'text': [],
                    'column': []
                }

                sendData4 = {
                    'text': [],
                    'column': []
                }

                if (dataApi2[0].machine.macType == "Auto") {

                    var ss = 0;
                    var sm = 0;

                    for (var i = 1; i < dataApi2.length; i++) {
                        if (dataApi2[i].planDetail.length != 0) {
                            sm += dataApi2[i].sumPlanMachineTime;
                            ss += _.reduce(_.pluck(dataApi2[i].planDetail, 'planTime_Second'), function (memo, num) { return memo + num; }, 0);
                        }
                    }

                    sendData3.text.push("รวม")
                    sendData3.column.push({
                        'y': returnNumber(returnNumber(sm, 1), 3),
                        'label': self.convertSeconds(ss),
                    })

                    var obj1 = _.filter(dataApi2, item => [
                        "CN-0015",
                        "CN-0019",
                        "CN-0022",
                        "CN-0023",
                        "CN-0025",
                        "CN-0026",
                        "CN-0032",
                        "CN-0034",
                        "CN-0038",
                        "CN-0039",
                        "CN-0042",
                        "CN-0043",
                        "CN-0044",
                        "CN-0045"
                    ].includes(item.machine.id));
                    for (var i = 0; i < obj1.length; i++) {
                        sendData4.text.push(obj1[i].machine.id)
                        sendData4.column.push({
                            'y': returnNumber(returnNumber(obj1[i].sumPlanMachineTime, 1), 3),
                            'label': obj1[i].sumPlanMachineTimeFormatString,
                            'color': '#3357FF'
                        })
                    }
                    var obj2 = _.filter(dataApi2, item => [
                        "CN-0008",
                        "CN-0014",
                        "CN-0035"
                    ].includes(item.machine.id));
                    for (var i = 0; i < obj2.length; i++) {
                        sendData4.text.push(obj2[i].machine.id)
                        sendData4.column.push({
                            'y': returnNumber(returnNumber(obj2[i].sumPlanMachineTime, 1), 3),
                            'label': obj2[i].sumPlanMachineTimeFormatString,
                            'color': '#33FF57'
                        })
                    }
                    var obj6 = _.filter(dataApi2, item => [
                        "CN-0037",
                    ].includes(item.machine.id));
                    for (var i = 0; i < obj6.length; i++) {
                        sendData4.text.push(obj6[i].machine.id)
                        sendData4.column.push({
                            'y': returnNumber(returnNumber(obj6[i].sumPlanMachineTime, 1), 3),
                            'label': obj6[i].sumPlanMachineTimeFormatString,
                            'color': '#bdbdbd'
                        })
                    }
                    var obj3 = _.filter(dataApi2, item => [
                        "CN-0011",
                        "CN-0012",
                        "CN-0017",
                        "CN-0018",
                        "CN-0021",
                        "CN-0024",
                        "CN-0040",
                        "CN-0041",
                    ].includes(item.machine.id));
                    for (var i = 0; i < obj3.length; i++) {
                        sendData4.text.push(obj3[i].machine.id)
                        sendData4.column.push({
                            'y': returnNumber(returnNumber(obj3[i].sumPlanMachineTime, 1), 3),
                            'label': obj3[i].sumPlanMachineTimeFormatString,
                            'color': '#FF0000'
                        })
                    }
                    var obj4 = _.filter(dataApi2, item => [
                        "CN-0004",
                        "CN-0007",
                        "CN-0027",
                        "CN-0028",
                        "CN-0029",
                        "CN-0031"
                    ].includes(item.machine.id));
                    for (var i = 0; i < obj4.length; i++) {
                        sendData4.text.push(obj4[i].machine.id)
                        sendData4.column.push({
                            'y': returnNumber(returnNumber(obj4[i].sumPlanMachineTime, 1), 3),
                            'label': obj4[i].sumPlanMachineTimeFormatString,
                            'color': '#FFA500'
                        })
                    }
                    var obj5 = _.filter(dataApi2, item => [
                        "CN-0005",
                        "CN-0009",
                        "CN-0010",
                        "CN-0016",
                        "CN-0020",
                        "CN-0030",
                        "CN-0033",
                        "CN-0036"
                    ].includes(item.machine.id));
                    for (var i = 0; i < obj5.length; i++) {
                        sendData4.text.push(obj5[i].machine.id)
                        sendData4.column.push({
                            'y': returnNumber(returnNumber(obj5[i].sumPlanMachineTime, 1), 3),
                            'label': obj5[i].sumPlanMachineTimeFormatString,
                            'color': '#800080'
                        })
                    }
                } else if (dataApi2[0].machine.macType == "Cutting") {
                    for (var i = 0; i < dataApi2.length; i++) {
                        if (i == 0) {
                            sendData3.text[i] = dataApi2[i].machine.id;
                            sendData3.column[i] = {
                                'y': returnNumber(returnNumber(dataApi2[i].sumPlanMachineTime, 1), 3),
                                'label': dataApi2[i].sumPlanMachineTimeFormatString,
                            }
                        } else {
                            sendData4.text[i - 1] = dataApi2[i].machine.id;
                            sendData4.column[i - 1] = {
                                'y': returnNumber(returnNumber(dataApi2[i].sumPlanMachineTime, 1), 3),
                                'label': dataApi2[i].sumPlanMachineTimeFormatString,
                            }
                        }
                    }
                }

                $('#modalHighcharts').modal('show');
                self.highcharts1();
                self.highcharts2();
            }

            this.convertSeconds = function (seconds) {
                const days = Math.floor(seconds / (24 * 3600));
                seconds %= (24 * 3600);

                const hours = Math.floor(seconds / 3600);
                seconds %= 3600;

                const minutes = Math.floor(seconds / 60);
                const remainingSeconds = seconds % 60;

                // ผลลัพธ์ในรูปแบบ dd:hh:mm:ss
                return `${days}d:${hours.toString().padStart(2, '0')}h:${minutes.toString().padStart(2, '0')}m:${remainingSeconds.toString().padStart(2, '0')}s`;
            }

            this.highcharts1 = function () {
                Highcharts.chart('container1', {
                    chart: {
                        width: 240
                    },
                    title: {
                        text: null
                    },
                    subtitle: {
                        text: null
                    },
                    credits: {
                        enabled: false
                    },
                    exporting: {
                        enabled: false
                    },
                    tooltip: {
                        enabled: true,
                        formatter: function () {
                            return this.label;
                        }
                    },
                    xAxis: {
                        categories: sendData3.text,
                        scrollbar: {
                            enabled: true
                        }
                    },
                    yAxis: {
                        title: {
                            text: 'Hour'
                        },
                    },
                    plotOptions: {
                        series: {
                            dataLabels: {
                                enabled: true,
                                formatter: function () {
                                    return this.y === 0 ? '0' : null;
                                }
                            }
                        }
                    },
                    series: [{
                        type: 'column',
                        colorByPoint: true,
                        data: sendData3.column,
                        showInLegend: false,
                    }]
                });
            }

            this.highcharts2 = function () {
                Highcharts.chart('container2', {
                    title: {
                        text: null
                    },
                    subtitle: {
                        text: null
                    },
                    credits: {
                        enabled: false
                    },
                    exporting: {
                        enabled: false
                    },
                    tooltip: {
                        enabled: true,
                        formatter: function () {
                            return this.label;
                        }
                    },
                    xAxis: {
                        categories: sendData4.text,
                        scrollbar: {
                            enabled: true
                        }
                    },
                    yAxis: {
                        title: {
                            text: 'Hour'
                        },
                    },
                    plotOptions: {
                        series: {
                            dataLabels: {
                                enabled: true,
                                formatter: function () {
                                    return this.y === 0 ? '0' : null;
                                }
                            }
                        }
                    },
                    series: [{
                        type: 'column',
                        data: sendData4.column,
                        showInLegend: false,
                    }]
                });
            }

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < dataApi2[0].planDetail.length; i++) {
                    var col = [];
                    col[0] = dataApi2[0].planDetail[i].productionOrderID;
                    col[1] = dataApi2[0].planDetail[i].productName;
                    col[2] = returnDate(dataApi2[0].planDetail[i].dueDate, 0);
                    col[3] = dataApi2[0].planDetail[i].cust;
                    col[4] = self.returnDataTable1(dataApi2[0].planDetail[i], i, 0)
                    col[5] = JSON.stringify(dataApi2[0].planDetail[i]);
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.keyupTaskID = function (n) {
                if (n.keyCode == 13 && document.getElementById('inputTaskID').value != '') {
                    self.postDataApi1();
                }
            }

            this.postDataApi1 = function () {
                document.getElementById("divLoading").style.display = "block";
                var indexF = _.indexOf(_.pluck(dataApi1, 'machine'), $("#select2Data1").val());
                $http({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PlanCrimping_ActionManagement/CreateItemInListPlan/' + document.getElementById('inputTaskID').value + '/' + dataApi1[indexF].machine + '/' + dataApi1[indexF].slotEmpty,
                }).then(function successCallback(response) {
                    self.getDataApi2();
                    document.getElementById('inputTaskID').value = '';
                    document.getElementById('inputTaskID').focus();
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

            this.clickSearchData1 = function () {
                self.dataTable2();
                $('#modalSearchData').modal('show');
            }

            this.dataTable2 = function () {
                table2.clear().draw();
                var dataTable2 = [];
                for (var i = 0; i < dataApi2[0].planDetail.length; i++) {
                    var col = [];
                    col[0] = dataApi2[0].machine.id;
                    col[1] = dataApi2[0].machine.macName;
                    col[2] = dataApi2[0].planDetail[i].taskID;
                    col[3] = dataApi2[0].planDetail[i].productionOrderID;
                    col[4] = dataApi2[0].planDetail[i].productName;
                    col[5] = returnDate(dataApi2[0].planDetail[i].dueDate, 0);
                    col[6] = dataApi2[0].planDetail[i].cust;
                    col[7] = returnNumber(dataApi2[0].planDetail[i].planed, 0);
                    col[8] = self.returnDataTable2('', '', 0);
                    col[9] = [dataApi2[0].machine.id, i];
                    dataTable2[dataTable2.length] = col;
                }

                for (var i = 0; i < self.dataShow2.length; i++) {
                    for (var l = 0; l < self.dataShow2[i].planDetail.length; l++) {
                        var col = [];
                        col[0] = self.dataShow2[i].id;
                        col[1] = self.dataShow2[i].macName;
                        col[2] = self.dataShow2[i].planDetail[l].taskID;
                        col[3] = self.dataShow2[i].planDetail[l].productionOrderID;
                        col[4] = self.dataShow2[i].planDetail[l].productName;
                        col[5] = self.dataShow2[i].planDetail[l].dueDate;
                        col[6] = self.dataShow2[i].planDetail[l].cust;
                        col[7] = returnNumber(self.dataShow2[i].planDetail[l].planed, 0);
                        col[8] = self.returnDataTable2('', '', 0);
                        col[9] = [self.dataShow2[i].id, l];
                        dataTable2[dataTable2.length] = col;
                    }
                }
                table2.rows.add(dataTable2).draw();
            }

            this.clickSearchData2 = function (_id, _name) {
                self.dataShow3 = "";
                self.dataShow3 = _id + ' - ' + _name;
                sendData1[0] = _id;
                sendData1[1] = _name;
                document.getElementById('printF').value = '';
                document.getElementById('printT').value = '';
                document.getElementById('printNumber').classList.add('disabled');
                table3.clear().draw();
                self.dataTable3();
                $('#modalDataMachine').modal('show');
            }

            this.dataTable3 = function () {
                if (sendData1[0] != '') {
                    var info1 = table3.page.info();
                    dateTable3 = new Date();
                    var indexf = _.indexOf(_.pluck(self.dataShow2, 'id'), sendData1[0]);
                    table3.clear().draw();
                    var dataTable3 = [];
                    for (var i = 0; i < self.dataShow2[indexf].planDetail.length; i++) {
                        var col = [];
                        col[0] = i + 1;
                        col[1] = self.dataShow2[indexf].planDetail[i].taskID;
                        col[2] = self.dataShow2[indexf].planDetail[i].productionOrderID;
                        col[3] = self.dataShow2[indexf].planDetail[i].productName;
                        col[4] = self.dataShow2[indexf].planDetail[i].dueDate;
                        col[5] = self.returnDataTable3(self.dataShow2[indexf].planDetail[i], i, 6);
                        col[6] = self.returnDataTable3(self.dataShow2[indexf].planDetail[i], i, 4);
                        col[7] = self.dataShow2[indexf].planDetail[i].planTime_SumIndex;
                        col[8] = self.returnDataTable3(self.dataShow2[indexf].planDetail[i], i, 5);
                        col[9] = self.returnDataTable3(self.dataShow2[indexf].planDetail[i], i, 0);
                        col[10] = self.dataShow2[indexf].planDetail[i].printPlanDetail;
                        col[11] = self.returnDataTable3(self.dataShow2[indexf].planDetail[i], i, 1);
                        col[12] = self.returnDataTable3(self.dataShow2[indexf].planDetail[i], i, 2);
                        col[13] = self.returnDataTable3(self.dataShow2[indexf].planDetail[i], i, 3);
                        col[14] = JSON.stringify(self.dataShow2[indexf].planDetail[i]);
                        dataTable3[dataTable3.length] = col;
                    }
                    table3.rows.add(dataTable3).draw(false);
                    var info2 = table3.page.info();
                    if (info1.page > (info2.pages - 1)) {
                        table3.page(info2.pages - 1).draw(false);
                    } else {
                        table3.page(info1.page).draw(false);
                    }
                }
            }

            this.clickLeftTable3 = function () {
                var indexf = _.indexOf(_.pluck(self.dataShow2, 'id'), sendData1[0]);
                if (--indexf < 0) {
                    indexf = self.dataShow2.length - 1
                }
                sendData1[0] = self.dataShow2[indexf].id;
                sendData1[1] = self.dataShow2[indexf].macName;
                self.dataShow3 = "";
                self.dataShow3 = sendData1[0] + ' - ' + sendData1[1];
                document.getElementById('printF').value = '';
                document.getElementById('printT').value = '';
                document.getElementById('printNumber').classList.add('disabled');
                self.dataTable3();
                $scope.$apply();
            }

            this.clickRightTable3 = function () {
                var indexf = _.indexOf(_.pluck(self.dataShow2, 'id'), sendData1[0]);
                if (++indexf > (self.dataShow2.length - 1)) {
                    indexf = 0;
                }
                sendData1[0] = self.dataShow2[indexf].id;
                sendData1[1] = self.dataShow2[indexf].macName;
                self.dataShow3 = "";
                self.dataShow3 = sendData1[0] + ' - ' + sendData1[1];
                document.getElementById('printF').value = '';
                document.getElementById('printT').value = '';
                document.getElementById('printNumber').classList.add('disabled');
                self.dataTable3();
                $scope.$apply();
            }

            this.openDetail = function (_id, _array) {
                var indexf = _.indexOf(_.pluck(_.pluck(dataApi2, 'machine'), 'id', _id), _id)
                self.dataShow4 = [];
                self.dataShow4 = dataApi2[indexf].planDetail[_array];
                $('#select2Data2').val(self.dataShow4.machineID).trigger('change');
                document.getElementById('DueDate').value = returnDate(self.dataShow4.dueDate, 0)
                if (self.dataShow4.requestPlanEND == null) {
                    document.getElementById('PlanDate').value = '';
                } else {
                    document.getElementById('PlanDate').value = returnDate(self.dataShow4.requestPlanEND, 0)
                }

                var checkboxPlan = document.getElementsByName('checkboxPlan')
                checkboxPlan[0].checked = self.dataShow4.urgent;
                checkboxPlan[1].checked = self.dataShow4.provoke;

                if (_id != "Plan") {
                    for (var i = 0; i < dataApi2[indexf].planDetail.length; i++) {
                        self.selectNumber[i] = {
                            'text': i + 1,
                            'status': _array == i ? true : false,
                            'value': i + 1
                        }
                    }
                } else {
                    self.selectNumber[0] = {
                        'text': '----- ไม่มีอันดับ -----',
                        'status': true,
                        'value': 0
                    }
                }
                self.getDataApi4();
                setTimeout(function () { $scope.$apply(); }, 100);
                $('#modalDataDetail').modal({
                    backdrop: 'static',
                    keyboard: false,
                });
                document.getElementById("divLoadingDetail").style.display = "none";
            }

            this.getDataApi4 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/ProductionOrderWithSAP/ProductionTaskMaterial/' + self.dataShow4.taskID,
                }).then(function successCallback(response) {
                    dataApi3 = [];
                    dataApi3 = response.data
                    self.dataTable4();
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

            this.dataTable4 = function () {
                table4.clear().draw();
                var dataTable4 = [];
                for (var i = 0; i < dataApi3.length; i++) {
                    var col = [];
                    col[0] = dataApi3[i].resourceID;
                    col[1] = dataApi3[i].inputProductText;
                    col[2] = returnNumber(dataApi3[i].plannedQuantity, 7);
                    col[3] = returnNumber(dataApi3[i].totalConfirmedQuantity, 7);
                    col[4] = returnNumber(dataApi3[i].openQuantity, 7);
                    col[5] = dataApi3[i].openQuantityUom;
                    dataTable4[dataTable4.length] = col;
                }
                table4.rows.add(dataTable4).draw();
            }

            this.clickRemovePlanDate = function () {
                document.getElementById('PlanDate').value = null;
                self.dataShow4.requestPlanEND = null;
            }

            this.clickUPDownData = function (_id, _up, _down) {
                sendData2[0] = _id;
                sendData2[1] = _up;
                sendData2[2] = _down;
                self.putDataApi1();
            }

            this.putDataApi1 = function () {
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PlanCrimping_ActionManagement/UpDownItemInListPlan/' + sendData2[0] + '/' + sendData2[1] + '/' + sendData2[2],
                }).then(function successCallback(response) {
                    self.getDataApi3();
                    setTimeout(function () { $scope.$apply(); }, 500);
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
                    url: linkAPI() + '/apiTLP/PlanCrimping_ActionManagement/GetMachineSlotEmpty/' + $("#selectData1").val(),
                }).then(function successCallback(response) {
                    dataApi1 = [];
                    dataApi1 = response.data;
                    self.getSelect2Data1();
                    self.getDataApi2();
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
                });
            }

            this.putDataApi2 = function () {
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PlanCrimping_ActionManagement/UpdatePrintTagPlan/' + sendData2[0],
                }).then(function successCallback(response) {
                    var index1 = _.indexOf(_.pluck(_.pluck(dataApi2, "machine"), "id"), sendData1[0])
                    var index2 = _.indexOf(_.pluck(dataApi2[1].planDetail, "id"), sendData2[0])
                    dataApi2[index1].planDetail[index2].printPlanDetail = response.data.printPlanDetail
                    self.editGetDataApi1();
                    //ไม่มีอะไรอัพเดท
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
                });
            }

            this.clickPrintAll = function () {
                var data = {
                    'id': sendData1[0],
                    'name': sendData1[1],
                    'f': '',
                    't': '',
                }
                var JsonText = JSON.stringify(data);
                var baseText = Base64.encode(JsonText);
                $('#modalDataMachine').modal('hide');
                window.open('/viewsReport/R_PlanMachine.html?' + baseText, '_blank');
            }

            this.clickPrintNumber = function () {
                var data = {
                    'id': sendData1[0],
                    'name': sendData1[1],
                    'f': document.getElementById('printF').value,
                    't': document.getElementById('printT').value,
                }
                var JsonText = JSON.stringify(data);
                var baseText = Base64.encode(JsonText);
                $('#modalDataMachine').modal('hide');
                window.open('/viewsReport/R_PlanMachine.html?' + baseText, '_blank');
            }

            this.clickSave1 = function () {
                $('#modalSave1').modal('show');
            }

            this.clickPutDataApi3 = function () {
                self.dataShow4.machineID = $('#select2Data2').val();
                self.dataShow4.priorityIndex = document.getElementById('selectIndex').value
                self.putDataApi3();
            }

            this.putDataApi3 = function () {
                var data1 = JSON.stringify(self.dataShow4);
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PlanCrimping_ActionManagement/UpdateItemInListPlan',
                    data: data1,
                }).then(function successCallback(response) {
                    self.getDataApi1();
                    $('#modalDataDetail').modal('hide');
                    $('#modalSave1').modal('hide');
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
                });
            }

            this.clickModaFinished = function () {
                $('#modalFinished').modal('show');
            }

            this.clickPutDataApi4 = function () {
                document.getElementById("divLoadingDetail").style.display = "flex";
                $('#modalFinished').modal('hide');
                self.putDataApi4();
            }

            this.putDataApi4 = function () {
                $http({
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PlanCrimping_ActionManagement/FinishedItemInListPlan/' + self.dataShow4.id,
                }).then(function successCallback(response) {
                    self.getDataApi2();
                    self.dataTable3();
                    $('#modalDataDetail').modal('hide');
                    document.getElementById("divLoadingDetail").style.display = "none";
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
                    $('#modalSwapTable').modal('hide');
                    $('#modalFinished').modal('hide');
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.clickModaRemove = function () {
                $('#modalRemove').modal('show');
            }

            this.clickDeleteDataApi1 = function () {
                document.getElementById("divLoadingDetail").style.display = "flex";
                $('#modalRemove').modal('hide');
                self.deleteDataApi1();
            }

            this.deleteDataApi1 = function () {
                $http({
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/PlanCrimping_ActionManagement/RemoveItemInListPlan/' + self.dataShow4.id,
                }).then(function successCallback(response) {
                    self.getDataApi2();
                    self.dataTable3();
                    $('#modalDataDetail').modal('hide');
                    document.getElementById("divLoadingDetail").style.display = "none";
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
                    $('#modalSwapTable').modal('hide');
                    $('#modalRemove').modal('hide');
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.styleCssHtml = function (_data) {
                var textReturn = {};
                if (typeof (_data) != "undefined") {
                    if (_data.productionOrderID) {
                        textReturn['cursor'] = 'pointer';
                    }

                    if (_data.urgent && _data.provoke) {
                        textReturn['background-color'] = '#ffc6c6';
                    } else if (_data.provoke) {
                        textReturn['background-color'] = '#ffff9c';
                    } else if (_data.urgent) {
                        textReturn['background-color'] = '#ffc6c6';
                    }
                }
                return textReturn;
            }

            this.styleCssHtml1 = function (_data) {
                var textReturn = {};
                switch (_data) {
                    case 0:
                        textReturn['background-color'] = 'forestgreen';
                        break;
                    case 1:
                        textReturn['background-color'] = '#ed8540';
                        break;
                    case 2:
                        textReturn['background-color'] = '#ed3e44';
                        break;
                }
                return textReturn;
            }

            this.styleCssHtml2 = function (_data) {
                var textReturn = {};
                switch (_data) {
                    case 0:
                        textReturn['background-color'] = '#d2f9d2';
                        break;
                    case 1:
                        textReturn['background-color'] = '#ed8540';
                        break;
                    case 2:
                        textReturn['background-color'] = '#ed3e44';
                        break;
                }
                return textReturn;
            }

            this.swapHtmlTd = function (_data) {
                var r = false;
                if (typeof (_data) != "undefined") {
                    if (_data.urgent || _data.provoke) {
                        if (_data.remark) {
                            r = true;
                        } else if (_data.provokeRemark) {
                            r = true;
                        }
                    }
                }
                return r;
            }

            this.swapHtmlB = function (_data) {
                var r = '';
                if (typeof (_data) != "undefined") {
                    if (_data.urgent || _data.provoke) {
                        if (_data.remark) {
                            r = _data.remark;
                        } else if (_data.provokeRemark) {
                            r = _data.provokeRemark;
                        }
                    }
                }
                return r;
            }

            this.timeLoopRemark = function () {
                if (self.swapTd) {
                    self.swapTd = false
                } else {
                    self.swapTd = true
                }

                if (table3.data().length != 0) {
                    for (var i = 0; i < table3.data().length; i++) {
                        var data = table3.row(i).data();
                        var _data = JSON.parse(data[14]);
                        if (self.swapHtmlTd(_data) && self.swapTd) {
                            $('#table3 tbody tr:eq(' + i + ') td:eq(1)').text(self.swapHtmlB(_data))
                            $('#table3 tbody tr:eq(' + i + ') td:eq(1)').attr('colspan', '9');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(2)').css('display', 'none');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(3)').css('display', 'none');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(4)').css('display', 'none');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(5)').css('display', 'none');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(6)').css('display', 'none');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(7)').css('display', 'none');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(8)').css('display', 'none');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(9)').css('display', 'none');
                        } else {
                            $('#table3 tbody tr:eq(' + i + ') td:eq(1)').text(_data.taskID)
                            $('#table3 tbody tr:eq(' + i + ') td:eq(1)').attr('colspan', '1');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(2)').css('display', 'table-cell');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(3)').css('display', 'table-cell');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(4)').css('display', 'table-cell');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(5)').css('display', 'table-cell');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(6)').css('display', 'table-cell');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(7)').css('display', 'table-cell');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(8)').css('display', 'table-cell');
                            $('#table3 tbody tr:eq(' + i + ') td:eq(9)').css('display', 'table-cell');
                        }
                    }
                }
                myTimeLoopRemark = setTimeout(function () {
                    $scope.$apply();

                    self.timeLoopRemark();
                }, (5 * 1000));
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button type="button" class="btn btn-primary" style="padding:0px 5px"><i class="fas fa-ellipsis-v"></i></button>';
                        break;
                }
                return r;
            }

            this.returnDataTable2 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button type="button" class="btn btn-primary" style="padding:0px 5px"><i class="fas fa-ellipsis-v"></i></button>';
                        break;
                }
                return r;
            }

            this.returnDataTable3 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<div>' + data.cust + '</div>' +
                            '<div style="color:red;font-weight:bolder;">' + data.planed + '</div>'
                        break;
                    case 1:
                        r = '<button type="button" class="btn btn-primary" style="padding: 0px 5px;"><i class="fas fa-ellipsis-v"></i></button>'
                        break;
                    case 2:
                        if (data.printPlanDetail) {
                            r = '<div style="display: flex;align-items: center;justify-content: center;"><input type="checkbox" checked /></div>'
                        } else {
                            r = '<div style="display: flex;align-items: center;justify-content: center;"><input type="checkbox" /></div>'
                        }
                        break;
                    case 3:
                        r = '<div style="height:20px"><i style="cursor: pointer;vertical-align:top;width:100%;font-size:20px;" class="fas fa-caret-up text-success"></i></div>' +
                            '<div style="height:20px"><i style="cursor: pointer;vertical-align:bottom;width:100%;font-size:20px;" class="fas fa-caret-down text-danger"></i></div>';
                        break;
                    case 4:
                        r = returnDate(dateTable3, 4);
                        break;
                    case 5:
                        var data1 = dateTable3.setSeconds(dateTable3.getSeconds() + data.planTime_Second)
                        r = new Date(data1).toLocaleString('pt-BR').replace(',', '');
                        break;
                    case 6:
                        var data1 = '';
                        if (data.operationID.length > 5 || data.operationID.slice(0, 5) == "SETUP") {
                            data1 = '<i class="fa-solid fa-gear" style="color:#d7d70e"></i>'
                        }
                        r = '<div style="display: flex; justify-content: space-between;"><div>' + data1 + '</div><div>' + returnNumber(data.planTime_Minute, 7); +'</div></div>'
                        break;
                }
                return r;
            }

            this.getFileExcel1 = function () {
                var sheet = '';
                var maxCol = 9;
                var maxRow = 1;
                var dataHeader = [
                    ['Index', 'Task ID', 'Order ID', 'Product Name', 'Due Date', 'Minute', 'Sum Time', 'Cust', 'Planed'],
                ];
                var dataNullHeader = [
                    []
                ];//s:0
                var jsonHeader = self.headerExcelData(dataHeader, dataNullHeader, maxRow, maxCol, null);
                var dataBody = table3.rows({ search: 'applied' }).data();
                var jsonBody = self.bodyExcelData(dataBody, 0);
                var ws = _.flatten([jsonHeader, jsonBody], 2);
                sheet = XLSX.utils.aoa_to_sheet(ws);
                var wscols = [
                    { wch: 6 },
                    { wch: 7 },
                    { wch: 8 },
                    { wch: 50 },
                    { wch: 10 },
                    { wch: 13 },
                    { wch: 15 },
                    { wch: 6 },
                    { wch: 13 },
                ];
                sheet['!cols'] = wscols;
                var wb = XLSX.utils.book_new();
                wb.SheetNames.push("Sheet1");
                wb.Sheets["Sheet1"] = sheet;
                var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
                var nameFile = 'Detail_' + returnDate(new Date(), 8);
                saveAs(new Blob([s2ab(wbout)], { type: "application/octet-stream" }), nameFile + '.xlsx');
                document.getElementById("divLoading").style.display = "none";
            }

            this.headerExcelData = function (_data, _null, _r, _c, _n) {
                var alignmentStyle1 = {
                    vertical: 'center',
                    horizontal: 'center',
                }//ตรงกลางช่อง 
                var fontStyle1 = {
                    bold: 'true'
                }//ตัวหนา
                var borderStyle1 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "thin", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบ
                var borderStyle2 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "medium", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบล่างหนา
                //-----
                var data = [];
                //-----
                switch (_n) {
                    //case 1: break;
                    default:
                        for (var i = 0; i < _r; i++) {
                            var r = [];
                            var j = 0;
                            for (var l = 0; l < _c; l++) {
                                var n = false;
                                if (_null[i].length != 0) {
                                    n = _.contains(_null[i], l);
                                }
                                if (n) {
                                    if (i == (_r - 1)) {
                                        r[l] = { v: "", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle2, } };
                                    } else {
                                        r[l] = { v: "", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
                                    }
                                } else {
                                    if (i == (_r - 1)) {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle2, } };
                                    } else {
                                        r[l] = { v: _data[i][j], t: "s", s: { alignment: alignmentStyle1, font: fontStyle1, border: borderStyle1, } };
                                    }
                                    j++
                                }
                            }
                            data[i] = r
                        }
                }
                //-----
                return data;
            }

            this.bodyExcelData = function (_data, _n) {
                var alignmentStyle1 = {
                    vertical: 'center',
                    horizontal: 'center',
                }//ตรงกลางช่อง
                var alignmentStyle2 = {
                    vertical: 'center',
                    horizontal: 'left',
                }//ตรงกลางซ้าย
                var alignmentStyle3 = {
                    vertical: 'center',
                    horizontal: 'right',
                }//ตรงกลางขวา
                var borderStyle1 = {
                    top: { style: "thin", color: '#000000' },
                    right: { style: "thin", color: '#000000' },
                    bottom: { style: "thin", color: '#000000' },
                    left: { style: "thin", color: '#000000' }
                }//เส้นรอบกรอบ
                //-----
                var data = [];
                //-----
                switch (_n) {
                    case 0:
                        for (var i = 0; i < _data.length; i++) {
                            var jsonData = JSON.parse(_data[i][14]);
                            data[i] = [
                                { v: i + 1, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.taskID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.productionOrderID, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.productName, t: "s", s: { alignment: alignmentStyle2, border: borderStyle1, }, },
                                { v: jsonData.dueDate, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.planTime_Minute, t: "s", s: { alignment: alignmentStyle3, border: borderStyle1, } },
                                { v: jsonData.planTime_SumIndex, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: jsonData.cust, t: "s", s: { alignment: alignmentStyle1, border: borderStyle1, } },
                                { v: returnNumber(jsonData.planed, 2), t: "n", s: { alignment: alignmentStyle3, border: borderStyle1, }, z: "\#,##0.00\;\-\#,##0.00\;\" \-\"" },
                            ]
                        }
                        break;//Excel1Sheets1
                }
                //-----
                return data;
            }

            function s2ab(s) {
                var buf = new ArrayBuffer(s.length);
                var view = new Uint8Array(buf);
                for (var i = 0; i < s.length; i++) view[i] = s.charCodeAt(i) & 0xFF;
                return buf;
            }

            $('#selectData1').on('change', '', function () {
                document.getElementById("divLoading").style.display = "block";
                sendData1 = ['', ''];
                self.getDataApi1();
            });

            $('#table1 tbody').on('dragstart', 'tr', function (e) {
                $scope.drag(e, 'Plan', table1.row($(this)).index());
            });

            $('#table1 tbody').on('click', 'tr td:nth-of-type(5) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                self.openDetail("Plan", index);
            });

            $('#table2 tbody').on('click', 'tr td:nth-of-type(9) button', function () {
                var index = table2.row($(this).parents('tr')).index();
                var data = table2.row(index).data();
                self.openDetail(data[9][0], data[9][1]);
                $('#modalSearchData').modal('hide');
            });

            $('#table3 tbody').on('click', 'tr td:nth-of-type(11) button', function () {
                var index = table3.row($(this).parents('tr')).index();
                var data = table3.row(index).data();
                self.openDetail(sendData1[0], index);
            });

            $('#table3 tbody').on('click', 'tr td:nth-of-type(12) input', function () {
                var index = table3.row($(this).parents('tr')).index();
                var data = table3.row(index).data();
                var jsonData = JSON.parse(data[14])
                sendData2[0] = jsonData.id;
                self.putDataApi2();
            });

            $('#table3 tbody').on('click', 'tr td:nth-of-type(13) i.fa-caret-up', function () {
                var index = table3.row($(this).parents('tr')).index();
                var data = table3.row(index).data();
                var jsonData = JSON.parse(data[14])
                self.clickUPDownData(jsonData.id, true, false);
            });

            $('#table3 tbody').on('click', 'tr td:nth-of-type(13) i.fa-caret-down', function () {
                var index = table3.row($(this).parents('tr')).index();
                var data = table3.row(index).data();
                var jsonData = JSON.parse(data[14])
                self.clickUPDownData(jsonData.id, false, true);
            });

            $('#printF').on('keyup', '', function (e) {
                var f = document.getElementById('printF')
                var t = document.getElementById('printT')
                var p = document.getElementById('printNumber');
                if (f.value != '' && t.value != '') {
                    p.classList.remove('disabled');
                } else {
                    p.classList.add('disabled');
                }
                if (f.value != '') {
                    var indexf = _.indexOf(_.pluck(self.dataShow2, 'id'), sendData1[0]);
                    var dt = t.value
                    if (t.value == '') {
                        dt = self.dataShow2[indexf].planDetail.length;
                    }
                    if (f.value > self.dataShow2[indexf].planDetail.length || f.value > dt) {
                        f.value = dt;
                    }
                    if (f.value <= 0) {
                        f.value = 1;
                    }
                }
            });

            $('#printT').on('keyup', '', function (e) {
                var f = document.getElementById('printF')
                var t = document.getElementById('printT')
                var p = document.getElementById('printNumber');
                if (f.value != '' && t.value != '') {
                    p.classList.remove('disabled');
                } else {
                    p.classList.add('disabled');
                }

                if (t.value != '') {
                    var indexf = _.indexOf(_.pluck(self.dataShow2, 'id'), sendData1[0]);
                    var df = f.value
                    if (f.value == '') {
                        df = 1;
                    }
                    if (t.value <= 0 || t.value < df) {
                        t.value = df;
                    }
                    if (t.value > self.dataShow2[indexf].planDetail.length) {
                        t.value = self.dataShow2[indexf].planDetail.length;
                    }
                }
            });

            $('#DueDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#PlanDate').daterangepicker({
                autoApply: true,
                singleDatePicker: true,
                showDropdowns: true,
                locale: {
                    format: 'DD/MM/YYYY'
                }
            });

            $('#DueDate').on('change', '', function () {
                self.dataShow4.dueDate = returnDate(document.getElementById('DueDate').value, 2);
            });

            $('#PlanDate').on('change', '', function () {
                self.dataShow4.requestPlanEND = returnDate(document.getElementById('PlanDate').value, 2);
            });

            $("input[name='checkboxPlan']").on('change', '', function () {
                var checkboxPlan = document.getElementsByName('checkboxPlan')
                self.dataShow4.urgent = checkboxPlan[0].checked;
                self.dataShow4.provoke = checkboxPlan[1].checked;
            });

            $scope.allowDrop = function (e) {
                e.preventDefault();
            }

            $scope.drag = function (e, key, array) {
                dataDrop[0] = key;
                dataDrop[1] = array;
            }

            $scope.drop = function (e, key) {
                var indexF = _.indexOf(_.pluck(_.pluck(dataApi2, 'machine'), 'id', dataDrop[0]), dataDrop[0]);
                self.dataShow4 = dataApi2[indexF].planDetail[dataDrop[1]]
                self.dataShow4.machineID = key
                var indexT = _.indexOf(_.pluck(_.pluck(dataApi2, 'machine'), 'id', key), key);
                self.dataShow4.priorityIndex = dataApi2[indexT].planDetail.length;
                self.putDataApi3();
                $scope.$apply();
            }

            self.getDataApi1();

        }]);