/**
 * Created by Majid on 1/10/2018.
 */
(function() {
    'use strict';

    angular.module('merchantType', [])
        .config(routeConfig);

    /** @ngInject */
    function routeConfig($stateProvider) {

        function authentication(GlobalServices, $q, localStorageService, $state) {
            var d = $q.defer();
            var checkUser = localStorageService.get('user');
            if (checkUser !== null) {
                d.resolve(checkUser);
            } else {
                GlobalServices.currentUser().then(function(data) {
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
            .state('merchantTypeListing', {
                url: '/vendorTypeListing',
                templateUrl: '../app/pages/merchantTypes/merchantTypeListing.html',
                title: 'Vendor Types',
                controller: 'merchantTypeController',
                controllerAs: 'listing',
                sidebarMeta: {
                    icon: 'fa fa-th fa-lg',
                    order: 1,
                },
                resolve: {
                    $user: authentication
                },
            });
    }

})();