/**
 * Created by Mushahid on 3/29/2018.
 */
(function() {
  angular.module('adminPromoCode').service('promocodeServices', ['$q', 'apiService', function($q, apiService) {

    var confServices = {};
    var getPromotions = function(parameters) {
        var deferred = $q.defer();
        var text = "admin/promoCodes?status=" + parameters.status;
        apiService.get(text, parameters).then(function(response) {

                if (response)
                    deferred.resolve(response);
                else
                    deferred.reject("Something went wrong while processing your request. Please Contact Administrator.");
            },
            function(response) {
                deferred.reject(response);
            });
        return deferred.promise;
    };
    var getPromotionById = function(parameters) {
        var deferred = $q.defer();
        var text = "admin/promoCode/" + parameters.promoId;
        apiService.get(text, null).then(function(response) {

                if (response)
                    deferred.resolve(response);
                else
                    deferred.reject("Something went wrong while processing your request. Please Contact Administrator.");
            },
            function(response) {
                deferred.reject(response);
            });
        return deferred.promise;
    };
    var addPromotion = function(parameters) {
        var deferred = $q.defer();
        apiService.create('admin/promoCode/create', parameters).then(function(response) {

                if (response)
                    deferred.resolve(response);
                else
                    deferred.reject("Something went wrong while processing your request. Please Contact Administrator.");
            },
            function(response) {
                deferred.reject(response);
            });
        return deferred.promise;
    };
    var editPromotion = function(parameters) {
        var deferred = $q.defer();
        apiService.update('admin/promoCode/update', parameters).then(function(response) {

                if (response)
                    deferred.resolve(response);
                else
                    deferred.reject("Something went wrong while processing your request. Please Contact Administrator.");
            },
            function(response) {
                deferred.reject(response);
            });
        return deferred.promise;
    };

      var updateStatusPromotion = function(parameter) {
          var deferred = $q.defer();
          var text = "admin/promoCode/toggle";
          apiService.update(text, parameter).then(function(response) {

                  if (response)
                      deferred.resolve(response);
                  else
                      deferred.reject("Something went wrong while processing your request. Please Contact Administrator.");
              },
              function(response) {
                  deferred.reject(response);
              });
          return deferred.promise;
      };

    //   var getAllCitiesMerchants = function() {
    //       var deferred = $q.defer();
    //       var text = "admin/promotions/getAllCitiesMerchants/";
    //       apiService.get(text).then(function(response) {

    //               if (response)
    //                   deferred.resolve(response);
    //               else
    //                   deferred.reject("Something went wrong while processing your request. Please Contact Administrator.");
    //           },
    //           function(response) {
    //               deferred.reject(response);
    //           });
    //       return deferred.promise;
    //   };


    var uploadPromotionImage = function (parameters) {
        var deferred = $q.defer();
        apiService.upload('upload/image', parameters.file).then(function (response) {
                if (response)
                    deferred.resolve(response);
                else
                    deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
            },
            function (response) {
                deferred.reject(response);
            });
        return deferred.promise;
    };

    confServices.getPromotions = getPromotions;
    confServices.getPromotionById = getPromotionById;
    confServices.addPromotion = addPromotion;
    confServices.editPromotion = editPromotion;
    // confServices.getAllCitiesMerchants = getAllCitiesMerchants;
    confServices.uploadPromotionImage = uploadPromotionImage;
    confServices.updateStatusPromotion = updateStatusPromotion;
    return confServices;

  }]);
})();
