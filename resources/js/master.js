var mobile = false;
var tablet = false;

var scroller;
var page;
var baseURL;
var playIntro = false;
var gdpr_prompt = false;

if (device == "tablet"){
	tablet = true;
}else if(device == "smartphone"){
	mobile = true;
}

console.log("MOBILE:" + mobile + " TABLET:" + tablet);

//ie flag -> used to deal with object-fit incompatability -> see case_studies.js
var ie = false;
function checkForShitpile(){
	var ua = window.navigator.userAgent;

	var msie = ua.indexOf('MSIE ');
	if (msie > 0) {
		ie = true;
	}

	var trident = ua.indexOf('Trident/');
	if (trident > 0) {
	 	ie = true;
	}

	var edge = ua.indexOf('Edge/');
	if (edge > 0) {
	 	ie = true;
	}
}
checkForShitpile();


// Cookies - if Accolades Intro has already played, then use regular loader
if(Cookies.get('intro_played') == undefined){
	Cookies.set('intro_played', 'true');
	playIntro = true;
}

// Cookies - GDPR Prompt
// switch(Cookies.get('ga_accepted')){
// 	case 'true':
// 		// triggerGA();
// 	break;
// 	case 'false':
// 		window['ga-disable-UA-XXXXXXXXX-X'] = true;
// 		gdpr_prompt = true;
// 	break;
// 	default:
// 		window['ga-disable-UA-XXXXXXXXX-X'] = true;
// 		gdpr_prompt = true;
// 	break;
// }

function disableInteraction(){
	$('body').addClass('interaction_disabled');
}

function enableInteraction(){
	$('body').removeClass('interaction_disabled');
}

var accoladesInComplete = false;

function checkForImagesLoaded(callback){
	console.log('check for images loaded');

	$('body').imagesLoaded( { background: true }, function() {
	    console.log('main images loaded');
	    if(playIntro){
	    	// playVideo();
	    	playAccolades();
	    }else{
	    	setTimeout(fadeOutIntro, 1000);
	    }
	});

	function playAccolades(){
		$('#accolades_loading_dots').remove();

		var animation = new TimelineLite();
	 	animation.set(".accolade", {
	 		y:50
	 	}).to(".loading", 1, {
	 		opacity:0,
	 	}, '-=1').to(".accolade", 0.8, {
	 		y:0,
	 		opacity:1,
	 		ease: Power2.easeOut
	 	}).to(".accolade p", 0.8, {
	 		marginTop: '0px',
	 		opacity:1,
	 		ease: Power2.easeOut
	 	}, '-=0.6').staggerTo(".accolade", 0.4, {
	 		y:-40,
	 		opacity:0,
	 		ease: Power2.easeIn,
	 		delay:3
	 	}, '0.2').to('.accolades_bg', 0.4,{
	 		scaleX:0,
	 		scaleY:0,
	 		ease: Power2.easeIn
	 	}).to('#intro', 0.4,{
	 		opacity:0,
	 		onComplete: removeIntro
	 	});
	}

	// function playVideo(){
	// 	console.log('video loader');
	// 	$("#intro video")[0].play();

	// 	$("#intro video").on("ended", function() {
	// 		 videoOut();
	// 	});

	// 	function videoOut(){
	// 		console.log('video out');
	// 		$('#intro video').remove();
	// 		introOut();
	// 	}
	// }

	function fadeOutIntro(){
		$('#intro').fadeOut(500, function(){
			$('#intro').remove();
			callback();
		});
	}

	function removeIntro(){
		$('#intro').remove();
		callback();
	}
}

function globalScroll(){}

