/**
 * Created by Bilal on 01/22/2018.
 */
(function() {
    'use strict';

    angular.module('configuration', []).config(routeConfig);

    /** @ngInject */
    function routeConfig($stateProvider, $urlRouterProvider) {

        function authentication(GlobalServices, $q, localStorageService, $state) {
            var d = $q.defer();
            var checkUser = localStorageService.get('user');
            if (checkUser !== null && checkUser.userType == 'ADMIN') {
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
            .state('configuration', {
                url: '/configuration',
                template: '<ui-view  autoscroll="true" autoscroll-body-top></ui-view>',
                abstract: true,
                title: 'Configuration',
                sidebarMeta: {
                    icon: 'fa fa-cog fa-lg',
                    order: 30,
                },
                resolve: {
                    $user: authentication
                },
            })
            .state('configuration.rate', {
                url: '/rate',
                templateUrl: '../app/pages/configuration/rate.html',
                controller: 'configurationController',
                controllerAs: 'rate',
                title: 'Settings',
                sidebarMeta: {
                    order: 0,
                    blank: false,
                },
            })
            .state('configuration.reasons', {
                url: '/reasons',
                templateUrl: '../app/pages/configuration/reasons.html',
                controller: 'configurationController',
                controllerAs: 'rate',
                title: 'Cancellation Reasons',
                sidebarMeta: {
                    order: 1,
                    blank: false,
                },
            }).state('configuration.version', {
                url: '/versions',
                templateUrl: '../app/pages/configuration/versions.html',
                controller: 'configurationController',
                controllerAs: 'rate',
                title: 'Version Control',
                sidebarMeta: {
                    order: 2,
                    blank: false,
                },
            }).state('configuration.deliveryCharges', {
                url: '/deliveryCharges',
                templateUrl: '../app/pages/configuration/deliveryCharges.html',
                controller: 'DeliveryChargesCtrl',
                controllerAs: 'devCh',
                title: 'Delivery Charges',
                sidebarMeta: {
                    order: 2,
                    blank: false,
                },
            });
        // .state('configuration.packageCharges', {
        //     url: '/packageCharges',
        //     templateUrl: '../app/pages/configuration/packageCharges.html',
        //     controller: 'packageChargesCtrl',
        //     controllerAs: 'packageCh',
        //     title: 'Custom Package Charges',
        //     sidebarMeta: {
        //         order: 3,
        //         blank: false,
        //     },
        // });

        $urlRouterProvider.when('/configuration', '/configuration/configuration');
    }

})();