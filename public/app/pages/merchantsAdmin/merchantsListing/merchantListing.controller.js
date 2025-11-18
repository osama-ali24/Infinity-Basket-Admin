/**
 * Created by Majid on 9/28/2017.
 */
(function() {
    angular.module('merchant').controller('merchantListingController', merchantListingController);

    merchantListingController.$inject = ['$scope', '$state', '$stateParams', 'toastr', '$uibModal', 'merchantService', 'usSpinnerService', 'GlobalServices', '$filter', 'appSettings'];

    function merchantListingController($scope, $state, $stateParams, toastr, $uibModal, merchantService, usSpinnerService, GlobalServices, $filter, appSettings) {
        var merchant = this;
        merchant.search = '';
        merchant.itemsPerPage = 10;
        merchant.allSp = [];
        merchant.merchant = {};
        merchant.reportParams = {};
        merchant.noRecordsFound = true;
        merchant.getAllMerchants = getAllMerchants;
        merchant.getRejectedMerchants = getRejectedMerchants;
        merchant.getNewMerchants = getNewMerchants;
        merchant.changeMerchantStatus = changeMerchantStatus;
        merchant.acceptPercentage = acceptPercentage;
        merchant.viewMerchant = viewMerchant;
        merchant.downloadImageFront = downloadImageFront;
        merchant.downloadImageBack = downloadImageBack;

        // Disable past dates from datepicker
        merchant.myDate = new Date();
        merchant.todayDate = new Date(
            this.myDate.getFullYear(),
            this.myDate.getMonth(),
            this.myDate.getDate()
        );

        function getAllMerchants(tableState) {
            usSpinnerService.spin('spinner-1');
            var pagination = tableState.pagination;
            var start = pagination.start || 0;
            var number = pagination.number || 10;

            var params = {
                offset: start,
                limit: number,
                searchText: merchant.search,
                status: 'active'
            };
            return merchantService.getAllMerchants(params).then(function(res) {
                if (res.success == '1') {
                    merchant.merchant = res.data.merchant;
                    merchant.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalRecords / merchant.itemsPerPage);
                    if (res.data.totalRecords == 0) {
                        merchant.noUserFound = true;
                    } else {
                        merchant.noUserFound = false;
                    }
                    usSpinnerService.stop('spinner-1');
                } else {
                    toastr.error(res.message, 'Get SP');
                    usSpinnerService.stop('spinner-1');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        function getRejectedMerchants(tableState) {
            usSpinnerService.spin('spinner-1');
            var pagination = tableState.pagination;
            var start = pagination.start || 0;
            var number = pagination.number || 10;

            var params = {
                offset: start,
                limit: number,
                searchText: merchant.search,
                status: 'rejected'
            };
            return merchantService.getAllMerchants(params).then(function(res) {
                if (res.success == '1') {
                    merchant.merchant = res.data.merchant;
                    merchant.spData = res.data.merchant;
                    merchant.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalRecords / merchant.itemsPerPage);
                    if (res.data.totalRecords == 0) {
                        merchant.noUserFound = true;
                    } else {
                        merchant.noUserFound = false;
                    }
                    usSpinnerService.stop('spinner-1');
                } else {
                    toastr.error(res.message, 'Get Helpers');
                    usSpinnerService.stop('spinner-1');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        function getNewMerchants(tableState) {
            usSpinnerService.spin('spinner-1');
            var pagination = tableState.pagination;
            var start = pagination.start || 0;
            var number = pagination.number || 10;

            var params = {
                offset: start,
                limit: number,
                searchText: merchant.search,
                status: 'new'
            };
            return merchantService.getAllMerchants(params).then(function(res) {
                if (res.success == '1') {
                    merchant.merchant = res.data.merchant;
                    merchant.spData = res.data.merchant;
                    merchant.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalRecords / merchant.itemsPerPage);
                    if (res.data.totalRecords == 0) {
                        merchant.noUserFound = true;
                    } else {
                        merchant.noUserFound = false;
                    }
                    usSpinnerService.stop('spinner-1');
                } else {
                    toastr.error(res.message, 'Get SP');
                    usSpinnerService.stop('spinner-1');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        var reportParams = {
            searchText: merchant.search
        };
        merchant.getSp = function() {
            usSpinnerService.spin('spinner-1');
            return merchantService.getAllMerchantForReports(reportParams).then(function(res) {
                if (res.success == '1') {
                    merchant.suggestedMerchant = res.data;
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

        merchant.spList = function() {
            return merchant.suggestedMerchant;
        };

        merchant.exportMerchant = function(item) {
            usSpinnerService.spin('spinner-1');
            var params = {
                status: item
            };
            return merchantService.exportMerchants(params).then(function(res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    window.open(res.data.orderFileUrl, '_blank');
                    toastr.success('Downloading CSV file....');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'Export CSV');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        };

        merchant.getReport = function() {
            var params = {
                spId: merchant.reportParams.spId._id,
                startDate: moment(merchant.reportParams.startDate).utc().unix(),
                endDate: moment(merchant.reportParams.endDate).utc().unix(),
            };
            usSpinnerService.spin('spinner-1');
            return merchantService.getReport(params).then(function(res) {
                if (res.success == '1') {
                    if (res.data.merchantEarning.length > 0) {
                        merchant.noRecordsFound = false;
                        toastr.success(res.message);
                        merchant.reports = res.data.merchantEarning[0];
                    } else {
                        merchant.noRecordsFound = true;
                        merchant.reports = [];
                        usSpinnerService.stop('spinner-1');
                        toastr.success(res.message);
                    }
                    usSpinnerService.stop('spinner-1');
                } else {
                    merchant.noRecordsFound = true;
                    merchant.reports = [];
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message);
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        };

        function changeMerchantStatus(status) {
            if (confirm(appSettings.statusConfirm)) {
                usSpinnerService.spin('spinner-1');
                var params = {
                    status: status,
                    spId: $state.params.spId
                };

                return merchantService.changeMerchantStatus(params).then(function(res) {
                    if (res.success == '1') {
                        $state.reload();
                        usSpinnerService.stop('spinner-1');
                    } else {
                        usSpinnerService.stop('spinner-1');
                        toastr.error(res.message, 'Vendorßß Request');
                        if (res.response == 401) {
                            $state.go('login');
                        }
                    }
                });
            }
        }

        function viewMerchant() {
            usSpinnerService.spin('spinner-1');
            var params = {
                id: $stateParams.spId
            };
            merchant.restTiming = {
                openingTime: {}
            };
            return merchantService.viewMerchant(params).then(function(res) {
                if (res.success == '1') {
                    merchant.merchant = res.data.merchant;

                    if (merchant.merchant.merchantData.timings.daysTiming.length > 0) {
                        merchant.merchant.merchantData.timings.daysTiming.forEach(function(element) {
                            element.timings.closingTime = moment(moment.unix(moment({ hour: element.timings.closingHour, minute: element.timings.closingMin }).unix())).format('hh: mm A');
                            element.timings.openingTime = moment(moment.unix(moment({ hour: element.timings.openingHour, minute: element.timings.openingMin }).unix())).format('hh: mm A');
                        });
                        merchant.restTiming.daysTiming = res.data.merchant.merchantData.timings.daysTiming;
                    }
                    res.data.merchant.merchantData.timings.closingTime = moment(moment.unix(moment({ hour: res.data.merchant.merchantData.timings.defaultTimings.closingHour, minute: res.data.merchant.merchantData.timings.defaultTimings.closingMin }).unix())).format('hh: mm A');
                    res.data.merchant.merchantData.timings.openingTime = moment(moment.unix(moment({ hour: res.data.merchant.merchantData.timings.defaultTimings.openingHour, minute: res.data.merchant.merchantData.timings.defaultTimings.openingMin }).unix())).format('hh: mm A');

                    merchant.restTiming.foodTimingsFlag = merchant.merchant.merchantData.timings.foodTimingsFlag;
                    merchant.restTiming.customDaysFlag = merchant.merchant.merchantData.timings.customDaysFlag;
                    merchant.restTiming.openingTime.openingTime = res.data.merchant.merchantData.timings.openingTime;
                    merchant.restTiming.openingTime.closingTime = res.data.merchant.merchantData.timings.closingTime;

                    usSpinnerService.stop('spinner-1');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'View SP Profile');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        function blockUser() {
            if (confirm(appSettings.statusConfirm)) {
                usSpinnerService.spin('spinner-1');
                var params = {
                    id: merchant.merchant._id
                };
                return GlobalServices.blockUser(params).then(function(res) {
                    if (res.success == '1') {
                        usSpinnerService.stop('spinner-1');
                        $state.reload();
                        toastr.success(res.message, 'Helpmate');
                    } else {
                        usSpinnerService.stop('spinner-1');
                        toastr.error(res.message, 'Helpmate');
                        if (res.response == 401) {
                            $state.go('login');
                        }
                    }
                });
            }
        }

        function unBlockUser() {
            if (confirm(appSettings.statusConfirm)) {
                usSpinnerService.spin('spinner-1');
                var params = {
                    id: merchant.merchant._id
                };
                return GlobalServices.unBlockUser(params).then(function(res) {
                    if (res.success == '1') {
                        usSpinnerService.stop('spinner-1');
                        $state.reload();
                        toastr.success(res.message, 'Helpmate');
                    } else {
                        usSpinnerService.stop('spinner-1');
                        toastr.error(res.message, 'Helpmate');
                        if (res.response == 401) {
                            $state.go('login');
                        }
                    }
                });
            }
        }

        function acceptPercentage(status) {
            $uibModal.open({
                controller: 'acceptCtrl',
                controllerAs: 'acceptCtrl',
                templateUrl: '../app/pages/merchantsAdmin/merchantsListing/acceptPercentage.html',
                resolve: {
                    key: function() {
                        return {
                            id: merchant.merchant._id,
                            status: status,
                            percentage: merchant.merchant.merchantData.appChargesPercentage
                        };
                    }
                }
            });
        }


        $scope.getFile = function() {
            usSpinnerService.spin('spinner-1');
            var file = this.file;
            if (file != undefined) {
                if (file.type == 'image/png' || file.type == 'image/jpg' || file.type == 'image/jpeg') {
                    if (file.size < 160000000) {
                        var params = {
                            image: file
                        };
                        return merchantService.uploadImage(params).then(function(res) {
                            if (res.success == '1') {
                                var parameters = {
                                    spId: merchant.merchant._id,
                                    imageUrl: res.data.newProfileURL
                                };
                                var url = res.data.newProfileURL;
                                return merchantService.saveConcateImage(parameters).then(function(res) {
                                    if (res.success == '1') {
                                        toastr.success('Image uploaded successfully.', 'Upload');
                                        merchant.merchant.licenseImage = url;
                                        usSpinnerService.stop('spinner-1');
                                    } else {
                                        usSpinnerService.stop('spinner-1');
                                        toastr.error(res.message, 'Upload');
                                        if (res.response == 401) {
                                            $state.go('login');
                                        }
                                    }
                                });
                            } else {
                                usSpinnerService.stop('spinner-1');
                                toastr.error(res.error, 'Upload');
                                if (res.response == 401) {
                                    $state.go('login');
                                }
                            }
                        });
                    } else {
                        toastr.error('Image must be less than 20Mb.', 'Upload');
                        usSpinnerService.stop('spinner-1');
                    }
                } else {
                    toastr.error('Only file type image is allowed.', 'Upload');
                    usSpinnerService.stop('spinner-1');
                }
            } else {
                usSpinnerService.stop('spinner-1');
            }
        };


        function downloadImageFront(item) {
            var images = document.querySelector('#front-card');
            usSpinnerService.spin('spinner-1');
            if (item) {
                usSpinnerService.stop('spinner-1');
                images.download = item;
                images.href = item;
                toastr.success('Downlaoding Image...', 'Download');
            } else {
                usSpinnerService.stop('spinner-1');
                toastr.error('No Image Found', 'Download');
            }
        }

        function downloadImageBack(item) {
            var images = document.querySelector('#back-card');
            usSpinnerService.spin('spinner-1');
            if (item) {
                usSpinnerService.stop('spinner-1');
                images.download = item;
                images.href = item;
                toastr.success('Downlaoding Image...', 'Download');
            } else {
                usSpinnerService.stop('spinner-1');
                toastr.error('No Image Found', 'Download');
            }
        }
    }
    angular.module('merchant').controller('acceptCtrl', function($scope, $uibModalInstance, $state, usSpinnerService, merchantService, key, toastr, $timeout) {
        var acceptPercent = this;
        acceptPercent.percentageData = {};
        acceptPercent.percentageData.percentage = angular.copy(key.percentage);
        acceptPercent.acceptPercentageSave = function(data) {
            var params = {
                status: key.status,
                spId: key.id,
                percentage: data.percentage
            };
            return merchantService.changeMerchantStatus(params).then(function(res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    $uibModalInstance.close();
                    $state.reload();
                    toastr.success('Vendor approved and percentage added.', 'Merchant');

                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'Vendor Request');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        };
    });

    angular.module('merchant').filter('capitalize', function() {
        return function(input) {
            return (input) ? input.charAt(0).toUpperCase() + input.substr(1).toLowerCase() : '';
        };
    });

})();