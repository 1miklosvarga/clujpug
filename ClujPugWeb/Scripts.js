var cluj = { lat: 46.770008, lng: 23.590125 }
var initialZoom = 12
var mapElementName = 'map'
var mapTopPadding = '50px'

function initMapElementToCluj() {
    var map = getMapCenteredOnCluj();

    addPaddingDivToMap(map, 0, google.maps.ControlPosition.TOP_LEFT)
    addPaddingDivToMap(map, 0, google.maps.ControlPosition.TOP_RIGHT)

    addSearchControlToMap(map);

    var pugMap = getMapTiles(getPugTileUrl);

    map.overlayMapTypes.insertAt(0, pugMap);

    addSlideControlToMap(map, pugMap, google.maps.ControlPosition.BOTTOM_CENTER);
}

function addSearchControlToMap(map) {
    var input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Căutare străzi sau adrese...';

    // Styling to match Google Maps controls
    input.style.backgroundColor = '#fff';
    input.style.fontFamily = 'Roboto';
    input.style.fontSize = '15px';
    input.style.fontWeight = '300';
    input.style.marginLeft = '12px';
    input.style.padding = '0 11px 0 13px';
    input.style.textOverflow = 'ellipsis';
    input.style.width = '300px';
    input.style.height = '40px';
    input.style.border = '1px solid transparent';
    input.style.borderRadius = '2px';
    input.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.3)';
    input.style.marginTop = '10px';

    map.controls[google.maps.ControlPosition.LEFT_TOP].push(input);

    var options = {
        bounds: new google.maps.LatLngBounds(
            new google.maps.LatLng(46.7, 23.5),
            new google.maps.LatLng(46.8, 23.7)
        ),
        componentRestrictions: { country: 'ro' },
        fields: ['geometry', 'name'],
        strictBounds: true
    };

    var autocomplete = new google.maps.places.Autocomplete(input, options);
    autocomplete.bindTo('bounds', map);

    autocomplete.addListener('place_changed', function () {
        var place = autocomplete.getPlace();
        if (!place.geometry) {
            return;
        }

        if (place.geometry.viewport) {
            map.fitBounds(place.geometry.viewport);
        } else {
            map.setCenter(place.geometry.location);
            map.setZoom(17);
        }
    });
}

function getMapCenteredOnCluj() {
    var mapOptions = {
        zoom: initialZoom,
        center: cluj,
        scaleControl: true,
        mapTypeControlOptions: {
            position: google.maps.ControlPosition.LEFT_TOP
        }
    }
    return new google.maps.Map(document.getElementById(mapElementName), mapOptions);
}

function getMapTiles(tileUrlProvider) {
    return new google.maps.ImageMapType({
        getTileUrl: tileUrlProvider,
        tileSize: new google.maps.Size(256, 256),
        maxZoom: 25,
        minZoom: 0,
        opacity: 0.7
    });
}

function getPugTileUrl(coord, zoom) {
    return "http://mapwarper.net/mosaics/tile/869/" +
           zoom + "/" + coord.x + "/" + coord.y + ".png";
    //return "http://clujpug.ro/tiles/" +
    //       zoom + "_" + coord.x + "_" + coord.y + ".png";
}

function addPaddingDivToMap(map, index, position) {
    var paddingDiv = document.createElement('div');
    paddingDiv.style.height = mapTopPadding;
    paddingDiv.style.width = mapTopPadding;
    paddingDiv.index = index;
    map.controls[position].push(paddingDiv);
}

function addSlideControlToMap(map, overlayMapTypes, position) {
    var slideControlDiv = document.createElement('div');
    slideControlDiv.style.width = '75%';
    slideControlDiv.style.marginBottom = '50px';
    var slideControl = new SlideControl(slideControlDiv, overlayMapTypes);

    slideControlDiv.index = 1;
    map.controls[position].push(slideControlDiv);
}

function SlideControl(controlDiv, overlayMap) {

    var slideBar = document.createElement('input');
    slideBar.type = 'range';
    slideBar.min = '0';
    slideBar.max = '100';
    slideBar.value = '70';
    slideBar.className = 'slider';

    controlDiv.appendChild(slideBar);

    slideBar.addEventListener('input', function () {
        overlayMap.setOpacity(this.value / 100);
    });
}
