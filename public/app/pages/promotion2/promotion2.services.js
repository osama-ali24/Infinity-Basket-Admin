/**
 * Created by Mushahid on 3/29/2018.
 */
(function() {
    angular.module('adminPromotion2').service('promotion2Services', ['$q', 'apiService', function($q, apiService) {
  
      var confServices = {};
      var getAllPromotions = function(parameters) {
          var deferred = $q.defer();
          var text = "admin/advertisment/list";
          apiService.create(text, parameters).then(function(response) {
  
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
      var createPromotions2 = function(parameters) {
          var deferred = $q.defer();
          var text = parameters.serviceUrl;
          apiService.create(text, parameters).then(function(response) {
  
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
            var text = "admin/advertisment/toggle";
            apiService.create(text, parameter).then(function(response) {
  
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
  
        var getAllCitiesMerchants = function() {
            var deferred = $q.defer();
            var text = "admin/promotions/getAllCitiesMerchants/";
            apiService.get(text).then(function(response) {
  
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
  
      confServices.getAllPromotions = getAllPromotions;
      confServices.createPromotions2 = createPromotions2;
      confServices.getAllCitiesMerchants = getAllCitiesMerchants;
      confServices.uploadPromotionImage = uploadPromotionImage;
      confServices.updateStatusPromotion = updateStatusPromotion;
      return confServices;
  
    }]);
  })();
  