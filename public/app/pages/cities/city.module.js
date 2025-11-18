/**
 * Created by Mushahid on 3/29/2018.
 */
( function () {
    'use strict';

    angular.module('geoCity', []).config(routeConfig);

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
            .state('geoCity', {
                url: '/cities',
                templateUrl: '../app/pages/cities/cities.html',
                title: 'Cities',
                controller: 'cityListingController',
                controllerAs: 'listing',
                sidebarMeta: {
                    icon: 'fa fa-building fa-lg',
                    order: 15,
                },
                resolve: {
                    $user: authentication
                },
            })
            .state('cityAdd', {
                url: '/city/add',
                templateUrl: '../app/pages/cities/addCity.html',
                title: 'Add City',
                controller: 'cityDetailController',
                controllerAs: 'ctg'
            })
            .state('customCityAdd', {
                url: '/city/add-region',
                templateUrl: '../app/pages/cities/addCustomCity.html',
                title: 'Add City',
                controller: 'cityDetailController',
                controllerAs: 'ctg'
            })
            .state('cityEdit', {
                url: '/city/:cityId',
                templateUrl: '../app/pages/cities/editCity.html',
                title: 'Edit City',
                controller: 'cityDetailController',
                controllerAs: 'ctg'
            });
    }

} )();