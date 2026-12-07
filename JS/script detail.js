
let score =[];
let cnt=0;
let numQuestion=0;
let data;

let xmlhttp = new XMLHttpRequest(); // creation de l'objet XMLHttpRequest
    function loadXMLDoc() {
        xmlhttp.onreadystatechange = function () {
            if (xmlhttp.readyState == 4 && xmlhttp.status == 200) { // à chaque changement d'état de l'objet .readyState == 4 la requête est terminé puis .status==200 la requête a réussi
                fetchData();
             
            }
        };
        xmlhttp.open("GET", "../data/bdd.xml", true);
        xmlhttp.send();
    }

    
    function fetchData(){
        let urlParams=new URLSearchParams(window.location.search);
        let questionid=urlParams.get('id');
        let i;
        let xmlDoc = xmlhttp.responseXML;
        data=[]
        let x = xmlDoc.getElementsByTagName("question");
        for(let i=0;i<x.length-1;i++){
          if(x[i].getElementsByTagName("thematique")[0].textContent==questionid){
            data.push(x[i]);//ajoute les questions dans le tableau data pour pouvoir l'afficher dans displaydata selon l'indice de la question
          }
           
        }
        console.log(data);
        displayData(numQuestion);//affiche les questions
    }




    //affiche les questions selon le numéro 

   function displayData(numQuestion){

         let table = "<p class='text-center'>";

            table += "<p> " +
            data[numQuestion].getElementsByTagName("contenu")[0].textContent +
            "</p><p><input  class='form-check-input' onclick='check(this)' type='checkbox' value='' id='reponse1'> " +
            data[numQuestion].getElementsByTagName("response1")[0].textContent +
            "</p><p><input class='form-check-input' onclick='check(this)' type='checkbox' value='' id='reponse2'>  " +  
            data[numQuestion].getElementsByTagName("response2")[0].textContent +
            "</p><p><input class='form-check-input' onclick='check(this)' type='checkbox' value='' id='reponse3'> " +
            data[numQuestion].getElementsByTagName("response3")[0].textContent +
            "</p><p><input class='form-check-input' onclick='check(this)' type='checkbox' value='' id='reponse4'> "+
            data[numQuestion].getElementsByTagName("response4")[0].textContent +
            "</p></p><p><input type='button'class='btn btn-outline-info' onclick='next()' value='valider'></p>"        
            ;

            document.getElementById("data").innerHTML = table;

   }



    function next(){
     
      let reponse1=document.getElementById("reponse1")
      let reponse2=document.getElementById("reponse2")
      let reponse3=document.getElementById("reponse3")
      let reponse4=document.getElementById("reponse4")
      
     


      if(numQuestion<data.length){
        if(reponse1.checked==true || reponse2.checked==true||reponse3.checked==true||reponse4.checked==true){

          numQuestion+=1; //on passe à la question suivante après que l'utilisateur ait coché au moins une case
          if(reponse2.checked){
             cnt+=5; //ajoute 5 points si la réponse2 puisque c'est la bonne réponse est cochée
          
          } else{
            cnt-=1 //retirer les points si une case autre la réponse 2 est cochée 
          }
          score.push(cnt);// ajoute le score dans le tableau score
        }
        else {
          alert("Veuiller choisir une reponse"); //afficher un message si aucune des cases n'est cochée
        }
        
      }
      else{
            
            displayScore();
      }
       
      displayData(numQuestion);

    }

   
    function check(rep) {
      let reponse1 = document.getElementById("reponse1");
      let reponse2 = document.getElementById("reponse2");
      let reponse3 = document.getElementById("reponse3");
      let reponse4 = document.getElementById("reponse4");
  
      // Décoche toutes les cases sauf celle sélectionnée
      if (rep == reponse1) {
          reponse2.checked = false;
          reponse3.checked = false;
          reponse4.checked = false;
      } else if (rep== reponse2) {
          reponse1.checked = false;
          reponse3.checked = false;
          reponse4.checked = false;
      } else if (rep== reponse3) {
          reponse1.checked = false;
          reponse2.checked = false;
          reponse4.checked = false;
      } else if (rep== reponse4) {
          reponse1.checked = false;
          reponse2.checked = false;
          reponse3.checked = false;
      }
  }



  //afficher les points 
  function displayScore(){
    
    let table = "<p class='text-center'>";

    
       table += "<p> Vous avez " + cnt+ " /50 points </p>"
    
   

    document.getElementById("rep").innerHTML = table;


  }
 