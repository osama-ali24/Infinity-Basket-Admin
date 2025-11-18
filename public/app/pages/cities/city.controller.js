/**
 * Created by Mushahid on 3/29/2018.
 */
( function () {
    angular.module('geoCity').controller('cityListingController', cityListingController);

    cityListingController.$inject = [ '$scope', '$state', 'toastr', 'geoCityService', 'usSpinnerService', 'appSettings' ];

    function cityListingController ($scope, $state, toastr, geoCityService, usSpinnerService, appSettings) {

        var city = this;
        city.search = '';
        city.itemsPerPage = 10;
        city.cities = [];
        city.noRecordsFound = true;
        city.getAllCities = getAllCities;
        city.cityAdd = cityAdd;
        city.customCityAdd = customCityAdd;
        city.detailCity = detailCity;
        city.updateCityStatus = updateCityStatus;

        function getAllCities (tableState) {
            usSpinnerService.spin('spinner-1');
            var pagination = tableState.pagination;
            var start = pagination.start || 0;
            var number = pagination.number || 10;

            var params = {
                offset: start,
                limit: number,
                searchText: city.search
            };
            return geoCityService.getAllCities(params).then(function (res) {
                if ( res.success == '1' ) {
                    city.cities = res.data.cities;
                    city.currentPage = Math.floor(tableState.pagination.start / tableState.pagination.number);
                    tableState.pagination.numberOfPages = Math.ceil(res.data.totalRecords / city.itemsPerPage);
                    if ( res.data.totalRecords == 0 ) {
                        city.noUserFound = true;
                    } else {
                        city.noUserFound = false;
                    }
                    usSpinnerService.stop('spinner-1');
                } else {
                    toastr.error(res.message, 'Get SP');
                    usSpinnerService.stop('spinner-1');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        function cityAdd() {
            $state.go('cityAdd');
        }
        function customCityAdd() {
            $state.go('customCityAdd');
        }
        function detailCity(data) {
            $state.go('cityEdit', {cityId: data._id});
        }


        function updateCityStatus (status) {
            if(confirm(appSettings.statusConfirm)) {
                usSpinnerService.spin('spinner-1');
                                city.status = false;
                var paramsStatus = {};
                if(status.isArchive == false){
                    city.status = true;
                } else {
                    city.status = false;
                    paramsStatus.name = status.name;
                }
                paramsStatus.cityId = status._id;
                paramsStatus.isArchive = city.status;
                

                return geoCityService.updateCityStatus(paramsStatus).then(function (res) {
                    if ( res.success == '1' ) {
                        $state.reload();
                        usSpinnerService.stop('spinner-1');
                    } else {
                        usSpinnerService.stop('spinner-1');
                        toastr.error(res.message, 'City Status');
                        if (res.response == 401) {
                            $state.go('login');
                        }
                    }
                });
            }
        }
    }
    angular.module('geoCity').controller('cityDetailController', function ($state, geoCityService, toastr, usSpinnerService, $stateParams) {
        var ctg = this;
        ctg.mapStyles = [{"featureType":"water","elementType":"geometry.fill","stylers":[{"color":"#d3d3d3"}]},{"featureType":"transit","stylers":[{"color":"#808080"},{"visibility":"off"}]},{"featureType":"road.highway","elementType":"geometry.stroke","stylers":[{"visibility":"on"},{"color":"#b3b3b3"}]},{"featureType":"road.highway","elementType":"geometry.fill","stylers":[{"color":"#ffffff"}]},{"featureType":"road.local","elementType":"geometry.fill","stylers":[{"visibility":"on"},{"color":"#ffffff"},{"weight":1.8}]},{"featureType":"road.local","elementType":"geometry.stroke","stylers":[{"color":"#d7d7d7"}]},{"featureType":"poi","elementType":"geometry.fill","stylers":[{"visibility":"on"},{"color":"#ebebeb"}]},{"featureType":"administrative","elementType":"geometry","stylers":[{"color":"#a7a7a7"}]},{"featureType":"road.arterial","elementType":"geometry.fill","stylers":[{"color":"#ffffff"}]},{"featureType":"road.arterial","elementType":"geometry.fill","stylers":[{"color":"#ffffff"}]},{"featureType":"landscape","elementType":"geometry.fill","stylers":[{"visibility":"on"},{"color":"#efefef"}]},{"featureType":"road","elementType":"labels.text.fill","stylers":[{"color":"#696969"}]},{"featureType":"administrative","elementType":"labels.text.fill","stylers":[{"visibility":"on"},{"color":"#737373"}]},{"featureType":"poi","elementType":"labels.icon","stylers":[{"visibility":"off"}]},{"featureType":"poi","elementType":"labels","stylers":[{"visibility":"off"}]},{"featureType":"road.arterial","elementType":"geometry.stroke","stylers":[{"color":"#d6d6d6"}]},{"featureType":"road","elementType":"labels.icon","stylers":[{"visibility":"off"}]},{},{"featureType":"poi","elementType":"geometry.fill","stylers":[{"color":"#dadada"}]}];

        ctg.viewCity = viewCity;
        function viewCity () {
            usSpinnerService.spin('spinner-1');
            var params = {
                cityId: $stateParams.cityId
            };
            ctg.setPolygonCoords = [];
            return geoCityService.getCityDetails(params).then(function (res) {
                if ( res.success == '1' ) {
                    ctg.setFetchedCity = res.data.city;
                    ctg.map = new google.maps.Map(document.getElementById('map'), {
                        center: {lat: ctg.setFetchedCity.zeroPointLocation.coordinates[1], lng: ctg.setFetchedCity.zeroPointLocation.coordinates[0]},
                        zoom: 8,
                        styles: ctg.mapStyles
                    });
                    ctg.item = {
                        address: ctg.setFetchedCity.address,
                        regionName: ctg.setFetchedCity.name,
                    };
                    if(ctg.setFetchedCity.areaCoordinatesPolygon.coordinates.length > 0) {
                        ctg.setCityCoordinates = ctg.setFetchedCity.areaCoordinatesPolygon;
                        angular.forEach(ctg.setCityCoordinates.coordinates, function (allCoords) {
                            angular.forEach(allCoords, function (allCoords) {
                                ctg.setPolygonCoords.push({
                                    lat: allCoords[1],
                                    lng: allCoords[0],
                                });
                            });
                        });
                    } else {
                        ctg.setCityCoordinates = ctg.setFetchedCity.areaCoordinatesMultiPolygon;
                        angular.forEach(ctg.setCityCoordinates.coordinates, function (allPolygons) {
                            angular.forEach(allPolygons, function (allCoords) {
                                angular.forEach(allCoords, function (getVertex) {
                                    ctg.setPolygonCoords.push({
                                        lat: getVertex[1],
                                        lng: getVertex[0],
                                    });
                                });
                            });
                        });
                    }
                    if(ctg.setPolygonCoords.length > 0) {
                        // Construct the polygon.
                        ctg.drawExistingPolygon = new google.maps.Polygon({
                            paths: ctg.setPolygonCoords,
                            strokeColor: '#010101',
                            strokeOpacity: 1,
                            strokeWeight: 2,
                            fillColor: '#8d8d8d',
                            fillOpacity: 0.5
                        });
                        ctg.drawExistingPolygon.setMap(ctg.map);
                    } else {
                        navigator.geolocation.getCurrentPosition(function(position) {
                            ctg.map = new google.maps.Map(document.getElementById('map'), {
                                center: {
                                    lat: position.coords.latitude,
                                    lng: position.coords.longitude
                                },
                                zoom: 18,
                            });
                        });
                    }
                    usSpinnerService.stop('spinner-1');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'City Details');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }


        ctg.addCity = addCity;

        function addCity() {

            if(ctg.serviceReturnCoordinates){
                if(ctg.serviceSingleOrMulti == 1){ //Single Coordinates
                    ctg.item.areaCoordinatesPolygon = ctg.serviceSingle;
                    ctg.item.areaCoordinatesMultiPolygon = null;
                } else if(ctg.serviceSingleOrMulti == 2){ //Multiple Coordinates
                    ctg.item.areaCoordinatesMultiPolygon = ctg.serviceMulti;
                    ctg.item.areaCoordinatesPolygon = null;
                }
            } else {
                if(ctg.multiPolygons.length > 0) {
                    ctg.item.areaCoordinatesMultiPolygon = ctg.multiPolygons[0];
                    ctg.item.areaCoordinatesPolygon = null;
                } else {
                    ctg.item.areaCoordinatesPolygon = ctg.singlePolygon[0];
                    ctg.item.areaCoordinatesMultiPolygon = null;
                }
            }

            ctg.item.zeroPointLocation = [ctg.item.long, ctg.item.lat];


            if((ctg.item.areaCoordinatesMultiPolygon === null &&
                ctg.item.areaCoordinatesPolygon === null) ||
                (ctg.item.areaCoordinatesMultiPolygon === undefined &&
                ctg.item.areaCoordinatesPolygon === undefined)) {
                toastr.error("Shape Lat Lng not found", 'City Details');
                return;
            }

            return geoCityService.saveCity(ctg.item).then(function (res) {
                if(res.success === 1) {
                    usSpinnerService.stop('spinner-1');
                    toastr.success(res.message, 'City Coordinates');
                    $state.go('geoCity');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'City Coordinates');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        ctg.addCustomCity = addCustomCity;

        function addCustomCity() {
            if(ctg.multiPolygons.length > 0) {
                ctg.item.areaCoordinatesMultiPolygon = ctg.multiPolygons[0];
                ctg.item.areaCoordinatesPolygon = null;
            } else {
                ctg.item.areaCoordinatesPolygon = ctg.singlePolygon[0];
                ctg.item.areaCoordinatesMultiPolygon = null;
            }

            ctg.item.zeroPointLocation = [ctg.item.long, ctg.item.lat];


            if((ctg.item.areaCoordinatesMultiPolygon === null &&
                ctg.item.areaCoordinatesPolygon === null) ||
                (ctg.item.areaCoordinatesMultiPolygon === undefined &&
                ctg.item.areaCoordinatesPolygon === undefined)) {
                toastr.error("Shape Lat Lng not found", 'City Details');
                return;
            }

            return geoCityService.saveCity(ctg.item).then(function (res) {
                if(res.success === 1) {
                    usSpinnerService.stop('spinner-1');
                    toastr.success(res.message, 'City Coordinates');
                    $state.go('geoCity');
                } else {
                    usSpinnerService.stop('spinner-1');
                    toastr.error(res.message, 'City Coordinates');
                    if (res.response == 401) {
                        $state.go('login');
                    }
                }
            });
        }

        // This example requires the Places library. Include the libraries=places
        // parameter when you first load the API. For example:
        // <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=places">

        ctg.initMap = initMap;
        function initMap(autoDraw) {
            ctg.map = new google.maps.Map(document.getElementById('map'), {
                center: {lat: -33.8688, lng: 151.2195},
                zoom: 8,
                styles: ctg.mapStyles
            });

            var input = document.getElementById('pac-input');

            ctg.autocomplete = new google.maps.places.Autocomplete(input);

            google.maps.event.addDomListener(input, 'keydown', function(event) {
                if (event.keyCode === 13) {
                    event.preventDefault();
                }
            });

            ctg.all_overlays = [];
            ctg.selectedShape;
            ctg.drawingManager = new google.maps.drawing.DrawingManager({
                drawingControl: true,
                drawingControlOptions: {
                    position: google.maps.ControlPosition.TOP_CENTER,
                    drawingModes: [
                        google.maps.drawing.OverlayType.POLYGON,
                    ]
                },
                polygonOptions: {
                    clickable: true,
                    draggable: false,
                    editable: false,
                    fillColor: '#0775FE',
                    fillOpacity: 0.5,

                },
            });
            function clearSelection() {
                if (ctg.selectedShape) {
                    ctg.selectedShape.setEditable(false);
                    ctg.selectedShape.setOptions({fillColor: '#0775FE'});
                    ctg.selectedShape = null;
                }
            }

            function setSelection(shape) {
                clearSelection();
                ctg.selectedShape = shape;
                shape.setEditable(false);
                shape.setOptions({fillColor: '#0775FE'});
            }

            function deleteSelectedShape() {
                if (ctg.selectedShape) {
                    ctg.selectedShape.setMap(null);
                }
            }

            function deleteServiceShape() {
                if (ctg.drawPolygon) {
                    ctg.drawPolygon.setMap(null);
                }
            }

            function deleteAllShape() {
                ctg.singlePolygon = [];
                ctg.areaCoordinates = [];
                ctg.areaCoordinates1 = [];
                ctg.multiCoordinates3 = [];
                ctg.multiPolygons = [];
                for (var i = 0; i < ctg.all_overlays.length; i++) {
                    ctg.all_overlays[i].overlay.setMap(null);
                }
                ctg.all_overlays = [];
            }
            function CenterControl(controlDiv, map) {

                // Set CSS for the control border.
                var controlUI = document.createElement('div');
                controlUI.style.backgroundColor = '#fff';
                controlUI.style.border = '2px solid #fff';
                controlUI.style.borderRadius = '3px';
                controlUI.style.boxShadow = '0 2px 6px rgba(0,0,0,.3)';
                controlUI.style.cursor = 'pointer';
                controlUI.style.marginBottom = '22px';
                controlUI.style.textAlign = 'center';
                controlUI.title = 'Delete all shapes on map';
                controlDiv.appendChild(controlUI);

                // Set CSS for the control interior.
                var controlText = document.createElement('div');
                controlText.style.color = 'rgb(25,25,25)';
                controlText.style.fontFamily = 'Roboto,Arial,sans-serif';
                controlText.style.fontSize = '16px';
                controlText.style.lineHeight = '38px';
                controlText.style.paddingLeft = '5px';
                controlText.style.paddingRight = '5px';
                controlText.innerHTML = 'Delete All Shapes';
                controlUI.appendChild(controlText);

                // Setup the click event listeners: simply set the map to Chicago.
                controlUI.addEventListener('click', function() {
                    // deleteSelectedShape();
                    deleteAllShape();
                });

            }
            ctg.singlePolygon = [];
            ctg.areaCoordinates = [];
            ctg.areaCoordinates1 = [];
            ctg.multiCoordinates3 = [];
            ctg.multiPolygons = [];
            ctg.drawingManager.setMap(ctg.map);
            ctg.polygonCount = 0;
            ctg.getFirstPolygon = 0;
            google.maps.event.addListener(ctg.drawingManager, 'polygoncomplete', function(event) {
                ctg.multiCoordinates = [];
                ctg.multiCoordinates1 = [];
                ctg.multiCoordinates2 = [];
                event.getPath().getLength();
                var coordinates = (event.getPath().getArray());
                ctg.polygonCount = ctg.polygonCount + 1;
                if(ctg.polygonCount == 1) {
                    angular.forEach(coordinates, function (values, key) {
                        ctg.latLng = [];
                        if(key == 0) {
                            ctg.firstLatLng = [];
                            ctg.firstLatLng.push(values.lng());
                            ctg.firstLatLng.push(values.lat());
                        }
                        ctg.latLng.push(values.lng());
                        ctg.latLng.push(values.lat());
                        ctg.areaCoordinates.push(ctg.latLng);
                        if((key+1) == coordinates.length) {
                            ctg.areaCoordinates.push(ctg.firstLatLng);
                        }
                    });
                    ctg.areaCoordinates1.push(ctg.areaCoordinates);
                    ctg.singlePolygon.push(ctg.areaCoordinates1);
                } else {
                    if(ctg.getFirstPolygon == 0) {
                        ctg.multiCoordinates3.push(ctg.singlePolygon[0]);
                        ctg.getFirstPolygon++;
                    }

                    angular.forEach(coordinates, function (values, key) {
                        ctg.latLng = [];
                        if(key == 0) {
                            ctg.firstLatLng = [];
                            ctg.firstLatLng.push(values.lng());
                            ctg.firstLatLng.push(values.lat());
                        }
                        ctg.latLng.push(values.lng());
                        ctg.latLng.push(values.lat());
                        ctg.multiCoordinates.push(ctg.latLng);
                        if((key+1) == coordinates.length) {
                            ctg.multiCoordinates.push(ctg.firstLatLng);
                        }
                    });
                    ctg.multiCoordinates1.push(ctg.multiCoordinates);
                    ctg.multiCoordinates2.push(ctg.multiCoordinates1);
                    ctg.multiCoordinates3.push(ctg.multiCoordinates2[0]);
                    ctg.multiPolygons = [];
                    ctg.multiPolygons.push(ctg.multiCoordinates3);
                }

                /*google.maps.event.addListener(event.getPath(), 'insert_at', function() {
                    var len = event.getPath().getLength();
                    for (var i = 0; i < len; i++) {
                        console.log("insert_at", event.getPath().getAt(i).toUrlValue(5));
                    }
                });
                google.maps.event.addListener(event.getPath(), 'set_at', function() {
                    var len = event.getPath().getLength();
                    for (var i = 0; i < len; i++) {
                        console.log("set_at", event.getPath().getAt(i).toUrlValue(5));
                    }
                });
                google.maps.event.addListener(event.getPath(), 'remove_at', function() {
                    var len = event.getPath().getLength();
                    for (var i = 0; i < len; i++) {
                        console.log("remove_at", event.getPath().getAt(i).toUrlValue(5));
                    }
                });*/
            });

            google.maps.event.addListener(ctg.drawingManager, 'overlaycomplete', function(event) {

                ctg.all_overlays.push(event);
                if (event.type !== google.maps.drawing.OverlayType.MARKER) {
                    ctg.drawingManager.setDrawingMode(null);
                    //Write code to select the newly selected object.

                    var newShape = event.overlay;
                    newShape.type = event.type;
                    google.maps.event.addListener(newShape, 'click', function() {
                        setSelection(newShape);
                    });
                    var customSingle = {
                        customSinglePolygon: ctg.singlePolygon,
                        customMultiPolygon: ctg.multiPolygons,
                    };
                    setSelection(newShape);
                }
            });


            var centerControlDiv = document.createElement('div');
            var centerControl = new CenterControl(centerControlDiv, map);

            centerControlDiv.index = 1;
            ctg.map.controls[google.maps.ControlPosition.BOTTOM_CENTER].push(centerControlDiv);

            ctg.autocomplete.addListener('place_changed', function() {
                deleteServiceShape();
                var place = ctg.autocomplete.getPlace();
                if (place.geometry) {
                    usSpinnerService.spin('spinner-1');
                    ctg.item.lat =  place.geometry.location.lat();
                    ctg.item.long =  place.geometry.location.lng();
                    ctg.item.address =  place.formatted_address;
                    angular.forEach(place.address_components, function (value) {
                        angular.forEach(value.types, function (types) {
                            if(types == 'country') {
                                ctg.item.country = value.long_name;
                            }
                            if(types == 'locality') {
                                ctg.item.name = value.long_name;
                            }
                        });
                    });
                    // Define the LatLng coordinates for the polygon's path.
                    ctg.polygonCoords = [];
                    return geoCityService.geoCityService(ctg.item).then(function (res) {
                        if ( res.success == '1' ) {
                            ctg.fetchedCity = res.data.city;
                            if(res.data.cityCoordinates && autoDraw) {
                                ctg.serviceReturnCoordinates = true;
                                ctg.serviceSingleOrMulti = 0;
                                if(ctg.fetchedCity.areaCoordinatesPolygon) {
                                    ctg.cityCoordinates = ctg.fetchedCity.areaCoordinatesPolygon;
                                    ctg.serviceSingleOrMulti = 1; //Single Coordinates
                                    ctg.serviceSingle = ctg.cityCoordinates.coordinates;
                                    angular.forEach(ctg.cityCoordinates.coordinates, function (allCoords) {
                                        angular.forEach(allCoords, function (allCoords) {
                                            ctg.polygonCoords.push({
                                                lat: allCoords[1],
                                                lng: allCoords[0],
                                            });
                                        });
                                    });
                                } else {
                                    ctg.cityCoordinates = ctg.fetchedCity.areaCoordinatesMultiPolygon;
                                    ctg.serviceMulti = ctg.cityCoordinates.coordinates;
                                    ctg.serviceSingleOrMulti = 2; //Multiple Coordinates
                                    angular.forEach(ctg.cityCoordinates.coordinates, function (allPolygons) {
                                        angular.forEach(allPolygons, function (allCoords) {
                                            angular.forEach(allCoords, function (getVertex) {
                                                ctg.polygonCoords.push({
                                                    lat: getVertex[1],
                                                    lng: getVertex[0],
                                                });
                                            });
                                        });
                                    });
                                }
                                // If the place has a geometry, then present it on a map.
                                if (place.geometry.viewport) {
                                    ctg.map.fitBounds(place.geometry.viewport);
                                } else {
                                    ctg.map.setCenter(place.geometry.location);
                                    ctg.map.setZoom(8);  // Why 8? Because it looks good.
                                }
                                // Construct the polygon.
                                ctg.drawPolygon = new google.maps.Polygon({
                                    paths: ctg.polygonCoords,
                                    strokeColor: '#010101',
                                    strokeOpacity: 1,
                                    strokeWeight: 2,
                                    fillColor: '#8d8d8d',
                                    fillOpacity: 0.5
                                });
                                ctg.drawPolygon.setMap(ctg.map);
                            } else {
                                ctg.serviceReturnCoordinates = false;
                                // If the place has a geometry, then present it on a map.
                                if (place.geometry.viewport) {
                                    ctg.map.fitBounds(place.geometry.viewport);
                                } else {
                                    ctg.map.setCenter(place.geometry.location);
                                    ctg.map.setZoom(8);  // Why 8? Because it looks good.
                                }
                                toastr.warning("Draw manually coordinates", 'Coordinates not found');
                            }
                            usSpinnerService.stop('spinner-1');
                        } else {
                            toastr.error(res.message, 'Fetch Coordinates');
                            usSpinnerService.stop('spinner-1');
                            if (res.response == 401) {
                                $state.go('login');
                            }
                        }
                    });
                }
            });
        }
    });
} )();



