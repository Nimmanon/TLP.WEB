//Controllers.js
var app = angular.module("myApp", [])
    .controller("MainController", [
        "$http", '$scope', '$window',
        function ($http, $scope, $window) {
            var self = this;
            var getDataExcel = [];
            var dataJson = [];

            var table1 = $("#table1").DataTable({
                "buttons": [
                    {
                        'text': '<i class="fa-solid fa-file-arrow-down"></i> Data Json',
                        'className': 'btn btn-info mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.clickDataJson();
                        }
                    }, {
                        'text': '<i class="fa-solid fa-file-arrow-down"></i> Data Json Soap',
                        'className': 'btn btn-info mt-1 mr-1 mb-1',
                        'action': function (e, dt, node, config) {
                            self.clickDataJsonSoap();
                        }
                    }
                ],
                "ordering": false,
                "orderCellsTop": true,
                "pageLength": 25,
                "dom": "<'row'<'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'B><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'tr><'col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 mt-1'<'oneLine'<'input-group'li>>p>>",
            });

            document.getElementById('inputFile').addEventListener('change', function (e) {
                var selectedFile = event.target.files[0];
                if (selectedFile !== undefined) {
                    getDataExcel = [];
                    document.getElementById('labelFile').innerHTML = selectedFile.name
                    var fileReader = new FileReader();
                    fileReader.onload = function (event) {
                        var data = event.target.result;
                        var workbook = XLSX.read(data, {
                            type: "binary"
                        });
                        var pass = true;
                        workbook.SheetNames.forEach(function (y) {
                            var worksheet = workbook.Sheets[y];
                            var data1 = {
                                "externalID": "",
                                "siteID": "",
                                "transactionDateTime": "",
                                "externalItemID": "",
                                "sourceMaterialInternalID": "",
                                "sourceIdentifiedStockID": "",
                                "sourceLogisticsAreaID": "",
                                "targetMaterialInternalID": "",
                                "targetIdentifiedStockID": "",
                                "targetLogisticsAreaID": "",
                                "quantityunitCode": "",
                                "quantity": "",
                                "quantityTypeCode": "",
                            };
                            for (z in worksheet) {
                                switch (z) {
                                    case 'A1':
                                        if (worksheet[z].v.toUpperCase() != 'EXTERNALID') {
                                            pass = false;
                                        }
                                        break;
                                    case 'B1':
                                        if (worksheet[z].v.toUpperCase() != 'SITEID') {
                                            pass = false;
                                        }
                                        break;
                                    case 'C1':
                                        if (worksheet[z].v.toUpperCase() != 'TRANSACTIONDATETIME') {
                                            pass = false;
                                        }
                                        break;
                                    case 'D1':
                                        if (worksheet[z].v.toUpperCase() != 'EXTERNALITEMID') {
                                            pass = false;
                                        }
                                        break;
                                    case 'E1':
                                        if (worksheet[z].v.toUpperCase() != 'SOURCEMATERIALINTERNALID') {
                                            pass = false;
                                        }
                                        break;
                                    case 'F1':
                                        if (worksheet[z].v.toUpperCase() != 'SOURCEIDENTIFIEDSTOCKID') {
                                            pass = false;
                                        }
                                        break;
                                    case 'G1':
                                        if (worksheet[z].v.toUpperCase() != 'SOURCELOGISTICSAREAID') {
                                            pass = false;
                                        }
                                        break;
                                    case 'H1':
                                        if (worksheet[z].v.toUpperCase() != 'TARGETMATERIALINTERNALID') {
                                            pass = false;
                                        }
                                        break;
                                    case 'I1':
                                        if (worksheet[z].v.toUpperCase() != 'TARGETIDENTIFIEDSTOCKID') {
                                            pass = false;
                                        }
                                        break;
                                    case 'J1':
                                        if (worksheet[z].v.toUpperCase() != 'TARGETLOGISTICSAREAID') {
                                            pass = false;
                                        }
                                        break;
                                    case 'K1':
                                        if (worksheet[z].v.toUpperCase() != 'QUANTITYUNITCODE') {
                                            pass = false;
                                        }
                                        break;
                                    case 'L1':
                                        if (worksheet[z].v.toUpperCase() != 'QUANTITY') {
                                            pass = false;
                                        }
                                        break;
                                    case 'M1':
                                        if (worksheet[z].v.toUpperCase() != 'QUANTITYTYPECODE') {
                                            pass = false;
                                        }
                                        break;
                                }

                                if (pass) {
                                    if (!_.contains(['!ref', '!merges', 'A1', 'B1', 'C1', 'D1', 'E1', 'F1', 'G1', 'H1', 'I1', 'J1', 'K1', 'L1', 'M1'], z)) {
                                        var n = z.substring(0, 1);
                                        switch (n) {
                                            case 'A': data1.externalID = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'B': data1.siteID = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'C': data1.transactionDateTime = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'D': data1.externalItemID = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'E': data1.sourceMaterialInternalID = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'F': data1.sourceIdentifiedStockID = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'G': data1.sourceLogisticsAreaID = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'H': data1.targetMaterialInternalID = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'I': data1.targetIdentifiedStockID = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'J': data1.targetLogisticsAreaID = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'K': data1.quantityunitCode = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'L': data1.quantity = worksheet[z].v != '' ? worksheet[z].v : ''; break;
                                            case 'M': data1.quantityTypeCode = worksheet[z].v != '' ? worksheet[z].v : '';
                                                getDataExcel[getDataExcel.length] = data1;
                                                data1 = {
                                                    "externalID": "",
                                                    "siteID": "",
                                                    "transactionDateTime": "",
                                                    "externalItemID": "",
                                                    "sourceMaterialInternalID": "",
                                                    "sourceIdentifiedStockID": "",
                                                    "sourceLogisticsAreaID": "",
                                                    "targetMaterialInternalID": "",
                                                    "targetIdentifiedStockID": "",
                                                    "targetLogisticsAreaID": "",
                                                    "quantityunitCode": "",
                                                    "quantity": "",
                                                    "quantityTypeCode": "",
                                                };
                                                break;
                                        }
                                    }
                                } else {
                                    break;
                                }
                            }
                        });
                        self.dataTable1();
                        self.checkData();
                    };
                    fileReader.readAsBinaryString(selectedFile);
                }
            });

            this.dataTable1 = function () {
                table1.clear().draw();
                var dataTable1 = [];
                for (var i = 0; i < getDataExcel.length; i++) {
                    var col = [];
                    col[0] = getDataExcel[i].externalID;
                    col[1] = getDataExcel[i].siteID;
                    col[2] = returnDate(getDataExcel[i].transactionDateTime, 4);
                    col[3] = getDataExcel[i].externalItemID;
                    col[4] = getDataExcel[i].sourceMaterialInternalID;
                    col[5] = getDataExcel[i].sourceIdentifiedStockID;
                    col[6] = getDataExcel[i].sourceLogisticsAreaID;
                    col[7] = getDataExcel[i].targetMaterialInternalID;
                    col[8] = getDataExcel[i].targetIdentifiedStockID;
                    col[9] = getDataExcel[i].targetLogisticsAreaID;
                    col[10] = getDataExcel[i].quantityunitCode;
                    col[11] = returnNumber(getDataExcel[i].quantity, 6);
                    col[12] = getDataExcel[i].quantityTypeCode;
                    dataTable1[i] = col;
                }
                table1.rows.add(dataTable1).draw();
            }

            this.checkData = function () {
                if (getDataExcel.length != 0) {
                    var loop = _.union(_.pluck(getDataExcel, 'externalID'));
                    for (var i = 0; i < loop.length; i++) {
                        var data1 = {
                            "goodsAndActivityConfirmation": {
                                "externalID": "",
                                "siteID": "",
                                "transactionDateTime": "",
                                "inventoryChangeItemGoodsConsumptionInformationForChangeOfStock": []
                            }
                        }
                        var w = _.where(getDataExcel, { "externalID": loop[i] })
                        data1.goodsAndActivityConfirmation.externalID = w[0].externalID;
                        data1.goodsAndActivityConfirmation.siteID = w[0].siteID;
                        data1.goodsAndActivityConfirmation.transactionDateTime = w[0].transactionDateTime;
                        for (var l = 0; l < w.length; l++) {
                            var data2 = {
                                "externalItemID": "",
                                "ownerPartyInternalID": "TLP1",
                                "sourceMaterialInternalID": "",
                                "sourceInventoryRestrictedUseIndicator": false,
                                "sourceInventoryStockStatusCode": null,
                                "sourceIdentifiedStockID": "",
                                "sourceLogisticsAreaID": "",
                                "targetMaterialInternalID": "",
                                "targetInventoryRestrictedUseIndicator": false,
                                "targetInventoryStockStatusCode": null,
                                "targetIdentifiedStockID": "",
                                "targetLogisticsAreaID": "",
                                "inventoryItemChangeQuantity": {
                                    "quantity": 0,
                                    "quantityTypeCode": "",
                                },
                                "inventoryItemChangeSerialNumber": "",
                            }
                            data2.externalItemID = w[l].externalItemID;
                            data2.sourceMaterialInternalID = w[l].sourceMaterialInternalID;
                            data2.sourceIdentifiedStockID = w[l].sourceIdentifiedStockID;
                            data2.sourceLogisticsAreaID = w[l].sourceLogisticsAreaID;
                            data2.targetMaterialInternalID = w[l].targetMaterialInternalID;
                            data2.targetIdentifiedStockID = w[l].targetIdentifiedStockID;
                            data2.targetLogisticsAreaID = w[l].targetLogisticsAreaID;
                            data2.inventoryItemChangeQuantity.quantityunitCode = w[l].quantityunitCode;
                            data2.inventoryItemChangeQuantity.quantity = w[l].quantity;
                            data1.goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l] = data2;
                        }
                        dataJson[i] = data1
                    }
                }

            }

            this.clickDataJson = function () {
                var blob = new Blob([JSON.stringify(getDataExcel)], { type: "text/plain;charset=utf-8" });
                saveAs(blob, "testfile1.txt");
            }

            this.clickDataJsonSoap = function () {
                var blob = new Blob([JSON.stringify(dataJson)], { type: "text/plain;charset=utf-8" });
                saveAs(blob, "testfile1.txt");
            }

            this.clickGetTXT = function () {
                var t = ''

                for (var i = 0; i < dataJson.length; i++) {
                    var r = '';
                    r += '<GoodsAndActivityConfirmation>\n' +
                        '\t<ExternalID>' + dataJson[i].goodsAndActivityConfirmation.externalID + '</ExternalID>\n' +
                        '\t<SiteID>' + dataJson[i].goodsAndActivityConfirmation.siteID + '</SiteID>\n' +
                        '\t<TransactionDateTime timeZoneCode="UTC">' + dataJson[i].goodsAndActivityConfirmation.transactionDateTime + '</TransactionDateTime>\n';
                    for (var l = 0; l < dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock.length; l++) {
                        r += '\t<InventoryChangeItemGoodsConsumptionInformationForChangeOfStock>\n' +
                            '\t\t<ExternalItemID>' + dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l].externalItemID + '</ExternalItemID>\n' +
                            '\t\t<OwnerPartyInternalID>' + dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l].ownerPartyInternalID + '</OwnerPartyInternalID>\n' +
                            '\t\t<SourceMaterialInternalID>' + dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l].sourceMaterialInternalID + '</SourceMaterialInternalID>\n' +
                            '\t\t<SourceInventoryRestrictedUseIndicator>' + dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l].sourceInventoryRestrictedUseIndicator + '</SourceInventoryRestrictedUseIndicator>\n' +
                            '\t\t<SourceInventoryStockStatusCode/>\n' +
                            '\t\t<SourceIdentifiedStockID>' + dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l].sourceIdentifiedStockID + '</SourceIdentifiedStockID>\n' +
                            '\t\t<SourceLogisticsAreaID>' + dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l].sourceLogisticsAreaID + '</SourceLogisticsAreaID>\n' +
                            '\t\t<TargetMaterialInternalID>' + dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l].targetMaterialInternalID + '</TargetMaterialInternalID>\n' +
                            '\t\t<TargetInventoryRestrictedUseIndicator>' + dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l].targetInventoryRestrictedUseIndicator + '</TargetInventoryRestrictedUseIndicator>\n' +
                            '\t\t<TargetInventoryStockStatusCode/>\n' +
                            '\t\t<TargetIdentifiedStockID>' + dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l].targetIdentifiedStockID + '</TargetIdentifiedStockID>\n' +
                            '\t\t<TargetLogisticsAreaID>' + dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l].targetLogisticsAreaID + '</TargetLogisticsAreaID>\n' +
                            '\t\t<InventoryItemChangeQuantity>\n' +
                            '\t\t\t<Quantity unitCode="' + dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l].inventoryItemChangeQuantity.quantityunitCode + '">' + dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l].inventoryItemChangeQuantity.quantity + '</Quantity>\n' +
                            '\t\t\t<QuantityTypeCode>' + dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l].inventoryItemChangeQuantity.quantityunitCode + '</QuantityTypeCode>\n' +
                            '\t\t</InventoryItemChangeQuantity>\n' +
                            '\t\t<InventoryItemChangeSerialNumber>' + dataJson[i].goodsAndActivityConfirmation.inventoryChangeItemGoodsConsumptionInformationForChangeOfStock[l].InventoryItemChangeSerialNumber + '</InventoryItemChangeSerialNumber>\n' +
                            '\t</InventoryChangeItemGoodsConsumptionInformationForChangeOfStock>\n';
                    }
                    r += '</GoodsAndActivityConfirmation>\n';
                    t = t + r;
                }

                var blob = new Blob([t], { type: "text/plain;charset=utf-8" });
                saveAs(blob, "testfile1.txt");
            }

            document.getElementById("divLoading").style.display = "none";
        }]);

