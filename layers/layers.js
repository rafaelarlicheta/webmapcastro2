ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([-50.277239, -25.103673, -49.206725, -24.537839]);
var wms_layers = [];


        var lyr_OpenTopoMap_0 = new ol.layer.Tile({
            'title': 'OpenTopoMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">Kartendaten: © OpenStreetMap-Mitwirkende, SRTM | Kartendarstellung: © OpenTopoMap (CC-BY-SA)</a>',
                url: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_ESRIGraydark_2 = new ol.layer.Tile({
            'title': 'ESRI Gray (dark)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_ESRIGraylight_3 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var lyr_Sombreamento_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Sombreamento<br />\
    <img src="styles/legend/Sombreamento_4_0.png" /> 1<br />\
    <img src="styles/legend/Sombreamento_4_1.png" /> 206<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Sombreamento_4.png",
            attributions: ' ',
            projection: 'EPSG:4326',
            alwaysInRange: true,
            imageExtent: [-50.244583, -25.079306, -49.498750, -24.540417]
        })
    });
var lyr_MDEFABDEM30m_5 = new ol.layer.Image({
        opacity: 1,
        
    title: 'MDE FABDEM 30m<br />\
    <img src="styles/legend/MDEFABDEM30m_5_0.png" /> <= 459,8260<br />\
    <img src="styles/legend/MDEFABDEM30m_5_1.png" /> 459,8260 - 551,6520<br />\
    <img src="styles/legend/MDEFABDEM30m_5_2.png" /> 551,6520 - 643,4780<br />\
    <img src="styles/legend/MDEFABDEM30m_5_3.png" /> 643,4780 - 735,3040<br />\
    <img src="styles/legend/MDEFABDEM30m_5_4.png" /> 735,3040 - 827,1300<br />\
    <img src="styles/legend/MDEFABDEM30m_5_5.png" /> 827,1300 - 918,9560<br />\
    <img src="styles/legend/MDEFABDEM30m_5_6.png" /> 918,9560 - 1010,7820<br />\
    <img src="styles/legend/MDEFABDEM30m_5_7.png" /> 1010,7820 - 1102,6080<br />\
    <img src="styles/legend/MDEFABDEM30m_5_8.png" /> 1102,6080 - 1194,4340<br />\
    <img src="styles/legend/MDEFABDEM30m_5_9.png" /> > 1194,4340<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/MDEFABDEM30m_5.png",
            attributions: ' ',
            projection: 'EPSG:4326',
            alwaysInRange: true,
            imageExtent: [-50.244583, -25.079306, -49.498750, -24.540417]
        })
    });
var format_LimitesCadastroAmbientalRuralCAR_6 = new ol.format.GeoJSON();
var features_LimitesCadastroAmbientalRuralCAR_6 = format_LimitesCadastroAmbientalRuralCAR_6.readFeatures(json_LimitesCadastroAmbientalRuralCAR_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_LimitesCadastroAmbientalRuralCAR_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitesCadastroAmbientalRuralCAR_6.addFeatures(features_LimitesCadastroAmbientalRuralCAR_6);
var lyr_LimitesCadastroAmbientalRuralCAR_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitesCadastroAmbientalRuralCAR_6, 
                style: style_LimitesCadastroAmbientalRuralCAR_6,
                popuplayertitle: 'Limites Cadastro Ambiental Rural (CAR)',
                interactive: true,
    title: 'Limites Cadastro Ambiental Rural (CAR)<br />\
    <img src="styles/legend/LimitesCadastroAmbientalRuralCAR_6_0.png" /> Assentamentos (AST)<br />\
    <img src="styles/legend/LimitesCadastroAmbientalRuralCAR_6_1.png" /> Imóvel Rural (IRU)<br />\
    <img src="styles/legend/LimitesCadastroAmbientalRuralCAR_6_2.png" /> Povos e Comunidades Tradicionais (PCT)<br />' });
var format_NascentesFBDS_7 = new ol.format.GeoJSON();
var features_NascentesFBDS_7 = format_NascentesFBDS_7.readFeatures(json_NascentesFBDS_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_NascentesFBDS_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NascentesFBDS_7.addFeatures(features_NascentesFBDS_7);
cluster_NascentesFBDS_7 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_NascentesFBDS_7
});
var lyr_NascentesFBDS_7 = new ol.layer.Vector({
                declutter: false,
                source:cluster_NascentesFBDS_7, 
                style: style_NascentesFBDS_7,
                popuplayertitle: 'Nascentes (FBDS)',
                interactive: true,
                title: '<img src="styles/legend/NascentesFBDS_7.png" /> Nascentes (FBDS)'
            });
var format_LimiteMunicipalIBGE_8 = new ol.format.GeoJSON();
var features_LimiteMunicipalIBGE_8 = format_LimiteMunicipalIBGE_8.readFeatures(json_LimiteMunicipalIBGE_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_LimiteMunicipalIBGE_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteMunicipalIBGE_8.addFeatures(features_LimiteMunicipalIBGE_8);
var lyr_LimiteMunicipalIBGE_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteMunicipalIBGE_8, 
                style: style_LimiteMunicipalIBGE_8,
                popuplayertitle: 'Limite Municipal (IBGE)',
                interactive: true,
                title: '<img src="styles/legend/LimiteMunicipalIBGE_8.png" /> Limite Municipal (IBGE)'
            });

