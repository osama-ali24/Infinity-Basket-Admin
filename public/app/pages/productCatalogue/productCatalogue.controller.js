/**
 * Created by Mohsin Jillani on 11/08/2020.
 */
(function() {
    angular.module('productCatalogue').controller('productCatalogueListingController', productCatalogueListingController);

    productCatalogueListingController.$inject = ['$scope', '$state', 'toastr', 'productCatalogueService', 'usSpinnerService', 'appSettings'];

    function productCatalogueListingController($scope, $state, toastr, productCatalogueService, usSpinnerService, appSettings) {

        var product = this;
        product.search = '';
        product.itemsPerPage = 10;
        product.products = [];
        product.csvProducts = [];
        product.noUserFound = true;
        product.getAllProducts = getAllProducts;
        product.addProducts = addProducts;
        product.selectedSort = null;
        product.tableState = null;
        product.sortData = function(data) {
            getAllProducts(data);
        };

        product.sortValues = [{
            id: 1,
            value: 'Product Name'
        }, {
            id: 2,
            value: 'Vendor Type'
        }, {
            id: 3,
            value: 'Status'
        }];


        $scope.copyToClipboard = function(name) {
            var copyElement = document.createElement('textarea');
            copyElement.style.position = 'fixed';
            copyElement.style.opacity = '0';
            copyElement.textContent = decodeURI(name);
            var body = document.getElementsByTagName('body')[0];
            body.appendChild(copyElement);
            copyElement.select();
            document.execCommand('copy');
            body.removeChild(copyElement);
            toastr.success('Image URL is copied successfully.', 'URL Copied');

        };

        function getAllProducts(tableState) {
            product.tableState = tableState;
            usSpinnerService.spin('spinner-1');
            var pagination = tableState.pagination;
            var start = pagination.start || 0;
            var number = pagination.number || 10;

            var params = {
                offset: start,
                limit: number,
                searchText: product.search,
                sort: product.selectedSort || 0
            };

            return productCatalogueService.getProductsListing(params).then(function(res) {
                if (res.success == '1') {
                    product.products = res.data.products;
                    product.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalRecords / product.itemsPerPage);
                    product.products.forEach(function(product) {
                        if (!Array.isArray(product.url)) {
                            var imageUrl = product.url;
                            product.url = [imageUrl];
                        }
                    });
                    if (res.data.totalRecords == 0) {
                        product.noUserFound = true;
                    } else {
                        product.noUserFound = false;
                    }
                    usSpinnerService.stop('spinner-1');
                } else {
                    toastr.error(res.message, 'Product Catalogue');
                    usSpinnerService.stop('spinner-1');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        function addProducts() {
            $state.go('productCatalogue.productAdd');
        }

        $scope.SelectFile = function(element) {
            product.currentFile = element.target.files[0];
            console.log(product.currentFile);
            if (product.currentFile.type == 'text/csv' || product.currentFile.type == 'application/vnd.ms-excel') {
                var fileSize = product.currentFile.size / 1000000;
                if (fileSize <= 5) {
                    usSpinnerService.spin('spinner-1');
                    var csvFile = new FormData();
                    csvFile.append('fileUrl', product.currentFile);

                    return productCatalogueService.uploadsProductCSVFile({ file: csvFile }).then(function(res) {
                        if (res.success == '1') {
                            usSpinnerService.stop('spinner-1');
                            $state.reload();
                        } else {
                            if (res.response == 401) {
                                $state.go('login');
                            }
                            usSpinnerService.stop('spinner-1');
                            toastr.error(res.message, 'Upload');
                        }
                    });
                } else {
                    toastr.error('Only less than 5MB file is allowed.');
                }
            } else {
                toastr.error('Only .csv file allowed');
            }
        };

        product.editProducts = function(val) {
            $state.go('productCatalogue.productEdit', { id: val._id, obj: JSON.stringify(val) });
        };

        product.updateStatus = function(id, type) {
            usSpinnerService.spin('spinner-1');
            var params = {
                id: id,
                type: parseInt(type)
            };
            return productCatalogueService.updateProductListing(params).then(function(response) {
                if (response.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    toastr.success(response.message, 'Products Catalogue');
                    $state.reload();
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(response.message, 'Products Catalogue');
                }
            });
        };

        product.getProductsCSVListing = function(tableState) {
            usSpinnerService.spin('spinner-1');
            var pagination = tableState.pagination;
            var start = pagination.start || 0;
            var number = pagination.number || 10;

            var params = {
                offset: start,
                limit: number,
            };
            return productCatalogueService.getCSVProductsListing(params).then(function(res) {
                if (res.success == '1') {
                    product.csvProducts = res.data.productCSVFiles;
                    product.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalCount / product.itemsPerPage);
                    if (res.data.totalCount == 0) {
                        product.noUserFound = true;
                    } else {
                        product.noUserFound = false;
                    }
                    usSpinnerService.stop('spinner-1');
                } else {
                    toastr.error(res.message, 'Product Catalogue');
                    usSpinnerService.stop('spinner-1');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        };

    }

    angular.module('productCatalogue').controller('productDetailController', function($state, productCatalogueService, $scope, toastr, usSpinnerService, $stateParams) {
        var edit = this;
        // edit.selectedMerchantType = '';
        $scope.items = {};
        $scope.allColors = [];
        var imageUrls = [];
        $scope.units = ['kg', 'l', 'dozen', 'piece', 'pc', 'pcs', 'unit', 'pound', 'gallon', 'ounce', 'box', 'gram', 'ml', 'm', 'pack', 'plate', 'sachet', 'bag', 'drum', 'tin', 'bottle', 'milliliter'];
        $scope.SelectFile = function(element, flag) {
            edit.currentFile = element.target.files[0];

            var imageData = new FormData();
            imageData.append('image', edit.currentFile);

            productCatalogueService.uploadsProductsImage({ file: imageData }).then(function(res) {
                if (res.success == '1') {
                    imageUrls[flag - 1] = res.data.url;
                } else {
                    if (res.response == 401) {
                        $state.go('login');
                    }
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'Upload');
                }
            });

            if (edit.currentFile.type == 'image/png' || edit.currentFile.type == 'image/jpg' || edit.currentFile.type == 'image/jpeg') {
                if (edit.currentFile.size <= 2000000) {
                    var reader = new FileReader();

                    reader.onload = function(event) {
                        if (flag === 1) {
                            $scope.image_source1 = event.target.result;
                        } else if (flag === 2) {
                            $scope.image_source2 = event.target.result;
                        } else if (flag === 3) {
                            $scope.image_source3 = event.target.result;
                        } else if (flag === 4) {
                            $scope.image_source4 = event.target.result;
                        }

                        $scope.$apply();
                    };
                    // when the file is read it triggers the onload event above.
                    reader.readAsDataURL(element.target.files[0]);
                } else {
                    toastr.error('image', 'Only less than 2MB image is allowed.');
                }
            } else {
                toastr.error('Image', 'Only Png, JPG, JPEG images allowed');
            }
        };

        $scope.addCatalougeImage = function(data) {
            usSpinnerService.spin('spinner-1');
            var params = {
                productName: $scope.items.productName,
                merchantType: $scope.items.selectedMerchantType,
                imageUrl: imageUrls,
                description: $scope.items.description,
                unit: $scope.items.unit,
                quantityInUnit: $scope.items.quantityInUnit,
                dimension: {
                    width: $scope.items.width,
                    height: $scope.items.height
                },
                price: $scope.items.price,
                weight: $scope.items.weight,
                stockAvailability: $scope.items.stockAvailability,
                color: $scope.items.color,
            };
            return productCatalogueService.addProducts(params).then(function(response) {
                if (response.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    toastr.success(response.message, 'Products Catalogue');
                    $state.go('productCatalogue.products');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(response.message, 'Products Catalogue');
                }
            });
        };

        productCatalogueService.getColors().then(function(response) {
            if (response.success == '1') {
                $scope.allColors = response.data.colorArray;
                usSpinnerService.stop('spinner-1');
                // toastr.success(response.message, 'Products Catalogue');
            } else {
                usSpinnerService.stop('spinner-1');
                toastr.error(response.message, 'Products Catalogue');
            }
        });
        return productCatalogueService.getMerchantTypes().then(function(response) {
            if (response.success == '1') {
                $scope.merchantTypes = response.data.merchantTypes;
                usSpinnerService.stop('spinner-1');
                // toastr.success(response.message, 'Products Catalogue');
            } else {
                usSpinnerService.stop('spinner-1');
                toastr.error(response.message, 'Products Catalogue');
            }
        });
    });
    angular.module('productCatalogue').controller('productEditController', function($state, productCatalogueService, $scope, toastr, usSpinnerService, $stateParams) {
        var edit = this;
        $scope.units = ['kg', 'l', 'dozen', 'piece', 'pc', 'pcs', 'unit', 'pound', 'gallon', 'ounce', 'box', 'gram', 'ml', 'm', 'pack', 'plate', 'sachet', 'bag', 'drum', 'tin', 'bottle', 'milliliter'];
        $scope.allColors = [];
        var detail = JSON.parse($stateParams.obj);
        $scope.items = {
            productName: detail.productName,
            merchantType: detail.VendorTypeName,
            imageUrl: detail.url,
            description: detail.description,
            unit: detail.unit,
            quantityInUnit: detail.quantityInUnit,
            dimension: {
                width: detail.width,
                height: detail.height
            },
            width: detail.dimension.width,
            height: detail.dimension.height,
            price: detail.price,
            weight: detail.weight,
            stockAvailability: detail.stockAvailability,
            color: detail.color,
        };

        if (Array.isArray(detail.url)) {
            $scope.image_source = detail.url;
            if (typeof detail.url[0] !== 'undefined') {
                $scope.image_source1 = detail.url[0];
            }
            if (typeof detail.url[1] !== 'undefined') {
                $scope.image_source2 = detail.url[1];
            }
            if (typeof detail.url[2] !== 'undefined') {
                $scope.image_source3 = detail.url[2];
            }
            if (typeof detail.url[3] !== 'undefined') {
                $scope.image_source4 = detail.url[3];
            }
        } else {
            $scope.image_source = [detail.url];
            $scope.image_source1 = detail.url;
            detail.url = [detail.url];
        }

        $scope.SelectFile = function(element, flag) {
            edit.currentFile = element.target.files[0];
            if (edit.currentFile.type == 'image/png' || edit.currentFile.type == 'image/jpg' || edit.currentFile.type == 'image/jpeg') {
                if (edit.currentFile.size <= 2000000) {
                    var reader = new FileReader();
                    reader.onload = function(event) {
                        if (flag === 1) {
                            $scope.image_source1 = event.target.result;
                            uploadFileOnServer(1);
                        } else if (flag === 2) {
                            $scope.image_source2 = event.target.result;
                            uploadFileOnServer(2);
                        } else if (flag === 3) {
                            $scope.image_source3 = event.target.result;
                            uploadFileOnServer(3);
                        } else if (flag === 4) {
                            $scope.image_source4 = event.target.result;
                            uploadFileOnServer(4);
                        }
                        $scope.$apply();
                    };
                    // when the file is read it triggers the onload event above.
                    reader.readAsDataURL(element.target.files[0]);
                } else {
                    toastr.error('image', 'Only less than 2MB image is allowed.');
                }
            } else {
                toastr.error('Image', 'Only Png, JPG, JPEG images allowed');
            }
        };

        $scope.editCatalougeImage = function(data) {
            usSpinnerService.spin('spinner-1');
            if (edit.currentFile !== undefined) {
                var imageData = new FormData();
                imageData.append('image', edit.currentFile);
                return productCatalogueService.uploadsProductsImage({ file: imageData }).then(function(res) {
                    if (res.success == '1') {
                        edit(res.data.url);
                    } else {
                        if (res.response == 401) {
                            $state.go('login');
                        }
                        usSpinnerService.stop('spinner-1');
                        toastr.error(res.message, 'Upload');
                    }
                });
            } else if ($scope.image_source) {
                $scope.edit($scope.image_source);
            } else {
                usSpinnerService.stop('spinner-1');
                toastr.error('Products Image is required');
            }
        };

        // Edit Product Method
        $scope.edit = function() {

            var params = {
                productId: detail._id,
                productName: $scope.items.productName,
                merchantType: $scope.items.selectedMerchantType,
                imageUrl: $scope.image_source,
                description: $scope.items.description,
                unit: $scope.items.unit,
                quantityInUnit: $scope.items.quantityInUnit,
                dimension: {
                    width: $scope.items.width,
                    height: $scope.items.height
                },
                price: $scope.items.price,
                weight: $scope.items.weight,
                stockAvailability: $scope.items.stockAvailability,
                color: $scope.items.color,
            };
            return productCatalogueService.editProduct(params).then(function(response) {
                if (response.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    toastr.success(response.message, 'Products Catalogue');
                    $state.go('productCatalogue.products');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(response.message, 'Products Catalogue');
                }
            });
        };

        productCatalogueService.getColors().then(function(response) {
            if (response.success == '1') {
                $scope.allColors = response.data.colorArray;
                usSpinnerService.stop('spinner-1');
                // toastr.success(response.message, 'Products Catalogue');
            } else {
                usSpinnerService.stop('spinner-1');
                toastr.error(response.message, 'Products Catalogue');
            }
        });
        productCatalogueService.getMerchantTypes().then(function(response) {
            if (response.success == '1') {
                $scope.merchantTypes = response.data.merchantTypes;
                $scope.items.selectedMerchantType = detail.VendorTypeId;
                usSpinnerService.stop('spinner-1');
                // toastr.success(response.message, 'Products Catalogue');
            } else {
                usSpinnerService.stop('spinner-1');
                toastr.error(response.message, 'Products Catalogue');
            }
        });

        function uploadFileOnServer(flag) {
            usSpinnerService.spin('spinner-1');
            if (edit.currentFile !== undefined) {
                var imageData = new FormData();
                imageData.append('image', edit.currentFile);
                return productCatalogueService.uploadsProductsImage({ file: imageData }).then(function(res) {
                    if (res.success == '1') {
                        if (flag === 1) {
                            $scope.image_source1 = res.data.url;
                            detail.url[0] = res.data.url;
                            $scope.image_source[0] = res.data.url;
                        } else if (flag === 2) {
                            $scope.image_source2 = res.data.url;
                            detail.url[1] = res.data.url;
                            $scope.image_source[1] = res.data.url;
                        } else if (flag === 3) {
                            $scope.image_source3 = res.data.url;
                            detail.url[2] = res.data.url;
                            $scope.image_source[2] = res.data.url;
                        } else if (flag === 4) {
                            $scope.image_source4 = res.data.url;
                            detail.url[3] = res.data.url;
                            $scope.image_source[3] = res.data.url;
                        }
                        usSpinnerService.stop('spinner-1');
                    } else {
                        if (res.response == 401) {
                            $state.go('login');
                        }
                        usSpinnerService.stop('spinner-1');
                        toastr.error(res.message, 'Upload');
                    }
                });
            } else {
                usSpinnerService.stop('spinner-1');
                toastr.error('Products Image is required');
            }
        }
    });

})();