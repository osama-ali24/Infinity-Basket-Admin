/**
 * Created by Mushahid on 07/04/2018.
 */


( function () {
    angular.module('orders').controller('orderMainController', orderMainController);

    orderMainController.$inject = [ '$scope', '$state', 'toastr' ];

    function orderMainController ($scope, $state, toastr) {
        var orderMain = this;
    }
} )();