lyr_OpenTopoMap_0.setVisible(false);lyr_GoogleHybrid_1.setVisible(false);lyr_ESRIGraydark_2.setVisible(false);lyr_ESRIGraylight_3.setVisible(true);lyr_Sombreamento_4.setVisible(false);lyr_MDEFABDEM30m_5.setVisible(false);lyr_LimitesCadastroAmbientalRuralCAR_6.setVisible(true);lyr_NascentesFBDS_7.setVisible(false);lyr_LimiteMunicipalIBGE_8.setVisible(true);
var layersList = [lyr_OpenTopoMap_0,lyr_GoogleHybrid_1,lyr_ESRIGraydark_2,lyr_ESRIGraylight_3,lyr_Sombreamento_4,lyr_MDEFABDEM30m_5,lyr_LimitesCadastroAmbientalRuralCAR_6,lyr_NascentesFBDS_7,lyr_LimiteMunicipalIBGE_8];
lyr_LimitesCadastroAmbientalRuralCAR_6.set('fieldAliases', {'fid': 'fid', 'cod_imovel': 'Código do Imóvel', 'status_imovel': 'status_imovel', 'dat_criacao': 'dat_criacao', 'area': 'Área (km2)', 'condicao': 'condicao', 'uf': 'uf', 'municipio': 'municipio', 'cod_municipio_ibge': 'cod_municipio_ibge', 'm_fiscal': 'Módulos Fiscais', 'tipo_imovel': 'Tipo do Imóvel', 'area_ha': 'Área (ha)', });
lyr_NascentesFBDS_7.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'cod_ibge': 'cod_ibge', 'municipio': 'municipio', 'hidrografia': 'hidrografia', 'arquivo': 'arquivo', });
lyr_LimiteMunicipalIBGE_8.set('fieldAliases', {'fid': 'fid', 'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_UF': 'CD_UF', 'NM_UF': 'NM_UF', 'SIGLA_UF': 'SIGLA_UF', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'SIGLA_RG': 'SIGLA_RG', 'CD_CONCURB': 'CD_CONCURB', 'NM_CONCURB': 'NM_CONCURB', 'AREA_KM2': 'AREA_KM2', 'AREA_HA': 'AREA_HA', 'imagem': 'Castro', });
lyr_LimitesCadastroAmbientalRuralCAR_6.set('fieldImages', {'fid': 'TextEdit', 'cod_imovel': 'TextEdit', 'status_imovel': 'TextEdit', 'dat_criacao': 'DateTime', 'area': 'TextEdit', 'condicao': 'TextEdit', 'uf': 'TextEdit', 'municipio': 'TextEdit', 'cod_municipio_ibge': 'Range', 'm_fiscal': 'TextEdit', 'tipo_imovel': 'TextEdit', 'area_ha': 'TextEdit', });
lyr_NascentesFBDS_7.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'cod_ibge': 'TextEdit', 'municipio': 'TextEdit', 'hidrografia': 'TextEdit', 'arquivo': 'TextEdit', });
lyr_LimiteMunicipalIBGE_8.set('fieldImages', {'fid': 'TextEdit', 'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'SIGLA_UF': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'SIGLA_RG': 'TextEdit', 'CD_CONCURB': 'TextEdit', 'NM_CONCURB': 'TextEdit', 'AREA_KM2': 'TextEdit', 'AREA_HA': 'TextEdit', 'imagem': 'ExternalResource', });
lyr_LimitesCadastroAmbientalRuralCAR_6.set('fieldLabels', {'fid': 'hidden field', 'cod_imovel': 'inline label - always visible', 'status_imovel': 'hidden field', 'dat_criacao': 'hidden field', 'area': 'inline label - always visible', 'condicao': 'hidden field', 'uf': 'hidden field', 'municipio': 'hidden field', 'cod_municipio_ibge': 'hidden field', 'm_fiscal': 'inline label - always visible', 'tipo_imovel': 'inline label - always visible', 'area_ha': 'inline label - always visible', });
lyr_NascentesFBDS_7.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'inline label - always visible', 'cod_ibge': 'hidden field', 'municipio': 'hidden field', 'hidrografia': 'hidden field', 'arquivo': 'hidden field', });
lyr_LimiteMunicipalIBGE_8.set('fieldLabels', {'fid': 'hidden field', 'CD_MUN': 'hidden field', 'NM_MUN': 'inline label - always visible', 'CD_RGI': 'hidden field', 'NM_RGI': 'hidden field', 'CD_RGINT': 'hidden field', 'NM_RGINT': 'hidden field', 'CD_UF': 'hidden field', 'NM_UF': 'hidden field', 'SIGLA_UF': 'inline label - always visible', 'CD_REGIAO': 'hidden field', 'NM_REGIAO': 'hidden field', 'SIGLA_RG': 'hidden field', 'CD_CONCURB': 'hidden field', 'NM_CONCURB': 'hidden field', 'AREA_KM2': 'inline label - always visible', 'AREA_HA': 'inline label - always visible', 'imagem': 'no label', });
lyr_LimiteMunicipalIBGE_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});