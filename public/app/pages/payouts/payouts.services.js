/**
 * Created by Mushahid on 27/07/2018.
 */
(function() {
    angular.module('payouts').service('payoutsService', ['$q', 'apiService', function($q, apiService) {

        var payoutsService = {};

        var getUsers = function(parameters) {
            var deferred = $q.defer();
            apiService.create('admin/payouts/getAllPayouts/' + parameters.offset + '/' + parameters.limit, parameters).then(function(response) {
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

        var getWeeks = function(parameters) {
            var deferred = $q.defer();
            apiService.create('admin/payouts/getWeeks?weekYear=' + parameters.weekYear, parameters).then(function(response) {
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

        var getPayoutDetails = function(parameters) {
            var deferred = $q.defer();
            apiService.create('admin/payouts/get/details', parameters).then(function(response) {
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

        var payPayout = function(parameters) {
            var deferred = $q.defer();
            apiService.create('admin/payouts/pay', parameters).then(function(response) {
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


        payoutsService.getUsers = getUsers;
        payoutsService.getWeeks = getWeeks;
        payoutsService.getPayoutDetails = getPayoutDetails;
        payoutsService.payPayout = payPayout;

        return payoutsService;

    }]);
})();