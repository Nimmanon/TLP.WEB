//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window','$timeout',
        function ($http, $scope, $window, $timeout) {
            var self = this;

            var now = new Date();

            this.modalMessage = {
                "method": "",
                "url": "",
                "status": "",
                "statusText": "",
                "xhrStatus": "",
                "data": "",
            };

            $timeout(function () {
                $('#monthPick').datepicker({
                    format: "mm/yyyy",
                    startView: "months",
                    minViewMode: "months",
                    autoclose: true
                });

                $('#monthPick').datepicker('setDate', ("0" + (now.getMonth() + 1)).slice(-2) + "/" + now.getFullYear());
            }, 0);

            this.clickGetDataApi1 = function () {

                let monthText = document.getElementById("monthPick").value; // mm/yyyy
                if (!monthText) return;

                let parts = monthText.split("/");
                let month = parseInt(parts[0]);
                let year = parseInt(parts[1]);

                // สร้างวันที่เริ่มของเดือน
                let firstDay = new Date(year, month - 1, 1);
                let lastDay = new Date(year, month, 0);
                let totalDays = lastDay.getDate();

                // สร้างตารางปฏิทิน
                let html = "<table class='calendar-table'>";
                html += "<thead><tr>";
                let days = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];
                days.forEach(d => html += "<th>" + d + "</th>");
                html += "</tr></thead><tbody>";

                let dayOfWeek = firstDay.getDay();
                let date = 1;

                html += "<tr>";

                // ช่องว่างก่อนวันแรก
                for (let i = 0; i < dayOfWeek; i++) {
                    html += "<td></td>";
                }

                // วนวันในเดือน
                for (let d = dayOfWeek; d < 7; d++) {
                    html += "<td>" + date + "</td>";
                    date++;
                }

                html += "</tr>";

                // สัปดาห์ถัดไป
                while (date <= totalDays) {
                    html += "<tr>";
                    for (let i = 0; i < 7; i++) {
                        if (date <= totalDays) {
                            html += "<td>" + date + "</td>";
                        } else {
                            html += "<td></td>";
                        }
                        date++;
                    }
                    html += "</tr>";
                }

                html += "</tbody></table>";

                document.getElementById("calendarContainer").innerHTML = html;
            }



            document.getElementById("divLoading").style.display = "none";
        }]);

