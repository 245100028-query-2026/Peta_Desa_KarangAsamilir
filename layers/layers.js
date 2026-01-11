var wms_layers = [];

var format_jln_0 = new ol.format.GeoJSON();
var features_jln_0 = format_jln_0.readFeatures(json_jln_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jln_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jln_0.addFeatures(features_jln_0);
var lyr_jln_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jln_0, 
                style: style_jln_0,
                popuplayertitle: 'jln',
                interactive: true,
                title: '<img src="styles/legend/jln_0.png" /> jln'
            });
var format_jlnew9_1 = new ol.format.GeoJSON();
var features_jlnew9_1 = format_jlnew9_1.readFeatures(json_jlnew9_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlnew9_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlnew9_1.addFeatures(features_jlnew9_1);
var lyr_jlnew9_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlnew9_1, 
                style: style_jlnew9_1,
                popuplayertitle: 'jl new 9',
                interactive: true,
                title: '<img src="styles/legend/jlnew9_1.png" /> jl new 9'
            });
var format_jln_2 = new ol.format.GeoJSON();
var features_jln_2 = format_jln_2.readFeatures(json_jln_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jln_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jln_2.addFeatures(features_jln_2);
var lyr_jln_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jln_2, 
                style: style_jln_2,
                popuplayertitle: 'jln',
                interactive: true,
                title: '<img src="styles/legend/jln_2.png" /> jln'
            });
var format_jlnew8_3 = new ol.format.GeoJSON();
var features_jlnew8_3 = format_jlnew8_3.readFeatures(json_jlnew8_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlnew8_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlnew8_3.addFeatures(features_jlnew8_3);
var lyr_jlnew8_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlnew8_3, 
                style: style_jlnew8_3,
                popuplayertitle: 'jl new 8',
                interactive: true,
                title: '<img src="styles/legend/jlnew8_3.png" /> jl new 8'
            });
var format_jln_4 = new ol.format.GeoJSON();
var features_jln_4 = format_jln_4.readFeatures(json_jln_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jln_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jln_4.addFeatures(features_jln_4);
var lyr_jln_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jln_4, 
                style: style_jln_4,
                popuplayertitle: 'jln',
                interactive: true,
                title: '<img src="styles/legend/jln_4.png" /> jln'
            });
var format_jlnew7_5 = new ol.format.GeoJSON();
var features_jlnew7_5 = format_jlnew7_5.readFeatures(json_jlnew7_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlnew7_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlnew7_5.addFeatures(features_jlnew7_5);
var lyr_jlnew7_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlnew7_5, 
                style: style_jlnew7_5,
                popuplayertitle: 'jl new 7',
                interactive: true,
                title: '<img src="styles/legend/jlnew7_5.png" /> jl new 7'
            });
var format_jl_6 = new ol.format.GeoJSON();
var features_jl_6 = format_jl_6.readFeatures(json_jl_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jl_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jl_6.addFeatures(features_jl_6);
var lyr_jl_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jl_6, 
                style: style_jl_6,
                popuplayertitle: 'jl',
                interactive: true,
                title: '<img src="styles/legend/jl_6.png" /> jl'
            });
var format_jlnew6_7 = new ol.format.GeoJSON();
var features_jlnew6_7 = format_jlnew6_7.readFeatures(json_jlnew6_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlnew6_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlnew6_7.addFeatures(features_jlnew6_7);
var lyr_jlnew6_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlnew6_7, 
                style: style_jlnew6_7,
                popuplayertitle: 'jl new 6',
                interactive: true,
                title: '<img src="styles/legend/jlnew6_7.png" /> jl new 6'
            });
var format_jl_8 = new ol.format.GeoJSON();
var features_jl_8 = format_jl_8.readFeatures(json_jl_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jl_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jl_8.addFeatures(features_jl_8);
var lyr_jl_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jl_8, 
                style: style_jl_8,
                popuplayertitle: 'jl',
                interactive: true,
                title: '<img src="styles/legend/jl_8.png" /> jl'
            });
