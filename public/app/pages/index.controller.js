/**
 * Created by Mushahid on 07/10/2018.
 */
// Parent Index Controller
(function() {
    // Creating the Index Controller
    angular.module('login').controller('ParentController', ParentController);

    // Injecting the Dependencies in Index Controller
    ParentController.$inject = ['GlobalServices', '$q', '$scope', '$state', 'notificationServices', '$uibModal'];

    // Function of IndexController
    function ParentController(GlobalServices, $q, $scope, $state, notificationServices, $uibModal) {


        $scope.badgeCount = 0;
        $scope.socket = null;
        $scope.myVar = null;
        $scope.isOpen = false;
        $scope.modalInstance = $uibModal;
        $scope.connectToServer = function() {
            console.log('Connecting to socket');
            GlobalServices.currentUser().then(function(res) {
                if (res.success === 1) {
                    console.log('Connection success');
                    // $scope.socket = io.connect(socketInfo.socketURL, { transports: ['websockets'] });

                    // $scope.socket = io.connect(socketInfo.socketURL);
                    $scope.socket = io.connect(socketInfo.socketURL, {
                        reconnectionDelay: 1000,
                        reconnection: true,
                        reconnectionAttemps: 10,
                        transports: ['websocket'],
                        agent: false,
                        upgrade: false,
                        forceNew: true,
                        rejectUnauthorized: false
                    });

                    $scope.socket.on(socketInfo.orderRequestedToAdmin, function(data) {
                        var orderId = null;
                        $scope.badgeCount = data.socket.resource.badge;
                        var notifications = this;
                        notifications.count = $scope.badgeCount;

                        orderId = data.socket.resource.orderId;

                        console.log($scope.isOpen)
                        if ($scope.isOpen === false) {
                            $scope.myVar = setInterval(function() {
                                var audio = new Audio('https://afroqliqstaging.s3.eu-west-2.amazonaws.com/sounds/piece-of-cake.mp3');
                                audio.play();
                            }, 1000);
                            $scope.modalInstance = $uibModal.open({
                                animation: true,
                                templateUrl: '../app/pages/notificationPopUp.html',
                                scope: $scope,
                                resolve: {
                                    key: function() {
                                        return notifications;
                                    }
                                }
                            });

                            $scope.modalInstance.result.catch(function() {
                                //     //Do stuff with respect to dismissal
                                clearInterval($scope.myVar);
                            });

                            // //Runs when modal is closed without being dismissed, i.e when you close it
                            // //via $scope.theModal.close(...);
                            $scope.modalInstance.result.then(function(datapassedinwhileclosing) {
                                //     //Do stuff with respect to closure
                                clearInterval($scope.myVar);
                            })

                            $scope.isOpen = true;

                            $scope.modalInstance.result.finally(function() {
                                if (orderId)
                                    $state.go('orderView', { orderId: orderId });

                                $scope.isOpen = false;
                            });
                        }

                    });
                    $scope.socket.on(socketInfo.merchantOrderCountRefresh, function(data) {
                        $scope.$apply(function() {
                            var audio = new Audio('https://afroqliqstaging.s3.eu-west-2.amazonaws.com/sounds/piece-of-cake.mp3');
                            audio.play();
                            $scope.badgeCount = data.socket.resource.badge;
                        });
                    });
                    $scope.badgeCount = 0;
                    var notificationLimit = 5,
                        notificationOffset = 0;
                    var notifyParams = {
                        offset: notificationOffset,
                        limit: notificationLimit
                    };
                    notificationServices.getNotifications(notifyParams).then(function(res) {
                        if (res.success === 1) {
                            $scope.badgeCount = res.data.newNotificationsCount;
                        }
                    });
                } else {
                    console.log('Connection failed');
                }
            });
            $scope.goToOrder = function(data) {
                var params = {
                    notificationId: data._id
                };
                $scope.socket.emit(socketInfo.merchantNotificationRead, params, function(response) {
                    $scope.badgeCount = $scope.badgeCount;
                });
                $state.go('orderView', { orderId: data.orderId });
            };
        };

        $scope.disconnectSocket = function() {
            console.log('Disconnecting Socket');

            $scope.socket.disconnect();

        };

        $scope.connectToServer();

    }
})();