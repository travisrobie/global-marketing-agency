$(function(){
    checkForImagesLoaded(function(){});
    $('#close_x, #logo').click(function(){
      window.location.assign("/");
    });

    if(Cookies.get('3rd_party_accepted') == 'true'){
      $('#checkboxSocial').prop('checked', true);
    }else{
      Cookies.set('3rd_party_accepted', 'false', { expires: 365 });
    }

    if(Cookies.get('ga_accepted') == 'true'){
      $('.ga_checkbox, #checkboxAnalytics').prop('checked', true);
    }else{
      Cookies.set('ga_accepted', 'false', { expires: 365 });
    }

    $('.ga_checkbox, #checkboxAnalytics').change(function(){
      if($(this).prop('checked')){
        Cookies.set('ga_accepted', 'true', { expires: 365 });
        delete window['ga-disable-UA-XXXXXXXXX-X'];
        $('#gdpr_prompt').removeClass('active');
      }else{
        Cookies.set('ga_accepted', 'false', { expires: 365 });
        window['ga-disable-UA-XXXXXXXXX-X'] = true;
        $('#gdpr_prompt').addClass('active');
      }
    })

    $('#checkboxSocial').change(function(){
      if($(this).prop('checked')){
        Cookies.set('3rd_party_accepted', 'true', { expires: 365 });
        // $('#gdpr_prompt').removeClass('active');
      }else{
        Cookies.set('3rd_party_accepted', 'false', { expires: 365 });
        // $('#gdpr_prompt').addClass('active');
      }
    })

});
