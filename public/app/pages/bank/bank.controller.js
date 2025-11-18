/**
 * Created by Bilal on 01/22/2018.
 */
( function () {
    angular.module('bankInfo').controller('bankController', bankController);

    bankController.$inject = [ '$scope', '$state', '$stateParams', 'toastr', '$uibModal', 'bankService', 'usSpinnerService', 'GlobalServices' ];

    function bankController ($scope, $state, $stateParams, toastr, $uibModal, bankService, usSpinnerService, GlobalServices) {
        var bank = this;

        bank.getBanks = getBanks;
        function getBanks (tableState) {
            usSpinnerService.spin('spinner-1');
            var pagination = tableState.pagination;
            var start = pagination.start || 0;
            var number = pagination.number || 10;

            var params = {
                offset: start,
                limit: number,
                searchText: bank.search
            };
            return bankService.getBanks(params).then(function (res) {
                if ( res.success == '1' ) {
                    bank.banks = res.data.banks;
                    bank.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalRecords / bank.itemsPerPage);
                    if ( res.data.totalRecords == 0 ) {
                        bank.noUserFound = true;
                    }
                    usSpinnerService.stop('spinner-1');
                } else {
                    toastr.error(res.message, 'Get Banks');
                    usSpinnerService.stop('spinner-1');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        bank.addBankListing = function () {
            $uibModal.open({
                controller: 'addEditBankCtrl',
                controllerAs: 'addEdit',
                templateUrl: '../app/pages/bank/modals/addBank.html',
                resolve: {
                    $item: function () {
                        return null;
                    }
                }
            });
        };

        bank.editBankListing = function (item) {
            $uibModal.open({
                controller: 'addEditBankCtrl',
                controllerAs: 'addEdit',
                templateUrl: '../app/pages/bank/modals/editBank.html',
                resolve: {
                    $item: function () {
                        return item;
                    }
                }
            });
        };

        bank.deleteBank = function (item) {
            if(confirm("Are you sure? you want to delete bank.")) {
                return bankService.deleteBank(item).then(function (res) {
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
    }

    angular.module('bankInfo').controller('addEditBankCtrl', function ($scope, $uibModalInstance, $state, usSpinnerService, bankService, $item, toastr) {
        var addEdit = this;
        addEdit.bank = angular.isArray($item) ? {} : angular.copy($item);
        addEdit.addBankPopup = function () {
            usSpinnerService.spin('spinner-1');
            var params = {
                name: addEdit.bank.name,
                country: addEdit.bank.country,
            };
            return bankService.addBank(params).then(function (res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    $uibModalInstance.close();
                    $state.reload();
                    toastr.success(res.message);
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, "Add Bank");
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        };

        addEdit.editBankPopup = function () {
            usSpinnerService.spin('spinner-1');
            var params = {
                bankId: addEdit.bank._id,
                name: addEdit.bank.name,
                country: addEdit.bank.country,
            };
            return bankService.editBank(params).then(function (res) {
                if (res.success == '1') {
                    usSpinnerService.stop('spinner-1');
                    $uibModalInstance.close();
                    $state.reload();
                    toastr.success(res.message);
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, "Edit Bank");
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        };
    });
} )();