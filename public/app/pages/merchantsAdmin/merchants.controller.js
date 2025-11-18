/**
 * Created by Majid on 9/28/2017.
 */


( function () {
    angular.module('merchant').controller('merchantMainController', merchantMainController);

    merchantMainController.$inject = [ '$scope', '$state', 'toastr' ];

    function merchantMainController ($scope, $state, toastr) {
        var spMain = this;
    }
} )();