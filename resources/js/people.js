$(function(){

	var startup = true;

	if(mobile){
		var divisions = 6;
		divisions = 2;
	}else{
		var divisions = 10;
	}

	if(mobile){

		peopleSwiper = new Swiper('#people_carousel .swiper-container', {
			scrollbar: {
	        	el: '.swiper-scrollbar',
	        	// hide: true,
	        	dragSize: 30
	      	},
	      	navigation: {
		        nextEl: '.swiper-button-next',
		        prevEl: '.swiper-button-prev',
		    },
	    });

	}else{

		console.log('desktop swiper');
		peopleDTScroller = $("#people_swiper_container").overlayScrollbars({
			className : "os-theme-dark people-scrollbar",
			overflowBehavior : {
				x : "scroll",
				y : "hidden"
			},
			scrollbars : {
				dragScrolling    : true,
				clickScrolling   : false,
				touchSupport     : true,
				autoHide: "never"
			}
		}).overlayScrollbars();

		$('#team_slide').click(function(){
			loadTeam();
		});

		if(tablet){
			$('.slide_inner').addClass('tablet');
		}

	}

	if(mobile || tablet){
		$('.slide_inner').click(function(){
			console.log('click');
			if($(this).hasClass('active')){
				console.log('this is active');
				$('.slide_inner').removeClass('active');
				$('.swiper-button-next, .swiper-button-prev').removeClass('hidden');
				if($(this).hasClass('team_slide_inner')){
					loadTeam();
				}
			}else{
				$('.slide_inner').removeClass('active');
				$('.swiper-button-next, .swiper-button-prev').addClass('hidden');
				$(this).addClass('active');
			}
		});
	}

	$('.close_team').click(function(){
		if(mobile){
			teamOutMobile();
		}else{
			teamOut();
		}
	});

	function loadTeam(){
		if(startup){
			$('.team_member img').each(function(){
				$(this).attr('src',$(this).data('src'));
			});
			//setTimeout(checkForTeamImagesLoaded, 2000);
			checkForTeamImagesLoaded();
			startup = false;
		}else{
			if(!mobile){
				teamIn();
			}else{
				teamInMobile();
			}
		}
	}

	function checkForTeamImagesLoaded(){
		$('#team_slider').imagesLoaded( {}, function() {
		    console.log('team images loaded');
		    createDraggable();
		    if(!mobile){
				teamIn();
			}else{
				teamInMobile();
			}
		});
	}

	function createDraggable(){
		console.log('init draggable');
		Draggable.create("#team_container", {
			edgeResistance:.8,
			type:"scroll",
			throwProps:true
		});
	}


	var leftPos;

	function teamIn(){
		console.log('animate team in');
		leftPos = $('#team_slide').offset().left;
		var startWidth = $('.team_member').eq(0).width() * divisions;
		var widthAdjustment = startWidth / $('#team_slider').width();

		console.log(widthAdjustment);

		$('.close_team').addClass('active');

		var animation = new TimelineLite();

		animation.set('#team_container', {
	 		x: leftPos,
	 		display:'block',
	 		opacity: 0
	 	}).set('#team_slider', {
	 		scale: widthAdjustment
	 	}).to('#team_container', .15,{
	 		opacity: 1
	 	}).addLabel('targetPoint')
	 	.to('#team_container', .7,{
	 		x: 0,
	 		ease: Strong.easeInOut
	 	}, 'targetPoint').to('#team_slider', .7,{
	 		scale: 1,
	 		ease: Strong.easeInOut
	 	}, 'targetPoint').to('#people_swiper_container', .7,{
	 		x: -leftPos,
	 		ease: Strong.easeInOut
	 	}, 'targetPoint');

	}

	function teamInMobile(){
		console.log('animate team in');
		$('.close_team').addClass('active');

		var animation = new TimelineLite();

		animation.set('#team_container', {
	 		display:'block',
	 		opacity: 0
	 	}).to('#team_container', .15,{
	 		opacity: 1
	 	});
	}

	function teamOut(){
		console.log('hide team');
		//var leftPos = $('#team_slide').offset().left;
		var startWidth = $('.team_member').eq(0).width() * divisions;
		var widthAdjustment = startWidth / $('#team_slider').width();
		
		console.log(widthAdjustment);

		$('.close_team').removeClass('active');

		var animation = new TimelineLite();

		animation.addLabel('targetPoint').to('#team_container', .7,{
	 		x: leftPos,
	 		scrollTo:{x:0, y:0},
	 		ease: Strong.easeInOut
	 	}, 'targetPoint').to('#team_slider', .7,{
	 		scale: widthAdjustment,
	 		ease: Strong.easeInOut
	 	}, 'targetPoint').to('#team_container', .15,{
	 		opacity:0
	 	}).set('#team_container',{
	 		display: 'none'
	 	}).to('#people_swiper_container', .7,{
	 		x: 0,
	 		ease: Strong.easeInOut
	 	}, 'targetPoint');

	}

	function teamOutMobile(){
		console.log('hide team');

		$('.close_team').removeClass('active');

		var animation = new TimelineLite();

		animation.to('#team_container', .15,{
	 		opacity:0
	 	}).set('#team_container',{
	 		display: 'none'
	 	});
	}

	// draggable https://codepen.io/GreenSock/pen/zDwEk
 
	
});