/**
 * Created by Mushahid on 3/29/2018.
 */
(function () {
    angular.module('adminPromotion2').controller("adminPromotion2Controller", adminPromotion2Controller);

    adminPromotion2Controller.$inject = ['$scope', 'toastr', '$state', 'localStorageService', 'promotion2Services', '$uibModal', 'usSpinnerService', 'appSettings', '$getCityMerchant'];

    function adminPromotion2Controller($scope, toastr, $state, localStorageService, promotion2Services, $uibModal, usSpinnerService, appSettings, $getCityMerchant) {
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
        ctg.promoListingStatus = 1;
        ctg.filterListingCity = "";
        ctg.filterListingMerchant = "";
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
            return promotion2Services.getAllPromotions(params).then(function (res) {
                if (res.success == "1") {
                    usSpinnerService.stop('spinner-1');
                    ctg.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalRecords/ctg.itemsPerPage);
                    ctg.promotions = res.data.advertisements;

                    ctg.noRecordFound = false;
                    if(ctg.currentPage == 0){
                        ctg.showingTotalEntries = res.data.advertisements.length;
                    } else {
                        ctg.showingTotalEntries = 1;
                        if(res.data.advertisements.length < ctg.itemsPerPage) {
                            ctg.showingTotalEntries = res.data.totalRecords;
                        } else {
                            ctg.showingTotalEntries = (res.data.advertisements.length * (ctg.currentPage+1));
                        }
                    }
                    ctg.totalRecords = res.data.totalRecords;
                    if (res.data.advertisements < 1 && ctg.search == ""){
                        ctg.noDataFound = true;
                    } else if(ctg.search != "" && res.data.advertisements < 1) {
                        ctg.noRecordFound = true;
                    }
                } else {
                    if (res.response == 401) {
                        $state.go('login');
                    }
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, "Advertisements");
                }
            }).catch(function(error){
                usSpinnerService.stop('spinner-1');
            });
        }

        ctg.statusPromotionListing = statusPromotionListing;
        function statusPromotionListing(status, id){
            if(confirm(appSettings.statusConfirm)) {
                var params = {
                    _id: id,
                    status: status,
                };
                return promotion2Services.updateStatusPromotion(params).then(function (res) {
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

        function filterListings(status){
            ctg.promoListingStatus = parseInt(status);
            getPromotions(ctg.tableState);
        }

        function filterWithDD(filterItem, filter){
            if(filter === 1) {
                ctg.filterListingCity = filterItem;
            }
            if(filter === 2){
                ctg.filterListingMerchant = filterItem;
            }
            getPromotions(ctg.tableState);
        }

        ctg.editPromotionListing = editPromotionListing;
        function editPromotionListing(item, formType){
            usSpinnerService.spin('spinner-1');
            if(formType == 'edit') {
                item.formTitle = "Edit";
            } else {
                var item = {
                    name: "",
                    imageUrl: "",
                    startDate: "",
                    duration: 0,
                    type: 1,
                    endDate: "",
                    redirectUrl: "",
                    selectedCities: [],
                    selectedBannerScreens: [],
                    selectedFullScreens: [],
                }
            }

            promotion2Services.getAllCitiesMerchants().then(function (res) {
                if (res.success == "1") {
                    item.cities = res.data.cities;
                    item.merchants = res.data.merchants;
                    usSpinnerService.stop('spinner-1');
                    $uibModal.open({
                        controller: 'promotion2Controller',
                        controllerAs: 'edit',
                        windowClass: 'app-modal-window',
                        templateUrl: '../app/pages/promotion2/promotion2Details.html',
                        backdrop: 'static',
                        resolve: {
                            key: function () {
                                return item;
                            }
                        }
                    });
                } else {
                    if (res.response == 401) {
                        $state.go('login');
                    }
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, "Advertisement Cities");
                }
            });
        }
    }

    angular.module('adminPromotion2').controller('promotion2Controller', function ($scope, $uibModalInstance, $state, usSpinnerService, promotion2Services, key, toastr) {
        var edit = this;
        edit.item = angular.copy(key);
        if(edit.item._id) {
            edit.item.selectedCities = [];
            if(edit.item.cityIds.length > 0) {
                angular.forEach(edit.item.cityIds, function (element) {
                    edit.item.selectedCities.push(element._id);
                });
            }
            edit.item.selectedFullScreens = [];
            if(edit.item.fullScreenAddoptions.length > 0) {
                angular.forEach(edit.item.fullScreenAddoptions, function (element) {
                    edit.item.selectedFullScreens.push(element);
                });
            }
            edit.item.selectedBannerScreens = [];
            if(edit.item.screensForBannerAdd.length > 0) {
                angular.forEach(edit.item.screensForBannerAdd, function (element) {
                    edit.item.selectedBannerScreens.push(element);
                });
            }
            edit.item.startDate = moment(edit.item.startDate * 1000);
            edit.item.endDate = moment(edit.item.endDate * 1000);
            edit.item.type = edit.item.type;
            if (edit.item.type == 1) {
                edit.adDimensions = "1600X800";
            } else if (edit.item.type == 2) {
                edit.adDimensions = "1280X1920";
            } else if (edit.item.type == 3) {
                edit.adDimensions = "1600X400";
            }
        } else {
            edit.item.type = 1;
            edit.adDimensions = "1600X800";
        }

        edit.item.screensForBannerAd = [
            {_id: 1, screen: 'Cart'},
            {_id: 2, screen: 'Add Instructions'},
            {_id: 3, screen: 'Checkout'}
        ];

        edit.item.fullScreenAdd = [
            {_id: 1, screen: 'Main Screen'},
            {_id: 2, screen: 'Checkout Screen'}
        ];

        //Disable past dates from datepicker
        edit.myDate = new Date();
        edit.todayDate = new Date(
            edit.myDate.getFullYear(),
            edit.myDate.getMonth(),
            edit.myDate.getDate()
        );

        // edit.todayDate = new Date().toISOString().split("T")[0];
        $scope.showPromotionImagePreview = function (element) {
            edit.currentFile = element.files[0];

            if (edit.currentFile.type == 'image/png' || edit.currentFile.type == 'image/jpg' || edit.currentFile.type == 'image/jpeg') {
                if (edit.currentFile.size <= 2000000) {
                    var reader = new FileReader();

                    reader.onload = function (event) {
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

        edit.onTypeChange = function () {
            if (edit.item.type == 1) {
                edit.adDimensions = "1600X800";
            } else if (edit.item.type == 2) {
                edit.adDimensions = "1280X1920";
            } else if (edit.item.type == 3) {
                edit.adDimensions = "1600X400";
            }
        };

        edit.addEditPromotion = function () {
            edit.errorTrue = false;
            edit.errorUrlTrue = false;
            if(edit.item.name === undefined || edit.item.name == ""){
                edit.errorTrue = true;
            }if(edit.item.duration === undefined || edit.item.duration == ""){
                edit.errorTrue = true;
            }if(edit.item.priority === undefined || edit.item.priority == ""){
                edit.errorTrue = true;
            }if((edit.item.startDate === undefined || edit.item.startDate == "")){
                edit.errorTrue = true;
            }if(edit.item.endDate === undefined || edit.item.endDate == ""){
                edit.errorTrue = true;
            }if(edit.item.selectedCities === undefined || edit.item.selectedCities == ""){
                edit.errorTrue = true;
            }
            
            if (edit.item.type == "2") {
                if(edit.item.selectedFullScreens === undefined || edit.item.selectedFullScreens == "" || edit.item.selectedFullScreens.length === 0){
                    edit.errorTrue = true;
                }
            } else if (edit.item.type == "3") {
                if(edit.item.selectedBannerScreens === undefined || edit.item.selectedBannerScreens == "" || edit.item.selectedBannerScreens.length === 0){
                    edit.errorTrue = true;
                }
            }
            
            var checkTodayDate = moment();
            var startDateCheck = moment(edit.item.startDate);
            if (!checkTodayDate.isBefore(startDateCheck) && checkTodayDate.isSame(startDateCheck)) {
                edit.errorTrue = true;
            }
            var endDateCheck = moment(edit.item.endDate);
            if (!checkTodayDate.isBefore(endDateCheck) && checkTodayDate.isSame(endDateCheck)) {
                edit.errorTrue = true;
            }

            if (endDateCheck.isBefore(startDateCheck)) {
                toastr.error('Start date must be less than end date', "Advertisements");
                edit.errorTrue = true;
            }

            if(edit.item.redirectUrl) {
                var isValid = isUrlValid(edit.item.redirectUrl);
                if(!isValid) {
                    edit.errorTrue = true;
                    edit.errorUrlTrue = true;
                }
            }
            

            if(edit.errorTrue) {
                usSpinnerService.stop('spinner-1');
                return;
            }
            usSpinnerService.spin('spinner-1');
            var params = {
                type: parseInt(edit.item.type),
                duration: edit.item.duration,
                priority: edit.item.priority,
                name: edit.item.name,
                redirectUrl: edit.item.redirectUrl,
                startDate: moment(edit.item.startDate).unix(),
                endDate: moment(edit.item.endDate).unix(),
                cityIds: edit.item.selectedCities,
                screensForBannerAdd: edit.item.selectedBannerScreens,
                fullScreenAddoptions: edit.item.selectedFullScreens,
                serviceUrl: "admin/advertisment/add"
            };
            

            // if (edit.item.type == "2") {
            //     params.fullScreenAddoptions = edit.item.selectedFullScreens;
            // } else if (edit.item.type == "3") {
            //     params.screensForBannerAdd = edit.item.selectedBannerScreens;
            // }

            if (edit.currentFile != undefined) {
                var fileFormData = new FormData();
                fileFormData.append('image', edit.currentFile);
                var paramLang = {
                    file:fileFormData
                };

                var i = new Image(); 
                i.src = edit.image_source; 

                edit.dimensionError = false;

                i.onload = function(){
                    if (edit.item.type === 1) {
                        if (i.width !== 1600 && i.height !== 800) {
                            $('.dimension-error').css('color', 'red');
                            edit.dimensionError = true;
                        }
                    }
                    if (edit.item.type === 2) {
                        if (i.width !== 1280 && i.height !== 1920) {
                            $('.dimension-error').css('color', 'red');
                            edit.dimensionError = true;
                        }
                    }
                    if (edit.item.type === 3) {
                        if (i.width !== 1600 && i.height !== 400) {
                            $('.dimension-error').css('color', 'red');
                            edit.dimensionError = true;
                        }
                    }
                };
                
                if (edit.dimensionError) {
                    return false;
                }
                
                return promotion2Services.uploadPromotionImage(paramLang).then(function (res) {
                    if (res.success == '1') {
                        params.imageUrl = res.data.url;
                        if(edit.item._id) {
                            params._id = edit.item._id;
                            params.serviceUrl = "admin/advertisment/update";
                        }
                        return promotion2Services.createPromotions2(params).then(function (res) {
                            if (res.success == "1") {
                                usSpinnerService.stop('spinner-1');
                                $uibModalInstance.close();
                                $state.reload();
                                toastr.success(res.message, "Advertisements");
                            } else {
                                usSpinnerService.stop('spinner-1');
                                toastr.error(res.message, "Advertisements");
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
                if (edit.item._id && edit.currentFile == undefined) {
                    params._id = edit.item._id;
                    params.imageUrl = edit.item.imageUrl;
                    params.serviceUrl = "admin/advertisment/update";
                    return promotion2Services.createPromotions2(params).then(function (res) {
                        if (res.success == "1") {
                            usSpinnerService.stop('spinner-1');
                            $uibModalInstance.close();
                            $state.reload();
                            toastr.success(res.message, "Advertisements");
                        } else {
                            usSpinnerService.stop('spinner-1');
                            toastr.error(res.message, "Advertisements");
                        }
                    });
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error("Advertisement Image is required");
                }
            }
        };

        $(document).bind('click', function (event) {
            $('.md-select-menu-container.md-active').hide();
        });

        edit.checkAllCities = function () {
            var selectAll = [];
            angular.forEach(edit.item.cities, function (value) {
               selectAll.push(value._id);
            });
            edit.item.selectedCities = selectAll;
        };

        edit.checkAllBannerScreens = function () {
            var selectAll = [];
            angular.forEach(edit.item.screensForBannerAd, function (value) {
               selectAll.push(value._id);
            });
            edit.item.selectedBannerScreens = selectAll;
        };

        edit.checkAllFullScreens = function () {
            var selectAll = [];
            angular.forEach(edit.item.fullScreenAdd, function (value) {
               selectAll.push(value._id);
            });
            edit.item.selectedFullScreens = selectAll;
        };

    });
})();
