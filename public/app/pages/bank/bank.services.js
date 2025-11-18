/**
 * Created by Mushahid on 07/16/2018.
 */
(function () {
    angular.module('bankInfo').service('bankService', ['$q', 'apiService', function ($q, apiService) {

        var bankService = {};

        var getBanks = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/bank/', parameters).then(function (response) {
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

        var addBank = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/bank/add', parameters).then(function (response) {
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

        var editBank = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/bank/edit', parameters).then(function (response) {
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

        var deleteBank = function (parameters) {
            var deferred = $q.defer();
            apiService.create('admin/bank/delete', parameters).then(function (response) {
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

        bankService.getBanks = getBanks;
        bankService.addBank = addBank;
        bankService.editBank = editBank;
        bankService.deleteBank = deleteBank;

        return bankService;

    }]);
})();