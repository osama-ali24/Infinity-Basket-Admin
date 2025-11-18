/**
 * Created by Bilal on 1/10/2018.
 */
(function () {
    angular.module('merchantType').controller('merchantTypeController', merchantTypeController);

    merchantTypeController.$inject = ['$scope', '$state', 'merchantTypeServices', 'toastr', 'usSpinnerService', '$uibModal', 'appSettings'];

    function merchantTypeController($scope, $state, merchantTypeServices, toastr, usSpinnerService, $uibModal, appSettings) {
        var merchantType = this;

        merchantType.merchantType = [];
        merchantType.itemsPerPage = 10;

        merchantType.getMerchantTypes = function (tableState) {
            usSpinnerService.spin('spinner-1');
            var pagination = tableState.pagination;
            var start = pagination.start || 0;
            var number = pagination.number || 10;

            var params = {
                offset: start,
                limit: number,
                searchText: merchantType.search
            };
            return merchantTypeServices.getMerchantTypes(params).then(function (res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    merchantType.noUserFound = false;
                    merchantType.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalRecords / merchantType.itemsPerPage);
                    merchantType.merchantTypes = res.data.merchantTypes;
                    if (res.data.merchantTypes < 1) {
                        merchantType.noUserFound = true;
                    }
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message);
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        };

        merchantType.addMerchantTypes = function () {
            $uibModal.open({
                controller: 'addEditMerchantTypeCtrl',
                controllerAs: 'addEdit',
                templateUrl: '../app/pages/merchantTypes/addMerchantTypes.html',
                resolve: {
                    $item: function () {
                        return merchantType.merchantType;
                    }
                }
            });
        };

        merchantType.editMerchantTypes = function (item) {
            $uibModal.open({
                controller: 'addEditMerchantTypeCtrl',
                controllerAs: 'addEdit',
                templateUrl: '../app/pages/merchantTypes/editMerchantTypes.html',
                resolve: {
                    $item: function () {
                        return item;
                    }
                }
            });
        };

        merchantType.merchantTypeStatusUpdate = function (item, status) {
            if(confirm(appSettings.statusConfirm)) {
                usSpinnerService.spin('spinner-1');
                var params = {
                    merchantTypeId: item._id
                };
                if (status === true) {
                    params.isArchive = true;
                }

                if (status === false) {
                    params.isArchive = false;
                }
                return merchantTypeServices.editMerchantTypes(params).then(function (res) {
                    if (res.success == '1') {
                        usSpinnerService.stop('spinner-1');
                        item.isArchive = res.data.merchantType.isArchive;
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
    }

    angular.module('merchantType').controller('addEditMerchantTypeCtrl', function ($scope, $uibModalInstance, $state, usSpinnerService, merchantTypeServices, $item, toastr) {
        var merchantTypesAddEdit = this;
        merchantTypesAddEdit.merchantTypes = angular.isArray($item) ? {} : angular.copy($item);
        merchantTypesAddEdit.addMerchantType = function () {
            usSpinnerService.spin('spinner-1');
            var params = {
                name: merchantTypesAddEdit.merchantTypes.name,
                image: merchantTypesAddEdit.image,
                isPreparationTimeRequire: merchantTypesAddEdit.merchantTypes.isPreparationTimeRequire,
                isAllergic: merchantTypesAddEdit.merchantTypes.isAllergic,
                order: merchantTypesAddEdit.merchantTypes.order
            }
            return merchantTypeServices.addMerchantTypes(params).then(function (res) {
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

        merchantTypesAddEdit.editMerchantTypes = function () {
            usSpinnerService.spin('spinner-1');
            var params = {
                merchantTypeId: merchantTypesAddEdit.merchantTypes._id,
                name: merchantTypesAddEdit.merchantTypes.name,
                image: merchantTypesAddEdit.image,
                isPreparationTimeRequire: merchantTypesAddEdit.merchantTypes.isPreparationTimeRequire,
                isAllergic: merchantTypesAddEdit.merchantTypes.isAllergic,
                order: merchantTypesAddEdit.merchantTypes.order
            };
            return merchantTypeServices.editMerchantTypes(params).then(function (res) {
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
        $scope.showCategoryImagePreview = function (element) {
            merchantTypesAddEdit.currentFile = element.files[0];

            if (merchantTypesAddEdit.currentFile.type == 'image/png' || merchantTypesAddEdit.currentFile.type == 'image/jpg' || merchantTypesAddEdit.currentFile.type == 'image/jpeg') {
                if (merchantTypesAddEdit.currentFile.size <= 2000000) {
                    var reader = new FileReader();

                    reader.onload = function (event) {
                        merchantTypesAddEdit.image_source = event.target.result;
                        $scope.$apply();
                    };
                    // when the file is read it triggers the onload event above.
                    reader.readAsDataURL(element.files[0]);
                } else {
                    toastr.error('Image must be less than 2MB.', 'Upload');
                }
            } else {
                toastr.error('Only Image file type image is allowed.', 'Upload');
            }
        };
        $scope.getFile = function () {
            usSpinnerService.spin('spinner-1');
            var file = this.file;
            if (file != undefined) {
                if (file.type == 'image/png' || file.type == 'image/jpg' || file.type == 'image/jpeg') {
                    if (file.size < 160000000) {
                        var params = {
                            image: file
                        };
                        return merchantTypeServices.uploadImage(params).then(function (res) {
                            if (res.success == '1') {
                                merchantTypesAddEdit.image = res.data.url;
                                usSpinnerService.stop('spinner-1');
                                toastr.success(res.message, 'Uploaded');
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


    });

})();



