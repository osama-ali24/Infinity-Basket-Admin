/**
 * Created by Affan on 8/16/2018.
 */
(function() {
  angular.module('BlurAdmin.pages.dashboard').controller("dashController", dashController);

  dashController.$inject = ['$scope', 'toastr', '$state', 'dashServices', '$uibModal', 'usSpinnerService', '$compile'];

  function dashController($scope, toastr, $state, dashServices, $uibModal, usSpinnerService) {
    var ctg = this;
    ctg.getAnalytics = function() {
      usSpinnerService.spin('spinner-1');
      dashServices.getAnalytics().then(function(res) {
        if (res.success === 1) {
          usSpinnerService.stop('spinner-1');
          $scope.analytics = res.data.analytics;
            $scope.analytics.total = parseFloat(res.data.analytics.driverEarnings) + parseFloat(res.data.analytics.earnings)+ parseFloat(res.data.analytics.merchantEarning);

        } else {
          usSpinnerService.stop('spinner-1');
            toastr.error(res.message);
            if (res.response == 401) {
                $state.go('login');
            }
        }
      });
    };
    ctg.getAnalytics();
  }
})();
