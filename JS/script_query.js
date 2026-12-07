let xmlhttp = new XMLHttpRequest();
    function loadXMLDoc() {
        xmlhttp.onreadystatechange = function () {
            if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
                fetchButton();
            }
        };
        xmlhttp.open("GET", "../data/bdd.xml", true);
        xmlhttp.send();
    }
    function fetchButton() {
        let i;
        let xmlDoc = xmlhttp.responseXML;
  
        let x = xmlDoc.getElementsByTagName("question");


        let textProblemes=""


        let textKrypton=""

        let textSolutions=""

        
        let Prob=false;

        let Krypt=false;

        let sols=false;
     
        for(i=0;i<x.length;i++){
   
            if(x[i].getElementsByTagName("thematique")[0].textContent== "Problèmes" && !Prob){
                
           textProblemes += "<a class='btn btn-outline-info' href='detail.html?id="
            + x[i].getElementsByTagName("thematique")[0].textContent
            + "'>jouer</a>" 

            Prob=true;
            }
            else if(x[i].getElementsByTagName("thematique")[0].textContent== "Krypton" && !Krypt){
                textKrypton += "<a class='btn btn-outline-info' href='detail.html?id="
                + x[i].getElementsByTagName("thematique")[0].textContent
                + "'>jouer</a>" 
                Krypt=true;
                }
            
            else if(x[i].getElementsByTagName("thematique")[0].textContent== "Solutions" && !sols){
                textSolutions += "<a class='btn btn-outline-info' href='detail.html?id="
                + x[i].getElementsByTagName("thematique")[0].textContent
                + "'>jouer</a>" 
                sols=true;
            }
        }
        document.getElementById("themeJ").innerHTML = textProblemes;
        document.getElementById("themeK").innerHTML = textKrypton;
        document.getElementById("themeS").innerHTML = textSolutions;
       
    
    }    