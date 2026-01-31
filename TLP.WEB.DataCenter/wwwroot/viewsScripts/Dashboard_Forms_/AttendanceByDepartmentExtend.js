//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {

            Highcharts.setOptions({
                lang: {
                    thousandsSep: ','
                }
            });

            var self = this;
            var dataAll = [];

            this.optionYear = {
                'options': [],
                'select': {}
            };

            this.optionDepartment = {
                'options': [],
                'select': {}
            };

            this.optionSection = {
                'options': [],
                'select': null
            };

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.getYear = function () {
                var d = new Date();
                var y = 2021;
                do {
                    var r = {
                        'value': y,
                        'text': y
                    }
                    self.optionYear.options[self.optionYear.options.length] = r
                    y++;
                    if ((d.getMonth() + 1) == 12 && y == d.getFullYear()) {
                        self.optionYear.options[self.optionYear.options.length] = r
                    }
                } while (y <= d.getFullYear());
                if ((d.getMonth() + 1) == 12) {
                    self.optionYear.select = self.optionYear.options[self.optionYear.options.length - 2];
                } else {
                    self.optionYear.select = self.optionYear.options[self.optionYear.options.length - 1];
                }
                self.getDataApi1();
            }

            this.getDataApi1 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/QueryBiosoft/GetDepartment',
                }).then(function successCallback(response) {
                    for (var i = 0; i < response.data.length; i++) {
                        self.optionDepartment.options[i] = {
                            'value': response.data[i].departmentId,
                            'text': response.data[i].departmentName,
                        }
                    }
                    self.optionDepartment.select = self.optionDepartment.options[0];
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

            this.clickGetDataAll = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataApi2();
            }

            this.getDataApi2 = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_HumanResource/AttendanceByDepartmentExtend/' + self.optionYear.select.value + '/' + self.optionDepartment.select.value,
                }).then(function successCallback(response) {
                    dataAll = response.data;
                    self.optionSection.options[0] = {
                        'value': '',
                        'text': 'สรุปแผนกทั้งหมด',
                    }
                    for (var i = 0; i < dataAll[0].length; i++) {
                        self.optionSection.options[i + 1] = {
                            'value': dataAll[0][i].division,
                            'text': dataAll[0][i].divisionName,
                        }
                    }
                    self.optionSection.select = self.optionSection.options[0];
                    self.getHighchartsAll(self.optionSection.select.value);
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

            this.getHighchartsAll = function (n) {
                var dataHighcharts1 = null;
                var dataHighcharts2 = null;
                var dataHighcharts3 = null;
                if (n == '') {
                    dataHighcharts1 = {
                        'text': _.pluck(dataAll[1].divSummarize, 'divName'),
                        'data1': _.pluck(dataAll[1].divSummarize, 'totalWorkTime'),
                        'data2': _.pluck(dataAll[1].divSummarize, 'ot_Normal_OT'),
                        'data3': _.pluck(dataAll[1].divSummarize, 'ot_Offday_Normal'),
                        'data4': _.pluck(dataAll[1].divSummarize, 'ot_Offday_OT'),
                        'data5': _.pluck(dataAll[1].divSummarize, 'actual_Leave'),
                        'data6': _.pluck(dataAll[1].divSummarize, 'actual_Normal_WorkTime'),
                    }

                    dataHighcharts2 = {
                        'text': _.pluck(dataAll[1].divLeave, 'divName'),
                        'data1': _.pluck(dataAll[1].divLeave, 'percent_Leave'),
                        'data2': _.pluck(dataAll[1].divLeave, 'target_Leave'),
                    }

                    dataHighcharts3 = {
                        'text': _.pluck(dataAll[1].divOvertime, 'divName'),
                        'data1': _.pluck(dataAll[1].divOvertime, 'percent_OT'),
                        'data2': _.pluck(dataAll[1].divOvertime, 'target_OT'),
                    }
                } else {
                    var data1 = _.where(dataAll[2].unitSummarize, { divID: n });
                    var data2 = _.where(dataAll[2].unitLeave, { divID: n });
                    var data3 = _.where(dataAll[2].unitOvertime, { divID: n });

                    dataHighcharts1 = {
                        'text': _.pluck(data1, 'unitName'),
                        'data1': _.pluck(data1, 'totalWorkTime'),
                        'data2': _.pluck(data1, 'ot_Normal_OT'),
                        'data3': _.pluck(data1, 'ot_Offday_Normal'),
                        'data4': _.pluck(data1, 'ot_Offday_OT'),
                        'data5': _.pluck(data1, 'actual_Leave'),
                        'data6': _.pluck(data1, 'actual_Normal_WorkTime'),
                    }

                    dataHighcharts2 = {
                        'text': _.pluck(data2, 'unitName'),
                        'data1': _.pluck(data2, 'percent_Leave'),
                        'data2': _.pluck(data2, 'target_Leave'),
                    }

                    dataHighcharts3 = {
                        'text': _.pluck(data3, 'unitName'),
                        'data1': _.pluck(data3, 'percent_OT'),
                        'data2': _.pluck(data3, 'target_OT'),
                    }
                }

                self.highcharts1(dataHighcharts1, n);
                self.highcharts2(dataHighcharts2, n);
                self.highcharts3(dataHighcharts3, n);
            }

            $('#selectYear').on('change', '', function () {
                self.optionSection = {
                    'options': [],
                    'select': null
                };
                document.getElementById('container1').innerHTML = '';
                document.getElementById('container2').innerHTML = '';
                document.getElementById('container3').innerHTML = '';
            });

            $('#selectDepartment').on('change', '', function () {
                self.optionSection = {
                    'options': [],
                    'select': null
                };
                document.getElementById('container1').innerHTML = '';
                document.getElementById('container2').innerHTML = '';
                document.getElementById('container3').innerHTML = '';
            });

            $('#selectSection').on('change', '', function () {
                self.getHighchartsAll(this.value);
            });

            this.highcharts1 = function (n, m) {
                Highcharts.chart('container1', {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: 'ภาพรวมการทำงาน'
                    },
                    xAxis: {
                        categories: n.text,
                    },
                    yAxis: {
                        allowDecimals: false,
                        min: 0,
                        title: {
                            text: null
                        }
                    },
                    tooltip: {
                        shared: true
                    },
                    plotOptions: {
                        column: {
                            stacking: 'normal'
                        },
                        series: {
                            point: {
                                events: {
                                    click: function (event) {
                                        self.highchartsEdit(this.category, m);
                                    }
                                }
                            }
                        }
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    series: [{
                        name: 'เวลาที่ต้องทำงานทั้งหมด',
                        cursor: 'pointer',
                        color: 'rgb(83, 130, 52)',
                        data: n.data1,
                        stack: 'column1'
                    }, {
                        name: 'OT หลังเลิกงาน วันหยุด',
                        cursor: 'pointer',
                        color: 'rgb(193, 151, 223)',
                        data: n.data4,
                        stack: 'column2'
                    }, {
                        name: 'OT เวลาปกติ วันหยุด',
                        cursor: 'pointer',
                        color: 'rgb(172, 116, 213)',
                        data: n.data3,
                        stack: 'column2'
                    }, {
                        name: 'OT หลังเลิกงาน วันปกติ',
                        cursor: 'pointer',
                        color: 'rgb(155, 193, 230)',
                        data: n.data2,
                        stack: 'column2'
                    }, {
                        name: 'เวลามาทำงานจริง',
                        cursor: 'pointer',
                        color: 'rgb(198, 224, 179)',
                        data: n.data6,
                        stack: 'column3'
                    }, {
                        name: 'เวลาการลางาน',
                        cursor: 'pointer',
                        color: 'rgb(254, 0, 0)',
                        data: n.data5,
                        stack: 'column3'
                    },]
                });
            }

            this.highcharts2 = function (n, m) {
                Highcharts.chart('container2', {
                    title: {
                        text: '% การลางาน'
                    },
                    xAxis: {
                        categories: n.text,
                    },
                    yAxis: {
                        allowDecimals: false,
                        min: 0,
                        title: {
                            text: null
                        }
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    tooltip: {
                        pointFormat: '{series.name} : <b>{point.y:,.2f}%</b>'
                    },
                    plotOptions: {
                        series: {
                            point: {
                                events: {
                                    click: function (event) {
                                        self.highchartsEdit(this.category, m);
                                    }
                                }
                            },
                            dataLabels: {
                                enabled: true,
                                format: '{point.y:,.2f}%'
                            }
                        }
                    },
                    series: [{
                        type: 'column',
                        name: 'Percent Leave',
                        cursor: 'pointer',
                        data: n.data1,
                    }, {
                        type: 'spline',
                        name: 'Target Leave',
                        cursor: 'pointer',
                        data: n.data2,
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[3],
                            fillColor: 'white'
                        }
                    }]
                });
            }

            this.highcharts3 = function (n, m) {
                Highcharts.chart('container3', {
                    title: {
                        text: '% การทำงานล่วงเวลา'
                    },
                    xAxis: {
                        categories: n.text,
                    },
                    yAxis: {
                        allowDecimals: false,
                        min: 0,
                        title: {
                            text: null
                        }
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    tooltip: {
                        pointFormat: '{series.name} : <b>{point.y:,.2f}%</b>'
                    },
                    plotOptions: {
                        series: {
                            point: {
                                events: {
                                    click: function (event) {
                                        self.highchartsEdit(this.category, m);
                                    }
                                }
                            },
                            dataLabels: {
                                enabled: true,
                                format: '{point.y:,.2f}%'
                            }
                        }
                    },
                    series: [{
                        type: 'column',
                        name: 'Percent OT',
                        cursor: 'pointer',
                        data: n.data1,
                    }, {
                        type: 'spline',
                        name: 'Target OT',
                        cursor: 'pointer',
                        data: n.data2,
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[3],
                            fillColor: 'white'
                        }
                    }]
                });
            }

            this.highchartsEdit = function (n, m) {
                var dataHighcharts1 = null;
                var dataHighcharts2 = null;
                var dataHighcharts3 = null;

                if (m == '') {
                    var data1 = _.where(dataAll[1].divSummarize, { divName: n });
                    var data2 = _.where(dataAll[1].divLeave, { divName: n });
                    var data3 = _.where(dataAll[1].divOvertime, { divName: n });

                    dataHighcharts1 = {
                        'text': _.pluck(data1[0].monthForDivision, 'monthName'),
                        'data1': _.pluck(data1[0].monthForDivision, 'totalWorkTime'),
                        'data2': _.pluck(data1[0].monthForDivision, 'ot_Normal_OT'),
                        'data3': _.pluck(data1[0].monthForDivision, 'ot_Offday_Normal'),
                        'data4': _.pluck(data1[0].monthForDivision, 'ot_Offday_OT'),
                        'data5': _.pluck(data1[0].monthForDivision, 'actual_Leave'),
                        'data6': _.pluck(data1[0].monthForDivision, 'actual_Normal_WorkTime'),
                    }

                    dataHighcharts2 = {
                        'text': _.pluck(data2[0].divForMonth, 'monthName'),
                        'data1': _.pluck(data2[0].divForMonth, 'percent_Leave'),
                        'data2': _.pluck(data2[0].divForMonth, 'target_Leave'),
                    }

                    dataHighcharts3 = {
                        'text': _.pluck(data3[0].depForMonth, 'monthName'),
                        'data1': _.pluck(data3[0].depForMonth, 'percent_OT'),
                        'data2': _.pluck(data3[0].depForMonth, 'target_OT'),
                    }
                } else {
                    var data1 = _.where(dataAll[2].unitSummarize, { divID: m });
                    var data2 = _.where(dataAll[2].unitLeave, { divID: m });
                    var data3 = _.where(dataAll[2].unitOvertime, { divID: m });
                    data1 = _.where(data1, { unitName: n });
                    data2 = _.where(data2, { unitName: n });
                    data3 = _.where(data3, { unitName: n });

                    dataHighcharts1 = {
                        'text': _.pluck(data1[0].monthForUnit, 'monthName'),
                        'data1': _.pluck(data1[0].monthForUnit, 'totalWorkTime'),
                        'data2': _.pluck(data1[0].monthForUnit, 'ot_Normal_OT'),
                        'data3': _.pluck(data1[0].monthForUnit, 'ot_Offday_Normal'),
                        'data4': _.pluck(data1[0].monthForUnit, 'ot_Offday_OT'),
                        'data5': _.pluck(data1[0].monthForUnit, 'actual_Leave'),
                        'data6': _.pluck(data1[0].monthForUnit, 'actual_Normal_WorkTime'),
                    }

                    dataHighcharts2 = {
                        'text': _.pluck(data2[0].unitForMonth, 'monthName'),
                        'data1': _.pluck(data2[0].unitForMonth, 'percent_Leave'),
                        'data2': _.pluck(data2[0].unitForMonth, 'target_Leave'),
                    }

                    dataHighcharts3 = {
                        'text': _.pluck(data3[0].unitForMonth, 'monthName'),
                        'data1': _.pluck(data3[0].unitForMonth, 'percent_OT'),
                        'data2': _.pluck(data3[0].unitForMonth, 'target_OT'),
                    }
                }

                self.highcharts1Edit(dataHighcharts1,m,n);
                self.highcharts2Edit(dataHighcharts2,m,n);
                self.highcharts3Edit(dataHighcharts3,m,n);
            }

            this.highcharts1Edit = function (n,m,v) {
                Highcharts.chart('container1', {
                    chart: {
                        type: 'column'
                    },

                    title: {
                        text: 'ภาพรวมการทำงานของแผนก ' + v,
                    },

                    xAxis: {
                        categories: n.text,
                    },
                    yAxis: {
                        allowDecimals: false,
                        min: 0,
                        title: {
                            text: null
                        }
                    },
                    tooltip: {
                        shared: true
                    },
                    plotOptions: {
                        column: {
                            stacking: 'normal'
                        },
                        series: {
                            dataLabels: {
                                enabled: true,
                                format: '{point.y:,.0f}'
                            }
                        }
                    },
                    exporting: {
                        enabled: true,
                        buttons: [{
                            text: 'Back',
                            onclick: function () {
                                self.getHighchartsAll(m);
                            },
                            theme: {
                                'stroke-width': 1,
                                stroke: 'silver',
                                r: 0,
                                states: {
                                    select: {
                                        stroke: '#039',
                                        fill: '#a4edba'
                                    }
                                }
                            }
                        }]
                    },
                    credits: {
                        enabled: false
                    },
                    series: [{
                        name: 'เวลาที่ต้องทำงานทั้งหมด',
                        color: 'rgb(83, 130, 52)',
                        data: n.data1,
                        stack: 'column1'
                    }, {
                        name: 'OT หลังเลิกงาน วันหยุด',
                        color: 'rgb(193, 151, 223)',
                        data: n.data4,
                        stack: 'column2'
                    }, {
                        name: 'OT เวลาปกติ วันหยุด',
                        color: 'rgb(172, 116, 213)',
                        data: n.data3,
                        stack: 'column2'
                    }, {
                        name: 'OT หลังเลิกงาน วันปกติ',
                        color: 'rgb(155, 193, 230)',
                        data: n.data2,
                        stack: 'column2'
                    }, {
                        name: 'เวลามาทำงานจริง',
                        color: 'rgb(198, 224, 179)',
                        data: n.data6,
                        stack: 'column3'
                    }, {
                        name: 'เวลาการลางาน',
                        color: 'rgb(254, 0, 0)',
                        data: n.data5,
                        stack: 'column3'
                    },]
                });
            }

            this.highcharts2Edit = function (n,m,v) {
                Highcharts.chart('container2', {
                    title: {
                        text: '% การลางานของแผนก ' + v,
                    },
                    xAxis: {
                        categories: n.text,
                    },
                    exporting: {
                        enabled: true,
                        buttons: [{
                            text: 'Back',
                            onclick: function () {
                                self.getHighchartsAll(m);
                            },
                            theme: {
                                'stroke-width': 1,
                                stroke: 'silver',
                                r: 0,
                                states: {
                                    select: {
                                        stroke: '#039',
                                        fill: '#a4edba'
                                    }
                                }
                            }
                        }]
                    },
                    plotOptions: {
                        series: {
                            dataLabels: {
                                enabled: true,
                                format: '{point.y:,.2f}%'
                            }
                        }
                    },
                    credits: {
                        enabled: false
                    },
                    tooltip: {
                        pointFormat: '{series.name} : <b>{point.y:,.2f}%</b>'
                    },
                    series: [{
                        type: 'column',
                        name: 'Percent Leave',
                        data: n.data1,
                    }, {
                        type: 'spline',
                        name: 'Target Leave',
                        data: n.data2,
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[3],
                            fillColor: 'white'
                        }
                    }]
                });
            }

            this.highcharts3Edit = function (n,m,v) {
                Highcharts.chart('container3', {
                    title: {
                        text: '% การทำงานล่วงเวลาของแผนก ' + v,
                    },
                    xAxis: {
                        categories: n.text,
                    },
                    exporting: {
                        enabled: true,
                        buttons: [{
                            text: 'Back',
                            onclick: function () {
                                self.getHighchartsAll(m);
                            },
                            theme: {
                                'stroke-width': 1,
                                stroke: 'silver',
                                r: 0,
                                states: {
                                    select: {
                                        stroke: '#039',
                                        fill: '#a4edba'
                                    }
                                }
                            }
                        }]
                    },
                    plotOptions: {
                        series: {
                            dataLabels: {
                                enabled: true,
                                format: '{point.y:,.2f}%'
                            }
                        }
                    },
                    credits: {
                        enabled: false
                    },
                    tooltip: {
                        pointFormat: '{series.name} : <b>{point.y:,.2f}%</b>'
                    },
                    series: [{
                        type: 'column',
                        name: 'Percent OT',
                        data: n.data1,
                    }, {
                        type: 'spline',
                        name: 'Target OT',
                        data: n.data2,
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[3],
                            fillColor: 'white'
                        }
                    }]
                });
            }

            self.getYear();

        }]);