$(function(){
	var buttonBgPosArray = new Array('0%','2.380952%','4.761905%','7.142857%','9.52381%','11.904762%','14.285714%','16.666667%','19.047619%','21.428571%','23.809524%','26.190476%','28.571429%','30.952381%','33.333333%','35.714286%','38.095238%','40.47619%','42.857143%','45.238095%','47.619048%','50%','52.380952%','54.761905%','57.142857%','59.52381%','61.904762%','64.285714%','66.666667%','69.047619%','71.428571%','73.809524%','76.190476%','78.571429%','80.952381%','83.333333%','85.714286%','88.095238%','90.47619%','92.857143%','95.238095%','97.619048%','100%');

	var gdpr_delay = 4000;

	if(playIntro){
		// $('#intro video, #intro video img').each(function(){
		// 	$(this).attr('src', $(this).data('src'));
		// });
		$('#intro .loader').remove();
		$('#intro .accolades').css({'opacity':1});
		gdpr_delay = 7000;
	}else{
		$('#intro .accolades').remove();
		$('#intro .loader').css({'opacity':1});
	}

	// if(gdpr_prompt){
	// 	setTimeout(function(){
	// 		$('#gdpr_prompt').addClass('active');
	// 		$('#accept_cookies').click(function(){
	// 			Cookies.set('ga_accepted', 'true', { expires: 365 });
	// 			Cookies.set('3rd_party_accepted', 'true', { expires: 365 });
	// 			delete window['ga-disable-UA-XXXXXXXXX-X'];
	// 			$('#gdpr_prompt').removeClass('active');
	// 			$('.onoffswitch-checkbox, .switch-input').prop('checked', true);
	// 		});
	// 	}, gdpr_delay);
	// }else{
	// 	$('#gdpr_prompt').remove();
	// }

	$('#logo, #logo_hitarea_desktop').click(function(e){
		if(!mobile && !tablet){
			if(page == 'case_studies' || page == "case"){
				console.log('do nothing from main script');
			}else{
				window.location = '/';
			}
		}else{
			window.location = '/';
		}
	});

	$('#projects_link').click(function(){
		if(!mobile && !tablet){
			if(page == 'case_studies' || page == "case"){
				console.log('do nothing from main script');
			}else{
				window.location = '/#grid';
			}
		}else{
			window.location = '/';
		}
	});



	$('#nav_toggle').click(function(){
		$('nav, #nav_toggle').toggleClass('open');
	});

	if(!mobile && !tablet){
		scroller = $("body").overlayScrollbars({
			className : "os-theme-minimal-light",
			overflowBehavior : {
				x : "hidden",
				y : "scroll"
			},
			scrollbars : {
				dragScrolling    : true,
				clickScrolling   : false,
				touchSupport     : true
			},
			callbacks : {
				onScroll: scroll
			},
			nativeScrollbarsOverlaid: {
				showNativeScrollbars: true
			}
		}).overlayScrollbars();

		new animatedButton($('#logo_hitarea_desktop'), $('#logo'));
	}

	/* PROJECT PAGE SPECIFIC FUNCTIONS ON SCROLL */
	function scroll(){
		var section = 0;

		$('.snap_section').each(function(){
			if(isElementInViewport($(this)[0])){
				section++;
			}
		});
		$('.pag').removeClass('active').eq(section - 1).addClass('active');

		globalScroll();

		// change vert nav rollovers to black for top of DEI page
		if(section == 1){
			$('#vertical_pagination').addClass('dark_mode');
		}else{
			$('#vertical_pagination').removeClass('dark_mode');
		}

		// change footer copy to black when over large gold buttons on case detail pages
		$('#case_footer').each(function(){
			if(isCaseFooterInViewport($(this)[0])){
				console.log('case footer in viewport');
				$('#back_to_projects, #logotype, #privacy_policy_menu').addClass('dark_mode');
			}else{
				$('#back_to_projects, #logotype, #privacy_policy_menu').removeClass('dark_mode');
			}
		});
	}


	function animatedButton(inTarget, target){
		var animationLength = buttonBgPosArray.length;
		var animatingIn = false;
		var currentFrame = 0;
		var bgPos;
		var button = target.find('img');
		var timer;

		inTarget.mouseenter(function(){
			target.addClass('active');
			animatingIn = true;
			console.log('in');
			buttonIn();

			clearTimeout(timer);
			timer = setTimeout(function(){
				mouseLeave();
			}, 3000);
		});
		target.mouseleave(function(){
			clearTimeout(timer);
			mouseLeave();
		});

		function mouseLeave(){
			animatingIn = false;
			target.removeClass('active');
			console.log('out');
			//requestAnimationFrame(buttonOut);
			buttonOut();
		}

		function buttonIn(){
			bgPos = '0 ' + buttonBgPosArray[currentFrame];
			button.css({'background-position':bgPos});
			currentFrame++;
			if(currentFrame < animationLength && animatingIn == true){

				setTimeout(buttonIn, 30);
			}
		}
		function buttonOut(){

			bgPos = '0 ' + buttonBgPosArray[currentFrame];
			button.css({'background-position':bgPos});
			currentFrame--;
			if(currentFrame > -1 && animatingIn == false){
				requestAnimationFrame(buttonOut);

			}
		}
	}

	// MISC HELPERS ------------------------------------------------------------ //
	// MISC HELPERS ------------------------------------------------------------ //
	// MISC HELPERS ------------------------------------------------------------ //
	function isElementInViewport(el) {
	  var rect = el.getBoundingClientRect();
	  return (
	    rect.top <= window.innerHeight / 2
	    // rect.top <= window.innerHeight / 2
	  );
	}

	function isCaseFooterInViewport(el){
		var rect = el.getBoundingClientRect();
		return (
		    rect.top <= window.innerHeight - 30
		);
	}
});

	// $('body').bind('mousewheel DOMMouseScroll', function (event) {
	//      if (event.originalEvent.wheelDelta > 0 || event.originalEvent.detail < 0) {
	//           //up
	//           console.log('up');
	//      }
	//      else {
	//           //down
	//            console.log('down');
	//      }
	// });
