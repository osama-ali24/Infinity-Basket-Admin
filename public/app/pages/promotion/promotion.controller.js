/**
 * Created by Mushahid on 3/29/2018.
 */
(function() {
    angular.module('adminPromotion').controller("adminPromotionController", adminPromotionController);

    adminPromotionController.$inject = ['$scope', 'toastr', '$state', 'localStorageService', 'promotionServices', '$uibModal', 'usSpinnerService', 'appSettings', '$getCityMerchant'];

    function adminPromotionController($scope, toastr, $state, localStorageService, promotionServices, $uibModal, usSpinnerService, appSettings, $getCityMerchant) {
        var ctg = this;
        ctg.itemsPerPage = 10;
        ctg.search = '';
        ctg.promotions = [];
        ctg.order = {};
        ctg.show = '';
        ctg.statusValue = '';
        ctg.getPromotions = getPromotions;
        ctg.tableState = "";
        ctg.showingTotalEntries = 0;
        ctg.currentUser = localStorageService.get('user');
        ctg.noRecordFound = false;
        ctg.promoListingStatus = 0;
        ctg.filterListingCity = "";
        ctg.filterListingMerchant = "";
        ctg.filterListings = filterListings;
        ctg.filterWithDD = filterWithDD;
        ctg.viewPromoDetail = viewPromoDetail;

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
                status: ctg.promoListingStatus || 1,
                // city: ctg.filterListingCity,
                // merchant: ctg.filterListingMerchant,
                searchText: ctg.search
            };

            ctg.showingCurrentEntries = params.offset + 1;

            if (ctg.show == "") {
                params.limit = 10;
                ctg.itemsPerPage = 10;
            } else if (ctg.show == "20") {
                params.limit = 20;
                ctg.itemsPerPage = 20;
            } else if (ctg.show == "30") {
                params.limit = 30;
                ctg.itemsPerPage = 30;
            } else if (ctg.show == "40") {
                params.limit = 40;
                ctg.itemsPerPage = 40;
            } else if (ctg.show == "50") {
                params.limit = 50;
                ctg.itemsPerPage = 50;
            }
            return promotionServices.getPromotions(params).then(function(res) {
                if (res.success == "1") {
                    usSpinnerService.stop('spinner-1');
                    ctg.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalRecords / ctg.itemsPerPage);
                    ctg.promotions = res.data.products;

                    ctg.noRecordFound = false;
                    if (ctg.currentPage == 0) {
                        ctg.showingTotalEntries = res.data.products.length;
                    } else {
                        ctg.showingTotalEntries = 1;
                        if (res.data.products.length < ctg.itemsPerPage) {
                            ctg.showingTotalEntries = res.data.totalRecords;
                        } else {
                            ctg.showingTotalEntries = (res.data.products.length * (ctg.currentPage + 1));
                        }
                    }
                    ctg.totalRecords = res.data.totalRecords;
                    if (res.data.products < 1 && ctg.search == "") {
                        ctg.noDataFound = true;
                    } else if (ctg.search != "" && res.data.products < 1) {
                        ctg.noRecordFound = true;
                    }
                } else {
                    if (res.response == 401) {
                        $state.go('login');
                    }
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, "Promotions");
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

        function viewPromoDetail(item) {
            $uibModal.open({
                controller: 'promotionController',
                controllerAs: 'edit',
                windowClass: 'app-modal-window',
                templateUrl: '../app/pages/promotion/promotionView.html',
                resolve: {
                    key: function() {
                        return item;
                    }
                }
            });
        }
        ctg.editPromotionListing = editPromotionListing;

        function editPromotionListing(item, formType) {
            usSpinnerService.spin('spinner-1');
            if (formType == 'edit') {
                item.formTitle = "Edit";
            } else {
                var item = {
                    label: "",
                    image: "",
                    startDate: "",
                    endDate: "",
                    promotionUrl: "",
                    selectedCities: [],
                    selectedMerchants: [],
                }
            }

            promotionServices.getAllCitiesMerchants().then(function(res) {
                if (res.success == "1") {
                    item.cities = res.data.cities;
                    item.merchants = res.data.merchants;
                    usSpinnerService.stop('spinner-1');
                    $uibModal.open({
                        controller: 'promotionController',
                        controllerAs: 'edit',
                        windowClass: 'app-modal-window',
                        templateUrl: '../app/pages/promotion/promotionDetails.html',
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
                    toastr.error(res.message, "Promotion Cities");
                }
            });
        }

        ctg.statusPromotionListing = statusPromotionListing;

        function statusPromotionListing(status, item) {
            if (confirm(appSettings.statusConfirm)) {
                var params = {
                    promotionId: item._id,
                    status: status,
                };
                return promotionServices.updateStatusPromotion(params).then(function(res) {
                    if (res.success == "1") {
                        usSpinnerService.stop('spinner-1');
                        $state.reload();
                        toastr.success(res.message, "Promotions");
                    } else {
                        if (res.response == 401) {
                            $state.go('login');
                        }
                        usSpinnerService.stop('spinner-1');
                        toastr.error(res.message, "Promotions");
                    }
                });
            }
        }
    }

    angular.module('adminPromotion').controller('promotionController', function($scope, localStorageService, $uibModalInstance, $state, usSpinnerService, promotionServices, key, toastr) {
        var edit = this;

        edit.fieldClicked = {
            label: false,
            discountPercentage: false,
            startDate: false,
            endDate: false
        };
        edit.item = angular.copy(key);
        if (edit.item._id) {
            edit.item.selectedCities = [];
            if (edit.item.cityIds.length > 0) {
                angular.forEach(edit.item.cityIds, function(element) {
                    edit.item.selectedCities.push(element._id);
                });
            }
            edit.item.selectedMerchants = [];
            if (edit.item.merchantTypeIds.length > 0) {
                angular.forEach(edit.item.merchantTypeIds, function(element) {
                    edit.item.selectedMerchants.push(element._id);
                });
            }
        }

        //Disable past dates from datepicker
        edit.myDate = new Date();
        edit.todayDate = new Date(
            this.myDate.getFullYear(),
            this.myDate.getMonth(),
            this.myDate.getDate()
        );

        // edit.todayDate = new Date().toISOString().split("T")[0];
        $scope.showPromotionImagePreview = function(element) {
            edit.currentFile = element.files[0];

            if (edit.currentFile.type == 'image/png' || edit.currentFile.type == 'image/jpg' || edit.currentFile.type == 'image/jpeg') {
                if (edit.currentFile.size <= 2000000) {
                    var reader = new FileReader();

                    reader.onload = function(event) {
                        edit.image_source = event.target.result;
                        $scope.$apply();
                    };
                    // when the file is read it triggers the onload event above.
                    reader.readAsDataURL(element.files[0]);
                } else {
                    toastr.error("Image must be less than 2MB.", "Upload Size");
                }
            } else {
                toastr.error("Only Image file type image is allowed.", "Upload Type");
            }

        };

        function isUrlValid(url) {
            return /^(https?|s?ftp):\/\/(((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:)*@)?(((\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5]))|((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.?)(:\d*)?)(\/((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)+(\/(([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)*)*)?)?(\?((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|[\uE000-\uF8FF]|\/|\?)*)?(#((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|\/|\?)*)?$/i.test(url);
        }

        edit.fieldClickedMethod = function(data) {

            if (parseInt(data) === 1) {
                edit.fieldClicked.label = true;
            }
            if (parseInt(data) === 2) {
                edit.fieldClicked.discountPercentage = true;
            }
            if (parseInt(data) === 3) {
                edit.fieldClicked.startDate = true;
            }
            if (parseInt(data) === 4) {
                edit.fieldClicked.endDate = true;
            }

            console.log(edit.fieldClicked)
        };

        edit.addEditPromotion = function() {
            edit.errorTrue = false;
            edit.errorUrlTrue = false;
            if (edit.item.label === undefined || edit.item.label == "") {
                edit.errorTrue = true;
            }
            if (edit.item.startDate === undefined || edit.item.startDate == "") {
                edit.errorTrue = true;
            }
            if (edit.item.endDate === undefined || edit.item.endDate == "") {
                edit.errorTrue = true;
            }
            // if (edit.item.selectedCities === undefined || edit.item.selectedCities == "") {
            //     edit.errorTrue = true;
            // }
            // if (edit.item.selectedMerchants === undefined || edit.item.selectedMerchants == "") {
            //     edit.errorTrue = true;
            // }
            // if (edit.item.promotionUrl) {
            //     var isValid = isUrlValid(edit.item.promotionUrl);
            //     if (!isValid) {
            //         edit.errorTrue = true;
            //         edit.errorUrlTrue = true;
            //     }
            // }

            if (edit.errorTrue) {
                usSpinnerService.stop('spinner-1');
                return;
            }
            usSpinnerService.spin('spinner-1');
            var params = {
                label: edit.item.label,
                startDate: moment(edit.item.startDate).unix(),
                endDate: moment(edit.item.endDate).unix(),
                discountPercentage: edit.item.discountPercentage,
                // selectedCities: edit.item.selectedCities,
                // selectedMerchants: edit.item.selectedMerchants,
                // promotionUrl: edit.item.promotionUrl
            };
            if (edit.currentFile != undefined) {
                var fileFormData = new FormData();
                fileFormData.append('image', edit.currentFile);
                var paramLang = {
                    file: fileFormData
                };
                return promotionServices.uploadPromotionImage(paramLang).then(function(res) {
                    if (res.success == '1') {
                        params.image = res.data.url;
                        return promotionServices.editPromotion(params).then(function(res) {
                            if (res.success == "1") {
                                usSpinnerService.stop('spinner-1');
                                $uibModalInstance.close();
                                $state.reload();
                                toastr.success(res.message, "Promotions");
                            } else {
                                usSpinnerService.stop('spinner-1');
                                toastr.error(res.message, "Promotions");
                            }
                        });
                    } else {
                        if (res.response == 401) {
                            $state.go('login');
                        }
                        usSpinnerService.stop('spinner-1');
                        toastr.error(res.message, "Upload");
                    }
                });
            } else {
                usSpinnerService.stop('spinner-1');
                toastr.error("Promotion Image is required");
            }
        };

        $(document).bind('click', function(event) {
            $('.md-select-menu-container.md-active').hide();
        });

        edit.checkAllCities = function() {
            var selectAll = [];
            angular.forEach(edit.item.cities, function(value) {
                selectAll.push(value._id);
            });
            edit.item.selectedCities = selectAll;
        }

        edit.checkAllMerchant = function() {
            var selectAll = [];
            angular.forEach(edit.item.merchants, function(value) {
                selectAll.push(value._id);
            });
            edit.item.selectedMerchants = selectAll;
        }

    });
})();