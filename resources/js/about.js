$(function(){
	checkForImagesLoaded(function(){
		$('.about_section').each(function(index){
			var me = $(this);
			setTimeout(function(){
				me.addClass('in');
			}, 300*index);
		});

		// var hash = window.location.hash;
		// if(hash.includes('legal_')){
		// 	var section = window.location.hash.replace('legal_', '');
		// 	$('#policies').addClass('active');
		// 	$(section).addClass('active');
		// }
		//
		// $('#policy_links a').click(function(){
		// 	$('#policies').addClass('active');
		// 	$($(this).data('section')).addClass('active');
		// 	window.location.hash = "legal_" + $(this).data('section').replace('#','');
		// });
		//
		// $('#close_x').click(function(){
		// 	$('#policies').removeClass('active');
		// 	window.location.hash = '';
		// 	setTimeout(function(){
		// 		$('.policy').removeClass('active');
		// 	}, 400);
		// });

	});
})