var format_jlnew5_9 = new ol.format.GeoJSON();
var features_jlnew5_9 = format_jlnew5_9.readFeatures(json_jlnew5_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlnew5_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlnew5_9.addFeatures(features_jlnew5_9);
var lyr_jlnew5_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlnew5_9, 
                style: style_jlnew5_9,
                popuplayertitle: 'jl new 5',
                interactive: true,
                title: '<img src="styles/legend/jlnew5_9.png" /> jl new 5'
            });
var format_jl_10 = new ol.format.GeoJSON();
var features_jl_10 = format_jl_10.readFeatures(json_jl_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jl_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jl_10.addFeatures(features_jl_10);
var lyr_jl_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jl_10, 
                style: style_jl_10,
                popuplayertitle: 'jl',
                interactive: true,
                title: '<img src="styles/legend/jl_10.png" /> jl'
            });
var format_jlnew4_11 = new ol.format.GeoJSON();
var features_jlnew4_11 = format_jlnew4_11.readFeatures(json_jlnew4_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlnew4_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlnew4_11.addFeatures(features_jlnew4_11);
var lyr_jlnew4_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlnew4_11, 
                style: style_jlnew4_11,
                popuplayertitle: 'jl new 4',
                interactive: true,
                title: '<img src="styles/legend/jlnew4_11.png" /> jl new 4'
            });
var format_12_12 = new ol.format.GeoJSON();
var features_12_12 = format_12_12.readFeatures(json_12_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_12_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_12_12.addFeatures(features_12_12);
var lyr_12_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_12_12, 
                style: style_12_12,
                popuplayertitle: '12',
                interactive: true,
                title: '<img src="styles/legend/12_12.png" /> 12'
            });
var format_11_13 = new ol.format.GeoJSON();
var features_11_13 = format_11_13.readFeatures(json_11_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_11_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_11_13.addFeatures(features_11_13);
var lyr_11_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_11_13, 
                style: style_11_13,
                popuplayertitle: '11',
                interactive: true,
                title: '<img src="styles/legend/11_13.png" /> 11'
            });
var format_10_14 = new ol.format.GeoJSON();
var features_10_14 = format_10_14.readFeatures(json_10_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_10_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_10_14.addFeatures(features_10_14);
var lyr_10_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_10_14, 
                style: style_10_14,
                popuplayertitle: '10',
                interactive: true,
                title: '<img src="styles/legend/10_14.png" /> 10'
            });
var format_9_15 = new ol.format.GeoJSON();
var features_9_15 = format_9_15.readFeatures(json_9_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_9_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_9_15.addFeatures(features_9_15);
var lyr_9_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_9_15, 
                style: style_9_15,
                popuplayertitle: '9',
                interactive: true,
                title: '<img src="styles/legend/9_15.png" /> 9'
            });
var format_8_16 = new ol.format.GeoJSON();
var features_8_16 = format_8_16.readFeatures(json_8_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_8_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_8_16.addFeatures(features_8_16);
var lyr_8_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_8_16, 
                style: style_8_16,
                popuplayertitle: '8',
                interactive: true,
                title: '<img src="styles/legend/8_16.png" /> 8'
            });
var format_7_17 = new ol.format.GeoJSON();
var features_7_17 = format_7_17.readFeatures(json_7_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_7_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_7_17.addFeatures(features_7_17);
var lyr_7_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_7_17, 
                style: style_7_17,
                popuplayertitle: '7',
                interactive: true,
                title: '<img src="styles/legend/7_17.png" /> 7'
            });
var format_jlnew3_18 = new ol.format.GeoJSON();
var features_jlnew3_18 = format_jlnew3_18.readFeatures(json_jlnew3_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlnew3_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlnew3_18.addFeatures(features_jlnew3_18);
var lyr_jlnew3_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlnew3_18, 
                style: style_jlnew3_18,
                popuplayertitle: 'jl new 3',
                interactive: true,
                title: '<img src="styles/legend/jlnew3_18.png" /> jl new 3'
            });
var format_6_19 = new ol.format.GeoJSON();
var features_6_19 = format_6_19.readFeatures(json_6_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_6_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_6_19.addFeatures(features_6_19);
var lyr_6_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_6_19, 
                style: style_6_19,
                popuplayertitle: '6',
                interactive: true,
                title: '<img src="styles/legend/6_19.png" /> 6'
            });
