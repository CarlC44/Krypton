
let data=[];
//------------------------------------------------------------------bdd-------------------------------------------------------------//
let xmlhttp = new XMLHttpRequest();
let nbPage = 0;//nombre de page calculé en utilisant le nombre d'items et la taille d'une page : si 50 items 
// 10 items 5 pages  
let pageSize = 10; // le nombre d'items à afficher sur une page 
let startIndex = 0; // indice du premier item de la page                             // page 1:0--->9  page 2: 10 ---->19
let endIndex = 0;// indice du dernier
let page = 1;  //page choisie par l'utilisateur
    function loadXMLDoc() {
        xmlhttp.onreadystatechange = function () {
            if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
                fetchData();
                showPageLinks();  
             
            }
        };
        xmlhttp.open("GET", "../data/bdd.xml", true);        //true la requête ne bloque pas l'execution du script
        xmlhttp.send();
    }
    function fetchData() {
        let i;
        let xmlDoc = xmlhttp.responseXML;
        let table = "<tr><th>question</th><th>reponse1</th><th>reponse2</th><th>reponse3</th><th>reponse4</th></tr>";
        let x = xmlDoc.getElementsByTagName("question");
           
       startIndex=(page-1)*pageSize;
       endIndex=startIndex+pageSize-1;//Calculer nbPage    
      if(endIndex >x.length){
        endIndex=x.length-1;
      }
    //Calculer startIndex et endIndex    

    //Mettre à jour la boucle en tenant compte startIndex et endIndex
    for (i = startIndex; i < endIndex; i++) {        
            table += "<tr><td>" +
            x[i].getElementsByTagName("contenu")[0].textContent +
            "</td><td>        " +
            x[i].getElementsByTagName("response1")[0].textContent +
            "</td><td>" +  
            x[i].getElementsByTagName("response2")[0].textContent +
            "</td><td>" +
            x[i].getElementsByTagName("response3")[0].textContent +
            "</td><td>"+
            x[i].getElementsByTagName("response4")[0].textContent +
            "</td></tr>"        
             ;
        }
        document.getElementById("data").innerHTML = table;
    }     

    function filtrerData(){
        let i;
        let xmlDoc = xmlhttp.responseXML;
        let table = "<tr><th>question</th><th>reponse1</th><th>reponse2</th><th>reponse3</th><th>reponse4</th></tr>";
        let x= xmlDoc.getElementsByTagName("question");
        let choix=document.getElementById("thematique").value;
        for(i=0;i<x.length;i++){
            
                if(x[i].getElementsByTagName("thematique")[0].textContent==choix || choix== "Tout"){
                    table += "<tr><td>" +
                    x[i].getElementsByTagName("contenu")[0].textContent +
                    "</td><td> " +
                    x[i].getElementsByTagName("response1")[0].textContent +
                    "</td><td>" +  
                    x[i].getElementsByTagName("response2")[0].textContent +
                    "</td><td>" +
                    x[i].getElementsByTagName("response3")[0].textContent +
                    "</td><td>"+
                    x[i].getElementsByTagName("response4")[0].textContent +
                    "</td></tr>"        
                     ;
                }
               
                }
                document.getElementById("data").innerHTML = table;
                loadPage(pageNumber);
            
        }

  
       



        function loadPage(pageNumber) {
            //Mettre à jour la valeur de page en fonction de pageNumber
          
          page=pageNumber;
          fetchData();
         //Appeler la fonction fetchData 
     }   
     
     function showPageLinks() {
         let divpl = document.getElementById("pageLinks");
         divpl.style.display = "block";
     
         let pageLinks="";
         
     
         nbPage=Math.ceil(xmlhttp.responseXML.getElementsByTagName("question").length/pageSize);
     
         for(i=1;i<=nbPage;i++){
             pageLinks+="<input type='button' class='btn btn-outline-info' onclick='loadPage("+i+")' value='"+i+"'></input>";
         }
         divpl.innerHTML=pageLinks;
     }










