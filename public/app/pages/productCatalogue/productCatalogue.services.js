/**
 * Created by Mushahid on 3/29/2018.
 */
(function() {
    angular.module('productCatalogue').service('productCatalogueService', ['$q', 'apiService', function($q, apiService) {

        var confServices = {};

        var getProductsListing = function(parameters) {
            var deferred = $q.defer();
            apiService.get('admin/product-catalouge/list/' + parameters.offset + '/' + parameters.limit + '?searchText=' + parameters.searchText + '&sort=' + parameters.sort).then(function(response) {
                    if (response) {
                        deferred.resolve(response);
                    } else {
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                    }
                },
                function(response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var updateProductListing = function(parameters) {
            var deferred = $q.defer();
            apiService.get('admin/mark-archive/' + parameters.id + '/' + parameters.type).then(function(response) {
                    if (response) {
                        deferred.resolve(response);
                    } else {
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                    }
                },
                function(response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };
        var getMerchantTypes = function(parameters) {
            var deferred = $q.defer();
            apiService.get('merchant/get/signUp/data').then(function(response) {
                    if (response) {
                        deferred.resolve(response);
                    } else {
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                    }
                },
                function(response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };
        var getColors = function(parameters) {
            var deferred = $q.defer();
            apiService.get('admin/get-colors').then(function(response) {
                    if (response) {
                        deferred.resolve(response);
                    } else {
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                    }
                },
                function(response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var uploadsProducts = function(parameters) {
            var deferred = $q.defer();
            apiService.upload('admin/multiple-files', parameters.file).then(function(response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function(response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var uploadsProductsImage = function(parameters) {
            var deferred = $q.defer();
            apiService.upload('merchant/productsadmin/upload/image', parameters.file).then(function(response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function(response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var addProducts = function(parameters) {
            var deferred = $q.defer();
            apiService.create('admin/add-products-in-catalogue-v2', parameters).then(function(response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function(response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };
        var editProduct = function(parameters) {
            var deferred = $q.defer();
            apiService.create('admin/edit-products-in-catalogue-v2', parameters).then(function(response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function(response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var getCSVProductsListing = function(parameters) {
            var deferred = $q.defer();
            apiService.create('admin/product/catalogue/csv/files', parameters).then(function(response) {
                    if (response) {
                        deferred.resolve(response);
                    } else {
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                    }
                },
                function(response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var uploadsProductCSVFile = function(parameters) {
            var deferred = $q.defer();
            apiService.upload('admin/product/catalogue/csv/upload', parameters.file).then(function(response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function(response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        confServices.getProductsListing = getProductsListing;
        confServices.uploadsProducts = uploadsProducts;
        confServices.addProducts = addProducts;
        confServices.editProduct = editProduct;
        confServices.updateProductListing = updateProductListing;
        confServices.uploadsProductsImage = uploadsProductsImage;
        confServices.getMerchantTypes = getMerchantTypes;
        confServices.getColors = getColoRS
        confServices.getCSVProductsListing = getCSVProductsListing;
        confServices.uploadsProductCSVFile = uploadsProductCSVFile;

        return confServices;

    }]);
})();