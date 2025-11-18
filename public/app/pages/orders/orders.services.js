/**
 * Created by Mushahid on 07/04/2018.
 */
(function() {
    angular.module('orders').service('orderService', ['$q', 'apiService', function($q, apiService) {

        var orderService = {};

        var getOrders = function(parameters) {
            var deferred = $q.defer();
            apiService.create('admin/orders/getOrders/' + parameters.offset + '/' + parameters.limit, parameters).then(function(response) {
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
        var adminCancelOrder = function(parameters) {
            var deferred = $q.defer();
            apiService.create('admin/orders/' + parameters.orderId + '/cancel', {}).then(function(response) {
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
        var viewOrderDetails = function(parameters) {
            var deferred = $q.defer();
            apiService.get('admin/orders/' + parameters.orderId + "/details").then(function(response) {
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
        var assignOrder = function(parameters) {
            var deferred = $q.defer();
            apiService.create('admin/assignOrder', parameters).then(function(response) {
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

        var getBackupDrivers = function(parameters) {
            var deferred = $q.defer();
            apiService.create('admin/sp/getBackupDrivers', parameters).then(function(response) {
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

        var assignBackupDriver = function(parameters) {
            var deferred = $q.defer();
            apiService.create('admin/orders/assign', parameters).then(function(response) {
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



        orderService.getOrders = getOrders;
        orderService.viewOrderDetails = viewOrderDetails;
        orderService.assignOrder = assignOrder;
        orderService.getBackupDrivers = getBackupDrivers;
        orderService.assignBackupDriver = assignBackupDriver;
        orderService.adminCancelOrder = adminCancelOrder;

        return orderService;

    }]);
})();