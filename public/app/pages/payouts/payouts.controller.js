/**
 * Created by Mushahid on 27/07/2018.
 */


( function () {
    angular.module('payouts').controller('payoutsMainController', payoutsMainController);

    payoutsMainController.$inject = [ '$scope', '$state', 'toastr' ];

    function payoutsMainController ($scope, $state, toastr) {
        var payoutsMain = this;
    }
} )();