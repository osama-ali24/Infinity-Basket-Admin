/* eslint-disable no-unused-vars */
var appConfig = {
    title: 'Afroliq Admin',
    lang: 'en',
    dateFormat: 'dd/mm/yy',
    // apiBase: 'https://api.myinfinitybasket.com/api/v1/en/',
    apiBase: 'http://localhost:3930/api/v1/en/',
    // apiBase: 'https://api.myinfinitybasket.com/api/v1/en/',

    // apiBase: window.location.protocol + '//' + window.location.host + '/api/v1/en/',
    statusConfirm: 'Are you sure? you want to update status.',
    deleteBanner: 'Are you sure? you want to delete banner.'
};

var socketInfo = {
    // socketURL: 'https://api.myinfinitybasket.com/',
    socketURL: 'http://localhost:3930/',
    // socketURL: 'https://api.myinfinitybasket.com',
    newOrder: 'newOrder',
    orderRequestedToAdmin: 'orderRequestedToAdmin',
    merchantOrderCountRefresh: 'merchantOrderCountRefresh',
    merchantNotificationRead: 'merchantNotificationRead',
};
