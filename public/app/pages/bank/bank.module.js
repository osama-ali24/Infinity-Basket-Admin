/**
 * Created by Bilal on 01/22/2018.
 */
( function () {
    'use strict';

    angular.module('bankInfo', []).config(routeConfig);

    /** @ngInject */
    function routeConfig ($stateProvider, $urlRouterProvider) {

        function authentication (GlobalServices, $q, localStorageService, $state) {
            var d = $q.defer();
            var checkUser = localStorageService.get('user');
            if ( checkUser !== null && checkUser.userType == 'ADMIN' ) {
                d.resolve(checkUser);
            } else {
                GlobalServices.currentUser().then(function (data) {
                    if ( data.success === 0 ) {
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
            .state('bankInfo', {
                url: '/banks',
                templateUrl: '../app/pages/bank/bankListing.html',
                title: 'Banks',
                controller: 'bankController',
                controllerAs: 'ctg',
                sidebarMeta: {
                    icon: 'fa fa-university fa-lg',
                    order: 30,
                },
                resolve: {
                    $user: authentication
                },
            });
    }

} )();