/**
 * Created by Mushahid on 07/04/2018.
 */
(function() {
    angular.module('orders').controller('orderListingController', orderListingController);

    orderListingController.$inject = ['$scope', '$state', '$stateParams', 'toastr', '$uibModal', 'orderService', 'usSpinnerService', 'GlobalServices', '$filter', '$compile'];

    function orderListingController($scope, $state, $stateParams, toastr, $uibModal, orderService, usSpinnerService, GlobalServices, $filter, $compile) {
        var order = this;
        order.search = '';
        order.itemsPerPage = 10;
        order.allSp = [];
        order.orders = {};
        order.reportParams = {};
        order.noRecordsFound = true;
        order.getOrders = getOrders;
        order.assignOrder = assignOrder;
        order.viewOrder = viewOrder;
        order.displayImagePopup = displayImagePopup;
        order.closeImagePopup = closeImagePopup;

        order.printToCart = function() {
            var popupWinindow = window.open('', '_blank', 'width=600,height=700,scrollbars=no,menubar=no,toolbar=no,location=no,status=no,titlebar=no');
            popupWinindow.document.open();
            var appendHtml = '<html><head><link rel="stylesheet" type="text/css" href="style.css" /></head><body onload="window.print()" style="padding:0; margin:0;font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";;background-color:#eeeeee;">\n' +
                '<table cellpadding="0" cellspacing="0" align="center" style="max-width:100%;">\n' +
                '<tr>\n' +
                '<td style="padding-top:70px;">\n' +
                '<img src="https://infinitystaging.s3.me-south-1.amazonaws.com/app_icon.png"\n' +
                'alt="" style="height: 100px; width: 100px\n' +
                'padding-bottom: 10px;\n' +
                'margin-left: 44%;">\n' +
                '</td>\n' +
                '</tr>\n' +
                '<tr>\n' +
                '<td style="padding: 50px; width: 1000px; background-color:#FFF;">\n' +
                '<table cellpadding="0" cellspacing="0" style="width:100%;">\n' +
                '<tr>\n' +
                '<td\n' +
                'style="color:black; text-align:center;font-weight:bold; font-size:19px;  font-family: "Times New Roman", Times, serif;">\n' +
                'Order Received.\n' +
                '</td>\n' +
                '</tr>\n' +
                '<tr>\n' +
                '<td\n' +
                'style="color:rgb(0,0,0); font-size:15px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'Dear admin,\n' +
                '</td>\n' +
                '</tr>\n' +
                '<tr>\n' +
                '<td\n' +
                'style="color:rgb(0,0,0); font-size:14px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"; padding-top: 25px; line-height: 25px;">\n' +
                'You have received an order with the following details;\n' +
                '</td>\n' +
                '</tr>\n' +
                '<table style="width: 100%; margin: 0px; padding-top: 10px;">\n' +
                '<tr>\n' +
                '<th\n' +
                'style="color:#000000; padding: 10px; background-color: #ffffff; font-size:20px; font-weight: bold; text-transform: uppercase; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'Order Details\n' +
                '</th>\n' +
                '</tr>\n' +
                '</table>\n' +
                '<table\n' +
                'style="width: 100%; margin: 0px; padding-top: 10px; padding-bottom: 10px; border-bottom:1px solid #DBDBDB;">\n' +
                '<tr>\n' +
                '<td\n' +
                'style="vertical-align: top; text-align: left; color:#4c4c4c; padding-top: 6px; font-size:18px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'Order Id:\n' +
                '</td>\n' +
                '<td\n' +
                'style="text-align: right; color:#4c4c4c; padding-top: 6px; font-size:18px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                order.order.orderId + '</td>\n' +
                '</tr>\n' +
                '<tr>\n' +
                '<td\n' +
                'style="vertical-align: top; text-align: left; color:#4c4c4c; padding-top: 6px; font-size:18px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'Order Date:\n' +
                '</td>\n' +
                '<td\n' +
                'style="text-align: right; color:#4c4c4c; padding-top: 6px;font-size:18px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                order.order.orderDateTime + '</td>\n' +
                '</tr>\n' +
                '</table>\n' +
                '<table\n' +
                'style="width: 100%; margin: 0px; padding-top: 10px; padding-bottom: 10px; border-bottom:0px solid #DBDBDB;">\n' +
                '<tr>\n' +
                '<td\n' +
                'style="vertical-align: top; text-align: left; color:#4c4c4c; font-weight: bold; padding-top: 6px; font-size:20px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'Total Price:\n' +
                '</td>\n' +
                '<td\n' +
                'style="text-align: right; color:#000000; font-weight: bold; padding-top: 6px; font-size:20px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'RS' + order.order.totalAmount.toFixed(2) + '</td>\n' +
                '</tr>\n' +
                '<tr>\n' +
                '<td\n' +
                'style="vertical-align: top; text-align: left; color:#4c4c4c; font-weight: bold; padding-top: 6px; font-size:20px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'Discounted Price:\n' +
                '</td>\n' +
                '<td\n' +
                'style="text-align: right; color:#000000; font-weight: bold; padding-top: 6px; font-size:20px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'RS' + order.order.promoCodeDiscount.toFixed(2) + '</td>\n' +
                '</tr>\n' +
                '<tr>\n' +
                '<td\n' +
                'style="vertical-align: top; text-align: left; color:#4c4c4c; font-weight: bold; padding-top: 6px; font-size:20px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'Delivery Price:\n' +
                '</td>\n' +
                '<td\n' +
                'style="text-align: right; color:#000000; font-weight: bold; padding-top: 6px; font-size:20px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'RS' + order.order.deliveryAmount.toFixed(2) + '</td>\n' +
                '</tr>\n' +
                '<tr>\n' +
                '<td\n' +
                'style="vertical-align: top; text-align: left; color:#4c4c4c; font-weight: bold; padding-top: 6px; font-size:20px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'Infinity Price:\n' +
                '</td>\n' +
                '<td\n' +
                'style="text-align: right; color:#000000; font-weight: bold; padding-top: 6px; font-size:20px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'RS' + order.order.deliveryAppChargesAmount.toFixed(2) + '</td>\n' +
                '</tr>\n' +
                '</table>\n' +
                '<table\n' +
                'style="width: 100%; margin: 0px; padding: 0px; padding-top: 10px; padding-bottom: 10px; border-bottom:1px solid #DBDBDB;">\n' +
                '<tr style="border-bottom: 1px solid #000;">\n' +
                '<th\n' +
                'style="text-align: left; color:#4C4C4C; padding-top: 6px; font-size:18px; font-weight: bold; text-transform: uppercase; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'Product Name\n' +
                '</th>\n' +
                '<th\n' +
                'style="color:#4C4C4C; padding-top: 6px; font-size:18px; font-weight: bold; text-transform: uppercase; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'Side Options Name\n' +
                '</th>\n' +
                '<th\n' +
                'style="color:#4C4C4C; padding-top: 6px; font-size:18px; font-weight: bold; text-transform: uppercase; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'Side Options Price\n' +
                '</th>\n' +
                '<th\n' +
                'style="color:#4C4C4C; padding-top: 6px; font-size:18px; font-weight: bold; text-transform: uppercase; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'Quantity\n' +
                '</th>\n' +
                '<th\n' +
                'style="text-align: right; color:#4C4C4C; padding-top: 6px; font-size:18px; font-weight: bold; text-transform: uppercase; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'Price\n' +
                '</th>\n' +
                '</tr>';
            for (var i = 0; i < order.order.products.length; i++) {
                var totalAmount = 0;
                var sideOptions = [];
                var totalAmountProduct = 0;
                var sideOptionsPrice = [];

                if (order.order.products[i].discountedPrice > 0) {
                    totalAmount = order.order.products[i].discountedPrice.toFixed(2);
                    totalAmountProduct = totalAmount;
                }

                if (order.order.products[i].promotionalPrice > 0) {
                    totalAmount = order.order.products[i].promotionalPrice.toFixed(2);
                    totalAmountProduct = totalAmount;
                } else {
                    totalAmount = order.order.products[i].price.toFixed(2);
                    totalAmountProduct = totalAmount;
                }

                for (var j = 0; j < order.order.products[i].sideOptions.length; j++) {
                    // sideOptions = [];
                    // sideOptionsPrice = [];
                    for (var x = 0; x < order.order.products[i].sideOptions[j].options.length; x++) {
                        sideOptions.push(order.order.products[i].sideOptions[j].options[x].option);
                        sideOptionsPrice.push('RS' + order.order.products[i].sideOptions[j].options[x].price);
                        totalAmountProduct = parseFloat(totalAmountProduct) + order.order.products[i].sideOptions[j].options[x].price;
                    }
                }

                totalAmountProduct = totalAmountProduct * order.order.products[i].quantity;

                if (!sideOptions.length) {
                    sideOptions.push('N/A');
                }
                if (!sideOptionsPrice.length) {
                    sideOptionsPrice.push('N/A');
                }
                appendHtml = appendHtml + '<tr>\n' +
                    '<td\n' +
                    'style="text-align: left; color:#4C4C4C; padding-top: 6px; font-size:18px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                    order.order.products[i].name +
                    '</td>\n' + totalAmount + '<td\n' +
                    'style="text-align: center; color:#4C4C4C; padding-top: 6px; font-size:18px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";>\n' +
                    sideOptions.join() +
                    '</td>\n' +
                    '<td\n' +
                    'style="text-align: center; color:#4C4C4C; padding-top: 6px; font-size:18px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";>\n' +
                    sideOptionsPrice.join() +
                    '</td>\n' +
                    '<td\n' +
                    'style="text-align: center; color:#4C4C4C; padding-top: 6px; font-size:18px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";>\n' +
                    order.order.products[i].quantity +
                    '</td>\n' +
                    '<td\n' +
                    'style="text-align: right; color:#4C4C4C; padding-top: 6px; font-size:18px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                    'RS' + totalAmountProduct +
                    '</td>\n' +
                    '</tr>';
            }
            appendHtml = appendHtml + '</table>';
            appendHtml = appendHtml + '<table style="width: 100%; margin: 0px; padding-top: 10px;">\n' +
                '<tr>\n' +
                '<th\n' +
                'style="color:#000000; padding: 10px; background-color: #ffffff; font-size:20px; font-weight: bold; text-transform: uppercase; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                'Order Feedback\n' +
                '</th>\n' +
                '</tr>\n' +
                '</table>';

            for (var i = 0; i < order.rating.length; i++) {
                appendHtml = appendHtml + '<table\n' +
                    'style="width: 100%; margin: 0px; padding-top: 10px; padding-bottom: 10px; border-bottom:1px solid #DBDBDB;">\n' +
                    '<tr>\n' +
                    '<td\n' +
                    'style="vertical-align: top; text-align: left; color:#4c4c4c; padding-top: 6px; font-size:18px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                    order.rating[i].feedback || 'N/A' +
                    '</td>\n' +
                    '</tr>\n' +
                    '</table>';
            }
            appendHtml = appendHtml + '<tr>\n' +
                '<td\n' +
                'style="color:rgb(0,0,0); font-size:14px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"; padding-top: 39px; line-height: 20px;">\n' +
                'Thank You!\n' +
                '</td>\n' +
                '</tr>\n' +
                '</table>\n' +
                '</table> \n' +
                '</td>\n' +
                '</tr>\n' +
                '</table>\n' +
                '<table cellpadding="0" cellspacing="0" align="center" style="max-width:100%;">\n' +
                '<tr>\n' +
                '<td style="font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"; font-size:32px; padding:26px 0 26px 0; font-size:26px; padding:26px 0 26px 0;\n' +
                'font-weight:bold;"></td>\n' +
                '</tr>\n' +
                '<tr>\n' +
                '<td style="padding: 50px; width: 1000px; background-color:#0C6D7F;">\n' +
                '<table cellpadding="0" cellspacing="0" style="width:100%;">\n' +
                '<tr>\n' +
                '<td\n' +
                'style="padding-bottom:10px;text-align: center; color:rgba(0,0,0,0.7); font-size:14px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                '<div>\n' +
                '<a href="#">\n' +
                '<img\n' +
                'src="https://afroqliqstaging.s3.eu-west-2.amazonaws.com/profileImages/template/ico_facebook.png">\n' +
                '</a>\n' +
                '<a href="#">\n' +
                '<img src="https://afroqliqstaging.s3.eu-west-2.amazonaws.com/profileImages/template/ico_instagram.png"\n' +
                'style="margin-right: 10px;margin-left: 10px;">\n' +
                '</a>\n' +
                '<a href="#">\n' +
                '<img\n' +
                'src="https://afroqliqstaging.s3.eu-west-2.amazonaws.com/profileImages/template/ico_twitter.png">\n' +
                '</a>\n' +
                '</div>\n' +
                '</td>\n' +
                '</tr>\n' +
                '<tr>\n' +
                '<td style="text-align: center; padding-bottom:11px;align-items: center;">\n' +
                '<img src="https://infinitystaging.s3.me-south-1.amazonaws.com/output-onlinepngtools.png"\n' +
                'alt="" style="width:100px;">\n' +
                '</td>\n' +
                '</tr>\n' +
                '<tr>\n' +
                '<td\n' +
                'style="align-items: center;text-align: center; padding-top:4px; font-size:14px; color:white;\n' +
                'font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">\n' +
                '<a href="#"\n' +
                'style="font-size:14px; color:white;\n' +
                'font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">PRIVACY POLICY</a> |\n' +
                '<a href="#"\n' +
                'style="font-size:14px; color:white;\n' +
                'font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif";">TERMS &amp; CONDITIONS</a>\n' +
                '</td>\n' +
                '</tr>\n' +
                '<tr>\n' +
                '<td\n' +
                'style="text-align: center; color:white; font-size:14px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"; padding-top: 25px; line-height: 25px;">\n' +
                '&copy;2020 All Rights Reserved.\n' +
                '</td>\n' +
                '</tr>\n' +
                '<tr>\n' +
                '<td\n' +
                'style="text-align: center; color:white; font-size:14px; font-family:"SlateStd-Bk", "Lucida Grande", "Lucida Sans", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"; line-height: 25px;">\n' +
                'Infinity Limited is a private limited company incorporated and registered in England and\n' +
                'Wales with a company number 11180326. Our registered office address: 71-75 Shelton Street,\n' +
                'Covent Garden, London, England - WC2H 9JQ\n' +
                '</td>\n' +
                '</tr> \n' +
                '</table>\n' +
                '</td>\n' +
                '</tr>\n' +
                '</table>\n' +
                '</body>\n' +
                '</html>';
            popupWinindow.document.write(appendHtml);
            popupWinindow.document.close();
        };

        order.adminCancelOrder = function() {
            console.log('Cancel Admin Order');
            usSpinnerService.spin('spinner-1');

            var parameters = {
                orderId: $state.params.orderId
            };
            return orderService.adminCancelOrder(parameters).then(function(res) {
                if (res.success == '1') {
                    $state.reload();
                    usSpinnerService.stop('spinner-1');
                } else {
                    toastr.error(res.message, 'Cancel Orders');
                    usSpinnerService.stop('spinner-1');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        };

        function getOrders(tableState) {
            usSpinnerService.spin('spinner-1');
            var pagination = tableState.pagination;
            var start = pagination.start || 0;
            var number = pagination.number || 10;

            var lastParam = (window.location.href.substr(window.location.href.lastIndexOf('/') + 1));

            var status = '';

            if (lastParam == 'assigned-orders') {
                status = 'assigned';
            } else if (lastParam == 'unassigned-orders') {
                status = 'unassigned';
            } else if (lastParam == 'complete-orders') {
                status = 'complete';
            } else if (lastParam == 'canceled-orders') {
                status = 'cancelled';
            }

            var params = {
                offset: start,
                limit: number,
                searchText: order.search,
                status: status
            };
            return orderService.getOrders(params).then(function(res) {
                if (res.success == '1') {
                    order.orders = res.data.orders;
                    order.ratings = res.data.ratings;

                    order.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalRecords / order.itemsPerPage);
                    if (res.data.totalRecords == 0) {
                        order.noUserFound = true;
                    } else {
                        order.noUserFound = false;
                    }
                    usSpinnerService.stop('spinner-1');
                } else {
                    toastr.error(res.message, 'Get Orders');
                    usSpinnerService.stop('spinner-1');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        function assignOrder(status) {
            usSpinnerService.spin('spinner-1');
            var params = {
                status: status,
                orderId: $state.params.orderId
            };

            return orderService.assignOrder(params).then(function(res) {
                if (res.success == '1') {
                    $state.reload();
                    usSpinnerService.stop('spinner-1');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'Order Assign');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        $scope.getNumber = function(num) {
            return new Array(num);
        };

        function viewOrder() {
            usSpinnerService.spin('spinner-1');
            var params = {
                orderId: $stateParams.orderId
            };

            return orderService.viewOrderDetails(params).then(function(res) {
                if (res.success == '1') {
                    order.order = res.data.order;
                    order.rating = res.data.ratings;

                    if (order.rating.length > 0) {
                        $scope.ratings = [{
                            current: parseInt(order.rating[0].spRating),
                            feedback: order.rating[0].feedback,
                            max: 5
                        }];

                        $scope.ratingMerchant = [{
                            current: parseInt(order.rating[0].merchantRating),
                            max: 5
                        }];
                    } else {
                        $scope.ratings = [{
                            current: parseInt(0),
                            feedback: '',
                            max: 5
                        }];

                        $scope.ratingMerchant = [{
                            current: parseInt(0),
                            max: 5
                        }];
                    }

                    if (res.data.notification) {
                        var params = {
                            notificationId: res.data.notification._id
                        };
                        $scope.$parent.socket.emit(socketInfo.merchantNotificationRead, params, function(response) {
                            $scope.badgeCount = $scope.badgeCount;
                        });
                    }

                    order.order.orderDateTime = (moment(order.order.orderDateTime * 1000).format('DD MMM, YYYY H:mm A', 'locale'));

                    order.order.products.forEach(function(ord) {
                        // ord.productTotal = ord.discountedPrice || ord.promotionalPrice || ord.price;

                        ord.productTotal = 0;

                        if (ord.discountedPrice > 0) {
                            ord.productTotal = ord.discountedPrice;
                        }

                        if (ord.promotionalPrice > 0) {
                            ord.productTotal = ord.promotionalPrice;
                        } else {
                            ord.productTotal = ord.price;
                        }

                        if (ord.sideOptions) {
                            ord.sideOptions.forEach(function(side) {
                                if (side) {
                                    // if (side.price)
                                    // ord.productTotal = ord.productTotal + side.price;

                                    if (side.options) {
                                        side.options.forEach(function(optionSide) {
                                            if (optionSide.price)
                                                ord.productTotal = ord.productTotal + optionSide.price;
                                        });
                                    }
                                }
                            });
                        }

                        ord.productTotal = ord.productTotal * ord.quantity;
                    });
                    usSpinnerService.stop('spinner-1');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'View Order Detail');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        function displayImagePopup(item) {
            angular.element(document.querySelector('body')).css('overflow', 'hidden');
            angular.element(document.getElementById('image-custom-popup')).fadeIn(500);
            angular.element(document.getElementById('image-custom-popup')).html('');
            angular.element(document.getElementById('image-custom-popup')).append($compile("<div class='image-popup'>" +
                "<div class='close-custom-popup'><span ng-click='ctg.closeImagePopup()'><i class='fa fa-remove' style='font-size:36px;color: #FFF'></i></span></div>" +
                "<img src='" + item + "'>" +
                '</div>')($scope));
            order.popupOpened = true;
        }

        function closeImagePopup() {
            angular.element(document.querySelector('body')).css('overflow', 'auto');
            angular.element(document.getElementById('image-custom-popup')).fadeOut(500);
            angular.element(document.getElementById('image-custom-popup')).html('');
        }

        order.assignToRider = function(orderDetail) {
            var params = {
                orderId: orderDetail._id
            };
            orderService.getBackupDrivers(params).then(function(res) {
                if (res.success == '1') {
                    $uibModal.open({
                        controller: 'assignOrderToRiderCtrl',
                        controllerAs: 'assign',
                        templateUrl: '../app/pages/orders/ordersListing/assignToRider.html',
                        resolve: {
                            $item: function() {
                                return res.data.sp;
                            }
                        }
                    });
                    usSpinnerService.stop('spinner-1');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'Assign Order');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        };
    };

    angular.module('orders').controller('assignOrderToRiderCtrl', function($scope, $uibModalInstance, $state, orderService, usSpinnerService, $item, toastr) {
        var assign = this;
        assign.backupDriver = angular.isArray($item) ? angular.copy($item) : {};
        assign.assigntoBackupDriver = function() {
            // usSpinnerService.spin('spinner-1');
            var params = {
                spId: assign.riderSelected,
                orderId: $state.params.orderId
            };
            orderService.assignBackupDriver(params).then(function(res) {
                if (res.success == '1') {
                    toastr.success(res.message, 'Assign Order');
                    $uibModalInstance.close(res);
                    $state.go('orders.unassignedOrder');
                    usSpinnerService.stop('spinner-1');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'Assign Order');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        };
    });

})();