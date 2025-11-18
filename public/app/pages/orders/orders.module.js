/**
 * Created by Mushahid on 07/04/2018.
 */
(function () {
    'use strict';

    angular.module('orders', []).config(routeConfig);

    /** @ngInject */
    function routeConfig($stateProvider, $urlRouterProvider) {

        function authentication(GlobalServices, $q, localStorageService, $state) {
            var d = $q.defer();
            var checkUser = localStorageService.get('user');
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
            .state('orders', {
                url: '/orders',
                template: '<ui-view  autoscroll="true" autoscroll-body-top></ui-view>',
                abstract: true,
                controller: 'orderMainController',
                title: 'Orders',
                sidebarMeta: {
                    icon: 'fa fa-street-view fa-lg',
                    order: 13,
                    imgIcon: '../assets/img/icon-orders.svg'
                },
                resolve: {
                    $user: authentication
                },
            })
            .state('orders.unassignedOrder', {
                url: '/unassigned-orders',
                templateUrl: '../app/pages/orders/ordersListing/orderListing.html',
                controller: 'orderListingController',
                controllerAs: 'listing',
                title: 'Unassigned Orders',
                sidebarMeta: {
                    order: 1,
                    blank: false,
                },
            })
            .state('orders.assignedOrder', {
                url: '/assigned-orders',
                templateUrl: '../app/pages/orders/ordersListing/assignedOrderListing.html',
                controller: 'orderListingController',
                controllerAs: 'listing',
                title: 'Assigned Orders',
                sidebarMeta: {
                    order: 0,
                    blank: false,
                },
            }).state('orders.completeOrder', {
            url: '/complete-orders',
            templateUrl: '../app/pages/orders/ordersListing/completeOrderListing.html',
            controller: 'orderListingController',
            controllerAs: 'listing',
            title: 'Completed Orders',
            sidebarMeta: {
                order: 2,
                blank: false,
            },
        }).state('orders.cancelOrder', {
            url: '/canceled-orders',
            templateUrl: '../app/pages/orders/ordersListing/cancelOrderListing.html',
            controller: 'orderListingController',
            controllerAs: 'listing',
            title: 'Cancelled Orders',
            sidebarMeta: {
                order: 3,
                blank: false,
            },
        })
            .state('orderView', {
                url: '/order/:orderId',
                templateUrl: '../app/pages/orders/ordersListing/orderView.html',
                title: 'Order Detail',
                controller: 'orderListingController',
                controllerAs: 'ctg'
            });

        $urlRouterProvider.when('/order', '/order/listing');
    }

})();
