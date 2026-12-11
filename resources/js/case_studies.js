/*
gridToCase, caseToCase both have .5 sec delay added to account for slowness of s3 vs cloudfront
update on production .
*/
$(function(){
	console.log('start case studies');

	var state = 'carousel';

	var carouselSwiper;
	var currentSlide = 0;

	var bottomCaseHolster = $('#case_study_holster1');
	var topCaseHolster = $('#case_study_holster2');

	var lastTransition;
	var lastCaseTransitionObj = {};

	var startUp = true;

	var ogObj = {};

	var path = '';

	var currentVimeoPlayer = null;

	if(mobile){
		mobileInit();
	}else if(tablet){
		mobileInit();
		tabletInit();
	}else{
		desktopInit();
	}


	// LISTENERS ------------------------------------------------------------ //
	// LISTENERS ------------------------------------------------------------ //
	// LISTENERS ------------------------------------------------------------ //

	$('#logo, #logo_hitarea_desktop').click(function(){
		console.log('action from case studies script');
		switch(state){
			case 'grid':
				// gridToCarousel();
				// setState(caseURL(''), "gridToCarousel");

			break;
			case 'case':
				caseToGrid();
				setState(caseURL('/#grid'), 'caseToGrid', lastCaseTransitionObj);
				// $('#toggle_grid').addClass('solid');

			break;
			case 'carousel':
				carouselToGrid();
				setState(caseURL('/#grid'), "carouselToGrid");
			break;
		}
	});

	$('#projects_link').click(function(){
		$('nav, #nav_toggle').removeClass('open');
		setTimeout(function(){
			switch(state){
				case 'grid':
				break;
				case 'case':
					caseToGrid();
			 		setState(caseURL('/#grid'), 'caseToGrid', lastCaseTransitionObj);
				break;
				case 'carousel':
					carouselToGrid();
			 		setState(caseURL('/#grid'), "carouselToGrid");
				break;
			}
		}, 250);
	});

	 $('#grid .case').click(function(){
	 	if(!mobile && !tablet){
	 		gridToCase($(this).index(), $(this).data('caseurl'), 'gridToCase');
	 		setState(caseURL($(this).data('caseurl')), 'gridToCase');

	 	}else{
	 		// get case url for mobile
	 		window.location = $(this).data('caseurl');
	 	}
	 });

	 $('#grid .case').mouseover(function(){
	 	if(!mobile && !tablet){
	 		if($(this).find('video').length){
	 			$(this).find('video')[0].play();
	 		}
	 	}
	 });

	 $('#grid .case').mouseout(function(){
	 	if(!mobile && !tablet){
	 		if($(this).find('video').length){
	 			$(this).find('video')[0].pause();
	 		}
	 	}
	 });

	 $('.swiper-slide').click(function(){
	 		carouselToCase(carouselSwiper.realIndex, $(this), 'carouselToCase');
	 		setState(caseURL($(this).data('caseurl')), 'carouselToCase');
	 });

	 $('.swiper-button-next, .swiper-button-prev').click(function(){
	 	setState('','slideTo', {'index':currentSlide});
	 });

	 $('#toggle_grid').click(function(){
	 	if(state=='grid'){
	 		gridToCarousel();
	 		setState(caseURL('/'), "gridToCarousel");
	 	}else{
	 		carouselToGrid();
	 		setState(caseURL('/#grid'), "carouselToGrid");
	 	}
	 });

	 // $('#toggle_grid').mouseover(function(){
	 // 	toggleGridButtonState('in');
	 // }).mouseout(function(){
	 // 	toggleGridButtonState('out');
	 // });

	 // function toggleGridButtonState(inOrOut){
	 // 	if(inOrOut == "in"){
	 // 		if(state=='grid'){
		//  		$('#toggle_grid').addClass('solid');
		//  	}else{
		//  		$('#toggle_grid').removeClass('solid');
		//  	}
	 // 	}else{
	 // 		if(state=='grid'){
		//  		$('#toggle_grid').removeClass('solid');
		//  	}else{
		//  		$('#toggle_grid').addClass('solid');
		//  	}
	 // 	}
	 // }

	 window.addEventListener("popstate", function(e) {

		// URL location
		var location = document.location;

		// state
		var state = e.state;

		console.log('last transition was ' + state.lastTransition);

		switch(state.lastTransition){
			case 'gridToCarousel':
				carouselToGrid();
			break;
			case 'carouselToGrid':
				gridToCarousel();
			break;
			case 'slideTo':
				carouselSwiper.slideTo(state.index);
			break;
			case 'gridToCase':
				caseToGrid();
			break;
			case 'carouselToCase':
				caseToCarousel();
			break;
			case 'caseToGrid':
				gridToCase(state.index, state.url, 'gridToCase');
			break;
			case 'caseToCarousel':
				carouselToCase(state.index, state.url, 'carouselToCase');
			break;
			case 'caseToCase':
				caseToCaseFade(state.index, state.url);
			break;
		}

	});






	// STARTUP FUNCTCIONS ------------------------------------------------------------ //
	// STARTUP FUNCTCIONS ------------------------------------------------------------ //
	// STARTUP FUNCTCIONS ------------------------------------------------------------ //
	 function mobileInit(){
		if (navigator.userAgent.match(/android/i)){
			// fix for vimeo not opening in fullscreen on android via programmatic play()
			// android class disables play_prompt pointer-Events so user is in essence clicking the vimeo video
			$('body').addClass('android');
		}
	 	switch(page){
	 		case 'case_studies':
	 			state="grid";
	 			writeSrc(false);
	 			$('#carousel').remove();
	 			checkForImagesLoaded(function(){});
	 		break;
	 		case 'case':
	 			state="case";
	 			$('#carousel, #grid').remove();
	 			checkForCaseImagesLoaded('noTransition');
	 			checkForImagesLoaded(function(){
	 				caseTextTransition();
	 			});
	 		break;
	 	}

	 }

	 // tablet additional init items
	function tabletInit(){
	 	$('#grid .case_content').addClass('tablet');
	 	// $('.swiper-button-next, .swiper-button-prev').addClass('tablet');
	 	$('#toggle_grid').addClass('hidden');
	 	$('.case_holster, #vertical_pagination').addClass('tablet');
	 }

	 // desktop init / check for hash to show grid
	 function desktopInit(){

		console.log('desktop init');
		writeSrc(true);
		initCarousel(true);

		carouselSwiper.autoplay.stop();

		objectFitFixIE();

		switch(page){
			case 'case_studies':

			state="grid";
			$('#toggle_grid').addClass('solid');
			$('#carousel').css({'opacity':0});

			checkForImagesLoaded(function(){
				$('#carousel').hide().css({'opacity':1});
			});

				console.log(window.location.hash);
				if(window.location.hash == "#grid") {
				  // 	state="grid";
					// 	$('#toggle_grid').addClass('solid');
				  // 	$('#carousel').css({'opacity':0});
					//
					// checkForImagesLoaded(function(){
					// 	$('#carousel').hide().css({'opacity':1});
					// });

				} else {
					window.location.hash = "#grid"

					// state="carousel";
					//
					// $('#grid').hide()
					//
					// checkForImagesLoaded(function(){
					// 	if($('#carousel_inner .swiper-slide').eq(currentSlide).find('video').length){
					// 		$('#carousel_inner .swiper-slide').eq(currentSlide).find('video').get(0).play();
					// 	}
					//
					// 	carouselSwiper.autoplay.start();
					// 	showCarouselPrompt();
					// });
				}

			break;
			case 'case':

				setCaseObj(caseIndex, casePath, 'carouselToCase');

				$('#toggle_grid').addClass('hidden');
				$('#carousel').css({'opacity':0});
				$('#grid').hide();

				state="case";

				setTimeout(function(){
					checkForCaseImagesLoaded('noTransition');
					checkForImagesLoaded(function(){
						$('#carousel').hide().css({'opacity':1});
						caseTextTransition();
					});
				}, 500);

			break;
		}

	}


	function writeSrc(includeCarousel){
		console.log('write src');
		$('.case').each(function(){
			$(this).css({'background-image':'url('+$(this).data('bgimage')+')'});
			$('.bg_video img, .bg_video video').each(function(){
				$(this).attr('src', $(this).data('src'));
				$(this).attr('poster', $(this).data('poster'));
			});
		});

		if(includeCarousel){
			$('.swiper-slide img, .swiper-slide video').each(function(){
				$(this).attr('src', $(this).data('src'));
				$(this).attr('poster', $(this).data('poster'));
			});
		}
	}





	// HISTORY FUNCTIONS ------------------------------------------------------------ //
	// HISTORY FUNCTIONS ------------------------------------------------------------ //
	// HISTORY FUNCTIONS ------------------------------------------------------------ //

	function setState(url, transition, vars){
		// url to write to address bar
		// transition type - see window event listener for 'popstate'
		// vars - contains lastCaseTransitionObj for case study transitions
		var baseVars = {};

		if(vars != undefined){
			baseVars = vars;
		}

		baseVars.lastTransition = transition;

		console.log(baseVars);

		history.replaceState(baseVars, "NA", window.location.href);
		history.pushState(baseVars, "NA", url);

		// ga('set', 'page', path);
		// ga('send', 'pageview');

	}

	function caseURL(url){
		path = url;
		console.log('hello ' + baseURL + " " + url);
		var updatedURL = baseURL + url;

		return updatedURL;
	}

	function clearOGTags(){
		console.log('clear OG tags');

		ogObj.url = window.location.href;
		ogObj.title = "TBWA\\Chiat\\Day NY";
		ogObj.description = "We’re the New York office of TBWA\Chiat\Day. We’re known as the Disruption® Company. And we help brands find strategic and creative white space through the power of Disruption.";
		ogObj.image = "https://assets.tbwachiatdayny.com/misc/BlackSkull_YellowBG.jpg";

		$('meta[property=og\\:url]').attr('content', ogObj.url);
		$('meta[property=og\\:title]').attr('content', ogObj.title);
		$('meta[property=og\\:description]').attr('content', ogObj.description);
		$('meta[property=og\\:image]').attr('content', ogObj.image);
	}

	function updateOGTags(){
		console.log('update OG tags');

		ogObj.url = window.location.href;
		ogObj.title = "TBWA\\Chiat\\Day NY - " + $('#case_masthead_inner h1').html() + " - " + $('#case_masthead_inner h2').html();
		ogObj.description = $('#case_masthead_inner p').html();
		ogObj.image = $('#case_masthead').data('bg');

		$('meta[property=og\\:url]').attr('content', ogObj.url);
		$('meta[property=og\\:title]').attr('content', ogObj.title);
		$('meta[property=og\\:description]').attr('content', ogObj.description);
		$('meta[property=og\\:image]').attr('content', ogObj.image);
	}







	// CAROUSEL SPECIFIC FUNCTIONS ------------------------------------------------------------ //
	// CAROUSEL SPECIFIC FUNCTIONS ------------------------------------------------------------ //
	// CAROUSEL SPECIFIC FUNCTIONS ------------------------------------------------------------ //
	function initCarousel(){
		carouselSwiper = new Swiper('#carousel .swiper-container', {
		  init: false,
		  speed: 500,
	      navigation: {
	        nextEl: '.swiper-button-next',
	        prevEl: '.swiper-button-prev',
	      },
	      autoplay: {
		    delay: 7000,
		    disableOnInteraction: false
		  },
	      effect: 'slide',
	      loop: true,
	      allowTouchMove: false
	    });

	    carouselSwiper.on('init', function(){
	    	currentSlide = carouselSwiper.activeIndex;
	    });

	    carouselSwiper.init();

	    carouselSwiper.on('transitionStart', function(){
	    	var vid = $('#carousel_inner .swiper-slide').eq(carouselSwiper.activeIndex).find('video');
	    	console.log('playing video ' + carouselSwiper.activeIndex);
	    	if(vid.length){
	    		vid.get(0).play();
	    	}
	    });

	    carouselSwiper.on('slideChangeTransitionEnd', function(){
	    	var vid = $('#carousel_inner .swiper-slide').eq(currentSlide).find('video');
	    	console.log('stopping video ' + currentSlide);
	    	if(vid.length){
		 		// vid.get(0).pause();
		 	}
	    	currentSlide = carouselSwiper.activeIndex;
	    });
	}

	 function pauseCurrentCarouselVideo(){
	 	var vid = $('#carousel_inner .swiper-slide').eq(currentSlide).find('video');
	 	console.log('pause vids');
	 	if(vid.length){
	 		vid.get(0).pause();
	 	}
	 }

	 function restartCurrentCarouselVideo(){
	 	console.log('restart vids');
	 	carouselSwiper.autoplay.start();
	 	showCarouselPrompt();

	 	var vid = $('#carousel_inner .swiper-slide').eq(currentSlide).find('video');
	 	if(vid.length){
	 		vid.get(0).play();
	 	}
	 }

	 function showCarouselPrompt(){
	 	$('#carousel .swiper-container .swiper-button-next, #carousel .swiper-container .swiper-button-prev').addClass('prompt in');
	 	setTimeout(function(){
	 		$('#carousel .swiper-container .swiper-button-next, #carousel .swiper-container .swiper-button-prev').removeClass('in');
	 		setTimeout(function(){
	 			$('#carousel .swiper-container .swiper-button-next, #carousel .swiper-container .swiper-button-prev').removeClass('prompt');
	 		}, 2000);
	 	}, 3000);
	 }







	// LOAD CASE FUNCTIONS ------------------------------------------------------------ //
	// LOAD CASE FUNCTIONS ------------------------------------------------------------ //
	// LOAD CASE FUNCTIONS ------------------------------------------------------------ //
	 function loadCase(index, url, transitionType){
	 	if(!mobile && !tablet){
	 		scroller.sleep();
	 		if(transitionType != "caseToCaseFade"){
	 			$('#project_loading_dots').addClass('in');
	 		}
	 	}

	 	setCaseObj(index, url, transitionType)

	 	var urlPath = url + " #case_container";
	 	topCaseHolster.load(urlPath, function(){
			checkForCaseImagesLoaded(transitionType);
		});
	 }

	 function setCaseObj(index, url, transitionType){
	 	lastCaseTransitionObj = {
	 		'index':index,
	 		'url':url,
	 		'transitionType':transitionType
	 	};
	 }

	function checkForCaseImagesLoaded(transitionType){
		topCaseHolster.imagesLoaded( { background: true }, function() {

		    console.log('#case_study images loaded');

		    initCase();
		    updateOGTags();

		    $('#project_loading_dots').removeClass('in');

		    if(!mobile && !tablet){scroller.update();}

		    switch(transitionType){
		    	case 'gridToCase':
					gridToCaseTransition();
		    	break;
		    	case 'carouselToCase':
		    		carouselToCaseTransition();
		    	break;
		    	case 'caseToCase':
		    		caseToCaseTransition();
		    	break;
		    	case 'caseToCaseFade':
		    		caseToCaseFadeTransition();
		    	break;
		    	case 'noTransition':

		    	break;
		    }

		});
	}



	// INIT CASE FUNCTIONS ------------------------------------------------------------ //
	// INIT CASE FUNCTIONS ------------------------------------------------------------ //
	// INIT CASE FUNCTIONS ------------------------------------------------------------ //
	function initCase(){
		console.log('init case');


		if(mobile){
			new Swiper('.image_set', {
			  loop: true,
		      navigation: {
		        nextEl: '.swiper-button-next',
		        prevEl: '.swiper-button-prev',
		      },
		      pagination: {
		        el: '.swiper-pagination',
		      },
		    });
		}

		new Swiper('.fullbleed_image_set', {
		  loop: true,
	      navigation: {
	        nextEl: '.swiper-button-next',
	        prevEl: '.swiper-button-prev',
	      },
	      pagination: {
	        el: '.swiper-pagination',
	      },
	    });

		$('.back_to_projects_btn').click(function(){
			console.log('back to projects');
		 	if(!mobile && !tablet){
		 		caseToGrid();
		 		setState(caseURL('/#grid'), 'caseToGrid', lastCaseTransitionObj);
		 	}else{
		 		window.location = baseURL;
		 	}
		});

		$('.social_link.facebook').click(function(){
			var fb_share_url = "https://www.facebook.com/sharer.php?u=" + encodeURIComponent(ogObj.url);
			window.open(fb_share_url, "Share on Facebook", "width=500,height=500");
		});

		$('.social_link.twitter').click(function(){
			var twitter_share_url = "https://twitter.com/share?url=" + encodeURIComponent(ogObj.url) + "&text=" + encodeURIComponent(ogObj.title) + "&via=TBWAChiatNY";
			window.open(twitter_share_url, "Share on Twitter", "width=500,height=600");
		})

		$('.social_link.linkedin').click(function(){
			var linkedin_share_url = "https://www.linkedin.com/shareArticle?mini=true&url=" + encodeURIComponent(ogObj.url) + "&title=" + encodeURIComponent(ogObj.title) + "&summary=" + encodeURIComponent(ogObj.description);
			window.open(linkedin_share_url, "Share on Linkedin", "width=500,height=500");
		})

		$('.case_footer_btn').click(function(){
			if(!mobile && !tablet){
				setState(caseURL($(this).data('caseurl')), 'caseToCase', lastCaseTransitionObj);
				caseToCase($(this), $(this).data('index'), $(this).data('caseurl'));
			}else{
				window.location = $(this).data('caseurl');
			}
		});

		$('.vimeo-video-iframe').each(function(){

			var vimeoPlayer = $(this).attr('id');
			window[vimeoPlayer] = new Vimeo.Player(vimeoPlayer);

			window[vimeoPlayer].on('ended', function(){
				var playerID = '#' + vimeoPlayer;
				if($(playerID).hasClass('single')){
					$(playerID).parent().siblings('.play_prompt').removeClass('playing');
				}else{
					$(playerID).parent().parent().siblings('.play_prompt').removeClass('playing');
				}
				// currentVimeoPlayer = null;
				console.log(vimeoPlayer + " paused");
			})

			window[vimeoPlayer].on('pause', function(){
				var playerID = '#' + vimeoPlayer;
				if($(playerID).hasClass('single')){
					$(playerID).parent().siblings('.play_prompt').removeClass('playing');
				}else{
					$(playerID).parent().parent().siblings('.play_prompt').removeClass('playing');
				}
				// currentVimeoPlayer = null;
				console.log(vimeoPlayer + " paused");
			})
		});

		$('.video .play_prompt, .video_group_video .play_prompt').click(function(){
			// pause any playing videos
			if(currentVimeoPlayer != null){
				console.log('stop concurrent video');
				$('.play_prompt').removeClass('playing');
				window[currentVimeoPlayer].pause();
			}

			// play clicked video
			$(this).addClass('playing');
			currentVimeoPlayer = $(this).parent().find('.vimeo-video .vimeo-video-iframe').attr('id');
			window[currentVimeoPlayer].play();
		});

		$('.press_item img').click(function(){
				window.open($(this).parent().data('url'));
				//console.log($(this).parent().data('url'));
		})

		initPagination(topCaseHolster);
		swapHolsterDepths();
	}

	function swapHolsterDepths(){
		console.log('swap holster depths');
		if($('#case_study_holster1').hasClass('top_dog')){
			topCaseHolster = $('#case_study_holster2');
			bottomCaseHolster = $('#case_study_holster1');
		}else{
			topCaseHolster = $('#case_study_holster1');
			bottomCaseHolster = $('#case_study_holster2');
		}
		topCaseHolster.addClass('top_dog');
		bottomCaseHolster.removeClass('top_dog');
	}

	function initPagination(el){
		removePagination();

		$('#vertical_pagination').addClass('active');
		el.find('.snap_section').each(function(){
			$('#vertical_pagination').append('<div class="pag"><div class="pag_inner"></div></div>');
		});

		$('#vertical_pagination .pag').click(function(){
			console.log($(this).index());
			var index = $(this).index();
			scroller.scroll({ el : $('.snap_section').eq(index), scroll : { y : "always", x : "never" }}, 300, undefined, function(){
				console.log('scroll done');
			});
		});

		$('#vertical_pagination .pag').eq(0).addClass('active');
	}

	function removePagination(){
		$('#vertical_pagination').html('').removeClass('active');
	}








	// ANIMATIONS ------------------------------------------------------------ //
	// ANIMATIONS ------------------------------------------------------------ //
	// ANIMATIONS ------------------------------------------------------------ //


	// GRID TO ------------------------------------------------------------ //
	function gridToCarousel(){
		state = 'carousel';

		console.log('grid to carousel');
		disableInteraction();

		$('#toggle_grid').removeClass('solid');

		var element = $('.case').eq(carouselSwiper.realIndex)[0];

		if (isElementInViewport(element)){
			startZoom();
		}else{
			console.log('el not in viewport');
			scroller.scroll({ el : element, scroll : { y : "always", x : "never" }}, 150, undefined, function(){
				setTimeout(startZoom, 50);
			});
		}

		function startZoom(){
			console.log('start zoom');
			zoomGridIn(carouselSwiper.realIndex, function(){
	 			gridToCarouselComplete();
	 		});
		}
	}

	function gridToCarouselComplete(){

		$('#carousel').show();
		carouselSwiper.update();

		var animation = new TimelineLite();

		animation.to('#grid', .15, {
	 		opacity:0
	 	}).set('#grid', {
	 		x: 0,
	 		y: 0,
	 		scaleX: 1,
	 		scaleY: 1,
	 		display:'none',
	 		onComplete: animationComplete
	 	});

	 	function animationComplete(){
	 		restartCurrentCarouselVideo();
	 		enableInteraction();
	 		objectFitResetIE();
	 	}
	 }

	function gridToCase(index, url, transitionType){
		state = 'case';

		console.log('grid to case');
		disableInteraction();

		$('#toggle_grid').removeClass('solid').addClass('hidden');

		setTimeout(startZoom, 250);

		function startZoom(){
			zoomGridIn(index, function(){
	 			loadCase(index, url, transitionType);
	 		});
		}


	}

	function gridToCaseTransition(){
	 	var animation = new TimelineLite();
	 	caseTextTransition();

		animation.to('#grid', .15, {
	 		opacity:0,
			delay:.5
	 	}).set('#grid', {
	 		x: 0,
	 		y: 0,
	 		scaleX: 1,
	 		scaleY: 1,
	 		display: 'none',
	 		onComplete: enableInteraction
	 	});
	 }

	// CAROUSEL TO ------------------------------------------------------------ //
	function carouselToGrid(){
		state = 'grid';
		carouselSwiper.autoplay.stop();

		console.log('carouselToGrid');

		$('#toggle_grid').addClass('solid');
		$('#grid').show().css({'opacity':0});

		pauseCurrentCarouselVideo();
		disableInteraction();

		var element = $('.case').eq(carouselSwiper.realIndex)[0];

		if (isElementInViewport(element)){
			startZoom();
		}else{
			console.log('el not in viewport');
			scroller.scroll({ el : element, scroll : { y : "always", x : "never" }},1,undefined,function(){
				setTimeout(startZoom, 50);
			});

		}

		function startZoom(){
			console.log('start zoom');
			zoomGridOut(carouselSwiper.realIndex, function(){
				enableInteraction();
				objectFitResetIE();
			});
		}
	}

	function carouselToCase(index, who, transitionType){
		state = 'case';
		carouselSwiper.autoplay.stop();

		fadeProjectIn(who, function(){
			loadCase(index, who.data('caseurl'), transitionType);

			pauseCurrentCarouselVideo();
			$('#carousel').hide().css({'opacity':'1'});
		});

		$('#toggle_grid').addClass('hidden');
		disableInteraction();
	}

	// function carouselToCaseTransition(){
	// 	pauseCurrentCarouselVideo();
	// 	$('#toggle_grid').addClass('hidden');
	// 	caseTextTransition();

	//  	TweenLite.to('#carousel', .15, {
	//  		opacity:0,
	//  		onComplete: disableCarousel
	//  	});

	//  	function disableCarousel(){
	//  		$('#carousel').hide().css({'opacity':'1'});
	//  		console.log('carousel hidden');
	//  		enableInteraction();
	//  	}
	// }

	function carouselToCaseTransition(){
		caseToCaseTransition();
	}

	// CASE TO ------------------------------------------------------------ //
	function caseToCarousel(){
		state = "carousel";

		removePagination();
		disableInteraction();
		$('#back_to_projects, #logotype').removeClass('dark_mode');

		console.log('show carousel');

		$('#toggle_grid').removeClass('hidden').removeClass('solid');

		$('#carousel').show().css({'opacity':0});
		carouselSwiper.update();

	 	TweenLite.to('#carousel', .15, {
	 		opacity:1,
	 		onComplete: removeCase
	 	});

	 	function removeCase(){
			bottomCaseHolster.html('');
			restartCurrentCarouselVideo();
			clearOGTags();
			enableInteraction();
			objectFitResetIE();
		}
	}

	function caseToGrid(){
		state="grid";

		console.log('case to grid');
		removePagination();
		disableInteraction();
		$('#back_to_projects, #logotype, #privacy_policy_menu').removeClass('dark_mode');

		var caseTop = bottomCaseHolster.offset().top + "px";
		bottomCaseHolster.find('#case_container').css({'position':'fixed', 'top':caseTop});
		console.log('case top ' + caseTop);
		if(caseTop != "0px"){
			scroller.scroll({y:0},1,undefined,function(){
				setTimeout(setGridScrollPos, 50);
			});
		}else{
			setGridScrollPos();
		}

		function setGridScrollPos(){
			console.log('set grid scroll pos');
			$('#toggle_grid').addClass('solid');

			$('#grid').show().css({'opacity':0});
			state = 'grid';

			var element = $('.case').eq(lastCaseTransitionObj.index)[0];

			console.log('lastCaseTransitionObj.index = ' + lastCaseTransitionObj.index);

			if (isElementInViewport(element)){
				startZoom();
			}else{
				console.log('el not in viewport');
				scroller.scroll({ el : element, scroll : { y : "always", x : "never" }},1,undefined,function(){
					setTimeout(startZoom, 50);
				});

			}
		}

		function startZoom(){
			console.log('start zoom out');
			zoomGridOut(lastCaseTransitionObj.index, function(){
				console.log('case removed');
				$('#toggle_grid').removeClass('hidden');
				bottomCaseHolster.html('').attr('style', '');
				clearOGTags();
				enableInteraction();
				objectFitResetIE();
			});
		}
	}

	function caseToCase(who, index, url){
		state="case";

		removePagination();
		disableInteraction();

		who.addClass('locked');

		zoomProjectIn(who, function(){
			console.log('load ' + index);
			bottomCaseHolster.html('');
			loadCase(index, url, 'caseToCase');
			$('#back_to_projects, #logotype').removeClass('dark_mode');
		});
	}

	function caseToCaseTransition(){
		TweenLite.to('#next_project_block', .15,{
			opacity:0,
			onComplete: hideNextProjBlock,
			delay:.5
		});
		function hideNextProjBlock(){
			$('#next_project_block').hide();
			enableInteraction();
			caseTextTransition();
		}
	}

	function caseToCaseFade(index, url){
		topCaseHolster.css({'visibility':'hidden'});
		loadCase(index, url, 'caseToCaseFade');
		disableInteraction();
	}

	function caseToCaseFadeTransition(){
		console.log('case to case fade');
		bottomCaseHolster.removeAttr('style');

		TweenLite.to(topCaseHolster, .25, {
	 		opacity:0,
	 		onComplete: removeCase
	 	});

	 	function removeCase(){
	 		topCaseHolster.removeAttr('style').html('');
	 		enableInteraction();
	 		caseTextTransition();
	 	}
	}

	function caseTextTransition(){
		console.log('case text transition');
		$('#case_masthead_inner').addClass('in');
	}


	// ZOOM GRID IN ------------------------------------------------------------ //
	function zoomGridIn(index, callback){

	 	var offset = 0;
	 	var gridOGWidth = $('#grid .case').eq(index).outerWidth();
	 	var gridOGHeight = $('#grid .case').eq(index).outerHeight();
	 	var winWidth = $(window).width();
	 	var winHeight = $(window).height();

	 	var topOffset = scroller.scroll().y.position;
	 	scroller.scroll({y:0});

	 	var divisions = Math.round(winWidth / gridOGWidth);
	 	if(gridOGHeight * divisions < winHeight){
	 		divisions = winHeight / gridOGHeight;
	 		offset = (gridOGWidth * divisions - winWidth)/2;
	 	}

	 	var endY = $('#grid .case').eq(index).offset().top * divisions * -1;
	 	var endX = $('#grid .case').eq(index).offset().left * divisions * -1 - offset;
	 	var startScale = divisions;

	 	var animation = new TimelineLite();

	 	animation.set('#grid', {
	 		y: (-1 * topOffset)
	 	}).to('#grid', .5, {
	 		x: endX,
	 		y: endY,
	 		scaleX: divisions,
	 		scaleY: divisions,
	 		ease: Strong.easeInOut,
	 		onComplete: callback,
	 	});
	 }


	// ZOOM GRID OUT ------------------------------------------------------------ //
	 function zoomGridOut(index, callback){
	 	console.log('zooming out ' + index);

	 	$('#grid').show();

	 	var offset = 0;
	 	var gridOGWidth = $('#grid .case').eq(index).outerWidth();
	 	var gridOGHeight = $('#grid .case').eq(index).outerHeight();
	 	var winWidth = $(window).width();
	 	var winHeight = $(window).height();

	 	var divisions = Math.round(winWidth / gridOGWidth);
	 	if(gridOGHeight * divisions < winHeight){
	 		divisions = winHeight / gridOGHeight;
	 		offset = (gridOGWidth * divisions - winWidth)/2;
	 	}

	 	console.log(divisions);

	 	var topOffset = scroller.scroll().y.position;
	 	console.log('top ' + topOffset);

	 	var startY = (($('#grid .case').eq(index).offset().top + topOffset) * divisions * -1) + topOffset;
	 	var startX = $('#grid .case').eq(index).offset().left * divisions * -1 - offset;
	 	var startScale = divisions;

	 	console.log(startY);
	 	console.log(startX);

	 	var animation = new TimelineLite();

	 	animation.set('#grid', {
	 		x: startX,
	 		y: startY,
	 		scaleX: divisions,
	 		scaleY: divisions
	 	}).to('#grid', .15, {
	 		opacity:1
	 	}).set('#carousel', {
	 		display:'none',
	 		onComplete: pauseCurrentCarouselVideo
	 	}).to('#grid', .5, {
	 		x: 0,
	 		y: 0,
	 		scaleX: 1,
	 		scaleY: 1,
	 		ease: Strong.easeInOut,
	 		onComplete: callback
	 	});

	 }


	 // ZOOM NEXT PREV PROJECT IN ------------------------------------------------------------ //
	function zoomProjectIn(obj, callback){

		var caseTop = bottomCaseHolster.offset().top + "px";
		bottomCaseHolster.find('#case_container').css({'position':'fixed', 'top':caseTop});

		console.log(caseTop);

	 	var startWidth = obj.outerWidth() - 2;
	 	var startHeight = obj.outerHeight();
	 	var startX = obj.offset().left;
	 	if(startX > 0){
	 		startX = startX + 2;
	 	}
	 	var startY = obj.offset().top;
	 	var winWidth = $(window).width();
	 	var winHeight = $(window).height();

	 	var topOffset = scroller.scroll().y.position;
	 	scroller.scroll({y:0});

	 	var backgroundPath = "url(" + obj.data('transitionimage') + ")";
	 	console.log('path = ' + backgroundPath);
	 	$('#next_project_block').show();
	 	$('#next_project_block').css({'background-image':backgroundPath});

	 	var animation = new TimelineLite();

	 	animation.set('#next_project_block', {
	 		x: startX,
	 		y: startY,
	 		width: startWidth,
	 		height: startHeight,
	 		opacity: 0
	 	}).to('#next_project_block', .15, {
	 		opacity: 1
	 	}).to('#next_project_block', .5, {
	 		x: 0,
	 		y: 0,
	 		width: winWidth,
	 		height: winHeight,
	 		ease: Strong.easeInOut,
	 		onComplete: callback
	 	});
	 }




	 // FADE PROJECT MASTHEAD IN WHILE PROJ LOADS ------------------------------------------------------------ //
	 function fadeProjectIn(obj, callback){
	 	console.log('fade project masthead over carousel');

	 	var winWidth = $(window).width();
	 	var winHeight = $(window).height();
	 	var backgroundPath = "url(" + obj.data('transitionimage') + ")";
	 	console.log('path = ' + backgroundPath);
	 	$('#next_project_block').show();
	 	$('#next_project_block').css({'background-image':backgroundPath});

	 	var animation = new TimelineLite();

	 	animation.set('#next_project_block', {
	 		x:0,
	 		y:0,
	 		width: winWidth,
	 		height: winHeight,
	 		opacity: 0
	 	}).to('#next_project_block', .15, {
	 		opacity: 1,
	 		onComplete: callback
	 	});

	 }






	// MISC HELPERS ------------------------------------------------------------ //
	// MISC HELPERS ------------------------------------------------------------ //
	// MISC HELPERS ------------------------------------------------------------ //
	function isElementInViewport(el) {
	  var rect = el.getBoundingClientRect();
	  return (
	    rect.top >= 0 &&
	    Math.round(rect.bottom) <= (window.innerHeight || document. documentElement.clientHeight)
	  );
	}


	// FIX FOR OBJECT-FIT SUPPORT IN MICROSOFT SHITE BROWSERS
	// https://codepen.io/arniebradfo/pen/eFtdf

	function objectFitResetIE(){
	  	if (ie) {
	  		objectFitResize();
	  	}
	  }

	  function objectFit(){
		  if (ie) {
		  	console.log('shitpile browser detected');
		    objectFitInt();
		    window.addEventListener('resize', resizeThrottler, false);
		  }
	  }

	  // switch between height:100% and width:100% based on comparison of img and container aspect ratios
	  function coverFillSwitch(container, img, invert) {
	    if (!container || !img) return false;

	    var imgHeight = img.naturalHeight || img.videoHeight;
	    var imgWidth = img.naturalWidth || img.videoWidth;
	    var containerRatio = container.offsetWidth / container.offsetHeight;
	    var imgRatio = imgWidth / imgHeight;

	    var ratioComparison = false;
	    if (imgRatio >= containerRatio) ratioComparison = true;
	    if (invert) ratioComparison = !ratioComparison; // flip the bool

	    if (ratioComparison) {
	      img.style.height = '100%';
	      img.style.width = 'auto';
	    } else {
	      img.style.height = 'auto';
	      img.style.width = '100%';
	    }

	  }

	  function objectFitResize() {
	    var i, img, container;

	    var imgsCover = document.getElementsByClassName('object-fit__cover');
	    for (i = 0; i < imgsCover.length; i++) {
	      img = imgsCover[i];
	      container = img.parentElement;
	      if (container.classList.contains('object-fit__container')) {
	        coverFillSwitch(container, img);
	      }
	    }

	    var imgsContain = document.getElementsByClassName('object-fit__contain');
	    for (i = 0; i < imgsContain.length; i++) {
	      img = imgsContain[i];
	      container = img.parentElement;
	      if (container.classList.contains('object-fit__container')) {
	        coverFillSwitch(container, img, true);
	      }
	    }
	  }

	  // add absolute center image css properties
	  function applyStandardProperties(container, img) {
	    var containerStyle = window.getComputedStyle(container);
	    if (containerStyle.overflow !== 'hidden') container.style.overflow = 'hidden';
	    if (containerStyle.position !== 'relative' &&
	      containerStyle.position !== 'absolute' &&
	      containerStyle.position !== 'fixed') container.style.position = 'relative';
	    img.style.position = 'absolute';
	    img.style.top = '50%';
	    img.style.left = '50%';
	    img.style.transform = 'translate(-50%,-50%)';
	  }

	  function objectFitInt() {

	    var imgs = document.querySelectorAll('[class*="object-fit__"]');
	    for (var i = 0; i < imgs.length; i++) {

	      var type = 'cover';
	      var img = imgs[i];
	      var container = img.parentElement;

	      if (img.classList.contains('object-fit__container')) type = 'container';
	      if (img.classList.contains('object-fit__cover')) type = 'cover';
	      if (img.classList.contains('object-fit__fill')) type = 'fill';
	      if (img.classList.contains('object-fit__contain')) type = 'contain';
	      if (img.classList.contains('object-fit__none')) type = 'none';
	      if (img.classList.contains('object-fit__scale-down')) type = 'scale-down';

	      switch (type) {
	        case 'container':
	          break;
	        case 'cover':
	          coverFillSwitch(container, img);
	          applyStandardProperties(container, img);
	          break;
	        case 'contain': // opposite of cover
	          coverFillSwitch(container, img, true);
	          applyStandardProperties(container, img);
	          break;
	        case 'fill':
	          img.style.height = '100%';
	          img.style.width = '100%';
	          applyStandardProperties(container, img);
	          break;
	        case 'none':
	          img.style.height = 'auto';
	          img.style.width = 'auto';
	          applyStandardProperties(container, img);
	          break;
	        case 'scale-down':
	          img.style.maxHeight = '100%';
	          img.style.maxWidth = '100%';
	          img.style.height = 'auto';
	          img.style.width = 'auto';
	          applyStandardProperties(container, img);
	          break;
	        default:
	          break;
	      }
	    }
	  }

	  var resizeTimeout;

	  function resizeThrottler() { // @source https://developer.mozilla.org/en-US/docs/Web/Events/resize
	    if (!resizeTimeout) {
	      resizeTimeout = setTimeout(function() {
	        resizeTimeout = null;
	        objectFitResize();
	      }, 66); // The objectFitResize will execute at a rate of 15fps
	    }
	  }


	  function objectFitResetIE(){
	  	if (ie) {
	  		objectFitResize();
	  	}
	  }

	  function objectFitFixIE(){
		  if (ie) {
		  	console.log('shitpile browser detected');
		    objectFitInt();
		    window.addEventListener('resize', resizeThrottler, false);
		  }
	  }


});



	// function playIntroVideo(){
	// 	if(state=="carousel"){
	// 		$('.swiper-slide-active').addClass('wait_for_intro');
	// 	}

	// 	$('#logo, #logotype, #toggle_grid, #nav_toggle').addClass('out');

	//    	$("#intro video").on("ended", function() {
	// 	   //TO DO: Your code goes here...
	// 	      $('#intro').addClass('hidden');

	// 	      setTimeout(function(){
	// 	      	$('#intro').remove();
	// 	      	playIntro2();
	// 	      }, 250);

	// 	});


	// 	$("#intro video").on("playing", function() {
	// 	   //TO DO: Your code goes here...
	// 	      // $('#intro').css({'background':'none'});
	// 	});

	// 	$("#intro video")[0].play();
	// }



	// function playIntroVideo_seeThru(){

		// if(state=="carousel"){
		// 	$('.swiper-slide-active').addClass('wait_for_intro');
		// }

		// $('#logo, #logotype, #toggle_grid, #nav_toggle').addClass('out');

		// var width = $(window).width();
		// var height = $(window).height();

		// if((width * .5625) < height){
		// 	vidWidth = height * 1.7777;
		// 	vidHeight = height;
		// }else{
		// 	vidWidth = width;
		// 	vidHeight = width * .5625;
		// }

	 //    seeThru.create('#movingAlphaDemo', {
	 //      width: vidWidth,
	 //      height: vidHeight
	 //    }).ready(function (instance, video, canvas) {
	 //        video.addEventListener('ended', function () {
	 //        	instance.revert();
	 //            $('#intro').remove();
	 //            playIntro2();
	 //        });
	 //        video.addEventListener('playing', function () {
	 //        	$('#intro').css({'background':'none'});
	 //        });
	 //        video.play();
	 //    });

    // }

   //  function playIntro2(){
   //  	var animation = new TimelineLite();

	 	// animation
	 	// .set('#intro2 .frame1', {
	 	// 	y: -50,
	 	// 	display: 'block',
	 	// 	opacity: 0
	 	// }).to('#intro2 .frame1', .4,{
	 	// 	y: 0,
	 	// 	opacity: 1,
	 	// 	ease: Power2.easeInOut
	 	// })
	 	// .to('#intro2 .frame1', .4,{
	 	// 	y: 50,
	 	// 	opacity: 0,
	 	// 	delay: 4,
	 	// 	ease: Power2.easeInOut
	 	// }).set('#intro2 .frame1', {
	 	// 	display: 'none'
	 	// }).set('#intro2 .frame2', {
	 	// 	y: -50,
	 	// 	display: 'block',
	 	// 	opacity: 0
	 	// }).to('#intro2 .frame2', .4,{
	 	// 	y: 0,
	 	// 	opacity: 1,
	 	// 	ease: Power2.easeInOut
	 	// }).to('#intro2 .frame2', .4,{
	 	// 	y: 50,
	 	// 	opacity: 0,
	 	// 	delay: 4,
	 	// 	ease: Power2.easeInOut,
	 	// 	onComplete: bringInNavElements
	 	// }).to('#intro2', .4,{
	 	// 	opacity:0,
	 	// 	onComplete: removeIntro2
	 	// });

	 	// function removeIntro2(){
	 	// 	$('#intro2').remove();
	 	// }

	 	// function bringInNavElements(){

   //      	$('.swiper-slide-active').removeClass('wait_for_intro');

	  //       setTimeout(function(){
	  //       	$('#logo, #logotype, #toggle_grid, #nav_toggle').removeClass('out');

	  //       	if(state=="carousel"){
		 //        	$('#carousel_inner .swiper-slide').eq(currentSlide).find('video').get(0).play();
		 //        	carouselSwiper.autoplay.start();
		 //        }

	  //       }, 400);
	  //   }
   //  }
