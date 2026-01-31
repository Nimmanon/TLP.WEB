// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope',
        function ($http, $scope) {
            var self = this;
            var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }
            var string = window.location.search.replace('?', '');
            var n = Base64.decode(string);
            var startTime = null;
            var endTime = '';
            var sver = 0;

            this.showData = '';
            this.startTime = '';
            this.endTime = '';

            this.dataTextColor = {
                'text': '',
                'color': ''
            };

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            this.loadWindow = function () {
                if (n == '') {
                    window.open('QualityProblem', '_self');
                } else {
                    self.showData = JSON.parse(n);
                    self.showData.ngTask = JSON.parse(self.showData.ngTask);
                    self.showData.ngTask.taskQty = self.returnNumber(self.showData.ngTask.taskQty, 0)
                    if (self.showData.ngTask.id == 0) {
                        var date = new Date();
                        self.startTime = date.toLocaleString("pt-BR");
                        startTime = setInterval(nextStartTime, 1000);
                        self.dataTextColor.text = 'บันทึกเวลา';
                        self.dataTextColor.color = 0;
                    } else {
                        self.dataTextColor.text = 'จบเวลาการบันทึกเวลา';
                        self.dataTextColor.color = 1;
                        var date = new Date(self.showData.ngTask.startTime);
                        self.startTime = date.toLocaleString("pt-BR");
                        document.getElementById('divDisplayTime').style.display = "block"
                        date = new Date();
                        self.endTime = date.toLocaleString("pt-BR");
                        endTime = setInterval(nextEndTime, 1000);
                    }
                    document.getElementById("divLoading").style.display = "none";
                }
            }

            this.inputBlurTaskQty = function (n) {
                if (n == '') {
                    n = 0;
                    self.showData.ngTask.taskQty = self.returnNumber(n, 0);
                }
            }

            this.inputChangeTaskQty = function (n) {
                if (n != '') {
                    n = self.returnNumber(n, 0);
                    self.showData.ngTask.taskQty = n;
                }
            }

            this.buttonClickNextQP = function () {
                window.open('QualityProblem', '_self');
            }

            this.buttonClickStopTime = function () {
                delete self.showData.ngTask.qA_Problem_DocLine_Ng;
                self.showData.ngTask.taskQty = self.returnNumber(self.showData.ngTask.taskQty, 2)
                var d = '';
                var r = '';
                var m = '';
                if (self.showData.ngTask.id == 0) {
                    m = 'POST';
                    r = linkAPI() + '/apiTLP/ProblemNg/CreateQA_Problem_NgTask'
                    sver = 0;
                } else {
                    m = 'PUT';
                    r = linkAPI() + '/apiTLP/ProblemNg/UpdateQA_Problem_NgTask'
                    sver = 1;
                }
                var d = JSON.stringify(self.showData.ngTask)
                $http({
                    method: m,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'x-csrf-token': 'fetch'
                    },
                    url: r,
                    data: d,
                }).then(function successCallback(response) {
                    if (sver == 0) {
                        clearInterval(startTime);
                        var date = new Date();
                        self.endTime = date.toLocaleString("pt-BR");
                        endTime = setInterval(nextEndTime, 1000);
                        document.getElementById('divDisplayTime').style.display = "block"
                        self.showData.ngTask = response.data;
                        self.dataTextColor.text = 'จบเวลาการบันทึกเวลา';
                        self.dataTextColor.color = 1;
                        setTimeout(function () { $scope.$apply(); }, 100);
                    }
                    if (sver == 1) {
                        clearInterval(endTime);
                        document.getElementById('divDisplayTime').style.display = "block"
                        window.open('QualityProblem', '_self');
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
                    document.getElementById("divLoading").style.display = "none";
                });
            }

            this.returnNumber = function (n, m) {
                var r = '';
                n = n.toString();
                n = n.replace(/[^0-9\.]+/g, '')
                switch (m) {
                    case 0://#,### string
                        n = parseFloat(n).toFixed(0);
                        r = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                        break;
                    case 1://#,###.## string
                        n = parseFloat(n).toFixed(2);
                        r = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                        break;
                    case 2://#### int
                        r = parseInt(n)
                        break;
                    case 3://####.## float
                        r = parseFloat(n)
                        break;
                    case 4://#,###.# string
                        n = parseFloat(n).toFixed(1);
                        r = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                        break;
                    case 5://#,###.#### string
                        n = parseFloat(n).toFixed(4);
                        r = n.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
                        break;
                    case 6://#,###.### string
                        n = parseFloat(n).toFixed(3);
                        r = n.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
                        break;
                }
                return r;
            }

            function nextStartTime() {
                var date = new Date();
                self.startTime = date.toLocaleString("pt-BR");
                $scope.$apply();
            }

            function nextEndTime() {
                var date = new Date();
                self.endTime = date.toLocaleString("pt-BR");
                $scope.$apply();
            }

            self.loadWindow();
        }]);