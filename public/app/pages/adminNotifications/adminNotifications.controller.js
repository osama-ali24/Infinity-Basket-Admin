/**
 * Created by Mushahid on 14/05/2018.
 */
(function() {
    angular
        .module('adminNotifications')
        .controller('adminNotifications', adminNotifications);

    adminNotifications.$inject = [
        'toastr',
        'adminNotificationsServices',
        '$state',
        'usSpinnerService',
    ];

    function adminNotifications(
        toastr,
        adminNotificationsServices,
        $state,
        usSpinnerService,
        $scope
    ) {
        var notifications = this;
        notifications.sendNotifications = sendNotifications;

        notifications.types = [
            { type: 1, name: 'All Users' },
            { type: 2, name: 'All Vendors' },
            { type: 5, name: 'All Riders' },
            { type: 6, name: 'Active Riders' },
            { type: 7, name: 'In Active Riders' },
        ];

        function sendNotifications() {
            var params = {
                userType: (notifications && notifications.selectedType) || 0,
                text: (notifications && notifications.text) || '',
            };
            usSpinnerService.spin('spinner-1');
            adminNotificationsServices
                .sendNotificationService(params)
                .then(function(res) {
                    if (res.response === 200 && res.data) {
                        usSpinnerService.stop('spinner-1');
                        $state.reload();
                        toastr.success('Notification has sent successfully.');
                    } else {
                        toastr.error(res.message);
                        usSpinnerService.stop('spinner-1');
                        if (res.response == 401) {
                            $state.go('login');
                        }
                    }
                    usSpinnerService.stop('spinner-1');
                });
        }
    }
})();