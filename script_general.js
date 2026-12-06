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
var script = {"id":"rootPlayer","backgroundColor":["#FFFFFF"],"scrollBarMargin":2,"data":{"locales":{"es":"locale/es.txt"},"history":{},"displayTooltipInTouchScreens":true,"defaultLocale":"es","name":"Player428","textToSpeechConfig":{"pitch":1,"speechOnTooltip":false,"stopBackgroundAudio":false,"volume":1,"speechOnInfoWindow":false,"rate":1,"speechOnQuizQuestion":false}},"scripts":{"copyObjRecursively":TDV.Tour.Script.copyObjRecursively,"clonePanoramaCamera":TDV.Tour.Script.clonePanoramaCamera,"quizPauseTimer":TDV.Tour.Script.quizPauseTimer,"showPopupMedia":TDV.Tour.Script.showPopupMedia,"quizResumeTimer":TDV.Tour.Script.quizResumeTimer,"cloneBindings":TDV.Tour.Script.cloneBindings,"clone":TDV.Tour.Script.clone,"unregisterKey":TDV.Tour.Script.unregisterKey,"getPlayListItemByMedia":TDV.Tour.Script.getPlayListItemByMedia,"existsKey":TDV.Tour.Script.existsKey,"registerKey":TDV.Tour.Script.registerKey,"getPlayListsWithMedia":TDV.Tour.Script.getPlayListsWithMedia,"changePlayListWithSameSpot":TDV.Tour.Script.changePlayListWithSameSpot,"getPlayListItems":TDV.Tour.Script.getPlayListItems,"shareSocial":TDV.Tour.Script.shareSocial,"changeOpacityWhilePlay":TDV.Tour.Script.changeOpacityWhilePlay,"getFirstPlayListWithMedia":TDV.Tour.Script.getFirstPlayListWithMedia,"quizFinish":TDV.Tour.Script.quizFinish,"setValue":TDV.Tour.Script.setValue,"quizShowQuestion":TDV.Tour.Script.quizShowQuestion,"getPlayListWithItem":TDV.Tour.Script.getPlayListWithItem,"mixObject":TDV.Tour.Script.mixObject,"skip3DTransitionOnce":TDV.Tour.Script.skip3DTransitionOnce,"enableVR":TDV.Tour.Script.enableVR,"setStartTimeVideo":TDV.Tour.Script.setStartTimeVideo,"disableVR":TDV.Tour.Script.disableVR,"setStartTimeVideoSync":TDV.Tour.Script.setStartTimeVideoSync,"changeBackgroundWhilePlay":TDV.Tour.Script.changeBackgroundWhilePlay,"_getPlayListsWithViewer":TDV.Tour.Script._getPlayListsWithViewer,"toggleVR":TDV.Tour.Script.toggleVR,"getKey":TDV.Tour.Script.getKey,"autotriggerAtStart":TDV.Tour.Script.autotriggerAtStart,"getPixels":TDV.Tour.Script.getPixels,"quizSetItemFound":TDV.Tour.Script.quizSetItemFound,"openLink":TDV.Tour.Script.openLink,"playGlobalAudio":TDV.Tour.Script.playGlobalAudio,"setPlayListSelectedIndex":TDV.Tour.Script.setPlayListSelectedIndex,"visibleComponentsIfPlayerFlagEnabled":TDV.Tour.Script.visibleComponentsIfPlayerFlagEnabled,"setSurfaceSelectionHotspotMode":TDV.Tour.Script.setSurfaceSelectionHotspotMode,"playGlobalAudioWhilePlay":TDV.Tour.Script.playGlobalAudioWhilePlay,"getPanoramaOverlaysByTags":TDV.Tour.Script.getPanoramaOverlaysByTags,"updateVideoCues":TDV.Tour.Script.updateVideoCues,"playGlobalAudioWhilePlayActiveMedia":TDV.Tour.Script.playGlobalAudioWhilePlayActiveMedia,"showComponentsWhileMouseOver":TDV.Tour.Script.showComponentsWhileMouseOver,"updateMediaLabelFromPlayList":TDV.Tour.Script.updateMediaLabelFromPlayList,"setPanoramaCameraWithSpot":TDV.Tour.Script.setPanoramaCameraWithSpot,"playAudioList":TDV.Tour.Script.playAudioList,"getOverlaysByGroupname":TDV.Tour.Script.getOverlaysByGroupname,"getPanoramaOverlayByName":TDV.Tour.Script.getPanoramaOverlayByName,"pauseGlobalAudios":TDV.Tour.Script.pauseGlobalAudios,"getOverlaysByTags":TDV.Tour.Script.getOverlaysByTags,"updateIndexGlobalZoomImage":TDV.Tour.Script.updateIndexGlobalZoomImage,"fixTogglePlayPauseButton":TDV.Tour.Script.fixTogglePlayPauseButton,"textToSpeech":TDV.Tour.Script.textToSpeech,"setOverlaysVisibility":TDV.Tour.Script.setOverlaysVisibility,"setPanoramaCameraWithCurrentSpot":TDV.Tour.Script.setPanoramaCameraWithCurrentSpot,"unloadViewer":TDV.Tour.Script.unloadViewer,"getOverlays":TDV.Tour.Script.getOverlays,"setOverlaysVisibilityByTags":TDV.Tour.Script.setOverlaysVisibilityByTags,"triggerOverlay":TDV.Tour.Script.triggerOverlay,"_getObjectsByTags":TDV.Tour.Script._getObjectsByTags,"updateDeepLink":TDV.Tour.Script.updateDeepLink,"pauseGlobalAudio":TDV.Tour.Script.pauseGlobalAudio,"init":TDV.Tour.Script.init,"pauseGlobalAudiosWhilePlayItem":TDV.Tour.Script.pauseGlobalAudiosWhilePlayItem,"setObjectsVisibilityByTags":TDV.Tour.Script.setObjectsVisibilityByTags,"setOverlayBehaviour":TDV.Tour.Script.setOverlayBehaviour,"isComponentVisible":TDV.Tour.Script.isComponentVisible,"getMediaHeight":TDV.Tour.Script.getMediaHeight,"toggleTextToSpeechComponent":TDV.Tour.Script.toggleTextToSpeechComponent,"openEmbeddedPDF":TDV.Tour.Script.openEmbeddedPDF,"getMediaWidth":TDV.Tour.Script.getMediaWidth,"pauseCurrentPlayers":TDV.Tour.Script.pauseCurrentPlayers,"setObjectsVisibilityByID":TDV.Tour.Script.setObjectsVisibilityByID,"setModel3DCameraSequence":TDV.Tour.Script.setModel3DCameraSequence,"setObjectsVisibility":TDV.Tour.Script.setObjectsVisibility,"syncPlaylists":TDV.Tour.Script.syncPlaylists,"textToSpeechComponent":TDV.Tour.Script.textToSpeechComponent,"getModel3DInnerObject":TDV.Tour.Script.getModel3DInnerObject,"loadFromCurrentMediaPlayList":TDV.Tour.Script.loadFromCurrentMediaPlayList,"setModel3DCameraWithCurrentSpot":TDV.Tour.Script.setModel3DCameraWithCurrentSpot,"_initTTSTooltips":TDV.Tour.Script._initTTSTooltips,"getComponentsByTags":TDV.Tour.Script.getComponentsByTags,"stopAndGoCamera":TDV.Tour.Script.stopAndGoCamera,"getMediaFromPlayer":TDV.Tour.Script.getMediaFromPlayer,"_initItemWithComps":TDV.Tour.Script._initItemWithComps,"getMediaByTags":TDV.Tour.Script.getMediaByTags,"takeScreenshot":TDV.Tour.Script.takeScreenshot,"quizShowScore":TDV.Tour.Script.quizShowScore,"keepCompVisible":TDV.Tour.Script.keepCompVisible,"getMediaByName":TDV.Tour.Script.getMediaByName,"setMeasurementUnits":TDV.Tour.Script.setMeasurementUnits,"setModel3DCameraSpot":TDV.Tour.Script.setModel3DCameraSpot,"isPanorama":TDV.Tour.Script.isPanorama,"setMainMediaByName":TDV.Tour.Script.setMainMediaByName,"toggleMeasurementsVisibility":TDV.Tour.Script.toggleMeasurementsVisibility,"setMediaBehaviour":TDV.Tour.Script.setMediaBehaviour,"isCardboardViewMode":TDV.Tour.Script.isCardboardViewMode,"getGlobalAudio":TDV.Tour.Script.getGlobalAudio,"setMeasurementsVisibility":TDV.Tour.Script.setMeasurementsVisibility,"cleanAllMeasurements":TDV.Tour.Script.cleanAllMeasurements,"getCurrentPlayers":TDV.Tour.Script.getCurrentPlayers,"cleanSelectedMeasurements":TDV.Tour.Script.cleanSelectedMeasurements,"setMainMediaByIndex":TDV.Tour.Script.setMainMediaByIndex,"_initTwinsViewer":TDV.Tour.Script._initTwinsViewer,"getCurrentPlayerWithMedia":TDV.Tour.Script.getCurrentPlayerWithMedia,"stopMeasurement":TDV.Tour.Script.stopMeasurement,"getAudioByTags":TDV.Tour.Script.getAudioByTags,"toggleMeasurement":TDV.Tour.Script.toggleMeasurement,"setEndToItemIndex":TDV.Tour.Script.setEndToItemIndex,"startMeasurement":TDV.Tour.Script.startMeasurement,"getActivePlayersWithViewer":TDV.Tour.Script.getActivePlayersWithViewer,"assignObjRecursively":TDV.Tour.Script.assignObjRecursively,"getActivePlayerWithViewer":TDV.Tour.Script.getActivePlayerWithViewer,"createTween":TDV.Tour.Script.createTween,"initQuiz":TDV.Tour.Script.initQuiz,"setDirectionalPanoramaAudio":TDV.Tour.Script.setDirectionalPanoramaAudio,"_initSplitViewer":TDV.Tour.Script._initSplitViewer,"initOverlayGroupRotationOnClick":TDV.Tour.Script.initOverlayGroupRotationOnClick,"setComponentsVisibilityByTags":TDV.Tour.Script.setComponentsVisibilityByTags,"startPanoramaWithCamera":TDV.Tour.Script.startPanoramaWithCamera,"getActiveMediaWithViewer":TDV.Tour.Script.getActiveMediaWithViewer,"startModel3DWithCameraSpot":TDV.Tour.Script.startModel3DWithCameraSpot,"executeFunctionWhenChange":TDV.Tour.Script.executeFunctionWhenChange,"startPanoramaWithModel":TDV.Tour.Script.startPanoramaWithModel,"showWindowBase":TDV.Tour.Script.showWindowBase,"setCameraSameSpotAsMedia":TDV.Tour.Script.setCameraSameSpotAsMedia,"setComponentVisibility":TDV.Tour.Script.setComponentVisibility,"showWindow":TDV.Tour.Script.showWindow,"initAnalytics":TDV.Tour.Script.initAnalytics,"executeJS":TDV.Tour.Script.executeJS,"showPopupPanoramaVideoOverlay":TDV.Tour.Script.showPopupPanoramaVideoOverlay,"executeAudioActionByTags":TDV.Tour.Script.executeAudioActionByTags,"sendAnalyticsData":TDV.Tour.Script.sendAnalyticsData,"showPopupPanoramaOverlay":TDV.Tour.Script.showPopupPanoramaOverlay,"stopGlobalAudio":TDV.Tour.Script.stopGlobalAudio,"stopTextToSpeech":TDV.Tour.Script.stopTextToSpeech,"getComponentByName":TDV.Tour.Script.getComponentByName,"stopGlobalAudios":TDV.Tour.Script.stopGlobalAudios,"restartTourWithoutInteraction":TDV.Tour.Script.restartTourWithoutInteraction,"executeAudioAction":TDV.Tour.Script.executeAudioAction,"historyGoBack":TDV.Tour.Script.historyGoBack,"downloadFile":TDV.Tour.Script.downloadFile,"historyGoForward":TDV.Tour.Script.historyGoForward,"translate":TDV.Tour.Script.translate,"getMainViewer":TDV.Tour.Script.getMainViewer,"createTweenModel3D":TDV.Tour.Script.createTweenModel3D,"htmlToPlainText":TDV.Tour.Script.htmlToPlainText,"setMapLocation":TDV.Tour.Script.setMapLocation,"resumeGlobalAudios":TDV.Tour.Script.resumeGlobalAudios,"getRootOverlay":TDV.Tour.Script.getRootOverlay,"resumePlayers":TDV.Tour.Script.resumePlayers,"quizShowTimeout":TDV.Tour.Script.quizShowTimeout,"quizStart":TDV.Tour.Script.quizStart,"getQuizTotalObjectiveProperty":TDV.Tour.Script.getQuizTotalObjectiveProperty,"setLocale":TDV.Tour.Script.setLocale,"showPopupImage":TDV.Tour.Script.showPopupImage,"getPlayListItemIndexByMedia":TDV.Tour.Script.getPlayListItemIndexByMedia,"getStateTextToSpeech":TDV.Tour.Script.getStateTextToSpeech,"copyToClipboard":TDV.Tour.Script.copyToClipboard},"start":"this.init()","backgroundColorRatios":[0],"class":"Player","gap":10,"propagateClick":false,"minWidth":0,"minHeight":0,"xrPanelsEnabled":true,"scrollBarColor":"#000000","height":"100%","layout":"absolute","hash": "d133c13c18f6961f61fe4f227a938008f12103015c3ef11195d52d9cd3b6f3b6", "definitions": [{"id":"mainPlayList","items":[{"camera":"this.panorama_40D3CD91_4C47_7599_41C2_2785AE1E157D_camera","media":"this.panorama_40D3CD91_4C47_7599_41C2_2785AE1E157D","class":"PanoramaPlayListItem","end":"this.trigger('tourEnded')","player":"this.MainViewerPanoramaPlayer"}],"class":"PlayList"},{"thumbnailUrl":"media/panorama_40D3CD91_4C47_7599_41C2_2785AE1E157D_t.webp","class":"Panorama","hfovMin":"150%","hfov":360,"vfov":180,"overlays":["this.overlay_421872B8_4C4D_4F96_41CD_4748FF7B319F","this.overlay_43530A95_4C5D_7F99_41C4_401799443B1A","this.overlay_42C4AF81_4C47_5679_4192_4E00A4DC67AB","this.overlay_4394D441_4C42_CAF9_41B1_CBDEACEB2DC8"],"id":"panorama_40D3CD91_4C47_7599_41C2_2785AE1E157D","data":{"label":"IMG_5375.JPG"},"frames":[{"thumbnailUrl":"media/panorama_40D3CD91_4C47_7599_41C2_2785AE1E157D_t.webp","class":"CubicPanoramaFrame","cube":{"class":"ImageResource","levels":[{"rowCount":3,"height":1536,"url":"media/panorama_40D3CD91_4C47_7599_41C2_2785AE1E157D_0/{face}/0/{row}_{column}.webp","colCount":18,"tags":"ondemand","class":"TiledImageResourceLevel","width":9216},{"rowCount":2,"height":1024,"url":"media/panorama_40D3CD91_4C47_7599_41C2_2785AE1E157D_0/{face}/1/{row}_{column}.webp","colCount":12,"tags":"ondemand","class":"TiledImageResourceLevel","width":6144},{"rowCount":1,"height":512,"url":"media/panorama_40D3CD91_4C47_7599_41C2_2785AE1E157D_0/{face}/2/{row}_{column}.webp","colCount":6,"tags":["ondemand","preload"],"class":"TiledImageResourceLevel","width":3072}]}}],"hfovMax":130,"label":trans('panorama_40D3CD91_4C47_7599_41C2_2785AE1E157D.label')},{"id":"MainViewerPanoramaPlayer","viewerArea":"this.MainViewer","class":"PanoramaPlayer","displayPlaybackBar":true,"arrowKeysAction":"translate","keepModel3DLoadedWithoutLocation":true,"mouseControlMode":"drag_rotation","touchControlMode":"drag_rotation","aaEnabled":true},{"width":"100%","subtitlesTextShadowVerticalLength":1,"toolTipFontColor":"#606060","toolTipBackgroundColor":"#F6F6F6","playbackBarProgressBackgroundColorRatios":[0],"playbackBarBorderColor":"#FFFFFF","playbackBarBorderRadius":0,"subtitlesGap":0,"subtitlesBackgroundColor":"#000000","playbackBarProgressBorderColor":"#000000","vrPointerSelectionTime":2000,"playbackBarHeadBorderRadius":0,"playbackBarHeadBorderColor":"#000000","data":{"name":"Main Viewer"},"playbackBarBorderSize":0,"surfaceReticleColor":"#FFFFFF","progressBackgroundColorRatios":[0],"playbackBarHeadShadowHorizontalLength":0,"subtitlesTextShadowOpacity":1,"progressRight":"33%","subtitlesTop":0,"progressBarBackgroundColorDirection":"horizontal","progressOpacity":0.7,"playbackBarBackgroundOpacity":1,"subtitlesTextShadowColor":"#000000","playbackBarHeadShadowBlurRadius":3,"subtitlesFontColor":"#FFFFFF","toolTipPaddingLeft":6,"playbackBarLeft":0,"vrPointerColor":"#FFFFFF","progressBarBackgroundColorRatios":[0],"toolTipPaddingBottom":4,"vrPointerSelectionColor":"#FF6600","progressBarBorderColor":"#000000","subtitlesFontSize":"3vmin","playbackBarHeadHeight":15,"playbackBarHeadBackgroundColorRatios":[0,1],"playbackBarHeadShadowColor":"#000000","playbackBarHeadBorderSize":0,"surfaceReticleSelectionColor":"#FFFFFF","progressBorderColor":"#000000","toolTipPaddingRight":6,"subtitlesBackgroundOpacity":0.2,"progressBarBackgroundColor":["#3399FF"],"id":"MainViewer","playbackBarHeadShadow":true,"subtitlesBorderColor":"#FFFFFF","progressBackgroundColor":["#000000"],"vrThumbstickRotationStep":20,"playbackBarHeadBackgroundColor":["#111111","#666666"],"progressBottom":10,"playbackBarBottom":5,"playbackBarHeadShadowVerticalLength":0,"toolTipPaddingTop":4,"progressBorderSize":0,"progressBarBorderSize":0,"class":"ViewerArea","progressBarBorderRadius":2,"firstTransitionDuration":0,"propagateClick":false,"playbackBarHeight":10,"toolTipShadowColor":"#333138","progressHeight":2,"minHeight":50,"playbackBarProgressBorderSize":0,"minWidth":100,"playbackBarBackgroundColor":["#FFFFFF"],"subtitlesBottom":50,"playbackBarHeadWidth":6,"toolTipFontFamily":"Arial","progressBorderRadius":2,"toolTipBorderColor":"#767676","playbackBarProgressBackgroundColor":["#3399FF"],"playbackBarBackgroundColorDirection":"vertical","playbackBarProgressBorderRadius":0,"toolTipFontSize":"1.11vmin","toolTipTextShadowColor":"#000000","height":"100%","progressLeft":"33%","subtitlesTextShadowHorizontalLength":1,"playbackBarRight":0,"playbackBarHeadShadowOpacity":0.7,"subtitlesFontFamily":"Arial"},{"initialSequence":"this.sequence_46FD35DA_4C47_558B_41C1_5F9E9D32A909","class":"PanoramaCamera","id":"panorama_40D3CD91_4C47_7599_41C2_2785AE1E157D_camera","initialPosition":{"pitch":0,"class":"PanoramaCameraPosition","yaw":0},"enterPointingToHorizon":true},{"areas":["this.HotspotPanoramaOverlayArea_42CA02E3_4C4D_4FBA_41D0_E388F143DBDE"],"class":"HotspotPanoramaOverlay","items":[{"pitch":-46,"distance":50,"class":"HotspotPanoramaOverlayImage","data":{"label":"Pol\u00edgono"},"hfov":44.02,"yaw":19.25,"vfov":30.98,"image":{"class":"ImageResource","levels":[{"height":361,"url":"media/panorama_40D3CD91_4C47_7599_41C2_2785AE1E157D_HS_r41xylma.webp","class":"ImageResourceLevel","width":527}]}}],"maps":[],"data":{"label":"Polígono"},"enabledInVR":true,"useHandCursor":true,"id":"overlay_421872B8_4C4D_4F96_41CD_4748FF7B319F"},{"areas":["this.HotspotPanoramaOverlayArea_431CAAEA_4C5D_7F8B_41BB_51F3BE1EBC68"],"class":"HotspotPanoramaOverlay","items":["this.HotspotPanoramaOverlayTextImage_42AD5A92_4C5D_7F9B_41CE_A5DD144D9B67"],"maps":[],"data":{"label":"PROYECTO VENTURA"},"enabledInVR":true,"useHandCursor":true,"id":"overlay_43530A95_4C5D_7F99_41C4_401799443B1A"},{"areas":["this.HotspotPanoramaOverlayArea_42BC4FA9_4C47_5589_41CF_077FFCC91D33"],"class":"HotspotPanoramaOverlay","items":[{"pitch":-11.69,"distance":100,"class":"HotspotPanoramaOverlayImage","scaleMode":"fit_inside","yaw":63.85,"hfov":4.77,"vfov":1.36,"image":"this.AnimatedImageResource_5EAAE537_4C46_CA9A_41B5_DED8BC286BD6","data":{"label":"Circle Point 03b"}}],"maps":[],"data":{"label":"Circle Point 03b"},"enabledInVR":true,"useHandCursor":true,"id":"overlay_42C4AF81_4C47_5679_4192_4E00A4DC67AB"},{"areas":["this.HotspotPanoramaOverlayArea_42FC24A4_4C42_CBBF_41A1_FD424A621011"],"class":"HotspotPanoramaOverlay","items":[{"pitch":-9.18,"distance":50,"class":"HotspotPanoramaOverlayImage","scaleMode":"fit_inside","yaw":63.85,"hfov":6.06,"vfov":6.06,"image":"this.res_5C586C31_4C43_FA96_41B4_F5DFD0032877","data":{"label":"location_pin_gradient_set"}}],"maps":[],"data":{"label":"location_pin_gradient_set"},"enabledInVR":true,"useHandCursor":true,"id":"overlay_4394D441_4C42_CAF9_41B1_CBDEACEB2DC8"},{"class":"PanoramaCameraSequence","id":"sequence_46FD35DA_4C47_558B_41C1_5F9E9D32A909","movements":[{"yawSpeed":7.96,"easing":"cubic_in","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"easing":"cubic_out","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}]},{"id":"HotspotPanoramaOverlayArea_42CA02E3_4C4D_4FBA_41D0_E388F143DBDE","mapColor":"image","class":"HotspotPanoramaOverlayArea","displayTooltipInTouchScreens":true},{"id":"HotspotPanoramaOverlayArea_431CAAEA_4C5D_7F8B_41BB_51F3BE1EBC68","mapColor":"any","class":"HotspotPanoramaOverlayArea","displayTooltipInTouchScreens":true},{"distance":50,"class":"HotspotPanoramaOverlayImage","hfov":31.3,"vfov":9.49,"id":"HotspotPanoramaOverlayTextImage_42AD5A92_4C5D_7F9B_41CE_A5DD144D9B67","image":{"class":"ImageResource","levels":["this.imlevel_42BF8D62_4C43_FABB_41C7_87410B3ECDEF"]},"pitch":-33.53,"data":{"label":"PROYECTO VENTURA"},"yaw":11.72},{"id":"HotspotPanoramaOverlayArea_42BC4FA9_4C47_5589_41CF_077FFCC91D33","mapColor":"any","class":"HotspotPanoramaOverlayArea","displayTooltipInTouchScreens":true},{"id":"AnimatedImageResource_5EAAE537_4C46_CA9A_41B5_DED8BC286BD6","rowCount":6,"frameDuration":41,"class":"AnimatedImageResource","colCount":4,"finalFrame":"first","levels":[{"height":132,"url":"media/res_5C587C31_4C43_FA96_41D2_F870870DB3A7_0.webp","class":"ImageResourceLevel","width":192}],"frameCount":24},{"id":"HotspotPanoramaOverlayArea_42FC24A4_4C42_CBBF_41A1_FD424A621011","mapColor":"any","class":"HotspotPanoramaOverlayArea","displayTooltipInTouchScreens":true},{"id":"res_5C586C31_4C43_FA96_41B4_F5DFD0032877","class":"ImageResource","levels":[{"height":97,"url":"media/res_5C586C31_4C43_FA96_41B4_F5DFD0032877_0.webp","class":"ImageResourceLevel","width":97}]},{"height":210.97,"url":trans('imlevel_42BF8D62_4C43_FABB_41C7_87410B3ECDEF.url'),"class":"ImageResourceLevel","id":"imlevel_42BF8D62_4C43_FABB_41C7_87410B3ECDEF","width":712.2}],"defaultMenu":["fullscreen","mute","rotation"],"children":["this.MainViewer"],"width":"100%"};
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
//Generated with v2026.1.2, Sun Dec 6 2026