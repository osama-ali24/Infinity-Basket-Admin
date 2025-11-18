/**
 * Created by Mushahid on 5/15/2018.
 */
(function () {
    angular.module('changePassword').service('changePasswordServices', ['$q', 'apiService', function ($q, apiService) {

        var passServices = {};

        function userChangePwd (params) {
            var deferred = $q.defer();
            apiService.create('user/changePwd', params).then(function (response) {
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

        passServices.userChangePwd = userChangePwd;

        return passServices;

    }]);
})();