/**
 * Created by Bilal on 01/22/2018.
 */
(function () {
    angular.module('configuration').service('configurationService', ['$q', 'apiService', function ($q, apiService) {

        var configurationService = {};

        var getRates = function () {
            var deferred = $q.defer();
            apiService.get('admin/rate/').then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var getIdentityDocs = function () {
            var deferred = $q.defer();
            apiService.get('admin/getIdentityDocs/').then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var updateRate = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/rate/update', parameters).then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var updateIdentity = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/rate/updateIdentity', parameters).then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var addIdentityType = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/rate/addIdentity', parameters).then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };


        var getReasons = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/getReasons/', parameters).then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var addReason = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/reason/add', parameters).then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var editReason = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/reason/edit', parameters).then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var deleteReason = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/reason/delete', parameters).then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var packageSizeCharges = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/package/charges', parameters).then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var updatePackageCharges = function (params) {
            var deferred = $q.defer();
            apiService.create("admin/cost/updatePackageCharges", params).then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject("Something went wrong while processing your request. Please Contact Administrator.");
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var getVersions = function (params) {
            var deferred = $q.defer();
            apiService.create("admin/getVersions", params).then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject("Something went wrong while processing your request. Please Contact Administrator.");
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var updateVersion = function (params) {
            var deferred = $q.defer();
            apiService.create("admin/updateVersion", params).then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject("Something went wrong while processing your request. Please Contact Administrator.");
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var getDeliveryCharges = function (params) {
            var deferred = $q.defer();
            apiService.create("admin/deliveryCharges/listing", params).then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject("Something went wrong while processing your request. Please Contact Administrator.");
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var updateDeliveryCharges = function (params) {
            var deferred = $q.defer();
            apiService.create("admin/deliveryCharges/addEdit", params).then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject("Something went wrong while processing your request. Please Contact Administrator.");
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        var deleteDeliveryCharges = function (params) {
            var deferred = $q.defer();
            apiService.create("admin/deliveryCharges/delete", params).then(function (response) {
                    if (response)
                        deferred.resolve(response);
                    else
                        deferred.reject("Something went wrong while processing your request. Please Contact Administrator.");
                },
                function (response) {
                    deferred.reject(response);
                });
            return deferred.promise;
        };

        configurationService.getRates = getRates;
        configurationService.getIdentityDocs = getIdentityDocs;
        configurationService.updateRate = updateRate;
        configurationService.updateIdentity = updateIdentity;
        configurationService.addIdentityType = addIdentityType;
        configurationService.getReasons = getReasons;
        configurationService.addReason = addReason;
        configurationService.editReason = editReason;
        configurationService.deleteReason = deleteReason;
        configurationService.packageSizeCharges = packageSizeCharges;
        configurationService.updatePackageCharges = updatePackageCharges;
        configurationService.getVersions = getVersions;
        configurationService.updateVersion = updateVersion;
        configurationService.getDeliveryCharges = getDeliveryCharges;
        configurationService.updateDeliveryCharges = updateDeliveryCharges;
        configurationService.deleteDeliveryCharges = deleteDeliveryCharges;

        return configurationService;

    }]);
})();