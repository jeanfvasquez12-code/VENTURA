(function(){
let translateObjs = {};
const trans = (...a) => {
    return translateObjs[a[0x0]] = a, '';
};
function regTextVar(a, b) {
    var c = ![];
    return d(b);
    function d(k, l) {
        switch (k['toLowerCase']()) {
        case 'title':
        case 'subtitle':
        case 'photo.title':
        case 'photo.description':
            var m = (function () {
                switch (k['toLowerCase']()) {
                case 'title':
                case 'photo.title':
                    return 'media.label';
                case 'subtitle':
                    return 'media.data.subtitle';
                case 'photo.description':
                    return 'media.data.description';
                }
            }());
            if (m)
                return function () {
                    var r, s, t = (l && l['viewerName'] ? this['getComponentByName'](l['viewerName']) : undefined) || this['getMainViewer']();
                    if (k['toLowerCase']()['startsWith']('photo'))
                        r = this['getByClassName']('PhotoAlbumPlayListItem')['filter'](function (v) {
                            var w = v['get']('player');
                            return w && w['get']('viewerArea') == t;
                        })['map'](function (v) {
                            return v['get']('media')['get']('playList');
                        });
                    else
                        r = this['_getPlayListsWithViewer'](t), s = j['bind'](this, t);
                    if (!c) {
                        for (var u = 0x0; u < r['length']; ++u) {
                            r[u]['bind']('changing', f, this);
                        }
                        c = !![];
                    }
                    return i['call'](this, r, m, s);
                };
            break;
        case 'tour.name':
        case 'tour.description':
            return function () {
                return this['get']('data')['tour']['locManager']['trans'](k);
            };
        default:
            if (k['toLowerCase']()['startsWith']('viewer.')) {
                var n = k['split']('.')['map'](function (r) {
                        return r['trim']();
                    }), o = n[0x1];
                if (o) {
                    var p = n['slice'](0x2)['join']('.');
                    return d(p, { 'viewerName': o });
                }
            } else {
                if (k['toLowerCase']()['startsWith']('quiz.') && 'Quiz' in TDV) {
                    var q = undefined, m = (function () {
                            switch (k['toLowerCase']()) {
                            case 'quiz.questions.answered':
                                return TDV['Quiz']['PROPERTY']['QUESTIONS_ANSWERED'];
                            case 'quiz.question.count':
                                return TDV['Quiz']['PROPERTY']['QUESTION_COUNT'];
                            case 'quiz.items.found':
                                return TDV['Quiz']['PROPERTY']['ITEMS_FOUND'];
                            case 'quiz.item.count':
                                return TDV['Quiz']['PROPERTY']['ITEM_COUNT'];
                            case 'quiz.score':
                                return TDV['Quiz']['PROPERTY']['SCORE'];
                            case 'quiz.score.total':
                                return TDV['Quiz']['PROPERTY']['TOTAL_SCORE'];
                            case 'quiz.time.remaining':
                                return TDV['Quiz']['PROPERTY']['REMAINING_TIME'];
                            case 'quiz.time.elapsed':
                                return TDV['Quiz']['PROPERTY']['ELAPSED_TIME'];
                            case 'quiz.time.limit':
                                return TDV['Quiz']['PROPERTY']['TIME_LIMIT'];
                            case 'quiz.media.items.found':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEMS_FOUND'];
                            case 'quiz.media.item.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEM_COUNT'];
                            case 'quiz.media.questions.answered':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                            case 'quiz.media.question.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTION_COUNT'];
                            case 'quiz.media.score':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_SCORE'];
                            case 'quiz.media.score.total':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_TOTAL_SCORE'];
                            case 'quiz.media.index':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'];
                            case 'quiz.media.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_COUNT'];
                            case 'quiz.media.visited':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_VISITED_COUNT'];
                            default:
                                var s = /quiz\.([\w_]+)\.(.+)/['exec'](k);
                                if (s) {
                                    q = s[0x1];
                                    switch ('quiz.' + s[0x2]) {
                                    case 'quiz.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['SCORE'];
                                    case 'quiz.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['TOTAL_SCORE'];
                                    case 'quiz.media.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEMS_FOUND'];
                                    case 'quiz.media.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEM_COUNT'];
                                    case 'quiz.media.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                                    case 'quiz.media.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTION_COUNT'];
                                    case 'quiz.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTIONS_ANSWERED'];
                                    case 'quiz.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTION_COUNT'];
                                    case 'quiz.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEMS_FOUND'];
                                    case 'quiz.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEM_COUNT'];
                                    case 'quiz.media.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_SCORE'];
                                    case 'quiz.media.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_TOTAL_SCORE'];
                                    }
                                }
                            }
                        }());
                    if (m)
                        return function () {
                            var r = this['get']('data')['quiz'];
                            if (r) {
                                if (!c) {
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, t[u]['id'], m), this);
                                            }
                                        } else
                                            r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, q, m), this);
                                    } else
                                        r['bind'](TDV['Quiz']['EVENT_PROPERTIES_CHANGE'], g['call'](this, m), this);
                                    c = !![];
                                }
                                try {
                                    var w = 0x0;
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                w += r['getObjective'](t[u]['id'], m);
                                            }
                                        } else
                                            w = r['getObjective'](q, m);
                                    } else {
                                        w = r['get'](m);
                                        if (m == TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'])
                                            w += 0x1;
                                    }
                                    return w;
                                } catch (x) {
                                    return undefined;
                                }
                            }
                        };
                }
            }
            break;
        }
        return function () {
            return '';
        };
    }
    function e() {
        var k = this['get']('data');
        k['updateText'](k['translateObjs'][a], a['split']('.')[0x0]);
        let l = a['split']('.'), m = l[0x0] + '_vr';
        m in this && k['updateText'](k['translateObjs'][a], m);
    }
    function f(k) {
        var l = k['data']['nextSelectedIndex'];
        if (l >= 0x0) {
            var m = k['source']['get']('items')[l], n = function () {
                    m['unbind']('begin', n, this, !![]), e['call'](this);
                };
            m['bind']('begin', n, this, !![]);
        }
    }
    function g(k) {
        return function (l) {
            k in l && e['call'](this);
        }['bind'](this);
    }
    function h(k, l) {
        return function (m, n) {
            k == m && l in n && e['call'](this);
        }['bind'](this);
    }
    function i(k, l, m) {
        for (var n = 0x0; n < k['length']; ++n) {
            var o = k[n], p = o['get']('selectedIndex');
            if (p >= 0x0) {
                var q = l['split']('.'), r = o['get']('items')[p];
                if (m !== undefined && !m['call'](this, r))
                    continue;
                for (var s = 0x0; s < q['length']; ++s) {
                    if (r == undefined)
                        return '';
                    r = 'get' in r ? r['get'](q[s]) : r[q[s]];
                }
                return r;
            }
        }
        return '';
    }
    function j(k, l) {
        var m = l['get']('player');
        return m !== undefined && m['get']('viewerArea') == k;
    }
}
var script = {"id":"rootPlayer","backgroundColor":["#FFFFFF"],"scrollBarMargin":2,"data":{"locales":{"es":"locale/es.txt"},"history":{},"displayTooltipInTouchScreens":true,"defaultLocale":"es","name":"Player484","textToSpeechConfig":{"pitch":1,"speechOnTooltip":false,"stopBackgroundAudio":false,"volume":1,"speechOnInfoWindow":false,"rate":1,"speechOnQuizQuestion":false}},"scripts":{"keepCompVisible":TDV.Tour.Script.keepCompVisible,"startModel3DWithCameraSpot":TDV.Tour.Script.startModel3DWithCameraSpot,"isPanorama":TDV.Tour.Script.isPanorama,"setLocale":TDV.Tour.Script.setLocale,"showWindowBase":TDV.Tour.Script.showWindowBase,"getGlobalAudio":TDV.Tour.Script.getGlobalAudio,"setComponentVisibility":TDV.Tour.Script.setComponentVisibility,"_initItemWithComps":TDV.Tour.Script._initItemWithComps,"showWindow":TDV.Tour.Script.showWindow,"getCurrentPlayers":TDV.Tour.Script.getCurrentPlayers,"clone":TDV.Tour.Script.clone,"showPopupPanoramaVideoOverlay":TDV.Tour.Script.showPopupPanoramaVideoOverlay,"getCurrentPlayerWithMedia":TDV.Tour.Script.getCurrentPlayerWithMedia,"setCameraSameSpotAsMedia":TDV.Tour.Script.setCameraSameSpotAsMedia,"showPopupPanoramaOverlay":TDV.Tour.Script.showPopupPanoramaOverlay,"getPlayListsWithMedia":TDV.Tour.Script.getPlayListsWithMedia,"showPopupImage":TDV.Tour.Script.showPopupImage,"sendAnalyticsData":TDV.Tour.Script.sendAnalyticsData,"isCardboardViewMode":TDV.Tour.Script.isCardboardViewMode,"disableVR":TDV.Tour.Script.disableVR,"getAudioByTags":TDV.Tour.Script.getAudioByTags,"openLink":TDV.Tour.Script.openLink,"setValue":TDV.Tour.Script.setValue,"getActivePlayersWithViewer":TDV.Tour.Script.getActivePlayersWithViewer,"_initTwinsViewer":TDV.Tour.Script._initTwinsViewer,"initQuiz":TDV.Tour.Script.initQuiz,"getKey":TDV.Tour.Script.getKey,"_initSplitViewer":TDV.Tour.Script._initSplitViewer,"visibleComponentsIfPlayerFlagEnabled":TDV.Tour.Script.visibleComponentsIfPlayerFlagEnabled,"mixObject":TDV.Tour.Script.mixObject,"getActivePlayerWithViewer":TDV.Tour.Script.getActivePlayerWithViewer,"stopTextToSpeech":TDV.Tour.Script.stopTextToSpeech,"initOverlayGroupRotationOnClick":TDV.Tour.Script.initOverlayGroupRotationOnClick,"getPixels":TDV.Tour.Script.getPixels,"showPopupMedia":TDV.Tour.Script.showPopupMedia,"enableVR":TDV.Tour.Script.enableVR,"stopGlobalAudio":TDV.Tour.Script.stopGlobalAudio,"initAnalytics":TDV.Tour.Script.initAnalytics,"_getPlayListsWithViewer":TDV.Tour.Script._getPlayListsWithViewer,"setDirectionalPanoramaAudio":TDV.Tour.Script.setDirectionalPanoramaAudio,"stopGlobalAudios":TDV.Tour.Script.stopGlobalAudios,"resumePlayers":TDV.Tour.Script.resumePlayers,"getActiveMediaWithViewer":TDV.Tour.Script.getActiveMediaWithViewer,"resumeGlobalAudios":TDV.Tour.Script.resumeGlobalAudios,"executeFunctionWhenChange":TDV.Tour.Script.executeFunctionWhenChange,"updateIndexGlobalZoomImage":TDV.Tour.Script.updateIndexGlobalZoomImage,"updateMediaLabelFromPlayList":TDV.Tour.Script.updateMediaLabelFromPlayList,"executeAudioActionByTags":TDV.Tour.Script.executeAudioActionByTags,"showComponentsWhileMouseOver":TDV.Tour.Script.showComponentsWhileMouseOver,"executeJS":TDV.Tour.Script.executeJS,"quizResumeTimer":TDV.Tour.Script.quizResumeTimer,"shareSocial":TDV.Tour.Script.shareSocial,"toggleVR":TDV.Tour.Script.toggleVR,"setStartTimeVideoSync":TDV.Tour.Script.setStartTimeVideoSync,"quizPauseTimer":TDV.Tour.Script.quizPauseTimer,"htmlToPlainText":TDV.Tour.Script.htmlToPlainText,"skip3DTransitionOnce":TDV.Tour.Script.skip3DTransitionOnce,"updateDeepLink":TDV.Tour.Script.updateDeepLink,"executeAudioAction":TDV.Tour.Script.executeAudioAction,"unloadViewer":TDV.Tour.Script.unloadViewer,"updateVideoCues":TDV.Tour.Script.updateVideoCues,"historyGoBack":TDV.Tour.Script.historyGoBack,"init":TDV.Tour.Script.init,"historyGoForward":TDV.Tour.Script.historyGoForward,"downloadFile":TDV.Tour.Script.downloadFile,"setStartTimeVideo":TDV.Tour.Script.setStartTimeVideo,"triggerOverlay":TDV.Tour.Script.triggerOverlay,"createTweenModel3D":TDV.Tour.Script.createTweenModel3D,"getPanoramaOverlaysByTags":TDV.Tour.Script.getPanoramaOverlaysByTags,"getStateTextToSpeech":TDV.Tour.Script.getStateTextToSpeech,"setSurfaceSelectionHotspotMode":TDV.Tour.Script.setSurfaceSelectionHotspotMode,"quizShowQuestion":TDV.Tour.Script.quizShowQuestion,"isComponentVisible":TDV.Tour.Script.isComponentVisible,"setPlayListSelectedIndex":TDV.Tour.Script.setPlayListSelectedIndex,"getPlayListWithItem":TDV.Tour.Script.getPlayListWithItem,"quizShowScore":TDV.Tour.Script.quizShowScore,"setPanoramaCameraWithSpot":TDV.Tour.Script.setPanoramaCameraWithSpot,"quizSetItemFound":TDV.Tour.Script.quizSetItemFound,"copyToClipboard":TDV.Tour.Script.copyToClipboard,"quizShowTimeout":TDV.Tour.Script.quizShowTimeout,"setPanoramaCameraWithCurrentSpot":TDV.Tour.Script.setPanoramaCameraWithCurrentSpot,"quizStart":TDV.Tour.Script.quizStart,"copyObjRecursively":TDV.Tour.Script.copyObjRecursively,"clonePanoramaCamera":TDV.Tour.Script.clonePanoramaCamera,"takeScreenshot":TDV.Tour.Script.takeScreenshot,"textToSpeechComponent":TDV.Tour.Script.textToSpeechComponent,"cloneBindings":TDV.Tour.Script.cloneBindings,"getRootOverlay":TDV.Tour.Script.getRootOverlay,"quizFinish":TDV.Tour.Script.quizFinish,"setOverlaysVisibility":TDV.Tour.Script.setOverlaysVisibility,"getPanoramaOverlayByName":TDV.Tour.Script.getPanoramaOverlayByName,"setOverlaysVisibilityByTags":TDV.Tour.Script.setOverlaysVisibilityByTags,"toggleTextToSpeechComponent":TDV.Tour.Script.toggleTextToSpeechComponent,"setOverlayBehaviour":TDV.Tour.Script.setOverlayBehaviour,"playGlobalAudio":TDV.Tour.Script.playGlobalAudio,"syncPlaylists":TDV.Tour.Script.syncPlaylists,"setObjectsVisibilityByTags":TDV.Tour.Script.setObjectsVisibilityByTags,"getOverlaysByGroupname":TDV.Tour.Script.getOverlaysByGroupname,"setObjectsVisibilityByID":TDV.Tour.Script.setObjectsVisibilityByID,"getOverlaysByTags":TDV.Tour.Script.getOverlaysByTags,"stopAndGoCamera":TDV.Tour.Script.stopAndGoCamera,"changePlayListWithSameSpot":TDV.Tour.Script.changePlayListWithSameSpot,"getOverlays":TDV.Tour.Script.getOverlays,"playGlobalAudioWhilePlay":TDV.Tour.Script.playGlobalAudioWhilePlay,"setModel3DCameraSequence":TDV.Tour.Script.setModel3DCameraSequence,"_getObjectsByTags":TDV.Tour.Script._getObjectsByTags,"setObjectsVisibility":TDV.Tour.Script.setObjectsVisibility,"playGlobalAudioWhilePlayActiveMedia":TDV.Tour.Script.playGlobalAudioWhilePlayActiveMedia,"getQuizTotalObjectiveProperty":TDV.Tour.Script.getQuizTotalObjectiveProperty,"createTween":TDV.Tour.Script.createTween,"textToSpeech":TDV.Tour.Script.textToSpeech,"getPlayListItemIndexByMedia":TDV.Tour.Script.getPlayListItemIndexByMedia,"pauseGlobalAudios":TDV.Tour.Script.pauseGlobalAudios,"setModel3DCameraWithCurrentSpot":TDV.Tour.Script.setModel3DCameraWithCurrentSpot,"playAudioList":TDV.Tour.Script.playAudioList,"setMediaBehaviour":TDV.Tour.Script.setMediaBehaviour,"pauseGlobalAudio":TDV.Tour.Script.pauseGlobalAudio,"assignObjRecursively":TDV.Tour.Script.assignObjRecursively,"toggleMeasurementsVisibility":TDV.Tour.Script.toggleMeasurementsVisibility,"getPlayListItems":TDV.Tour.Script.getPlayListItems,"pauseGlobalAudiosWhilePlayItem":TDV.Tour.Script.pauseGlobalAudiosWhilePlayItem,"getPlayListItemByMedia":TDV.Tour.Script.getPlayListItemByMedia,"setMeasurementsVisibility":TDV.Tour.Script.setMeasurementsVisibility,"autotriggerAtStart":TDV.Tour.Script.autotriggerAtStart,"pauseCurrentPlayers":TDV.Tour.Script.pauseCurrentPlayers,"setModel3DCameraSpot":TDV.Tour.Script.setModel3DCameraSpot,"changeBackgroundWhilePlay":TDV.Tour.Script.changeBackgroundWhilePlay,"setMainMediaByIndex":TDV.Tour.Script.setMainMediaByIndex,"changeOpacityWhilePlay":TDV.Tour.Script.changeOpacityWhilePlay,"getFirstPlayListWithMedia":TDV.Tour.Script.getFirstPlayListWithMedia,"getMediaHeight":TDV.Tour.Script.getMediaHeight,"setEndToItemIndex":TDV.Tour.Script.setEndToItemIndex,"getMediaWidth":TDV.Tour.Script.getMediaWidth,"setMainMediaByName":TDV.Tour.Script.setMainMediaByName,"getModel3DInnerObject":TDV.Tour.Script.getModel3DInnerObject,"getMediaFromPlayer":TDV.Tour.Script.getMediaFromPlayer,"restartTourWithoutInteraction":TDV.Tour.Script.restartTourWithoutInteraction,"setMapLocation":TDV.Tour.Script.setMapLocation,"cleanSelectedMeasurements":TDV.Tour.Script.cleanSelectedMeasurements,"toggleMeasurement":TDV.Tour.Script.toggleMeasurement,"getComponentByName":TDV.Tour.Script.getComponentByName,"translate":TDV.Tour.Script.translate,"cleanAllMeasurements":TDV.Tour.Script.cleanAllMeasurements,"openEmbeddedPDF":TDV.Tour.Script.openEmbeddedPDF,"getComponentsByTags":TDV.Tour.Script.getComponentsByTags,"existsKey":TDV.Tour.Script.existsKey,"startMeasurement":TDV.Tour.Script.startMeasurement,"getMainViewer":TDV.Tour.Script.getMainViewer,"startPanoramaWithCamera":TDV.Tour.Script.startPanoramaWithCamera,"stopMeasurement":TDV.Tour.Script.stopMeasurement,"startPanoramaWithModel":TDV.Tour.Script.startPanoramaWithModel,"registerKey":TDV.Tour.Script.registerKey,"getMediaByTags":TDV.Tour.Script.getMediaByTags,"unregisterKey":TDV.Tour.Script.unregisterKey,"_initTTSTooltips":TDV.Tour.Script._initTTSTooltips,"loadFromCurrentMediaPlayList":TDV.Tour.Script.loadFromCurrentMediaPlayList,"setComponentsVisibilityByTags":TDV.Tour.Script.setComponentsVisibilityByTags,"fixTogglePlayPauseButton":TDV.Tour.Script.fixTogglePlayPauseButton,"setMeasurementUnits":TDV.Tour.Script.setMeasurementUnits,"getMediaByName":TDV.Tour.Script.getMediaByName},"start":"this.init()","backgroundColorRatios":[0],"class":"Player","gap":10,"propagateClick":false,"minWidth":0,"minHeight":0,"xrPanelsEnabled":true,"scrollBarColor":"#000000","height":"100%","layout":"absolute","hash": "b1b463f5b76610cd886d2df289bb7acf3ea4a1934211fa68694d678645dea3ae", "definitions": [{"initialSequence":"this.sequence_512BFB41_5BD2_8782_41CD_9DB2DD58B9C4","class":"PanoramaCamera","id":"panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E_camera","initialPosition":{"pitch":0,"class":"PanoramaCameraPosition","yaw":0},"enterPointingToHorizon":true},{"initialSequence":"this.sequence_4BCB15EB_5BFD_8287_41CC_2B08E73B2B03","class":"PanoramaCamera","id":"panorama_4A74318E_5BFD_829E_4185_2042D9867411_camera","initialPosition":{"pitch":0,"class":"PanoramaCameraPosition","yaw":0},"enterPointingToHorizon":true},{"width":"100%","subtitlesTextShadowVerticalLength":1,"toolTipFontColor":"#606060","toolTipBackgroundColor":"#F6F6F6","playbackBarProgressBackgroundColorRatios":[0],"playbackBarBorderColor":"#FFFFFF","playbackBarBorderRadius":0,"subtitlesGap":0,"subtitlesBackgroundColor":"#000000","playbackBarProgressBorderColor":"#000000","vrPointerSelectionTime":2000,"playbackBarHeadBorderRadius":0,"playbackBarHeadBorderColor":"#000000","data":{"name":"Main Viewer"},"playbackBarBorderSize":0,"surfaceReticleColor":"#FFFFFF","progressBackgroundColorRatios":[0],"playbackBarHeadShadowHorizontalLength":0,"subtitlesTextShadowOpacity":1,"progressRight":"33%","subtitlesTop":0,"progressBarBackgroundColorDirection":"horizontal","progressOpacity":0.7,"playbackBarBackgroundOpacity":1,"subtitlesTextShadowColor":"#000000","playbackBarHeadShadowBlurRadius":3,"subtitlesFontColor":"#FFFFFF","toolTipPaddingLeft":6,"playbackBarLeft":0,"vrPointerColor":"#FFFFFF","progressBarBackgroundColorRatios":[0],"toolTipPaddingBottom":4,"vrPointerSelectionColor":"#FF6600","progressBarBorderColor":"#000000","subtitlesFontSize":"3vmin","playbackBarHeadHeight":15,"playbackBarHeadBackgroundColorRatios":[0,1],"playbackBarHeadShadowColor":"#000000","playbackBarHeadBorderSize":0,"surfaceReticleSelectionColor":"#FFFFFF","progressBorderColor":"#000000","toolTipPaddingRight":6,"subtitlesBackgroundOpacity":0.2,"progressBarBackgroundColor":["#3399FF"],"id":"MainViewer","playbackBarHeadShadow":true,"subtitlesBorderColor":"#FFFFFF","progressBackgroundColor":["#000000"],"vrThumbstickRotationStep":20,"playbackBarHeadBackgroundColor":["#111111","#666666"],"progressBottom":10,"playbackBarBottom":5,"playbackBarHeadShadowVerticalLength":0,"toolTipPaddingTop":4,"progressBorderSize":0,"progressBarBorderSize":0,"class":"ViewerArea","progressBarBorderRadius":2,"firstTransitionDuration":0,"propagateClick":false,"playbackBarHeight":10,"toolTipShadowColor":"#333138","progressHeight":2,"minHeight":50,"playbackBarProgressBorderSize":0,"minWidth":100,"playbackBarBackgroundColor":["#FFFFFF"],"subtitlesBottom":50,"playbackBarHeadWidth":6,"toolTipFontFamily":"Arial","progressBorderRadius":2,"toolTipBorderColor":"#767676","playbackBarProgressBackgroundColor":["#3399FF"],"playbackBarBackgroundColorDirection":"vertical","playbackBarProgressBorderRadius":0,"toolTipFontSize":"1.11vmin","toolTipTextShadowColor":"#000000","height":"100%","progressLeft":"33%","subtitlesTextShadowHorizontalLength":1,"playbackBarRight":0,"playbackBarHeadShadowOpacity":0.7,"subtitlesFontFamily":"Arial"},{"thumbnailUrl":"media/panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E_t.webp","class":"Panorama","hfovMin":"150%","hfov":360,"vfov":180,"overlays":["this.overlay_55EDA6D5_5BDF_8E83_41CB_680141264B9F","this.overlay_549CC94F_5BDE_839F_419C_9748F826415E","this.overlay_49CEE77A_5BF3_8F81_41BC_46CD8D8166E7","this.overlay_49C3E3D6_5BFE_868E_41CF_AF6680673A6C","this.overlay_4AB7A726_5BF3_8F8E_41C2_66A38CE31D2C","this.overlay_49C7CD2E_5BF3_839E_41D5_340133B88B87","this.overlay_4A35C8D5_5BF5_8283_41C3_CB0CA8FBCB12","this.overlay_4B2870CA_5BF5_8281_41D2_A5811E713AAE","this.overlay_4AFA097E_5BF7_827E_41D5_88C54DB22BE2","this.overlay_49FA9071_5BF6_8183_41CB_0D91993AD5D0"],"id":"panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E","adjacentPanoramas":[{"data":{"overlayID":"overlay_55EDA6D5_5BDF_8E83_41CB_680141264B9F"},"distance":32.11,"yaw":10.88,"panorama":"this.panorama_4A74318E_5BFD_829E_4185_2042D9867411","class":"AdjacentPanorama","select":"this.overlay_55EDA6D5_5BDF_8E83_41CB_680141264B9F.get('areas').forEach(function(a){ a.trigger('click') })"}],"data":{"label":"IZCUCHACA MEDIO OK"},"frames":[{"thumbnailUrl":"media/panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E_t.webp","class":"CubicPanoramaFrame","cube":{"class":"ImageResource","levels":[{"rowCount":3,"height":1536,"url":"media/panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E_0/{face}/0/{row}_{column}.webp","colCount":18,"tags":"ondemand","class":"TiledImageResourceLevel","width":9216},{"rowCount":2,"height":1024,"url":"media/panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E_0/{face}/1/{row}_{column}.webp","colCount":12,"tags":"ondemand","class":"TiledImageResourceLevel","width":6144},{"rowCount":1,"height":512,"url":"media/panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E_0/{face}/2/{row}_{column}.webp","colCount":6,"tags":["ondemand","preload"],"class":"TiledImageResourceLevel","width":3072}]}}],"hfovMax":130,"label":trans('panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E.label')},{"thumbnailUrl":"media/panorama_4A74318E_5BFD_829E_4185_2042D9867411_t.webp","class":"Panorama","hfovMin":"150%","hfov":360,"vfov":180,"id":"panorama_4A74318E_5BFD_829E_4185_2042D9867411","data":{"label":"VENTURA ALTO LADO RIEL"},"frames":[{"thumbnailUrl":"media/panorama_4A74318E_5BFD_829E_4185_2042D9867411_t.webp","class":"CubicPanoramaFrame","cube":{"class":"ImageResource","levels":[{"rowCount":3,"height":1536,"url":"media/panorama_4A74318E_5BFD_829E_4185_2042D9867411_0/{face}/0/{row}_{column}.webp","colCount":18,"tags":"ondemand","class":"TiledImageResourceLevel","width":9216},{"rowCount":2,"height":1024,"url":"media/panorama_4A74318E_5BFD_829E_4185_2042D9867411_0/{face}/1/{row}_{column}.webp","colCount":12,"tags":"ondemand","class":"TiledImageResourceLevel","width":6144},{"rowCount":1,"height":512,"url":"media/panorama_4A74318E_5BFD_829E_4185_2042D9867411_0/{face}/2/{row}_{column}.webp","colCount":6,"tags":["ondemand","preload"],"class":"TiledImageResourceLevel","width":3072}]}}],"hfovMax":130,"label":trans('panorama_4A74318E_5BFD_829E_4185_2042D9867411.label')},{"id":"mainPlayList","items":[{"camera":"this.panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E_camera","media":"this.panorama_57E313BE_5BD2_8681_41B1_84687B6F8A4E","class":"PanoramaPlayListItem","player":"this.MainViewerPanoramaPlayer","begin":"this.setEndToItemIndex(this.mainPlayList, 0, 1)"},{"camera":"this.panorama_4A74318E_5BFD_829E_4185_2042D9867411_camera","media":"this.panorama_4A74318E_5BFD_829E_4185_2042D9867411","class":"PanoramaPlayListItem","end":"this.trigger('tourEnded')","player":"this.MainViewerPanoramaPlayer","begin":"this.setEndToItemIndex(this.mainPlayList, 1, 0)"}],"class":"PlayList"},{"id":"MainViewerPanoramaPlayer","displayPlaybackBar":true,"viewerArea":"this.MainViewer","class":"PanoramaPlayer","keepModel3DLoadedWithoutLocation":true,"mouseControlMode":"drag_rotation","touchControlMode":"drag_rotation","aaEnabled":true,"arrowKeysAction":"translate"},{"class":"PanoramaCameraSequence","id":"sequence_512BFB41_5BD2_8782_41CD_9DB2DD58B9C4","movements":[{"yawSpeed":7.96,"easing":"cubic_in","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"easing":"cubic_out","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}]},{"class":"PanoramaCameraSequence","id":"sequence_4BCB15EB_5BFD_8287_41CC_2B08E73B2B03","movements":[{"yawSpeed":7.96,"easing":"cubic_in","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"easing":"cubic_out","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}]},{"data":{"hasPanoramaAction":true,"label":"UBICACION"},"areas":["this.HotspotPanoramaOverlayArea_55F7C76E_5BDF_8F81_41D4_D28EAAF38517"],"class":"HotspotPanoramaOverlay","items":[{"pitch":-3.02,"distance":50,"class":"HotspotPanoramaOverlayImage","scaleMode":"fit_inside","yaw":10.88,"hfov":3.86,"vfov":4.67,"image":"this.res_4BB86614_5BD7_8181_41D5_A1F676BE19BD","data":{"label":"UBICACION"}}],"maps":[],"enabledInVR":true,"useHandCursor":true,"id":"overlay_55EDA6D5_5BDF_8E83_41CB_680141264B9F"},{"areas":["this.HotspotPanoramaOverlayArea_54AA599E_5BDE_8281_41C9_5ACE014C2B1D"],"class":"HotspotPanoramaOverlay","items":["this.HotspotPanoramaOverlayTextImage_549BF94C_5BDE_8381_41D0_4A81DF84DDB8"],"maps":[],"data":{"label":"Texto"},"enabledInVR":true,"useHandCursor":true,"id":"overlay_549CC94F_5BDE_839F_419C_9748F826415E"},{"areas":["this.HotspotPanoramaOverlayArea_4BD237F8_5BF3_8E81_41C5_DD824018C26F"],"class":"HotspotPanoramaOverlay","items":[{"pitch":-1.45,"distance":50,"class":"HotspotPanoramaOverlayImage","scaleMode":"fit_inside","yaw":-37.64,"hfov":3.19,"vfov":3.95,"image":"this.res_4B0281B2_5BF3_8281_41CA_C53A01AABF23","data":{"label":"UBICACION-NARANJA"}}],"maps":[],"data":{"label":"UBICACION-NARANJA"},"enabledInVR":true,"useHandCursor":true,"id":"overlay_49CEE77A_5BF3_8F81_41BC_46CD8D8166E7"},{"areas":["this.HotspotPanoramaOverlayArea_49DDD3EB_5BFE_8686_41D5_8C72159D0D83"],"class":"HotspotPanoramaOverlay","items":["this.HotspotPanoramaOverlayTextImage_49C073D5_5BFE_8682_41D5_2FE00F31ECDD"],"maps":[],"data":{"label":"Texto"},"enabledInVR":true,"useHandCursor":true,"id":"overlay_49C3E3D6_5BFE_868E_41CF_AF6680673A6C"},{"areas":["this.HotspotPanoramaOverlayArea_4A9B172C_5BF3_8F82_41B6_345A960F5CCB"],"class":"HotspotPanoramaOverlay","items":[{"pitch":-0.87,"distance":50,"class":"HotspotPanoramaOverlayImage","scaleMode":"fit_inside","yaw":-24,"hfov":1.86,"vfov":2.15,"image":"this.res_4B0281B2_5BF3_8281_41CA_C53A01AABF23","data":{"label":"UBICACION-NARANJA"}}],"maps":[],"data":{"label":"UBICACION-NARANJA"},"enabledInVR":true,"useHandCursor":true,"id":"overlay_4AB7A726_5BF3_8F8E_41C2_66A38CE31D2C"},{"areas":["this.HotspotPanoramaOverlayArea_49A25D59_5BF3_8383_419F_C24A4134E8B7"],"class":"HotspotPanoramaOverlay","items":["this.HotspotPanoramaOverlayTextImage_49C73D2D_5BF3_8382_41B8_41FF147F8338"],"maps":[],"data":{"label":"Texto"},"enabledInVR":true,"useHandCursor":true,"id":"overlay_49C7CD2E_5BF3_839E_41D5_340133B88B87"},{"areas":["this.HotspotPanoramaOverlayArea_4A0FC8E7_5BF5_828E_41D0_11CD244E192F"],"class":"HotspotPanoramaOverlay","items":[{"pitch":-0.42,"distance":50,"class":"HotspotPanoramaOverlayImage","scaleMode":"fit_inside","yaw":-7.51,"hfov":2.5,"vfov":1.85,"image":"this.res_4B0281B2_5BF3_8281_41CA_C53A01AABF23","data":{"label":"UBICACION-NARANJA"}}],"maps":[],"data":{"label":"UBICACION-NARANJA"},"enabledInVR":true,"useHandCursor":true,"id":"overlay_4A35C8D5_5BF5_8283_41C3_CB0CA8FBCB12"},{"areas":["this.HotspotPanoramaOverlayArea_4AEE10E7_5BF5_828F_41D3_AF13A1856BD6"],"class":"HotspotPanoramaOverlay","items":["this.HotspotPanoramaOverlayTextImage_4B2E00C9_5BF5_8283_41CD_C4EFB8E6DDBF"],"maps":[],"data":{"label":"Texto"},"enabledInVR":true,"useHandCursor":true,"id":"overlay_4B2870CA_5BF5_8281_41D2_A5811E713AAE"},{"areas":["this.HotspotPanoramaOverlayArea_4A8CD99A_5BF7_8281_41BA_F8059A4EDF25"],"class":"HotspotPanoramaOverlay","items":[{"pitch":-2.11,"distance":50,"class":"HotspotPanoramaOverlayImage","scaleMode":"fit_inside","yaw":4.43,"hfov":3.53,"vfov":2.25,"image":"this.res_4B0281B2_5BF3_8281_41CA_C53A01AABF23","data":{"label":"UBICACION-NARANJA"}}],"maps":[],"data":{"label":"UBICACION-NARANJA"},"enabledInVR":true,"useHandCursor":true,"id":"overlay_4AFA097E_5BF7_827E_41D5_88C54DB22BE2"},{"areas":["this.HotspotPanoramaOverlayArea_49F2508A_5BF6_8281_41CA_76A8AAB51BB5"],"class":"HotspotPanoramaOverlay","items":["this.HotspotPanoramaOverlayTextImage_49FAB070_5BF6_8181_41B7_E04B8912F841"],"maps":[],"data":{"label":"Texto"},"enabledInVR":true,"useHandCursor":true,"id":"overlay_49FA9071_5BF6_8183_41CB_0D91993AD5D0"},{"click":"this.setPlayListSelectedIndex(this.mainPlayList, 1)","class":"HotspotPanoramaOverlayArea","displayTooltipInTouchScreens":true,"id":"HotspotPanoramaOverlayArea_55F7C76E_5BDF_8F81_41D4_D28EAAF38517","mapColor":"any"},{"id":"res_4BB86614_5BD7_8181_41D5_A1F676BE19BD","class":"ImageResource","levels":[{"height":62,"url":"media/res_4BB86614_5BD7_8181_41D5_A1F676BE19BD_0.webp","class":"ImageResourceLevel","width":62}]},{"id":"HotspotPanoramaOverlayArea_54AA599E_5BDE_8281_41C9_5ACE014C2B1D","mapColor":"any","class":"HotspotPanoramaOverlayArea","displayTooltipInTouchScreens":true},{"distance":50,"class":"HotspotPanoramaOverlayImage","hfov":11.16,"vfov":4.42,"id":"HotspotPanoramaOverlayTextImage_549BF94C_5BDE_8381_41D0_4A81DF84DDB8","image":{"class":"ImageResource","levels":["this.imlevel_4ABCCB68_5BED_8781_41D3_D62DA437A8E7"]},"pitch":-0.39,"data":{"label":"Texto"},"yaw":12.33},{"id":"HotspotPanoramaOverlayArea_4BD237F8_5BF3_8E81_41C5_DD824018C26F","mapColor":"any","class":"HotspotPanoramaOverlayArea","displayTooltipInTouchScreens":true},{"id":"res_4B0281B2_5BF3_8281_41CA_C53A01AABF23","class":"ImageResource","levels":[{"height":51,"url":"media/res_4B0281B2_5BF3_8281_41CA_C53A01AABF23_0.webp","class":"ImageResourceLevel","width":51}]},{"id":"HotspotPanoramaOverlayArea_49DDD3EB_5BFE_8686_41D5_8C72159D0D83","mapColor":"any","class":"HotspotPanoramaOverlayArea","displayTooltipInTouchScreens":true},{"distance":50,"class":"HotspotPanoramaOverlayImage","hfov":12.76,"vfov":1.81,"id":"HotspotPanoramaOverlayTextImage_49C073D5_5BFE_8682_41D5_2FE00F31ECDD","image":{"class":"ImageResource","levels":["this.imlevel_4ABC3B89_5BED_8683_41C5_A9EB677D1B9D"]},"pitch":0.87,"data":{"label":"Texto"},"yaw":-37.02},{"id":"HotspotPanoramaOverlayArea_4A9B172C_5BF3_8F82_41B6_345A960F5CCB","mapColor":"any","class":"HotspotPanoramaOverlayArea","displayTooltipInTouchScreens":true},{"id":"HotspotPanoramaOverlayArea_49A25D59_5BF3_8383_419F_C24A4134E8B7","mapColor":"any","class":"HotspotPanoramaOverlayArea","displayTooltipInTouchScreens":true},{"distance":50,"class":"HotspotPanoramaOverlayImage","hfov":9.74,"vfov":2.52,"id":"HotspotPanoramaOverlayTextImage_49C73D2D_5BF3_8382_41B8_41FF147F8338","image":{"class":"ImageResource","levels":["this.imlevel_4ABC4BA5_5BED_8683_41C4_BC9351A28CA5"]},"pitch":0.13,"data":{"label":"Texto"},"yaw":-24.13},{"id":"HotspotPanoramaOverlayArea_4A0FC8E7_5BF5_828E_41D0_11CD244E192F","mapColor":"any","class":"HotspotPanoramaOverlayArea","displayTooltipInTouchScreens":true},{"id":"HotspotPanoramaOverlayArea_4AEE10E7_5BF5_828F_41D3_AF13A1856BD6","mapColor":"any","class":"HotspotPanoramaOverlayArea","displayTooltipInTouchScreens":true},{"distance":50,"class":"HotspotPanoramaOverlayImage","hfov":7.93,"vfov":2.34,"id":"HotspotPanoramaOverlayTextImage_4B2E00C9_5BF5_8283_41CD_C4EFB8E6DDBF","image":{"class":"ImageResource","levels":["this.imlevel_4AA23BC5_5BED_8683_41CD_879CF85CED55"]},"pitch":0.74,"data":{"label":"Texto"},"yaw":-7.45},{"id":"HotspotPanoramaOverlayArea_4A8CD99A_5BF7_8281_41BA_F8059A4EDF25","mapColor":"any","class":"HotspotPanoramaOverlayArea","displayTooltipInTouchScreens":true},{"id":"HotspotPanoramaOverlayArea_49F2508A_5BF6_8281_41CA_76A8AAB51BB5","mapColor":"any","class":"HotspotPanoramaOverlayArea","displayTooltipInTouchScreens":true},{"distance":50,"class":"HotspotPanoramaOverlayImage","hfov":7.83,"vfov":2.43,"id":"HotspotPanoramaOverlayTextImage_49FAB070_5BF6_8181_41B7_E04B8912F841","image":{"class":"ImageResource","levels":["this.imlevel_4AA24BE4_5BED_8682_41D1_0F4774090A96"]},"pitch":-0.73,"data":{"label":"Texto"},"yaw":4.22},{"height":100.32,"url":trans('imlevel_4ABCCB68_5BED_8781_41D3_D62DA437A8E7.url'),"class":"ImageResourceLevel","id":"imlevel_4ABCCB68_5BED_8781_41D3_D62DA437A8E7","width":253.9},{"height":40.97,"url":trans('imlevel_4ABC3B89_5BED_8683_41C5_A9EB677D1B9D.url'),"class":"ImageResourceLevel","id":"imlevel_4ABC3B89_5BED_8683_41C5_A9EB677D1B9D","width":290.4},{"height":57.1,"url":trans('imlevel_4ABC4BA5_5BED_8683_41C4_BC9351A28CA5.url'),"class":"ImageResourceLevel","id":"imlevel_4ABC4BA5_5BED_8683_41C4_BC9351A28CA5","width":221.66},{"height":53.15,"url":trans('imlevel_4AA23BC5_5BED_8683_41CD_879CF85CED55.url'),"class":"ImageResourceLevel","id":"imlevel_4AA23BC5_5BED_8683_41CD_879CF85CED55","width":180.46},{"height":55.11,"url":trans('imlevel_4AA24BE4_5BED_8682_41D1_0F4774090A96.url'),"class":"ImageResourceLevel","id":"imlevel_4AA24BE4_5BED_8682_41D1_0F4774090A96","width":178.15}],"defaultMenu":["fullscreen","mute","rotation"],"children":["this.MainViewer"],"width":"100%"};
if (script['data'] == undefined)
    script['data'] = {};
script['data']['translateObjs'] = translateObjs, script['data']['createQuizConfig'] = function () {
    let a = {}, b = this['get']('data')['translateObjs'];
    for (const c in translateObjs) {
        if (!b['hasOwnProperty'](c))
            b[c] = translateObjs[c];
    }
    return a;
}, TDV['PlayerAPI']['defineScript'](script);
//# sourceMappingURL=script_device.js.map
})();
//Generated with v2026.1.2, Wed Dec 9 2026