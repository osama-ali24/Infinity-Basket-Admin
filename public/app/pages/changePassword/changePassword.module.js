/**
 * Created by Mushahid on 05/24/2018.
 */
(function () {
    'use strict';

    angular.module('changePassword', []).config(routeConfig);

    /** @ngInject */
    function routeConfig($stateProvider, $urlRouterProvider) {

        function authentication(GlobalServices, $q, localStorageService, $state) {
            var d = $q.defer();
            var checkUser = localStorageService.get("user");
            if (checkUser !== null && checkUser.userType == 'ADMIN') {
                d.resolve(checkUser);
            } else {
                GlobalServices.currentUser().then(function (data) {
                    if (data.success === 0) {
                        $state.go('login');
                    } else {
                        localStorageService.set('user', data.data.account);
                        d.resolve(data.user);
                    }
                });
            }
            return d.promise;
        }

        $stateProvider
            .state('changePassword', {
            url: '/changePassword',
            templateUrl: '../app/pages/changePassword/changePasswordListing/changePassword.html',
            controller: 'AdminChangePassword',
            controllerAs: 'password',
            title: 'Change Password',
            sidebarMeta: {
                icon: 'fa fa-key',
                order: 61,
            },
            resolve: {
                $user: authentication
            },
        });
    }

})();