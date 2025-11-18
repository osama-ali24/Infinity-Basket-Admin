/**
 * Created by Majid on 9/28/2017.
 */
(function() {
    'use strict';

    angular.module('merchant', []).config(routeConfig);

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
            .state('merchant', {
                url: '/vendors',
                template: '<ui-view  autoscroll="true" autoscroll-body-top></ui-view>',
                abstract: true,
                controller: 'merchantMainController',
                title: 'Vendors',
                sidebarMeta: {
                    icon: 'fa fa-users fa-lg',
                    order: 10,
                },
                resolve: {
                    $user: authentication
                },
            })
            .state('merchant.newRequest', {
                url: '/new-requests',
                templateUrl: '../app/pages/merchantsAdmin/merchantsListing/newRequestsListing.html',
                controller: 'merchantListingController',
                controllerAs: 'listing',
                title: 'New Request',
                sidebarMeta: {
                    order: 0,
                    blank: false,
                },
            })
            .state('merchant.listing', {
                url: '/listing',
                templateUrl: '../app/pages/merchantsAdmin/merchantsListing/merchantListing.html',
                controller: 'merchantListingController',
                controllerAs: 'listing',
                title: 'Vendor List',
                sidebarMeta: {
                    order: 1,
                    blank: false,
                },
            })
            .state('merchant.rejectListing', {
                url: '/reject',
                templateUrl: '../app/pages/merchantsAdmin/merchantsListing/merchantRejectListing.html',
                controller: 'merchantListingController',
                controllerAs: 'listing',
                title: 'Rejected List',
                sidebarMeta: {
                    order: 2,
                    blank: false,
                },
            })
            .state('merchant.reports', {
                url: '/reports',
                templateUrl: '../app/pages/merchantsAdmin/merchantsListing/reports.html',
                controller: 'merchantListingController',
                controllerAs: 'ctg',
                title: 'Vendor Report',
                sidebarMeta: {
                    order: 3,
                }
            })
            .state('merchantView', {
                url: '/vendor/:spId',
                templateUrl: '../app/pages/merchantsAdmin/merchantsListing/merchantView.html',
                title: 'Profile',
                controller: 'merchantListingController',
                controllerAs: 'profile'
            });

        $urlRouterProvider.when('/vendors', '/vendors/listing');
    }

})();