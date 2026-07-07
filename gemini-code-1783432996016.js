/* script.js */
document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Structural DOM Node Mappings
    const pagePassword = document.getElementById('page-password');
    const pageCountdown = document.getElementById('page-countdown');
    const pageMain = document.getElementById('page-main');
    const pageJourney = document.getElementById('page-journey');
    const pageWish = document.getElementById('page-wish');
    const appPinInput = document.getElementById('app-pin-input');
    const appUnlockBtn = document.getElementById('app-unlock-btn');
    const pinErrorHint = document.getElementById('pin-error-hint');
    const interpolationNumber = document.getElementById('interpolation-number');
    const interpolationDate = document.getElementById('interpolation-date');
    const wishVideoViewport = document.getElementById('wish-video-viewport');
    const wishLetterViewport = document.getElementById('wish-letter-viewport');
    
    // Core Background System & Frame Engine Objects
    let globalBgPlayer;
    let wishIframePlayer;
    let isGlobalAudioValid = false;
    const TARGET_PIN_KEY = "1707";

    // ==================================================
    // ENGINE TRANSITION ROUTER IMPLEMENTATION
    // ==================================================
    function transitViewportRoute(currentRouteNode, nextRouteNode, executionCallback) {
        currentRouteNode.classList.remove('active');
        setTimeout(() => {
            currentRouteNode.classList.add('hidden');
            nextRouteNode.classList.remove('hidden');
            // Complete browser DOM hardware flow calculation cycle
            nextRouteNode.offsetHeight; 
            nextRouteNode.classList.add('active');
            if (executionCallback) executionCallback();
        }, 900); // Fully matched execution constraint of style.css parameters
    }

    // ==================================================
    // ACCESS ARCHITECTURE LOGIC SYSTEM
    // ==================================================
    function executeAccessVerification() {
        if (appPinInput.value === TARGET_PIN_KEY) {
            pinErrorHint.classList.add('hidden');
            transitViewportRoute(pagePassword, pageCountdown, beginInterpolationCounter);
        } else {
            pinErrorHint.classList.remove('hidden');
            appPinInput.value = '';
            appPinInput.focus();
        }
    }

    appUnlockBtn.addEventListener('click', executeAccessVerification);
    appPinInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') executeAccessVerification();
    });

    // ==================================================
    // PERFORMANCE MATH COUNTER LOGIC CHANNELS
    // ==================================================
    function beginInterpolationCounter() {
        let executionIndex = 0;
        const terminalValue = 27;
        const timelineWindowMs = 2200;
        const deltaCalculatedStep = Math.floor(timelineWindowMs / terminalValue);

        const internalIntervalLoop = setInterval(() => {
            executionIndex++;
            interpolationNumber.textContent = executionIndex;

            if (executionIndex >= terminalValue) {
                clearInterval(internalIntervalLoop);
                
                setTimeout(() => {
                    interpolationNumber.classList.add('hidden');
                    setTimeout(() => {
                        interpolationDate.classList.remove('hidden');
                        
                        setTimeout(() => {
                            transitViewportRoute(pageCountdown, pageMain, () => {
                                resumeMainAudioEngine();
                            });
                        }, 2000);
                    }, 500);
                }, 600);
            }
        }, deltaCalculatedStep);
    }

    // ==================================================
    // YOUTUBE MULTI-PLAYER INTEGRATION PLATFORM
    // ==================================================
    window.onYouTubeIframeAPIReady = function() {
        // Main Loop System Configuration Ruleset
        /* ====================================== 
           REPLACE BACKGROUND MUSIC HERE
           Track defined explicitly by setup requirements 
           ====================================== */
        globalBgPlayer = new YT.Player('global-bg-player', {
            height: '0',
            width: '0',
            videoId: 'kZFZEgOrGw0', 
            playerVars: {
                'start': 13, // Configuration constraint starting boundary
                'controls': 0,
                'disablekb': 1,
                'rel': 0,
                'modestbranding': 1
            },
            events: {
                'onReady': (event) => {
                    isGlobalAudioValid = true;
                    event.target.setVolume(10); // Native volume parameter set around ~10%
                },
                'onStateChange': (event) => {
                    // Forever looping execution loop configuration block
                    if (event.data === YT.PlayerState.ENDED) {
                        globalBgPlayer.seekTo(13);
                        globalBgPlayer.playVideo();
                    }
                }
            }
        });

        // Frame Tracker Object instance processing Page 5 completion states
        wishIframePlayer = new YT.Player('wish-iframe-player', {
            events: {
                'onStateChange': parseWishPlaybackStateTransitions
            }
        });
    };

    function parseWishPlaybackStateTransitions(event) {
        // Evaluate completion tracking status index parameters
        if (event.data === YT.PlayerState.ENDED) {
            wishVideoViewport.classList.add('hidden');
            setTimeout(() => {
                wishVideoViewport.style.display = 'none';
                wishLetterViewport.classList.remove('hidden');
                wishLetterViewport.offsetHeight;
                wishLetterViewport.style.opacity = '1';
            }, 600);
        }
    }

    function resumeMainAudioEngine() {
        if (isGlobalAudioValid && globalBgPlayer) {
            globalBgPlayer.playVideo();
        }
    }

    function pauseMainAudioEngine() {
        if (isGlobalAudioValid && globalBgPlayer) {
            globalBgPlayer.pauseVideo();
        }
    }

    // ==================================================
    // CORE APP NAVIGATION LINK RUNTIME STRATEGY
    // ==================================================
    document.querySelectorAll('.menu-nav-btn').forEach(buttonNode => {
        buttonNode.addEventListener('click', (e) => {
            const plannedRouteId = e.target.getAttribute('data-route');
            const targetRouteNode = document.getElementById(plannedRouteId);
            
            pauseMainAudioEngine();
            transitViewportRoute(pageMain, targetRouteNode);
        });
    });

    document.querySelectorAll('.view-back-btn').forEach(buttonNode => {
        buttonNode.addEventListener('click', (e) => {
            const operationalOriginNode = e.target.closest('.page');
            const structuralFallbackNode = document.getElementById(buttonNode.getAttribute('data-fallback'));
            
            // Explicit programmatic interception loop inside sub-view frame targets
            const viewportFrames = operationalOriginNode.querySelectorAll('iframe');
            viewportFrames.forEach(frameElement => {
                frameElement.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
            });

            transitViewportRoute(operationalOriginNode, structuralFallbackNode, () => {
                resumeMainAudioEngine(); // Verify background pipeline playback remains persistent
            });
        });
    });

    // ==================================================
    // COMMUNICATIONS BRIDGE ENGINE (WHATSAPP DEEP LINK)
    // ==================================================
    const whatsappTriggerNode = document.getElementById('whatsapp-trigger-node');
    if (whatsappTriggerNode) {
        whatsappTriggerNode.addEventListener('click', () => {
            // ======================================
            // PASTE YOUR WHATSAPP NUMBER HERE
            // Strict Dialing Code Matrix Setup without symbol injections
            // Example: "6281234567890"
            // ======================================
            const activePhoneDatasetKey = "6281234567890"; 
            const precompiledTextPayload = encodeURIComponent("Makasih banyak ya sayanggg buat websitenya! Aku suka banget videonya terharu parahhh... Happy Birthday too 🤍❤️");
            
            if (activePhoneDatasetKey === "6281234567890" || !activePhoneDatasetKey) {
                alert("Please open script.js and configure your personalized WhatsApp activePhoneDatasetKey destination parameter.");
            } else {
                window.open(`https://wa.me/${activePhoneDatasetKey}?text=${precompiledTextPayload}`, '_blank');
            }
        });
    }
});