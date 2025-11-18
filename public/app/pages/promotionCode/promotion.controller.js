/**
 * Created by Mushahid on 3/29/2018.
 */
(function() {
    angular.module('adminPromoCode').controller('adminPromotionCodeController', adminPromotionCodeController);

    adminPromotionCodeController.$inject = ['$scope', 'toastr', '$state', 'localStorageService', 'promocodeServices', '$uibModal', 'usSpinnerService', 'appSettings', '$getCityMerchant'];

    function adminPromotionCodeController($scope, toastr, $state, localStorageService, promocodeServices, $uibModal, usSpinnerService, appSettings, $getCityMerchant) {
        var ctg = this;
        ctg.itemsPerPage = 10;
        ctg.search = '';
        ctg.promotions = [];
        ctg.order = {};
        ctg.show = '';
        ctg.statusValue = '';
        ctg.getPromotions = getPromotions;
        ctg.tableState = '';
        ctg.showingTotalEntries = 0;
        ctg.currentUser = localStorageService.get('user');
        ctg.noRecordFound = false;
        ctg.promoListingStatus = 1;
        ctg.filterListingCity = '';
        ctg.filterListingMerchant = '';
        ctg.filterListings = filterListings;
        ctg.filterWithDD = filterWithDD;

        ctg.ddCities = $getCityMerchant.cities;
        ctg.ddMerchants = $getCityMerchant.merchants;

        function getPromotions(tableState) {
            ctg.tableState = tableState;
            usSpinnerService.spin('spinner-1');
            ctg.noDataFound = false;
            var pagination = tableState.pagination;
            var start = pagination.start || 0;
            var number = pagination.number || 10;
            var params = {
                offset: start,
                limit: number,
                status: ctg.promoListingStatus,
                city: ctg.filterListingCity,
                merchant: ctg.filterListingMerchant,
                searchText: ctg.search
            };

            ctg.showingCurrentEntries = params.offset + 1;

            if (ctg.show == '') {
                params.limit = 10;
                ctg.itemsPerPage = 10;
            } else if (ctg.show == '20') {
                params.limit = 20;
                ctg.itemsPerPage = 20;
            } else if (ctg.show == '30') {
                params.limit = 30;
                ctg.itemsPerPage = 30;
            } else if (ctg.show == '40') {
                params.limit = 40;
                ctg.itemsPerPage = 40;
            } else if (ctg.show == '50') {
                params.limit = 50;
                ctg.itemsPerPage = 50;
            }
            return promocodeServices.getPromotions(params).then(function(res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    ctg.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.promoCodeCounts / ctg.itemsPerPage);
                    ctg.promotions = res.data.promoCodesList;

                    ctg.noRecordFound = false;
                    if (ctg.currentPage == 0) {
                        ctg.showingTotalEntries = res.data.promoCodesList.length;
                    } else {
                        ctg.showingTotalEntries = 1;
                        if (res.data.promoCodesList.length < ctg.itemsPerPage) {
                            ctg.showingTotalEntries = res.data.totalRecords;
                        } else {
                            ctg.showingTotalEntries = (res.data.promoCodesList.length * (ctg.currentPage + 1));
                        }
                    }
                    ctg.totalRecords = res.data.totalRecords;
                    if (res.data.promoCodesList < 1 && ctg.search == '') {
                        ctg.noDataFound = true;
                    } else if (ctg.search != '' && res.data.promoCodesList < 1) {
                        ctg.noRecordFound = true;
                    }
                } else {
                    if (res.response == 401) {
                        $state.go('login');
                    }
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'Promotions');
                }
            });
        }

        function filterListings(status) {
            ctg.promoListingStatus = parseInt(status);
            getPromotions(ctg.tableState);
        }

        function filterWithDD(filterItem, filter) {
            if (filter === 1) {
                ctg.filterListingCity = filterItem;
            }
            if (filter === 2) {
                ctg.filterListingMerchant = filterItem;
            }
            getPromotions(ctg.tableState);
        }

        ctg.editPromocodePopup = editPromocodePopup;

        function editPromocodePopup(promoId) {
            usSpinnerService.stop('spinner-1');
            var params = {
                promoId: promoId
            };
            return promocodeServices.getPromotionById(params).then(function(res) {
                if (res.success == '1') {
                    var item = res.data.promoCodeDetail;
                    item.formTitle = 'Edit';
                    $uibModal.open({
                        controller: 'promoCodeController',
                        controllerAs: 'edit',
                        windowClass: 'app-modal-window',
                        templateUrl: '../app/pages/promotionCode/promotionDetails.html',
                        backdrop: 'static',
                        resolve: {
                            key: function() {
                                return item;
                            }
                        }
                    });
                } else {
                    if (res.response == 401) {
                        $state.go('login');
                    }
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'Promotions');
                }
            });
        }
        ctg.editPromotionListing = editPromotionListing;

        function editPromotionListing(item, formType) {

            if (formType == 'edit') {
                item.formTitle = 'Edit';
            } else {
                item = {
                    code: '',
                    startDate: '',
                    expiryDate: '',
                    promoText: '',
                    percentage: '',
                };
            }

            $uibModal.open({
                controller: 'promoCodeController',
                controllerAs: 'edit',
                windowClass: 'app-modal-window',
                templateUrl: '../app/pages/promotionCode/promotionDetails.html',
                backdrop: 'static',
                resolve: {
                    key: function() {
                        return item;
                    }
                }
            });
        }

        ctg.statusPromotionListing = statusPromotionListing;

        function statusPromotionListing(status, id) {
            if (confirm(appSettings.statusConfirm)) {
                var params = {
                    promoCodeId: id,
                    status: status,
                };
                return promocodeServices.updateStatusPromotion(params).then(function(res) {
                    if (res.success == '1') {
                        usSpinnerService.stop('spinner-1');
                        $state.reload();
                        toastr.success(res.message, 'Promotions');
                    } else {
                        if (res.response == 401) {
                            $state.go('login');
                        }
                        usSpinnerService.stop('spinner-1');
                        toastr.error(res.message, 'Promotions');
                    }
                });
            }
        }
    }

    angular.module('adminPromoCode').controller('promoCodeController', function($scope, localStorageService, $uibModalInstance, $state, usSpinnerService, promocodeServices, key, toastr) {
        var edit = this;
        edit.item = angular.copy(key);

        if (edit.item.formTitle !== 'Edit') {
            edit.item.promoType = '0';
            edit.item.percentage = 0;
            edit.item.status = 1; // by default active promocode
        } else {
            edit.item.startDate = moment(edit.item.startDate * 1000);
            edit.item.expiryDate = moment(edit.item.expiryDate * 1000);
        }

        edit.isDisabled = false;
        if (edit.item._id) {
            edit.isDisabled = true;
        }

        edit.webImageUpdate = false;
        edit.mobileImageUpdate = false;

        edit.item.applicantTypeArr = [
            { id: 0, text: 'Overall' },
            { id: 1, text: 'New User' },
            // {id: 2, text: 'Specific Amount (Last Order)'},
            { id: 3, text: 'Specific Amount (Total Order)' },
            { id: 4, text: 'On Delivery Charges' }
        ];

        // Disable past dates from datepicker
        edit.myDate = new Date();
        edit.todayDate = new Date(
            this.myDate.getFullYear(),
            this.myDate.getMonth(),
            this.myDate.getDate()
        );

        // edit.todayDate = new Date().toISOString().split("T")[0];
        $scope.showPromotionImagePreview = function(element, deviceType) {
            if (deviceType === 'web') {
                edit.currentFile = element.files[0];
                edit.validateImage = element.files[0];
            } else if (deviceType === 'mobile') {
                edit.currentFileMobile = element.files[0];
                edit.validateImage = element.files[0];
            }

            if (edit.validateImage.type == 'image/png' || edit.validateImage.type == 'image/jpg' || edit.validateImage.type == 'image/jpeg') {
                if (edit.validateImage.size <= 2000000) {
                    var reader = new FileReader();

                    reader.onload = function(event) {
                        if (deviceType === 'web') {
                            edit.image_source = event.target.result;
                            edit.webImageUpdate = true;
                        } else if (deviceType === 'mobile') {
                            edit.image_source_mobile = event.target.result;
                            edit.mobileImageUpdate = true;
                        }
                        $scope.$apply();
                    };
                    // when the file is read it triggers the onload event above.
                    reader.readAsDataURL(element.files[0]);
                } else {
                    toastr.error('Image must be less than 2MB.', 'Upload Size');
                }
            } else {
                toastr.error('Only Image file type image is allowed.', 'Upload Type');
            }

        };


        edit.addEditPromotion = function() {
            edit.errorTrue = false;
            if (edit.item.code === undefined || edit.item.code == '') {
                edit.errorTrue = true;
            }
            if (edit.item.startDate === undefined || edit.item.startDate == '') {
                edit.errorTrue = true;
            }
            if (edit.item.expiryDate === undefined || edit.item.expiryDate == '') {
                edit.errorTrue = true;
            }
            if (edit.item.promoText === undefined || edit.item.promoText == '') {
                edit.errorTrue = true;
            }
            if (edit.item.name === undefined || edit.item.name == '') {
                edit.errorTrue = true;
            }
            if (edit.item.maxDiscount === undefined || edit.item.maxDiscount == '') {
                edit.errorTrue = true;
            } else if (edit.item.promoType && edit.item.promoType === '1') {
                if (edit.item.percentage === undefined || edit.item.percentage == '') {
                    edit.errorTrue = true;
                }
            }
            // if ((edit.item.applicantType === undefined || edit.item.applicantType == '') && edit.item.applicantType != '0') {
            //     edit.errorTrue = true;
            // } else if (edit.item.applicantType && (edit.item.applicantType === 2 || edit.item.applicantType === 3)) {
            //     if (edit.item.lastOrderAmount === undefined || edit.item.lastOrderAmount == '') {
            //         edit.errorTrue = true;
            //     }
            // }
            // if (edit.item.numberOfApplications === undefined || edit.item.numberOfApplications == '') {
            //     edit.errorTrue = true;
            // }
            if (edit.errorTrue) {
                usSpinnerService.stop('spinner-1');
                return;
            }
            usSpinnerService.spin('spinner-1');
            var params = {
                code: edit.item.code,
                name: edit.item.name,
                startDate: moment(edit.item.startDate).unix(),
                expiryDate: moment(edit.item.expiryDate).unix(),
                maxDiscount: edit.item.maxDiscount,
                promoType: parseInt(edit.item.promoType),
                applicantType: edit.item.applicantType,
                numberOfApplications: edit.item.numberOfApplications,
                promoText: edit.item.promoText,
                percentage: edit.item.percentage,
                lastOrderAmount: edit.item.lastOrderAmount,
                status: edit.item.status,
                forDeviceTypeUsers: 1,
                isSend: false,
                isHidden: false
            };
            if (edit.item.formTitle === 'Edit') {
                params.promoCodeId = edit.item._id;
            }

            if (edit.currentFile != undefined && edit.item.formTitle != 'Edit') {
                var fileFormData = new FormData();
                fileFormData.append('image', edit.currentFile);
                var paramImage = {
                    file: fileFormData
                };
                return promocodeServices.uploadPromotionImage(paramImage).then(function(res) {
                    if (res.success == '1') {
                        params.image = res.data.url;
                        params.imageMobile = res.data.url;
                        return promocodeServices.addPromotion(params).then(function(res) {
                            if (res.success == '1') {
                                usSpinnerService.stop('spinner-1');
                                $uibModalInstance.close();
                                $state.reload();
                                toastr.success(res.message, 'Promotions');
                            } else {
                                usSpinnerService.stop('spinner-1');
                                toastr.error(res.message, 'Promotions');
                            }
                        });

                    } else {
                        if (res.response == 401) {
                            $state.go('login');
                        }
                        usSpinnerService.stop('spinner-1');
                        toastr.error(res.message, 'Upload');
                    }
                });
            } else if (edit.item.formTitle === 'Edit') {

                if (!edit.webImageUpdate) {
                    params.image = edit.item.image;
                    return promocodeServices.editPromotion(params).then(function(res) {
                        if (res.success == '1') {
                            usSpinnerService.stop('spinner-1');
                            $uibModalInstance.close();
                            $state.reload();
                            toastr.success(res.message, 'Promotions');
                        } else {
                            usSpinnerService.stop('spinner-1');
                            toastr.error(res.message, 'Promotions');
                        }
                    });
                } else {
                    var fileFormData1 = new FormData();
                    fileFormData1.append('image', edit.currentFile);
                    var paramImage1 = {
                        file: fileFormData1
                    };
                    return promocodeServices.uploadPromotionImage(paramImage1).then(function(res) {
                        if (res.success == '1') {
                            params.image = res.data.url;
                            return promocodeServices.editPromotion(params).then(function(res) {
                                if (res.success == '1') {
                                    usSpinnerService.stop('spinner-1');
                                    $uibModalInstance.close();
                                    $state.reload();
                                    toastr.success(res.message, 'Promotions');
                                } else {
                                    usSpinnerService.stop('spinner-1');
                                    toastr.error(res.message, 'Promotions');
                                }
                            });
                        } else {
                            if (res.response == 401) {
                                $state.go('login');
                            }
                            usSpinnerService.stop('spinner-1');
                            toastr.error(res.message, 'Upload');
                        }
                    });
                }
            } else {
                usSpinnerService.stop('spinner-1');
                toastr.error('Promocode Images are required');
            }
        };

        $(document).bind('click', function(event) {
            $('.md-select-menu-container.md-active').hide();
        });


    });
})();