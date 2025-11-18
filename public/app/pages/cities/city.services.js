/**
 * Created by Mushahid on 3/29/2018.
 */
(function() {
  angular.module('geoCity').service('geoCityService', ['$q', 'apiService', function($q, apiService) {

    var confServices = {};

    var getAllCities = function (parameters) {
        var deferred = $q.defer();
        apiService.create('admin/cities/list/' + parameters.offset + '/' + parameters.limit, parameters).then(function (response) {
                if ( response )
                    deferred.resolve(response);
                else
                    deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
            },
            function (response) {
                deferred.reject(response);
            });
        return deferred.promise;
    };

    var geoCityService = function (parameters) {
      var deferred = $q.defer();
      apiService.create('admin/fetch/city/coordinates',parameters).then(function (response) {
              if ( response )
                  deferred.resolve(response);
              else
                  deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
          },
          function (response) {
              deferred.reject(response);
          });
      return deferred.promise;
    };

    var saveCity = function (parameters) {
      var deferred = $q.defer();
      apiService.create('admin/add/city/custom',parameters).then(function (response) {
              if ( response )
                  deferred.resolve(response);
              else
                  deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
          },
          function (response) {
              deferred.reject(response);
          });
      return deferred.promise;
    };

    var getCityDetails = function (parameters) {
      var deferred = $q.defer();
      apiService.create('admin/detail/city',parameters).then(function (response) {
              if ( response )
                  deferred.resolve(response);
              else
                  deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
          },
          function (response) {
              deferred.reject(response);
          });
      return deferred.promise;
    };

    var updateCityStatus = function (parameters) {
      var deferred = $q.defer();
      apiService.create('admin/edit/city',parameters).then(function (response) {
              if ( response )
                  deferred.resolve(response);
              else
                  deferred.reject('Something went wrong while processing your request. Please Contact Administrator.');
          },
          function (response) {
              deferred.reject(response);
          });
      return deferred.promise;
    };


    confServices.getAllCities = getAllCities;
    confServices.geoCityService = geoCityService;
    confServices.saveCity = saveCity;
    confServices.getCityDetails = getCityDetails;
    confServices.updateCityStatus = updateCityStatus;
    return confServices;

  }]);
})();
