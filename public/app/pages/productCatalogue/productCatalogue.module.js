/**
 * Created by Mohsin Jillani on 11/08/2020.
 */
(function() {
    'use strict';

    angular.module('productCatalogue', []).config(routeConfig);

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
            .state('productCatalogue', {
                url: '/productCatalogue',
                template: '<ui-view  autoscroll="true" autoscroll-body-top></ui-view>',
                abstract: true,
                title: 'Product Catalogue',
                sidebarMeta: {
                    icon: 'fa fa-upload fa-lg',
                    order: 15,
                },
                resolve: {
                    $user: authentication
                },
            })
            .state('productCatalogue.products', {
                url: '/products',
                templateUrl: '../app/pages/productCatalogue/productCatalogue.html',
                controller: 'productCatalogueListingController',
                controllerAs: 'listing',
                title: 'Catalogue Products',
                sidebarMeta: {
                    order: 0,
                    blank: false,
                },
            })
            .state('productCatalogue.csv', {
                url: '/csv/files',
                templateUrl: '../app/pages/productCatalogue/productCatalogueCSV.html',
                controller: 'productCatalogueListingController',
                controllerAs: 'listing',
                title: 'Catalogue CSV Listing',
                sidebarMeta: {
                    order: 1,
                    blank: false,
                },
            })
            .state('productCatalogue.productAdd', {
                url: '/product/add',
                templateUrl: '../app/pages/productCatalogue/addProducts.html',
                title: 'Add Products',
                controller: 'productDetailController',
                controllerAs: 'ctg',
            })
            .state('productCatalogue.productEdit', {
                url: '/product/add/:id/:obj',
                templateUrl: '../app/pages/productCatalogue/editProducts.html',
                title: 'Edit Products',
                controller: 'productEditController',
                controllerAs: 'ctgg',
            });

        $urlRouterProvider.when('/productCatalogue', '/productCatalogue/products');
    }
})();