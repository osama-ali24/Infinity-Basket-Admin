/**
 * Created by Majid on 1/10/2018.
 */
( function () {
    angular.module('merchantType').service('merchantTypeServices', [ '$q', 'apiService', function ($q, apiService) {

        var merchantTypesServices = {};

        var getMerchantTypes = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/merchantTypes/list/' + parameters.offset + '/' + parameters.limit, parameters).then(function (response) {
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

        var addMerchantTypes = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/add/merchantType', parameters).then(function (response) {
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

        var editMerchantTypes = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/edit/merchantType', parameters).then(function (response) {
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
            apiService.upload('admin/upload/merchantType/image', fd).then(function (response) {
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

        merchantTypesServices.getMerchantTypes = getMerchantTypes;
        merchantTypesServices.addMerchantTypes = addMerchantTypes;
        merchantTypesServices.uploadImage = uploadImage;
        merchantTypesServices.editMerchantTypes = editMerchantTypes;

        return merchantTypesServices;

    } ]);

} )();