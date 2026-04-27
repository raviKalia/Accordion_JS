var section;
function accordionClick(section) {
    // console.log("OPEN");
    // console.log(section);

    let sections =document.getElementsByClassName("accordion-section");//fetch  a reference to all sections
    // console.log(section);
    // Hide all sections first or loop through sections and hide all 
    for (let i = 0; i < sections.length; i++) {
        if(i != section -1)
        {
            sections[i].style.display = "none";
        }
    }
    //make selected section visible
    if(sections[section-1].style.display=="block"){
     sections[section-1].style.display="none";
    }
    else{
        sections[section-1].style.display="block";
    }

    /*
    .accordion-section(nth-child:1){
    display:block;
    }*/

   



   // Get the selected section
    // let selectedSection = document.getElementById("section-" + section);

    //  // If hidden, show it. If visible, hide it.
    // if (selectedSection.style.display === "block") {
    //     selectedSection.style.display = "none";
    //  } else {
    //    selectedSection.style.display = "block";
    //  }
}


