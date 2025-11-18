/**
 * Created by Mushahid on 3/29/2018.
 */
(function () {
    'use strict';

    angular.module('adminPromotion2', []).config(routeConfig);

    /** @ngInject */
    function routeConfig($stateProvider, $urlRouterProvider) {

        function authentication(GlobalServices, $q, localStorageService, $state) {
            var d = $q.defer();
            var checkUser = localStorageService.get("user");
            if (checkUser !== null) {
                d.resolve(checkUser);
            } else {
                GlobalServices.currentUser().then(function (data) {
                    if (data.success === 0) {
                        $state.go('login');
                    } else {
                        localStorageService.set('user', data.data);
                        d.resolve(data.user);
                    }
                });
            }
            return d.promise;
        }

        function getCityMerchant(promotionServices, $q, localStorageService, $state) {
            var d = $q.defer();
            var checkUser = localStorageService.get("user");
            if (checkUser !== null) {
                promotionServices.getAllCitiesMerchants().then(function (res) {
                    if (res.success == "1") {
                        d.resolve(res.data);
                    }
                });
            } else {
                d.resolve(checkUser);

            }
            return d.promise;
        }

        $stateProvider
            .state('adminPromotion2', {
                url: '/advertisement',
                templateUrl: '../app/pages/promotion2/promotion2Listing.html',
                controller: 'adminPromotion2Controller',
                controllerAs: "ctg",
                title: 'Advertisement',
                sidebarMeta: {
                    icon: 'fa fa-ad',
                    order: 15,
                    imgIcon: '../assets/img/promo-solid.svg'
                },
                resolve: {
                    $user: authentication,
                    $getCityMerchant: getCityMerchant
                },
            });

        $urlRouterProvider.when('/advertisement','/advertisement');
    }

})();
