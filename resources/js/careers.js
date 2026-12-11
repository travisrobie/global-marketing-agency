var tbwaCareerArray = new Array();

// console.log('calling greenhouse api');
$.ajax({
  url: "https://api.greenhouse.io/v1/boards/tbwachiatday/offices",
  dataType: "jsonp",
  success: function(json){
  	tbwaCareerArray = json.offices;
  }
});

(function ($) {

	var officeCode = "NY";
    var officeArray = [];
    var departmentArray = [];
	var startup = true;
 
    $.fn.tbwacareers = function(officeCodeOverride) {
    	// console.log('hooking up link');
    	switch(officeCodeOverride){
    		case "NY":
	    		officeCode = "NY";
	    		break;
    		case "LA":
	    		officeCode = "LA";
	    		break;
	    	case "TN":
	    		officeCode = "NY";
	    		break;
	    	default:
	    		throw "TBWA.CAREERS PLUGIN \r\n 'LA', 'NY', or 'TN' ARGUMENT REQUIRED TO SET OFFICE LOCATION";
	    		break;
    	}
    	// enableCareersButton(this);
    	tryDataInitialization();
    };

	function tryDataInitialization(){
		console.log('try career init');
		if(tbwaCareerArray.length){
			// console.log('init');
			addDomContainer();
			sortCareerArray();
			filterCareerData({'officeID':"*", 'department':'*'});
			popOfficeSelect();
			popDepartmentSelect();
			initCustomSelect();

			checkForImagesLoaded(function(){});
			startup = false;
		}else{
			// console.log('init not ready.. waiting');
			setTimeout(tryDataInitialization, 500);
		}
	}

	function sortCareerArray(){
		// move offices TBWA\Chiat\Day - New York, NY and TBWA\Chiat\Day - Los Angeles, CA to beginning
		// console.log('sorting career array');
		// console.log(tbwaCareerArray);

		for(var n=0; n<tbwaCareerArray.length; n++){
			if(tbwaCareerArray[n].name == "TBWA\\Chiat\\Day - New York, NY" || tbwaCareerArray[n].name == "TBWA\\Chiat\\Day - Los Angeles, CA" || tbwaCareerArray[n].name == "TBWA\\Chiat\\Day - Nashville, TN"){
				// console.log('moving ' + tbwaCareerArray[n].name);
				arrayMove(tbwaCareerArray, n, 0);
			}
		}

		switch(officeCode){
			case "NY":
				for(var n=0; n<tbwaCareerArray.length; n++){
					if(tbwaCareerArray[n].name == "TBWA\\Chiat\\Day - New York, NY"){
						// console.log('moving ' + tbwaCareerArray[n].name);
						arrayMove(tbwaCareerArray, n, 0);
					}
				}
			break;
			case "LA":
				for(var n=0; n<tbwaCareerArray.length; n++){
					if(tbwaCareerArray[n].name == "TBWA\\Chiat\\Day - Los Angeles, CA"){
						// console.log('moving ' + tbwaCareerArray[n].name);
						arrayMove(tbwaCareerArray, n, 0);
					}
				}
			break;
			default:

			break;
		}

		function arrayMove(arr, fromIndex, toIndex) {
		    var element = arr[fromIndex];
		    arr.splice(fromIndex, 1);
		    arr.splice(toIndex, 0, element);
		}


	}

	function enableCareersButton(careersBtn){
		careersBtn.click(function(e){
    		openCareersModal();
    		e.stopPropagation();
    	});

    	
	}

	function openCareersModal(){
		$('#view-careers').addClass('active');
		// console.log('open');
	}

	function closeCareersModal(){
		// console.log('close');
		$('#view-careers').removeClass('active');
	}

	function addDomContainer(){
		// console.log('adding dom container');
    	$('#careers_bottom').append(`
			<div id="view-careers">
				<div id="inner">
					<div id="fixed_header">
						<h1>Careers</h1>
						<div id="header">
							<h4>Filter By</h4>
							
							<div class="custom-select">
								<select id="officeSort">
									<option value="*">All Offices</option>
									<option value="*">All Offices</option>
								</select>
							</div>
							<div class="custom-select">
								<select id="departmentSort">
									<option value="*">All Departments</option>
									<option value="*">All Departments</option>
								</select>
							</div>
							
						</div>
					</div>
					<div id="careerListing">

					</div>
				</div>
			</div>
		`);
	}

    function filterCareerData(args){
    	console.log('filter career data');
		// console.log(args);
		// console.log('filter career data');

		var offices = new Array();

		$('#careerListing').html('');
		
		// filter offices if requested
		if(args.officeID == "*"){
			offices = tbwaCareerArray;
		}else{
			offices = _.where(tbwaCareerArray, {'id':Number(args.officeID)});
		}

		// filter departments if requested
		_.each(offices, function(obj){
			processOffice(obj, args.department);
		});

		// popOfficeSelect();
		// popDepartmentSelect();
		enableLinks();
		// initCustomSelect();
		// startup = false;

		checkForNoResults();
	}

	function processOffice(obj, department){
		var office = _.clone(obj);
		var tempDept = new Array();
		var dept = {};

		// console.log(JSON.stringify(obj));

		//filter department
		if(department != "*"){
			// console.log('filter department');
			office.departments = _.where(office.departments, {'name':department});
		}

		// only include department if it has jobs
		for(var n=0; n<office.departments.length; n++){
	    	dept = office.departments[n];

	    	if(dept.jobs.length){ 
	    		tempDept.push(dept);
	    		departmentArray.push({name:dept.name});
	    	}
	    }
	    office.departments = tempDept;

	    // if office has any departments with jobs, add to dom
	    if(office.departments.length){
	    	// console.log(" ");
	    	// popOfficeSelect(office);
	    	popDOM(office);
	    	officeArray.push({id: office.id, name: office.name});
	    }
	}

	function popDOM(office){
		// console.log('pop dom');
			var string = ''; 
			var dept = {};
			var job = {};

			string = 
	            `<section>
	            	<h1>${office.name}</h1>`;

	        for(var n=0; n<office.departments.length; n++){
	       		dept = office.departments[n];
	            string += `<h2>${dept.name}</h2><div class="department_jobs">`;

	            for (var i=0; i<dept.jobs.length; i++){
	            	 job = dept.jobs[i];
	            	 string += 
	            	 `<article class="job-listing" data-url="${job.absolute_url}">
	                 	<a href="${job.absolute_url}" target="_blank"><h3>${job.title}</h3></a>
	             	 </article>`;
	            }

	             string += `</div>`;
	        }

	        string += `</section>`;

	        $('#careerListing').append(string);
	}

	function popOfficeSelect(office){
		if(startup){
			_.each(officeArray, function(office){
				$('#officeSort').append(`<option value=${office.id}>${office.name}</option`);
			});
		}
	}

	function popDepartmentSelect(){
		if(startup){
			console.log(JSON.stringify(departmentArray));
			departmentArray = _.uniq(departmentArray, function(obj){
				return(obj.name);
			});
			console.log(JSON.stringify(departmentArray));
			departmentArray = _.sortBy(departmentArray, 'name');
			_.each(departmentArray, function(dept){
				$('#departmentSort').append(`<option value="${dept.name}">${dept.name}</option`);
			});
		}
	}

	function enableLinks(){
		if(startup){
	    	$('#officeSort, #departmentSort').change(function(){
		    	// console.log()
		    	filterCareerData({'officeID':$('#officeSort').val(), 'department':$('#departmentSort').val()});
			 });
	    	$('#view-careers-close-x, #view-careers').click(function(){
	    		closeCareersModal();
	    	})
			$('#view-careers-inner').click(function(e){
	    		// console.log('clicky');
	    		e.stopPropagation();
	    	});
	    }
	}

	function checkForNoResults(){
		if($('#careerListing').html() == ""){
			$('#careerListing').append("<section><h4>No Results for this sort.</h4></section>"); 
		}
	}

	function selectClicked(){
		filterCareerData({'officeID':$('#officeSort').val(), 'department':$('#departmentSort').val()});
	}

	function initCustomSelect(){

		var x, i, j, selElmnt, a, b, c;
		/*look for any elements with the class "custom-select":*/
		x = document.getElementsByClassName("custom-select");
		for (i = 0; i < x.length; i++) {
		  selElmnt = x[i].getElementsByTagName("select")[0];
		  /*for each element, create a new DIV that will act as the selected item:*/
		  a = document.createElement("DIV");
		  a.setAttribute("class", "select-selected");
		  a.innerHTML = selElmnt.options[selElmnt.selectedIndex].innerHTML;
		  x[i].appendChild(a);
		  /*for each element, create a new DIV that will contain the option list:*/
		  b = document.createElement("DIV");
		  b.setAttribute("class", "select-items select-hide");
		  for (j = 1; j < selElmnt.length; j++) {
		    /*for each option in the original select element,
		    create a new DIV that will act as an option item:*/
		    c = document.createElement("DIV");
		    c.innerHTML = selElmnt.options[j].innerHTML;
		    c.addEventListener("click", function(e) {
		    	console.log('clicked');
		    	selectClicked();
		        /*when an item is clicked, update the original select box,
		        and the selected item:*/
		        var y, i, k, s, h;
		        s = this.parentNode.parentNode.getElementsByTagName("select")[0];
		        h = this.parentNode.previousSibling;
		        for (i = 0; i < s.length; i++) {
		          if (s.options[i].innerHTML == this.innerHTML) {
		            s.selectedIndex = i;
		            h.innerHTML = this.innerHTML;
		            y = this.parentNode.getElementsByClassName("same-as-selected");
		            for (k = 0; k < y.length; k++) {
		              y[k].removeAttribute("class");
		            }
		            this.setAttribute("class", "same-as-selected");
		            break;
		          }
		        }
		        h.click();
		        selectClicked();
		    });
		    b.appendChild(c);
		    b.firstChild.setAttribute("class", "same-as-selected");
		  }
		  x[i].appendChild(b);
		  a.addEventListener("click", function(e) {
		      /*when the select box is clicked, close any other select boxes,
		      and open/close the current select box:*/
		      e.stopPropagation();
		      closeAllSelect(this);
		      this.nextSibling.classList.toggle("select-hide");
		      this.classList.toggle("select-arrow-active");
		  });
		}
		function closeAllSelect(elmnt) {
			console.log('close select');
		  /*a function that will close all select boxes in the document,
		  except the current select box:*/
		  var x, y, i, arrNo = [];
		  x = document.getElementsByClassName("select-items");
		  y = document.getElementsByClassName("select-selected");
		  for (i = 0; i < y.length; i++) {
		    if (elmnt == y[i]) {
		      arrNo.push(i)
		    } else {
		      y[i].classList.remove("select-arrow-active");
		    }
		  }
		  for (i = 0; i < x.length; i++) {
		    if (arrNo.indexOf(i)) {
		      x[i].classList.add("select-hide");
		    }
		  }
		}
		/*if the user clicks anywhere outside the select box,
		then close all select boxes:*/
		document.addEventListener("click", closeAllSelect);

	}
 
}(jQuery));
