// Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", "$scope",
        function ($http, $scope) {
            var self = this;

            $('#table1 tfoot th').each(function () {
                $(this).html('<div><input class="search" type="text" placeholder="Search" /></div>');
            });

            $('#table1 tfoot td:nth-of-type(2)').each(function () {
                $(this).html('<div><input class="checkbox" type="checkbox" style="margin-top:8px;margin-right:7px;" id="inputDateCheckBox1" /></div>');
            });

            $('#table1 tfoot td:nth-of-type(4)').each(function () {
                $(this).html('<div><input class="checkbox" type="checkbox" style="margin-top:8px;margin-right:7px;" id="inputDateCheckBox2" /></div>');
            });

            var table1 = $("#table1").DataTable({
                'initComplete': function () {
                    this.api().columns().every(function () {
                        var that = this;
                        $('input.search', this.footer()).on('keyup change clear', function () {
                            if (that.search() !== this.value) {
                                that
                                    .search(this.value)
                                    .draw();
                            }
                        });
                        $('input.checkbox', this.footer()).on('click', function () {
                            that.search('').draw();
                            if (that[0][0] == 4) {
                                that.columns(6).search('').draw();
                            }

                            if (that[0][0] == 6) {
                                that.columns(4).search('').draw();
                            }

                            if (document.getElementById('inputDateCheckBox1').checked == true) {
                                that.columns(4)
                                    .search('^\\b0\\b$', true, false)
                                    .draw();
                            } else if(document.getElementById('inputDateCheckBox2').checked == true) {
                                that.columns(6)
                                    .search('^\\b0\\b$', true, false)
                                    .draw();
                            }

                        });
                    });
                },
                'buttons': [
                    {
                        "extend": 'excelHtml5',
                        "text": 'Excel',
                        "className": 'btn btn-primary',
                        "filename": function () { return 'ResetMachice_' + returnDate(new Date(), 8); },
                        "exportOptions": {
                            'columns': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                            'format': {
                                'body': function (data, column, row) {
                                    if (row == 3 || row == 4 || row == 5 || row == 6 || row == 7 || row == 8) {
                                        return returnNumber(data, 3);
                                    } else {
                                        return data;
                                    }
                                }
                            }
                        },
                        customize: function (xlsx) {
                            setSheetName(xlsx, 'sheet1');
                            addSheet(xlsx, '#table1', 'Reset Machice', 'sheet2', '2');
                        }
                    }
                ],
                'columnDefs': [
                    { 'targets': [0, 4, 5, 6, 7, 8, 9, 10, 11], 'orderable': false, },
                    { "targets": [11], "visible": false },
                ],
                'order': [[1, 'asc']],
                "autoWidth": false,
                "pageLength": 25,
                "dom": "<'row'<'btn btnLeft'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr>>" +
                    "<'row'<'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'<'input-group'<'mt-2'l><'ml-1'i>>><'col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'p>>",
            });

            function setSheetName(xlsx, name) {
                if (name.length > 0) {
                    var source = xlsx.xl['workbook.xml'].getElementsByTagName('sheet')[0];
                    source.setAttribute('name', name);
                }
            }

            function addSheet(xlsx, table, title, name, sheetId) {
                var source = xlsx['[Content_Types].xml'].getElementsByTagName('Override')[1];
                var clone = source.cloneNode(true);
                clone.setAttribute('PartName', '/xl/worksheets/sheet2.xml');
                xlsx['[Content_Types].xml'].getElementsByTagName('Types')[0].appendChild(clone);
                var source = xlsx.xl._rels['workbook.xml.rels'].getElementsByTagName('Relationship')[0];
                var clone = source.cloneNode(true);
                clone.setAttribute('Id', 'rId3');
                clone.setAttribute('Target', 'worksheets/sheet2.xml');
                xlsx.xl._rels['workbook.xml.rels'].getElementsByTagName('Relationships')[0].appendChild(clone);
                var source = xlsx.xl['workbook.xml'].getElementsByTagName('sheet')[0];
                var clone = source.cloneNode(true);
                clone.setAttribute('name', name);
                clone.setAttribute('sheetId', sheetId);
                clone.setAttribute('r:id', 'rId3');
                xlsx.xl['workbook.xml'].getElementsByTagName('sheets')[0].appendChild(clone);
                var newSheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
                    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:x14ac="http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac" mc:Ignorable="x14ac">' +
                    getTableData(table, title) +

                    '</worksheet>';

                xlsx.xl.worksheets['sheet2.xml'] = $.parseXML(newSheet);

            }

            function getTableData(table, title) {
                var header = ['Task ID', 'Order ID', 'Product ID', 'Product Name', 'Operation Type', 'Open Quantity', 'Open Quantity Uom']
                var table = $(table).DataTable();
                var rowNum = 1;
                var mergeCells = '';
                var ws = '';

                ws += buildCols(header);
                ws += '<sheetData>';

                if (title.length > 0) {
                    ws += buildRow([title], rowNum, 51);
                    rowNum++;

                    mergeCol = ((header.length - 1) + 10).toString(36).toUpperCase();

                    mergeCells = '<mergeCells count="1">' +
                        '<mergeCell ref="A1:' + mergeCol + '1"/>' +
                        '</mergeCells>';
                }

                ws += buildRow(header, rowNum, 2);
                rowNum++;

                table.rows().every(function (rowIdx, tableLoop, rowLoop) {
                    var data = this.data();
                    var d = JSON.parse(data[11]);
                    for (var i = 0; i < d.length; i++) {
                        var dl = [d[i].taskID, d[i].productionOrderID, d[i].inputProductID, d[i].inputProductText, d[i].operationTypeText, returnNumber(d[i].openQuantity,3), d[i].openQuantityUom];
                        ws += buildRow(dl, rowNum, '');
                        rowNum++;
                    }
                });

                ws += '</sheetData>' + mergeCells;

                return ws;

            }

            function buildCols(data) {
                var cols = '<cols>';
                for (i = 0; i < data.length; i++) {
                    colNum = i + 1;
                    cols += '<col min="' + colNum + '" max="' + colNum + '" width="20" customWidth="1"/>';
                }

                cols += '</cols>';

                return cols;
            }

            function buildRow(data, rowNum, styleNum) {
                var style = styleNum ? ' s="' + styleNum + '"' : '';

                var row = '<row r="' + rowNum + '">';
                for (i = 0; i < data.length; i++) {
                    colNum = (i + 10).toString(36).toUpperCase();

                    var cr = colNum + rowNum;

                    row += '<c t="inlineStr" r="' + cr + '"' + style + '>' +
                        '<is>' +
                        '<t>' + data[i] + '</t>' +
                        '</is>' +
                        '</c>';
                }
                row += '</row>';
                return row;
            }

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
                    url: linkAPI() + '/apiTLP/PlanCrimping_RequestMaterial/Simulate_RequestMaterialPlan/' + document.getElementById('selectNumber').value,
                }).then(function successCallback(response) {
                    table1.clear().draw();
                    var dataTable1 = [];
                    for (var i = 0; i < response.data.length; i++) {
                        var col = [];
                        col[0] = self.returnDataTable1(response.data[i], i, 0);
                        col[1] = response.data[i].inputType;
                        col[2] = response.data[i].inputProductID;
                        col[3] = response.data[i].inputProductText;
                        col[4] = returnNumber(response.data[i].sumOpenQty, 7);
                        col[5] = returnNumber(response.data[i].stockQty, 7);
                        col[6] = returnNumber(response.data[i].packing, 7);
                        col[7] = returnNumber(response.data[i].diffRequest, 7);
                        col[8] = returnNumber(response.data[i].calPack, 7);
                        col[9] = returnNumber(response.data[i].calTotalQty, 7);
                        col[10] = response.data[i].openQuantityUom;
                        col[11] = JSON.stringify(response.data[i].inputOrderDetail);
                        dataTable1[i] = col;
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

            this.clickGetDataTable1 = function () {
                self.getDataTable1();
            }

            this.returnDataTable1 = function (data, index, col) {
                var r = '';
                switch (col) {
                    case 0:
                        r = '<button class="btn o" id="t1btn' + index + '" style="padding: 0rem"><img id="t1img' + index + '" src="../../Images/details_open.png" /></button>';
                        break;
                }
                return r;
            }

            function formatTable1(d) {
                var d1 = JSON.parse(d[11]);
                var r = '<div class="row m-3" >' +
                    '<div class="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">' +
                    '<table id="table2" border="0" style="width: 100%;padding: 2px 2px 2px 2px;"><thead>' +
                    '<tr>' +
                    '<th style="padding: 2px 2px 2px 2px;">Task ID</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Order ID</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Product ID</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Product Name</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Operation Type</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Open Quantity</th>' +
                    '<th style="padding: 2px 2px 2px 2px;">Open Quantity Uom</th>' +
                    '</tr></thead><tbody>';

                for (var i = 0; i < d1.length; i++) {
                    r += '<tr >' +
                        '<td style="text-align:center">' + d1[i].taskID + '</td>' +
                        '<td style="text-align:center">' + d1[i].productionOrderID + '</td>' +
                        '<td style="text-align:center">' + d1[i].inputProductID + '</td>' +
                        '<td style="text-align:left">' + d1[i].inputProductText + '</td>' +
                        '<td style="text-align:center">' + d1[i].operationTypeText + '</td>' +
                        '<td style="text-align:right">' + returnNumber(d1[i].openQuantity, 7) + '</td>' +
                        '<td style="text-align:center">' + d1[i].openQuantityUom + '</td>' +
                        '</tr>';
                }
                r += '</tbody></table>' +
                    '</div></div >';

                return r
            }

            $('#table1 tbody').on('click', 'tr td:nth-of-type(1) button', function () {
                var index = table1.row($(this).parents('tr')).index();
                var data = table1.row(index).data();
                var tr = $(this).closest('tr');
                var row = table1.row(tr);
                if (document.getElementById("t1btn" + index).className == "btn o") {
                    document.getElementById("t1btn" + index).className = "btn c"
                    document.getElementById('t1img' + index).src = "../../Images/details_close.png"
                    row.child(formatTable1(data)).show();
                } else {
                    document.getElementById("t1btn" + index).className = "btn o"
                    document.getElementById('t1img' + index).src = "../../Images/details_open.png"
                    row.child.hide();
                }
            });

            $('#table1 tfoot').on('click', 'tr td:nth-of-type(2) input', function () {
                if (document.getElementById('inputDateCheckBox2').checked == true) {
                    document.getElementById('inputDateCheckBox2').checked = false;
                }
            });

            $('#table1 tfoot').on('click', 'tr td:nth-of-type(4) input', function () {
                if (document.getElementById('inputDateCheckBox1').checked == true) {
                    document.getElementById('inputDateCheckBox1').checked = false;
                }
            });


            document.getElementById("divLoading").style.display = "none";
        }]);
