/**
 * Created by Mushahid on 5/15/2018.
 */
(function() {
  angular.module('adminNotifications').service('adminNotificationsServices', [
    '$q',
    'apiService',
    function($q, apiService) {
      var notificationServices = {};

      function sendNotificationService(params) {
        var deferred = $q.defer();
        apiService.create('admin/send/notifications', params).then(
          function(response) {
            if (response) deferred.resolve(response);
            else
              deferred.reject(
                'Something went wrong while processing your request. Please Contact Administrator.'
              );
          },
          function(response) {
            deferred.reject(response);
          }
        );
        return deferred.promise;
      }

      notificationServices.sendNotificationService = sendNotificationService;

      return notificationServices;
    },
  ]);
})();