var format_jlnew10_20 = new ol.format.GeoJSON();
var features_jlnew10_20 = format_jlnew10_20.readFeatures(json_jlnew10_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlnew10_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlnew10_20.addFeatures(features_jlnew10_20);
var lyr_jlnew10_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlnew10_20, 
                style: style_jlnew10_20,
                popuplayertitle: 'jl new 10',
                interactive: true,
                title: '<img src="styles/legend/jlnew10_20.png" /> jl new 10'
            });
var format_jlnew2_21 = new ol.format.GeoJSON();
var features_jlnew2_21 = format_jlnew2_21.readFeatures(json_jlnew2_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlnew2_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlnew2_21.addFeatures(features_jlnew2_21);
var lyr_jlnew2_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlnew2_21, 
                style: style_jlnew2_21,
                popuplayertitle: 'jl new 2',
                interactive: true,
                title: '<img src="styles/legend/jlnew2_21.png" /> jl new 2'
            });
var format_5_22 = new ol.format.GeoJSON();
var features_5_22 = format_5_22.readFeatures(json_5_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_5_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_5_22.addFeatures(features_5_22);
var lyr_5_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_5_22, 
                style: style_5_22,
                popuplayertitle: '5',
                interactive: true,
                title: '<img src="styles/legend/5_22.png" /> 5'
            });
var format_4_23 = new ol.format.GeoJSON();
var features_4_23 = format_4_23.readFeatures(json_4_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_4_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_4_23.addFeatures(features_4_23);
var lyr_4_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_4_23, 
                style: style_4_23,
                popuplayertitle: '4',
                interactive: true,
                title: '<img src="styles/legend/4_23.png" /> 4'
            });
var format_jlnew1_24 = new ol.format.GeoJSON();
var features_jlnew1_24 = format_jlnew1_24.readFeatures(json_jlnew1_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlnew1_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlnew1_24.addFeatures(features_jlnew1_24);
var lyr_jlnew1_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlnew1_24, 
                style: style_jlnew1_24,
                popuplayertitle: 'jl new 1',
                interactive: true,
                title: '<img src="styles/legend/jlnew1_24.png" /> jl new 1'
            });
var format_jlnew_25 = new ol.format.GeoJSON();
var features_jlnew_25 = format_jlnew_25.readFeatures(json_jlnew_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlnew_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlnew_25.addFeatures(features_jlnew_25);
var lyr_jlnew_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlnew_25, 
                style: style_jlnew_25,
                popuplayertitle: 'jl new',
                interactive: true,
                title: '<img src="styles/legend/jlnew_25.png" /> jl new'
            });
var format_3_26 = new ol.format.GeoJSON();
var features_3_26 = format_3_26.readFeatures(json_3_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_3_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_3_26.addFeatures(features_3_26);
var lyr_3_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_3_26, 
                style: style_3_26,
                popuplayertitle: '3',
                interactive: true,
                title: '<img src="styles/legend/3_26.png" /> 3'
            });
var format_2_27 = new ol.format.GeoJSON();
var features_2_27 = format_2_27.readFeatures(json_2_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2_27.addFeatures(features_2_27);
var lyr_2_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2_27, 
                style: style_2_27,
                popuplayertitle: '2',
                interactive: true,
                title: '<img src="styles/legend/2_27.png" /> 2'
            });
var format_1_28 = new ol.format.GeoJSON();
var features_1_28 = format_1_28.readFeatures(json_1_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_1_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_1_28.addFeatures(features_1_28);
var lyr_1_28 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_1_28, 
                style: style_1_28,
                popuplayertitle: '1',
                interactive: true,
                title: '<img src="styles/legend/1_28.png" /> 1'
            });

