/**
 * Created by Bilal on 01/22/2018.
 */
(function() {
    angular.module('configuration').controller('configurationController', configurationController);

    configurationController.$inject = ['$scope', '$state', '$stateParams', 'toastr', '$uibModal', 'configurationService', 'usSpinnerService', 'GlobalServices'];

    function configurationController($scope, $state, $stateParams, toastr, $uibModal, configurationService, usSpinnerService, GlobalServices) {
        var configuration = this;

        configuration.getRates = function() {
            usSpinnerService.spin('spinner-1');

            configurationService.getRates().then(function(res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    configuration.rate = res.data.rates;
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message);
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        };

        configuration.getIdentityDocs = function() {
            usSpinnerService.spin('spinner-1');

            configurationService.getIdentityDocs().then(function(res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    configuration.identity = res.data.identity;
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message);
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        };

        // configuration.getPackageSizeCharges = function () {
        //     configurationService.packageSizeCharges().then(function (res) {
        //         if (res.success == '1') {
        //             configuration.packageSizeCharges = res.data.packageSizeCharges;
        //         } else {
        //             toastr.error(res.message);
        //             if (res.response == 401) {
        //                 $state.go('login');
        //             }
        //         }
        //     });
        // };

        configuration.updatePackageCost = updatePackageCost;

        function updatePackageCost(item) {
            $uibModal.open({
                controller: 'PackageChargesController',
                controllerAs: 'package',
                templateUrl: '../app/pages/configuration/modals/updateCharges.html',
                resolve: {
                    key: function() {
                        return item;
                    }
                }
            });
        }

        configuration.updateRate = function() {
            configuration.timeErrorSec = false;
            configuration.timeErrorMin = false;
            if (configuration.rate.orderTimeoutInSeconds < 15) {
                configuration.timeErrorSec = true;
            } else {
                configuration.timeErrorSec = false;
            }
            if (configuration.rate.merchantOrderTimeoutInMins < 5) {
                configuration.timeErrorMin = true;
            } else {
                configuration.timeErrorMin = false;
            }
            if (configuration.timeErrorSec || configuration.timeErrorMin) {
                return;
            }
            if (configuration.rate.vatCharges > 100) {
                toastr.error("vat charges should not be greater than 100");
                return;
            }
            usSpinnerService.spin('spinner-1');
            configurationService.updateRate(configuration.rate).then(function(res) {
                if (res.success == '1') {
                    toastr.success(res.message);
                    usSpinnerService.stop('spinner-1');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message);
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });

        };

        configuration.updateIdentityType = function() {
            usSpinnerService.spin('spinner-1');
            configurationService.updateIdentity({
                identity: configuration.identity
            }).then(function(res) {
                if (res.success == '1') {
                    toastr.success(res.message);
                    usSpinnerService.stop('spinner-1');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message);
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });

        };

        configuration.addTypePopup = function() {
            $uibModal.open({
                controller: 'addEditPopupCtrl',
                controllerAs: 'addEdit',
                templateUrl: '../app/pages/configuration/modals/addType.html',
                resolve: {
                    $item: function() {
                        return configuration.rate._id;
                    }
                }
            });
        };

        /*************************************REASONS********************************************/
        configuration.getReasons = getReasons;

        function getReasons(tableState) {
            configuration.totalReasons = 0;
            usSpinnerService.spin('spinner-1');
            var pagination = tableState.pagination;
            var start = pagination.start || 0;
            var number = pagination.number || 10;

            var params = {
                offset: start,
                limit: number,
                searchText: configuration.search,
            };
            configurationService.getReasons(params).then(function(res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    configuration.reasons = res.data.reasons;
                    configuration.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalRecords / configuration.itemsPerPage);
                    if (res.data.totalRecords == 0) {
                        configuration.noUserFound = true;
                    } else {
                        configuration.noUserFound = false;
                    }

                    angular.forEach(configuration.reasons, function(value) {
                        if (value.isArchive == false) {
                            configuration.totalReasons = configuration.totalReasons + 1;
                        }
                    });
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message);
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }


        configuration.addReason = function() {
            $uibModal.open({
                controller: 'addEditPopupCtrl',
                controllerAs: 'addEdit',
                templateUrl: '../app/pages/configuration/modals/addReason.html',
                resolve: {
                    $item: function() {
                        return null;
                    }
                }
            });
        };

        configuration.editReason = function(item) {
            $uibModal.open({
                controller: 'addEditPopupCtrl',
                controllerAs: 'addEdit',
                templateUrl: '../app/pages/configuration/modals/editReason.html',
                resolve: {
                    $item: function() {
                        return item;
                    }
                }
            });
        };

        configuration.deleteReason = function(item) {
            if (confirm("Are you sure? you want to delete reason.")) {
                return configurationService.deleteReason(item).then(function(res) {
                    if (res.success == '1') {
                        usSpinnerService.stop('spinner-1');
                        $state.reload();
                        toastr.success(res.message);
                    } else {
                        usSpinnerService.stop('spinner-1');
                        toastr.error(res.message);
                        if (res.response == 401) {
                            $state.go('login');
                        }
                    }
                });
            }
        };

        /*************************************VERSIONS********************************************/

        configuration.getAndroidVersions = getAndroidVersions;

        function getAndroidVersions() {
            usSpinnerService.spin('spinner-1');

            var params = {
                deviceType: 1,
            };
            configurationService.getVersions(params).then(function(res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    configuration.androidVersions = res.data.versions;
                    if (res.data.totalRecords == 0) {
                        configuration.noUserFound = true;
                    } else {
                        configuration.noUserFound = false;
                    }
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message);
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        configuration.getiOSVersions = getiOSVersions;

        function getiOSVersions() {
            usSpinnerService.spin('spinner-1');
            var params = {
                deviceType: 2
            };
            configurationService.getVersions(params).then(function(res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    configuration.iOSVersions = res.data.versions;
                    if (res.data.totalRecords == 0) {
                        configuration.noUserFound = true;
                    } else {
                        configuration.noUserFound = false;
                    }
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message);
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        configuration.editAndroidVersion = function(item) {
            $uibModal.open({
                controller: 'addEditVersionCtrl',
                controllerAs: 'addEdit',
                templateUrl: '../app/pages/configuration/modals/editVersion.html',
                resolve: {
                    key: function() {
                        return item;
                    }
                }
            });
        };

        configuration.editiOSVersion = function(item) {
            $uibModal.open({
                controller: 'addEditVersionCtrl',
                controllerAs: 'addEdit',
                templateUrl: '../app/pages/configuration/modals/editVersion.html',
                resolve: {
                    key: function() {
                        return item;
                    }
                }
            });
        };
    }

    /*************************************VERSIONS********************************************/


    angular.module('configuration').controller('addEditPopupCtrl', function($scope, $uibModalInstance, $state, usSpinnerService, configurationService, $item, toastr) {
        var addEdit = this;
        addEdit.reason = angular.isArray($item) ? {} : angular.copy($item);
        addEdit.addReasonPopup = function() {
            usSpinnerService.spin('spinner-1');
            var params = {
                reason: addEdit.reason.reason,
                type: "orderCancellation",
                userType: "sp",
            };
            return configurationService.addReason(params).then(function(res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    $uibModalInstance.close();
                    $state.reload();
                    toastr.success(res.message);
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message);
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        };

        addEdit.editReasonPopup = function() {
            usSpinnerService.spin('spinner-1');
            var params = {
                _id: addEdit.reason._id,
                reason: addEdit.reason.reason,
                type: "orderCancellation",
                userType: "sp",
            };
            return configurationService.editReason(params).then(function(res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    $uibModalInstance.close();
                    $state.reload();
                    toastr.success(res.message);
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message);
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        };

        addEdit.addTypePopup = function() {
            usSpinnerService.spin('spinner-1');
            var params = {
                name: addEdit.identityType.name,
                configId: addEdit.reason
            };
            return configurationService.addIdentityType(params).then(function(res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    $uibModalInstance.close();
                    $state.reload();
                    toastr.success(res.message);
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message);
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }
    });

    angular.module('configuration').controller('PackageChargesController', function($scope, $uibModalInstance, $state, usSpinnerService, configurationService, key, toastr) {
        var package = this;
        package.item = angular.copy(key);
        package.updatePackageCharges = function() {
            usSpinnerService.spin('spinner-1');
            var packageItem = {
                package: package.item
            };
            var params = packageItem;
            return configurationService.updatePackageCharges(params).then(function(res) {
                if (res.success == "1") {
                    usSpinnerService.stop('spinner-1');
                    $uibModalInstance.close();
                    $state.reload();
                    toastr.success(res.message, 'Package Charges');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'Package Charges');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }
    });

    angular.module('configuration').controller('addEditVersionCtrl', function($scope, $uibModalInstance, $state, usSpinnerService, configurationService, key, toastr) {
        var version = this;
        version.version = angular.copy(key);

        version.editVersionPopup = function() {
            usSpinnerService.spin('spinner-1');
            var params = {
                version: version.version
            };
            return configurationService.updateVersion(params).then(function(res) {
                if (res.success == "1") {
                    usSpinnerService.stop('spinner-1');
                    $uibModalInstance.close();
                    $state.reload();
                    toastr.success(res.message, 'Version Control');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'Version Control');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

    });

    angular.module('configuration').controller('DeliveryChargesCtrl', function($scope, $state, usSpinnerService, configurationService, toastr, $uibModal) {
        var devCh = this;
        devCh.itemsPerPage = 20;
        devCh.deliveryCharges = [];

        devCh.getDeliveryCharges = getDeliveryCharges;
        devCh.addUpdatedDeliveryCharges = addUpdatedDeliveryCharges;
        devCh.deleteDeliveryCharges = deleteDeliveryCharges;


        function getDeliveryCharges(tableState) {
            usSpinnerService.spin('spinner-1');

            var pagination = tableState.pagination;
            var start = pagination.start || 0;
            var number = pagination.number || 20;

            var params = {
                offset: start,
                limit: number
            };

            configurationService.getDeliveryCharges(params).then(function(res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    devCh.deliveryCharges = res.data.deliveryCharges;
                    devCh.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalRecords / devCh.itemsPerPage);
                    console.log(devCh.deliveryCharges);
                    if (devCh.deliveryCharges.length === 0) {
                        devCh.noUserFound = true;
                    } else {
                        devCh.noUserFound = false;
                    }
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message);
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        function addUpdatedDeliveryCharges($deliveryCharge) {
            console.log($deliveryCharge);
            $uibModal.open({
                controller: 'addUpdatedDeliveryChargesCtrl',
                controllerAs: 'addEdit',
                templateUrl: '../app/pages/configuration/modals/addEditDeliveryCharges.html',
                resolve: {
                    $deliveryCharge: function() {
                        return $deliveryCharge;
                    }
                }
            });
        }

        function deleteDeliveryCharges($deliveryChargeId) {
            if (confirm("Are you sure? you want to delete delivery Charge?")) {
                return configurationService.deleteDeliveryCharges({
                    deliveryChargeId: $deliveryChargeId
                }).then(function(res) {
                    if (res.success == '1') {
                        usSpinnerService.stop('spinner-1');
                        $state.reload();
                        toastr.success(res.message);
                    } else {
                        usSpinnerService.stop('spinner-1');
                        toastr.error(res.message);
                        if (res.response == 401) {
                            $state.go('login');
                        }
                    }
                });
            }
        }

    });

    angular.module('configuration').controller('addUpdatedDeliveryChargesCtrl', function($uibModalInstance, $state, usSpinnerService, configurationService, $deliveryCharge, toastr) {
        var addEditDeliveryCharges = this;
        addEditDeliveryCharges.title = 'Add Delivery Charge';
        addEditDeliveryCharges.deliveryCharge = {}
        if ($deliveryCharge._id) {
            addEditDeliveryCharges.deliveryCharge = angular.copy($deliveryCharge);
            addEditDeliveryCharges.title = 'Edit Delivery Charge';
        } else {
            addEditDeliveryCharges.deliveryCharge.type = "Normal Order";
        }

        addEditDeliveryCharges.saveDeliveryCharges = function($charges) {

            if ($charges.endRange <= $charges.startRange) {
                toastr.error("End Range is must be greater than Start Range", 'Delivery Charges');
            } else {
                usSpinnerService.spin('spinner-1');
                var params = $charges;
                return configurationService.updateDeliveryCharges(params).then(function(res) {
                    if (res.success == "1") {
                        usSpinnerService.stop('spinner-1');
                        $uibModalInstance.close();
                        $state.reload();
                        toastr.success(res.message, 'Delivery Charges');
                    } else {
                        usSpinnerService.stop('spinner-1');
                        toastr.error(res.message, 'Delivery Charges');
                        if (res.response == 401) {
                            $state.go('login');
                        }
                    }
                });
            }


        }

    });


    angular.module('configuration').controller('packageChargesCtrl', function($scope, $state, usSpinnerService, configurationService, toastr, $uibModal) {
        var packageCh = this;

        packageCh.getPackageCharges = getPackageCharges;
        packageCh.updatedPackageCharges = updatedPackageCharges;


        function getPackageCharges(tableState) {
            usSpinnerService.spin('spinner-1');

            var pagination = tableState.pagination;
            var start = pagination.start || 0;
            var number = pagination.number || 20;

            var params = {
                offset: start,
                limit: number
            };

            configurationService.packageSizeCharges(params).then(function(res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    packageCh.packageCharges = res.data.packageSizeCharges;
                    packageCh.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalRecords / packageCh.itemsPerPage);
                    if (packageCh.packageCharges.length === 0) {
                        packageCh.noUserFound = true;
                    } else {
                        packageCh.noUserFound = false;
                    }
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message);
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }


        function updatedPackageCharges($packageCharge) {
            console.log($packageCharge);
            $uibModal.open({
                controller: 'updatedPackageChargesCtrl',
                controllerAs: 'addEdit',
                templateUrl: '../app/pages/configuration/modals/addEditPackageCharges.html',
                resolve: {
                    $packageCharge: function() {
                        return $packageCharge;
                    }
                }
            });
        }

    });


    angular.module('configuration').controller('updatedPackageChargesCtrl', function($uibModalInstance, $state, usSpinnerService, configurationService, $packageCharge, toastr) {
        var addEditPackageCharges = this;
        addEditPackageCharges.title = 'Add Package Charge';
        addEditPackageCharges.packageCharge = {}
        if ($packageCharge._id) {
            addEditPackageCharges.packageCharge = angular.copy($packageCharge);
            addEditPackageCharges.title = 'Edit Package Charge';
        } else {
            addEditPackageCharges.packageCharge.type = "Normal Order";
        }

        addEditPackageCharges.updatePackageCharges = function($charges) {
            usSpinnerService.spin('spinner-1');
            var params = {
                package: {
                    _id: $charges._id,
                    charges: $charges.charges
                }
            };
            return configurationService.updatePackageCharges(params).then(function(res) {
                if (res.success == "1") {
                    usSpinnerService.stop('spinner-1');
                    $uibModalInstance.close();
                    $state.reload();
                    toastr.success(res.message, 'Delivery Charges');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'Delivery Charges');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });


        }

    });

})();