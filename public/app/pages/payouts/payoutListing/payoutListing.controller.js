/**
 * Created by Mushahid on 27/07/2018.
 */
(function () {
    angular.module('payouts').controller('payoutsListingController', payoutsListingController);

    payoutsListingController.$inject = ['$scope', '$state', 'localStorageService', 'toastr', '$uibModal', 'payoutsService', 'usSpinnerService', 'GlobalServices', '$payoutType'];

    function payoutsListingController($scope, $state, localStorageService, toastr, $uibModal, payoutsService, usSpinnerService, GlobalServices, $payoutType) {
        var user = this;
        user.search = '';
        user.itemsPerPage = 10;
        user.users = [];
        user.user = {};
        user.weekList = [];
        user.yearList = [];
        // user.selectedWeek = moment().week() - 1; 
        user.sendWeek = moment().week() - 1; // as current week will have no data, so show previous week data
        user.goToPayoutDetail = goToPayoutDetail;
        user.getUsers = getUsers;
        user.status = $payoutType;

        user.currentYear = moment().year();
        user.selectedYear = user.currentYear; // current year
        user.getWeeks = getWeeks;

        // year list
        var year;
        for (year = 2018; year <= user.currentYear; year++) {
            user.yearList.push(year);
        }

        function getWeeks() {
            usSpinnerService.spin('spinner-1');
            var params = {
                weekYear: parseInt(user.selectedYear),
                userType: user.status
            };
            return payoutsService.getWeeks(params).then(function (res) {
                usSpinnerService.stop('spinner-1');
                user.weekList = [];
                res.data.weeks.forEach(function (key, index) {
                    user.weekList.push({
                        date: key[0] + ' - ' + key[1],
                        weekNumber: index + 1
                    })
                });
                user.selectedWeek = user.weekList[0];
                user.getUsers({
                    pagination: {
                        number: 10,
                        numberOfPages: NaN,
                        start: 0,
                        totalItemCount: 0
                    }
                })
                return user.weekList;
            })
        }

        function getUsers(tableState) {
            usSpinnerService.spin('spinner-1');
            var pagination = tableState.pagination;
            var start = pagination.start || 0;
            var number = pagination.number || 10;

            if (user.status == 'merchant') {
                //user.sendWeek = parseInt(user.selectedWeek) + parseInt(1);
                user.sendWeek = parseInt(user.selectedWeek ? user.selectedWeek.weekNumber : 0); // as we are showing select week, which has 0 value so by default send 0 so force user to select week
            } else if (user.status == 'sp') {
                user.sendWeek = user.selectedWeek ? user.selectedWeek.weekNumber : 0;
            }

            var params = {
                offset: start,
                limit: number,
                weekNumber: user.sendWeek,
                status: user.status,
                weekYear: parseInt(user.selectedYear),
            };
            return payoutsService.getUsers(params).then(function (res) {
                if (res.success == '1') {
                    user.noUserFound = false;
                    user.users = res.data.payouts;
                    user.usersData = res.data.payouts;
                    user.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalRecords / user.itemsPerPage);
                    if (res.data.payouts.length == 0) {
                        user.noUserFound = true;
                    }
                    usSpinnerService.stop('spinner-1');
                } else {
                    toastr.error(res.message, 'Get Users');
                    usSpinnerService.stop('spinner-1');
                }
            });
        }

        function goToPayoutDetail(item) {
            var payoutPeriod = localStorageService.get('payoutPeriod');
            if (payoutPeriod) {
                localStorageService.remove('payoutPeriod');
            }
            item.userType = user.status;
            item.weekReport = user.selectedWeek;
            item.week = user.weekList[user.selectedWeek - 1]
            localStorageService.set('payoutPeriod', item);
            $state.go('payoutView', {
                orderId: item._id
            });

        }

        user.getWeeks();

    }


    angular.module('payouts').controller('payoutViewController', function ($scope, $state, usSpinnerService, localStorageService, payoutsService, toastr, $stateParams, $uibModal, $uibModalStack) {
        var payout = this;
        payout.details = null;
        payout.transactionDate = null;

        var payoutPeriod = localStorageService.get('payoutPeriod');
        console.log(payoutPeriod)
        if (payoutPeriod) {
            payout.payoutPeriod = payoutPeriod;
            payout.payoutPeriod.pageTitle = "";
            // payout.payoutPeriod.startWeek=new Date(payoutPeriod.week[0]).getTime() / 1000;
            // payout.payoutPeriod.endWeek=new Date(payoutPeriod.week[1]).getTime() / 1000;

            let weekReport = payoutPeriod.weekReport && payoutPeriod.weekReport.date || '';

            let date = weekReport;

            date = date.split(' - ')
            let newDate = new Date(date[0]);
            console.log(date[0], moment().unix(), newDate)

           let newDateString = date[0].split('-');

           let newDateString1 = date[1].split('-');


            var parts = `${newDateString[2]}-${newDateString[1]}-${newDateString[0]}`.split('-');
            var mydate = new Date(parts[0], parts[1] - 1, parts[2]);

            var parts1 = `${newDateString1[2]}-${newDateString1[1]}-${newDateString1[0]}`.split('-');
            var mydate1 = new Date(parts1[0], parts1[1] - 1, parts1[2]);
            console.log(moment(mydate).unix(), moment(mydate1).unix());

            payout.payoutPeriod.startWeek=moment(mydate).unix();
            payout.payoutPeriod.endWeek=moment(mydate1).unix();
            if (payout.payoutPeriod.userType == 'sp') {
                payout.payoutPeriod.pageTitle = "Driver";
            } else if (payout.payoutPeriod.userType == "merchant") {
                payout.payoutPeriod.pageTitle = "Merchant";
            }
            // localStorageService.remove('payoutPeriod');
        }
        payout.viewPayoutDetails = function () {
            var params = {
                userId: payout.payoutPeriod._id,
                startWeek: payout.payoutPeriod.startWeek,
                endWeek: payout.payoutPeriod.endWeek,
                userType: payout.payoutPeriod.userType,
                bankId: payout.payoutPeriod.accountDetail.bankId,
            };
            usSpinnerService.spin('spinner-1');
            return payoutsService.getPayoutDetails(params).then(function (res) {
                if (res.success == '1') {
                    payout.details = res.data.payouts;
                    payout.totalAppCharges = res.data.totalAppCharges;
                    payout.totalPayable = res.data.totalPayable;
                    payout.totalVATAmount = res.data.totalVATAmount;
                    payout.totalOrderAmount = res.data.totalOrderAmount;
                    payout.bankInfo = res.data.bankName;
                    usSpinnerService.stop('spinner-1');
                } else {
                    toastr.error(res.message);
                    usSpinnerService.stop('spinner-1');
                }
            });
        };

        payout.createPayout = function () {
            $uibModal.open({
                animation: true,
                templateUrl: '../app/pages/payouts/payoutListing/createPayout.html',
                controller: 'payoutViewController',
                controllerAs: 'profile'
            });
        };

        $scope.init = function () {
            $scope.date = null;
            $scope.datepickerOptions = {
                minDate: new Date('2010-05-01'),
                initDate: new Date()
            };
        };

        //Disable past dates from datepicker
        payout.myDate = new Date();
        payout.todayDate = new Date(
            this.myDate.getFullYear(),
            this.myDate.getMonth(),
            this.myDate.getDate()
        );
        payout.payPayout = function () {
            if (!payout.transactionDate) {
                return;
            }
            var params = {
                userId: payout.payoutPeriod._id,
                startWeek: payout.payoutPeriod.startWeek,
                endWeek: payout.payoutPeriod.endWeek,
                userType: payout.payoutPeriod.userType,
                transactionDate: moment(payout.transactionDate).utc().unix(),
            };
            usSpinnerService.spin('spinner-1');
            return payoutsService.payPayout(params).then(function (res) {
                if (res.success == '1') {
                    // $uibModalInstance.close();
                    $uibModalStack.dismissAll();
                    var payoutPeriod = localStorageService.get('payoutPeriod');
                    payoutPeriod.transactionDetail = {};
                    if (payoutPeriod) {
                        payoutPeriod.transactionDetail.status = true;
                        localStorageService.remove('payoutPeriod');
                        localStorageService.set('payoutPeriod', payoutPeriod);
                    }
                    $state.reload();
                    usSpinnerService.stop('spinner-1');
                } else {
                    toastr.error(res.message);
                    usSpinnerService.stop('spinner-1');
                }
            });
        }


    });

})();