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
                document.getElementById("divLoading").style.display = "none";
            }

            this.clickGetDataAll = function () {
                document.getElementById("divLoading").style.display = "block";
                self.getDataAll();
            }

            this.getDataAll = function () {
                $http({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: linkAPI() + '/apiTLP/Dashboard_HumanResource/AttendanceByDepartment/' + self.optionYear.select.value,
                }).then(function successCallback(response) {
                    dataAll = response.data;
                    self.highcharts1();
                    self.highcharts2();
                    self.highcharts3();
                    self.highcharts4();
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

            this.highcharts1 = function () {
                var indexPD = _.indexOf(_.pluck(dataAll.depSummarize, 'depName'), 'ผลิต')

                var dataHighcharts1 = {
                    'text': _.pluck(dataAll.depSummarize, 'depName'),
                    'data1': _.pluck(dataAll.depSummarize, 'totalWorkTime'),
                    'data2': _.pluck(dataAll.depSummarize, 'ot_Normal_OT'),
                    'data3': _.pluck(dataAll.depSummarize, 'ot_Offday_Normal'),
                    'data4': _.pluck(dataAll.depSummarize, 'ot_Offday_OT'),
                    'data5': _.pluck(dataAll.depSummarize, 'actual_Leave'),
                    'data6': _.pluck(dataAll.depSummarize, 'actual_Normal_WorkTime'),
                }

                dataHighcharts1.text.splice(indexPD, 1)
                dataHighcharts1.data1.splice(indexPD, 1)
                dataHighcharts1.data2.splice(indexPD, 1)
                dataHighcharts1.data3.splice(indexPD, 1)
                dataHighcharts1.data4.splice(indexPD, 1)
                dataHighcharts1.data5.splice(indexPD, 1)
                dataHighcharts1.data6.splice(indexPD, 1)

                Highcharts.chart('container1', {
                    chart: {
                        type: 'column'
                    },

                    title: {
                        text: 'ภาพรวมการทำงาน'
                    },

                    xAxis: {
                        categories: dataHighcharts1.text,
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
                                        self.highchartsEdit(this.category);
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
                        data: dataHighcharts1.data1,
                        stack: 'column1'
                    }, {
                        name: 'OT หลังเลิกงาน วันหยุด',
                        cursor: 'pointer',
                        color: 'rgb(193, 151, 223)',
                        data: dataHighcharts1.data4,
                        stack: 'column2'
                    }, {
                        name: 'OT เวลาปกติ วันหยุด',
                        cursor: 'pointer',
                        color: 'rgb(172, 116, 213)',
                        data: dataHighcharts1.data3,
                        stack: 'column2'
                    }, {
                        name: 'OT หลังเลิกงาน วันปกติ',
                        cursor: 'pointer',
                        color: 'rgb(155, 193, 230)',
                        data: dataHighcharts1.data2,
                        stack: 'column2'
                    }, {
                        name: 'เวลามาทำงานจริง',
                        cursor: 'pointer',
                        color: 'rgb(198, 224, 179)',
                        data: dataHighcharts1.data6,
                        stack: 'column3'
                    }, {
                        name: 'เวลาการลางาน',
                        cursor: 'pointer',
                        color: 'rgb(254, 0, 0)',
                        data: dataHighcharts1.data5,
                        stack: 'column3'
                    },]
                });
            }

            this.highcharts2 = function () {
                var indexPD = _.indexOf(_.pluck(dataAll.depSummarize, 'depName'), 'ผลิต')

                var dataHighcharts2 = {
                    'text': [dataAll.depSummarize[indexPD].depName],
                    'data1': [dataAll.depSummarize[indexPD].totalWorkTime],
                    'data2': [dataAll.depSummarize[indexPD].ot_Normal_OT],
                    'data3': [dataAll.depSummarize[indexPD].ot_Offday_Normal],
                    'data4': [dataAll.depSummarize[indexPD].ot_Offday_OT],
                    'data5': [dataAll.depSummarize[indexPD].actual_Leave],
                    'data6': [dataAll.depSummarize[indexPD].actual_Normal_WorkTime],
                }

                Highcharts.chart('container2', {
                    chart: {
                        type: 'column'
                    },

                    title: {
                        text: 'ภาพรวมการทำงาน'
                    },

                    xAxis: {
                        categories: dataHighcharts2.text,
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
                                        self.highchartsEdit(this.category);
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
                        data: dataHighcharts2.data1,
                        stack: 'column1'
                    }, {
                        name: 'OT หลังเลิกงาน วันหยุด',
                        cursor: 'pointer',
                        color: 'rgb(193, 151, 223)',
                        data: dataHighcharts2.data4,
                        stack: 'column2'
                    }, {
                        name: 'OT เวลาปกติ วันหยุด',
                        cursor: 'pointer',
                        color: 'rgb(172, 116, 213)',
                        data: dataHighcharts2.data3,
                        stack: 'column2'
                    }, {
                        name: 'OT หลังเลิกงาน วันปกติ',
                        cursor: 'pointer',
                        color: 'rgb(155, 193, 230)',
                        data: dataHighcharts2.data2,
                        stack: 'column2'
                    }, {
                        name: 'เวลามาทำงานจริง',
                        cursor: 'pointer',
                        color: 'rgb(198, 224, 179)',
                        data: dataHighcharts2.data6,
                        stack: 'column3'
                    }, {
                        name: 'เวลาการลางาน',
                        cursor: 'pointer',
                        color: 'rgb(254, 0, 0)',
                        data: dataHighcharts2.data5,
                        stack: 'column3'
                    },]
                });
            }

            this.highcharts3 = function () {

                var dataHighcharts3 = {
                    'text': _.pluck(dataAll.depLeave, 'depName'),
                    'data1': _.pluck(dataAll.depLeave, 'percent_Leave'),
                    'data2': _.pluck(dataAll.depLeave, 'target_Leave'),
                }

                Highcharts.chart('container3', {
                    title: {
                        text: '% การลางาน'
                    },
                    xAxis: {
                        categories: dataHighcharts3.text,
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    tooltip: {
                        pointFormat: '{series.name} : <b>{point.y:,.2f}</b>'
                    },
                    plotOptions: {
                        series: {
                            point: {
                                events: {
                                    click: function (event) {
                                        self.highchartsEdit(this.category);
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
                        data: dataHighcharts3.data1,
                    }, {
                        type: 'spline',
                        name: 'Target Leave',
                        cursor: 'pointer',
                        data: dataHighcharts3.data2,
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[3],
                            fillColor: 'white'
                        }
                    }]
                });
            }

            this.highcharts4 = function () {
                var dataHighcharts4 = {
                    'text': _.pluck(dataAll.depOvertime, 'depName'),
                    'data1': _.pluck(dataAll.depOvertime, 'percent_OT'),
                    'data2': _.pluck(dataAll.depOvertime, 'target_OT'),
                    'data3': [],
                }

                Highcharts.chart('container4', {
                    title: {
                        text: '% การทำงานล่วงเวลา'
                    },
                    xAxis: {
                        categories: dataHighcharts4.text,
                    },
                    exporting: {
                        enabled: false
                    },
                    credits: {
                        enabled: false
                    },
                    tooltip: {
                        pointFormat: '{series.name} : <b>{point.y:,.2f}</b>'
                    },
                    plotOptions: {
                        series: {
                            point: {
                                events: {
                                    click: function (event) {
                                        self.highchartsEdit(this.category);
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
                        data: dataHighcharts4.data1,
                    }, {
                        type: 'spline',
                        name: 'Target OT',
                        cursor: 'pointer',
                        data: dataHighcharts4.data2,
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[3],
                            fillColor: 'white'
                        }
                    }]
                });
            }

            this.highchartsEdit = function (n) {
                document.getElementById('div1').classList.remove('col-xl-9');
                document.getElementById('div1').classList.add('col-xl-12');
                document.getElementById('div2').style.display = "none";
                document.getElementById('container2').innerHTML = ''
                self.highcharts1Edit(n);
                self.highcharts3Edit(n);
                self.highcharts4Edit(n);
            }

            this.highcharts1Edit = function (n) {
                var d = _.where(dataAll.depSummarize, { depName: n });

                var dataHighcharts1 = {
                    'text': _.pluck(d[0].monthForDep, 'monthName'),
                    'data1': _.pluck(d[0].monthForDep, 'totalWorkTime'),
                    'data2': _.pluck(d[0].monthForDep, 'ot_Normal_OT'),
                    'data3': _.pluck(d[0].monthForDep, 'ot_Offday_Normal'),
                    'data4': _.pluck(d[0].monthForDep, 'ot_Offday_OT'),
                    'data5': _.pluck(d[0].monthForDep, 'actual_Leave'),
                    'data6': _.pluck(d[0].monthForDep, 'actual_Normal_WorkTime'),
                }

                Highcharts.chart('container1', {
                    chart: {
                        type: 'column'
                    },

                    title: {
                        text: 'ภาพรวมการทำงานของฝ่าย ' + n
                    },

                    xAxis: {
                        categories: dataHighcharts1.text,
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
                                self.highcharts();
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
                        data: dataHighcharts1.data1,
                        stack: 'column1'
                    }, {
                        name: 'OT หลังเลิกงาน วันหยุด',
                        color: 'rgb(193, 151, 223)',
                        data: dataHighcharts1.data4,
                        stack: 'column2'
                    }, {
                        name: 'OT เวลาปกติ วันหยุด',
                        color: 'rgb(172, 116, 213)',
                        data: dataHighcharts1.data3,
                        stack: 'column2'
                    }, {
                        name: 'OT หลังเลิกงาน วันปกติ',
                        color: 'rgb(155, 193, 230)',
                        data: dataHighcharts1.data2,
                        stack: 'column2'
                    }, {
                        name: 'เวลามาทำงานจริง',
                        color: 'rgb(198, 224, 179)',
                        data: dataHighcharts1.data6,
                        stack: 'column3'
                    }, {
                        name: 'เวลาการลางาน',
                        color: 'rgb(254, 0, 0)',
                        data: dataHighcharts1.data5,
                        stack: 'column3'
                    },]
                });
            }

            this.highcharts3Edit = function (n) {
                var d = _.where(dataAll.depLeave, { depName: n });
                var dataHighcharts3 = {
                    'text': _.pluck(d[0].depForMonth, 'monthName'),
                    'data1': _.pluck(d[0].depForMonth, 'percent_Leave'),
                    'data2': _.pluck(d[0].depForMonth, 'target_Leave'),
                }

                Highcharts.chart('container3', {
                    title: {
                        text: '% การลางานของฝ่าย ' + n,
                    },
                    xAxis: {
                        categories: dataHighcharts3.text,
                    },
                    exporting: {
                        enabled: true,
                        buttons: [{
                            text: 'Back',
                            onclick: function () {
                                self.highcharts();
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
                        pointFormat: '{series.name} : <b>{point.y:,.2f}</b>'
                    },
                    series: [{
                        type: 'column',
                        name: 'Percent Leave',
                        data: dataHighcharts3.data1,
                    }, {
                        type: 'spline',
                        name: 'Target Leave',
                        data: dataHighcharts3.data2,
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[3],
                            fillColor: 'white'
                        }
                    }]
                });
            }

            this.highcharts4Edit = function (n) {
                var d = _.where(dataAll.depOvertime, { depName: n });
                var dataHighcharts4 = {
                    'text': _.pluck(d[0].depForMonth, 'monthName'),
                    'data1': _.pluck(d[0].depForMonth, 'percent_OT'),
                    'data2': _.pluck(d[0].depForMonth, 'target_OT'),
                }

                Highcharts.chart('container4', {
                    title: {
                        text: '% การทำงานล่วงเวลาของฝ่าย ' + n,
                    },
                    xAxis: {
                        categories: dataHighcharts4.text,
                    },
                    exporting: {
                        enabled: true,
                        buttons: [{
                            text: 'Back',
                            onclick: function () {
                                self.highcharts();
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
                        pointFormat: '{series.name} : <b>{point.y:,.2f}</b>'
                    },
                    series: [{
                        type: 'column',
                        name: 'Percent OT',
                        data: dataHighcharts4.data1,
                    }, {
                        type: 'spline',
                        name: 'Target OT',
                        data: dataHighcharts4.data2,
                        marker: {
                            lineWidth: 2,
                            lineColor: Highcharts.getOptions().colors[3],
                            fillColor: 'white'
                        }
                    }]
                });
            }

            this.highcharts = function () {
                document.getElementById('div1').classList.remove('col-xl-12');
                document.getElementById('div1').classList.add('col-xl-9');
                document.getElementById('div2').style.display = "block";
                document.getElementById('container2').innerHTML = ''
                self.highcharts1();
                self.highcharts2();
                self.highcharts3();
                self.highcharts4();
            }

            self.getYear();

        }]);