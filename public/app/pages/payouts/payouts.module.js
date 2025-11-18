/**
 * Created by Mushahid on 27/07/2018.
 */
(function() {
    'use strict';

    angular.module('payouts', []).config(routeConfig);

    /** @ngInject */
    function routeConfig($stateProvider, $urlRouterProvider) {

        function authentication(GlobalServices, $q, localStorageService, $state) {
            var d = $q.defer();
            var checkUser = localStorageService.get('user');
            if (checkUser !== null && checkUser.isAdmin === true) {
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
            .state('payouts', {
                url: '/payouts',
                template: '<ui-view  autoscroll="true" autoscroll-body-top></ui-view>',
                abstract: true,
                controller: 'payoutsMainController',
                title: 'Payouts',
                sidebarMeta: {
                    icon: 'fa fa-credit-card fa-lg',
                    order: 31,
                },
                resolve: {
                    $user: authentication
                },
            })
            .state('payouts.riderPayouts', {
                url: '/rider-payouts',
                templateUrl: '../app/pages/payouts/payoutListing/payoutsListing.html',
                title: 'Drivers Payouts',
                controller: 'payoutsListingController',
                controllerAs: 'listing',
                sidebarMeta: {
                    order: 1,
                    blank: false,
                },
                resolve: {
                    $user: authentication,
                    // $weeks: function (payoutsService) {
                    //     var params = {
                    //         userType: 'sp'
                    //     };
                    //     return payoutsService.getWeeks(params).then(function (res) {
                    //         return res.data;
                    //     })
                    // },
                    $payoutType: function() {
                        return 'sp';
                    }
                }
            })
            .state('payouts.merchantPayouts', {
                url: '/vendor-payouts',
                templateUrl: '../app/pages/payouts/payoutListing/payoutsListing.html',
                title: 'Vendors Payouts',
                controller: 'payoutsListingController',
                controllerAs: 'listing',
                sidebarMeta: {
                    order: 2,
                    blank: false,
                },
                resolve: {
                    $user: authentication,
                    // $weeks: function(payoutsService) {
                    //     var params = {
                    //         userType: 'merchant'
                    //     };
                    //     return payoutsService.getWeeks(params).then(function (res) {
                    //         return res.data;
                    //     })
                    // },
                    $payoutType: function() {
                        return 'merchant';
                    }
                }
            })
            .state('payoutView', {
                url: '/payout/:orderId',
                templateUrl: '../app/pages/payouts/payoutListing/payoutView.html',
                title: 'Payout',
                controller: 'payoutViewController',
                controllerAs: 'profile'
            });


    }

})();