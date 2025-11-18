/**
 * Created by Raza on 8/1/2017.
 */
( function () {
    angular.module('merchant').service('merchantService', [ '$q', 'apiService', function ($q, apiService) {

        var spService = {};

        var getAllMerchants = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/merchant/getAllMerchants/' + parameters.offset + '/' + parameters.limit, parameters).then(function (response) {
                    if ( response )
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };
        var viewMerchant = function (parameters) {
            var deferred = $q.defer();
            apiService.get('admin/merchant/getMerchantDetails/' + parameters.id).then(function (response) {
                    if ( response )
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };
        var changeMerchantStatus = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/merchant/updateMerchantStatus', parameters).then(function (response) {
                    if ( response )
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };
        var uploadImage = function (params) {
            var deferred = $q.defer();
            var fd = new FormData();
            fd.append('image', params.image);
            apiService.upload('admin/sp/uploadStripeDocsOnAws', fd).then(function (response) {
                    if ( response )
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };
        var getAllMerchantForReports = function (params) {
            var deferred = $q.defer();
            apiService.get('admin/merchant/getMerchantReports/' +  params.searchText).then(function (response) {
                    if ( response )
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var getReport = function (params) {
            var deferred = $q.defer();
            apiService.create('admin/merchant/getMerchantReports', params).then(function (response) {
                    if ( response )
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var exportMerchants = function (params) {
            var deferred = $q.defer();
            apiService.create('admin/merchant/getMerchantCSV', params).then(function (response) {
                    if ( response )
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        spService.getAllMerchants = getAllMerchants;
        spService.viewMerchant = viewMerchant;
        spService.changeMerchantStatus = changeMerchantStatus;
        spService.uploadImage = uploadImage;
        spService.getAllMerchantForReports = getAllMerchantForReports;
        spService.getReport = getReport;
        spService.exportMerchants = exportMerchants;

        return spService;

    } ]);
} )();