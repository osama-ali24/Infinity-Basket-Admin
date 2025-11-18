/**
 * @author v.lugovsky
 * created on 16.12.2015
 */
(function() {
    'use strict';
    angular.module('BlurAdmin.pages', [
        'ui.router', 'LocalStorageModule', 'BlurAdmin.pages.dashboard',
        'angularSpinner', 'login', 'adminNotification', 'orders', 'changePassword', 'adminPromoCode',
        'sp', 'merchant', 'users', 'configuration', 'payouts', 'adminPromotion',
        'adminNotifications'
    ]).config(routeConfig);
    // 'adminPromotion2', 'bankInfo',

    /** @ngInject */
    function routeConfig($urlRouterProvider, baSidebarServiceProvider) {
        $urlRouterProvider.otherwise('/');
    }

    angular.module('BlurAdmin.pages').config(['$locationProvider', function($locationProvider) {
        $locationProvider.html5Mode({
            enabled: true,
            requireBase: true
        });
    }]);

    angular.module('BlurAdmin.pages').config(['usSpinnerConfigProvider', function(usSpinnerConfigProvider) {
        usSpinnerConfigProvider.setDefaults({ color: 'green', radius: 15, width: 6, length: 12 });
    }]);

    angular.module('BlurAdmin.pages').config(function(localStorageServiceProvider) {
        localStorageServiceProvider
            .setPrefix('afroqliqAdmin')
            .setStorageType('sessionStorage');
    });

    angular.module('BlurAdmin.pages').constant('appSettings', appConfig);

    angular.module('BlurAdmin.pages').config(function($httpProvider) {
        $httpProvider.defaults.withCredentials = true;
    });

    angular.module('BlurAdmin.pages').directive('starRating', function() {
        return {
            restrict: 'A',
            templateUrl: '../app/pages/widgets/rating.html',
            scope: {
                ratingValue: '=',
                max: '=',
            },
            link: function(scope, elem, attrs) {

                var updateStars = function() {
                    scope.stars = [];
                    for (var i = 0; i < scope.max; i++) {
                        scope.stars.push({
                            filled: i < scope.ratingValue
                        });
                    }
                };

                scope.$watch('ratingValue', function(oldVal, newVal) {
                    if (newVal) {
                        updateStars();
                    }
                });
            }
        };
    });

})();