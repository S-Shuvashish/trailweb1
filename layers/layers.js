var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_Barisal_1 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "http://localhost:8080/geoserver/trial1/wms",
                              attributions: ' ',
                              params: {
                                "LAYERS": "barisal",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Barisal',
                            popuplayertitle: 'Barisal',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Barisal_1, 0]);
var lyr_Chittagong_2 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "http://localhost:8080/geoserver/trial1/wms",
                              attributions: ' ',
                              params: {
                                "LAYERS": "chittagong",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Chittagong',
                            popuplayertitle: 'Chittagong',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Chittagong_2, 0]);
var lyr_Dhaka_3 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "http://localhost:8080/geoserver/trial1/wms",
                              attributions: ' ',
                              params: {
                                "LAYERS": "dhaka",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Dhaka',
                            popuplayertitle: 'Dhaka',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Dhaka_3, 0]);
var lyr_Khulna_4 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "http://localhost:8080/geoserver/trial1/wms",
                              attributions: ' ',
                              params: {
                                "LAYERS": "khulna",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Khulna',
                            popuplayertitle: 'Khulna',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Khulna_4, 0]);
var lyr_Mymensingh_5 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "http://localhost:8080/geoserver/trial1/wms",
                              attributions: ' ',
                              params: {
                                "LAYERS": "mymensingh",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Mymensingh',
                            popuplayertitle: 'Mymensingh',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Mymensingh_5, 0]);
var lyr_Rajshahi_6 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "http://localhost:8080/geoserver/trial1/wms",
                              attributions: ' ',
                              params: {
                                "LAYERS": "rajshahi",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Rajshahi',
                            popuplayertitle: 'Rajshahi',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Rajshahi_6, 0]);
var lyr_Rangpur_7 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "http://localhost:8080/geoserver/trial1/wms",
                              attributions: ' ',
                              params: {
                                "LAYERS": "rangpur",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Rangpur',
                            popuplayertitle: 'Rangpur',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Rangpur_7, 0]);
var lyr_Sylhet_8 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "http://localhost:8080/geoserver/trial1/wms",
                              attributions: ' ',
                              params: {
                                "LAYERS": "sylhet",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Sylhet',
                            popuplayertitle: 'Sylhet',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Sylhet_8, 0]);

lyr_OpenStreetMap_0.setVisible(true);lyr_Barisal_1.setVisible(true);lyr_Chittagong_2.setVisible(true);lyr_Dhaka_3.setVisible(true);lyr_Khulna_4.setVisible(true);lyr_Mymensingh_5.setVisible(true);lyr_Rajshahi_6.setVisible(true);lyr_Rangpur_7.setVisible(true);lyr_Sylhet_8.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Barisal_1,lyr_Chittagong_2,lyr_Dhaka_3,lyr_Khulna_4,lyr_Mymensingh_5,lyr_Rajshahi_6,lyr_Rangpur_7,lyr_Sylhet_8];