lyr_jln_0.setVisible(true);lyr_jlnew9_1.setVisible(true);lyr_jln_2.setVisible(true);lyr_jlnew8_3.setVisible(true);lyr_jln_4.setVisible(true);lyr_jlnew7_5.setVisible(true);lyr_jl_6.setVisible(true);lyr_jlnew6_7.setVisible(true);lyr_jl_8.setVisible(true);lyr_jlnew5_9.setVisible(true);lyr_jl_10.setVisible(true);lyr_jlnew4_11.setVisible(true);lyr_12_12.setVisible(true);lyr_11_13.setVisible(true);lyr_10_14.setVisible(true);lyr_9_15.setVisible(true);lyr_8_16.setVisible(true);lyr_7_17.setVisible(true);lyr_jlnew3_18.setVisible(true);lyr_6_19.setVisible(true);lyr_jlnew10_20.setVisible(true);lyr_jlnew2_21.setVisible(true);lyr_5_22.setVisible(true);lyr_4_23.setVisible(true);lyr_jlnew1_24.setVisible(true);lyr_jlnew_25.setVisible(true);lyr_3_26.setVisible(true);lyr_2_27.setVisible(true);lyr_1_28.setVisible(true);
var layersList = [lyr_jln_0,lyr_jlnew9_1,lyr_jln_2,lyr_jlnew8_3,lyr_jln_4,lyr_jlnew7_5,lyr_jl_6,lyr_jlnew6_7,lyr_jl_8,lyr_jlnew5_9,lyr_jl_10,lyr_jlnew4_11,lyr_12_12,lyr_11_13,lyr_10_14,lyr_9_15,lyr_8_16,lyr_7_17,lyr_jlnew3_18,lyr_6_19,lyr_jlnew10_20,lyr_jlnew2_21,lyr_5_22,lyr_4_23,lyr_jlnew1_24,lyr_jlnew_25,lyr_3_26,lyr_2_27,lyr_1_28];
lyr_jln_0.set('fieldAliases', {'id': 'id', 'jln': 'jln', });
lyr_jlnew9_1.set('fieldAliases', {'id': 'id', 'jln': 'jln', });
lyr_jln_2.set('fieldAliases', {'id': 'id', 'jln': 'jln', });
lyr_jlnew8_3.set('fieldAliases', {'id': 'id', 'jln': 'jln', });
lyr_jln_4.set('fieldAliases', {'id': 'id', 'jln': 'jln', });
lyr_jlnew7_5.set('fieldAliases', {'id': 'id', 'jln': 'jln', });
lyr_jl_6.set('fieldAliases', {'id': 'id', 'jalan': 'jalan', });
lyr_jlnew6_7.set('fieldAliases', {'id': 'id', 'jalan': 'jalan', });
lyr_jl_8.set('fieldAliases', {'id': 'id', 'jalan': 'jalan', });
lyr_jlnew5_9.set('fieldAliases', {'id': 'id', 'jalan': 'jalan', });
lyr_jl_10.set('fieldAliases', {'id': 'id', 'jalan': 'jalan', });
lyr_jlnew4_11.set('fieldAliases', {'id': 'id', 'jalan': 'jalan', });
lyr_12_12.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', });
lyr_11_13.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'addr:full': 'addr:full', 'building:levels': 'building:levels', 'capacity:persons': 'capacity:persons', 'name': 'name', 'shop': 'shop', 'leisure': 'leisure', 'amenity': 'amenity', 'addr:city': 'addr:city', 'addr:district': 'addr:district', 'addr:housenumber': 'addr:housenumber', 'addr:postcode': 'addr:postcode', 'addr:province': 'addr:province', 'addr:street': 'addr:street', 'addr:subdistrict': 'addr:subdistrict', 'alt_name': 'alt_name', });
lyr_10_14.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', });
lyr_9_15.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'name': 'name', 'office': 'office', });
lyr_8_16.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'addr:full': 'addr:full', 'amenity': 'amenity', 'building': 'building', 'building:levels': 'building:levels', 'capacity:persons': 'capacity:persons', 'name': 'name', 'religion': 'religion', 'website': 'website', 'access:roof': 'access:roof', 'building:roof': 'building:roof', 'building:structure': 'building:structure', 'building:walls': 'building:walls', 'rooms': 'rooms', 'operator:type': 'operator:type', 'school:type_idn': 'school:type_idn', 'url': 'url', 'shop': 'shop', });
lyr_7_17.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'highway': 'highway', 'name': 'name', 'subway': 'subway', 'bridge': 'bridge', 'layer': 'layer', 'import': 'import', 'oneway': 'oneway', 'motorcar': 'motorcar', 'service': 'service', });
lyr_jlnew3_18.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'highway': 'highway', 'name': 'name', 'subway': 'subway', 'bridge': 'bridge', 'layer': 'layer', 'import': 'import', 'oneway': 'oneway', 'motorcar': 'motorcar', 'service': 'service', });
lyr_6_19.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'highway': 'highway', 'name': 'name', 'surface': 'surface', 'access': 'access', 'bicycle': 'bicycle', 'foot': 'foot', 'horse': 'horse', 'motor_vehicle': 'motor_vehicle', 'motorcycle': 'motorcycle', 'maxlength': 'maxlength', 'oneway': 'oneway', 'motorcar': 'motorcar', 'alt_name': 'alt_name', 'bridge': 'bridge', 'layer': 'layer', 'import': 'import', 'footway': 'footway', 'traffic_calming': 'traffic_calming', });
lyr_jlnew10_20.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'highway': 'highway', 'name': 'name', 'surface': 'surface', 'access': 'access', 'bicycle': 'bicycle', 'foot': 'foot', 'horse': 'horse', 'motor_vehi': 'motor_vehi', 'motorcycle': 'motorcycle', 'maxlength': 'maxlength', 'oneway': 'oneway', 'motorcar': 'motorcar', 'alt_name': 'alt_name', 'bridge': 'bridge', 'layer': 'layer', 'import': 'import', 'footway': 'footway', 'traffic_ca': 'traffic_ca', });
lyr_jlnew2_21.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'highway': 'highway', 'name': 'name', 'surface': 'surface', 'access': 'access', 'bicycle': 'bicycle', 'foot': 'foot', 'horse': 'horse', 'motor_vehi': 'motor_vehi', 'motorcycle': 'motorcycle', 'maxlength': 'maxlength', 'oneway': 'oneway', 'motorcar': 'motorcar', 'alt_name': 'alt_name', 'bridge': 'bridge', 'layer': 'layer', 'import': 'import', 'footway': 'footway', 'traffic_ca': 'traffic_ca', });
lyr_5_22.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', });
lyr_4_23.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'name': 'name', 'waterway': 'waterway', });
lyr_jlnew1_24.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'name': 'name', 'waterway': 'waterway', });
lyr_jlnew_25.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'name': 'name', 'waterway': 'waterway', });
lyr_3_26.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'addr:full': 'addr:full', 'building': 'building', 'building:levels': 'building:levels', 'capacity:persons': 'capacity:persons', 'name': 'name', });
lyr_2_27.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', });
lyr_1_28.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jln_0.set('fieldImages', {'id': 'TextEdit', 'jln': 'TextEdit', });
lyr_jlnew9_1.set('fieldImages', {'id': '', 'jln': '', });
lyr_jln_2.set('fieldImages', {'id': 'TextEdit', 'jln': 'TextEdit', });
lyr_jlnew8_3.set('fieldImages', {'id': '', 'jln': '', });
lyr_jln_4.set('fieldImages', {'id': 'TextEdit', 'jln': 'TextEdit', });
lyr_jlnew7_5.set('fieldImages', {'id': '', 'jln': '', });
lyr_jl_6.set('fieldImages', {'id': 'TextEdit', 'jalan': 'TextEdit', });
lyr_jlnew6_7.set('fieldImages', {'id': '', 'jalan': '', });
lyr_jl_8.set('fieldImages', {'id': 'TextEdit', 'jalan': 'TextEdit', });
lyr_jlnew5_9.set('fieldImages', {'id': '', 'jalan': '', });
lyr_jl_10.set('fieldImages', {'id': 'TextEdit', 'jalan': 'TextEdit', });
lyr_jlnew4_11.set('fieldImages', {'id': '', 'jalan': '', });
lyr_12_12.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', });
lyr_11_13.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'addr:full': '', 'building:levels': '', 'capacity:persons': '', 'name': '', 'shop': '', 'leisure': '', 'amenity': '', 'addr:city': '', 'addr:district': '', 'addr:housenumber': '', 'addr:postcode': '', 'addr:province': '', 'addr:street': '', 'addr:subdistrict': '', 'alt_name': '', });
lyr_10_14.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', });
lyr_9_15.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'name': '', 'office': '', });
lyr_8_16.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'addr:full': '', 'amenity': '', 'building': '', 'building:levels': '', 'capacity:persons': '', 'name': '', 'religion': '', 'website': '', 'access:roof': '', 'building:roof': '', 'building:structure': '', 'building:walls': '', 'rooms': '', 'operator:type': '', 'school:type_idn': '', 'url': '', 'shop': '', });
lyr_7_17.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'highway': 'TextEdit', 'name': 'TextEdit', 'subway': 'TextEdit', 'bridge': 'TextEdit', 'layer': 'TextEdit', 'import': 'TextEdit', 'oneway': 'TextEdit', 'motorcar': 'TextEdit', 'service': 'TextEdit', });
lyr_jlnew3_18.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'highway': '', 'name': '', 'subway': '', 'bridge': '', 'layer': '', 'import': '', 'oneway': '', 'motorcar': '', 'service': '', });
lyr_6_19.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'highway': 'TextEdit', 'name': 'TextEdit', 'surface': 'TextEdit', 'access': 'TextEdit', 'bicycle': 'TextEdit', 'foot': 'TextEdit', 'horse': 'TextEdit', 'motor_vehicle': 'TextEdit', 'motorcycle': 'TextEdit', 'maxlength': 'TextEdit', 'oneway': 'TextEdit', 'motorcar': 'TextEdit', 'alt_name': 'TextEdit', 'bridge': 'TextEdit', 'layer': 'TextEdit', 'import': 'TextEdit', 'footway': 'TextEdit', 'traffic_calming': 'TextEdit', });
lyr_jlnew10_20.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'highway': '', 'name': '', 'surface': '', 'access': '', 'bicycle': '', 'foot': '', 'horse': '', 'motor_vehi': '', 'motorcycle': '', 'maxlength': '', 'oneway': '', 'motorcar': '', 'alt_name': '', 'bridge': '', 'layer': '', 'import': '', 'footway': '', 'traffic_ca': '', });
lyr_jlnew2_21.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'highway': '', 'name': '', 'surface': '', 'access': '', 'bicycle': '', 'foot': '', 'horse': '', 'motor_vehi': '', 'motorcycle': '', 'maxlength': '', 'oneway': '', 'motorcar': '', 'alt_name': '', 'bridge': '', 'layer': '', 'import': '', 'footway': '', 'traffic_ca': '', });
lyr_5_22.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', });
lyr_4_23.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'name': 'TextEdit', 'waterway': 'TextEdit', });
lyr_jlnew1_24.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'name': '', 'waterway': '', });
lyr_jlnew_25.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'name': '', 'waterway': '', });
lyr_3_26.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'addr:full': '', 'building': '', 'building:levels': '', 'capacity:persons': '', 'name': '', });
lyr_2_27.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', });
lyr_1_28.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jln_0.set('fieldLabels', {'id': 'no label', 'jln': 'no label', });
lyr_jlnew9_1.set('fieldLabels', {'id': 'no label', 'jln': 'no label', });
lyr_jln_2.set('fieldLabels', {'id': 'no label', 'jln': 'no label', });
lyr_jlnew8_3.set('fieldLabels', {'id': 'no label', 'jln': 'no label', });
lyr_jln_4.set('fieldLabels', {'id': 'no label', 'jln': 'no label', });
lyr_jlnew7_5.set('fieldLabels', {'id': 'no label', 'jln': 'no label', });
lyr_jl_6.set('fieldLabels', {'id': 'no label', 'jalan': 'no label', });
lyr_jlnew6_7.set('fieldLabels', {'id': 'no label', 'jalan': 'no label', });
lyr_jl_8.set('fieldLabels', {'id': 'no label', 'jalan': 'no label', });
lyr_jlnew5_9.set('fieldLabels', {'id': 'no label', 'jalan': 'no label', });
lyr_jl_10.set('fieldLabels', {'id': 'no label', 'jalan': 'no label', });
lyr_jlnew4_11.set('fieldLabels', {'id': 'no label', 'jalan': 'no label', });
lyr_12_12.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', });
lyr_11_13.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', 'addr:full': 'no label', 'building:levels': 'no label', 'capacity:persons': 'no label', 'name': 'no label', 'shop': 'no label', 'leisure': 'no label', 'amenity': 'no label', 'addr:city': 'no label', 'addr:district': 'no label', 'addr:housenumber': 'no label', 'addr:postcode': 'no label', 'addr:province': 'no label', 'addr:street': 'no label', 'addr:subdistrict': 'no label', 'alt_name': 'no label', });
lyr_10_14.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', });
lyr_9_15.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', 'name': 'no label', 'office': 'no label', });
lyr_8_16.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'addr:full': 'no label', 'amenity': 'no label', 'building': 'no label', 'building:levels': 'no label', 'capacity:persons': 'no label', 'name': 'no label', 'religion': 'no label', 'website': 'no label', 'access:roof': 'no label', 'building:roof': 'no label', 'building:structure': 'no label', 'building:walls': 'no label', 'rooms': 'no label', 'operator:type': 'no label', 'school:type_idn': 'no label', 'url': 'no label', 'shop': 'no label', });
lyr_7_17.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'highway': 'no label', 'name': 'no label', 'subway': 'no label', 'bridge': 'no label', 'layer': 'no label', 'import': 'no label', 'oneway': 'no label', 'motorcar': 'no label', 'service': 'no label', });
lyr_jlnew3_18.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'highway': 'no label', 'name': 'no label', 'subway': 'no label', 'bridge': 'no label', 'layer': 'no label', 'import': 'no label', 'oneway': 'no label', 'motorcar': 'no label', 'service': 'no label', });
lyr_6_19.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'highway': 'no label', 'name': 'no label', 'surface': 'no label', 'access': 'no label', 'bicycle': 'no label', 'foot': 'no label', 'horse': 'no label', 'motor_vehicle': 'no label', 'motorcycle': 'no label', 'maxlength': 'no label', 'oneway': 'no label', 'motorcar': 'no label', 'alt_name': 'no label', 'bridge': 'no label', 'layer': 'no label', 'import': 'no label', 'footway': 'no label', 'traffic_calming': 'no label', });
lyr_jlnew10_20.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'highway': 'no label', 'name': 'no label', 'surface': 'no label', 'access': 'no label', 'bicycle': 'no label', 'foot': 'no label', 'horse': 'no label', 'motor_vehi': 'no label', 'motorcycle': 'no label', 'maxlength': 'no label', 'oneway': 'no label', 'motorcar': 'no label', 'alt_name': 'no label', 'bridge': 'no label', 'layer': 'no label', 'import': 'no label', 'footway': 'no label', 'traffic_ca': 'no label', });
lyr_jlnew2_21.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'highway': 'no label', 'name': 'no label', 'surface': 'no label', 'access': 'no label', 'bicycle': 'no label', 'foot': 'no label', 'horse': 'no label', 'motor_vehi': 'no label', 'motorcycle': 'no label', 'maxlength': 'no label', 'oneway': 'no label', 'motorcar': 'no label', 'alt_name': 'no label', 'bridge': 'no label', 'layer': 'no label', 'import': 'no label', 'footway': 'no label', 'traffic_ca': 'no label', });
lyr_5_22.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', });
lyr_4_23.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'name': 'no label', 'waterway': 'no label', });
lyr_jlnew1_24.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'name': 'no label', 'waterway': 'no label', });
lyr_jlnew_25.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'name': 'no label', 'waterway': 'no label', });
lyr_3_26.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'addr:full': 'no label', 'building': 'no label', 'building:levels': 'no label', 'capacity:persons': 'no label', 'name': 'no label', });
lyr_2_27.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', });
lyr_1_28.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_1_28.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});