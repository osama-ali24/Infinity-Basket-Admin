/**
 * Created by Mushahid on 14/05/2018.
 */
(function () {
    angular.module('changePassword').controller('AdminChangePassword', AdminChangePassword);

    AdminChangePassword.$inject = [ 'toastr', 'changePasswordServices', '$state', 'usSpinnerService' ];

    function AdminChangePassword (toastr, changePasswordServices, $state, usSpinnerService) {
        var password = this;
        password.updatePassword = updatePassword;
        password.passwordData = {
            newPassword: "",
            confirmNewPassword: "",
            currentPassword: "",
        };
        password.isPasswordError = false;
        function updatePassword(){
            if ( password.passwordData.newPassword == "" || password.passwordData.confirmNewPassword == "" || password.passwordData.currentPassword == "") {
                password.isPasswordError = true;
                password.misMatchText = 'Password fields are required!';
            } else if ( password.passwordData.newPassword != password.passwordData.confirmNewPassword ) {
                password.isPasswordError = true;
                password.misMatchText = 'New and confirm password does not match!';
            } else if ( password.passwordData.newPassword.length < 6 ) {
                password.isPasswordError = true;
                password.misMatchText = 'This field is too short. It should have 6 characters or more.';
            } else {
                password.isPasswordError = false;
            }

            if(password.isPasswordError) {
                return;
            }

            if(password.isPasswordError == false) {
                usSpinnerService.spin('spinner-1');
                changePasswordServices.userChangePwd(password.passwordData).then(function (res) {
                    if ( res.response === 200 && res.data ) {
                        usSpinnerService.stop('spinner-1');
                        $state.reload();
                        toastr.success('Password has been changed successfully.');
                    } else {
                        toastr.error(res.message);
                        usSpinnerService.stop('spinner-1');
                        if (res.response == 401) {
                            $state.go('login');
                        }
                    }
                    usSpinnerService.stop('spinner-1');
                });
            }
        }
    }
})();
