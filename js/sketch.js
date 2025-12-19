


let grille = 5;
let marge = 0;

let sound, amp,timeCode,fft,imgListe;

let affichage1 = true;
let affichage2 = false;
let affichage3 = false;
let affichage4 = false;
let affichage5 = false;
let affichage6 = false;
let affichage7 = false;


let lumieres = false;

let bgLum = 0;
let bgSpeed = 0.2;


let temps =0;
 let lissage = 0.5;
let zoom =0.0032;

let invertColors = false;
let invertTimer = 0;
let invertDelay = 10;
let negatif = false;


function preload(){
  sound = loadSound('sound/Crescendolls Live 2007 Official Audio.mp3');
  imgListe = loadImage('images/mainenlair.png');
  bgImg = loadImage('images/Alive-2007.jpg');
  fontTechno = loadFont('fonts/VT323-Regular.ttf');
}


function setup() {
    colorMode(HSL)
    createCanvas(windowWidth, windowHeight);
    amp = new p5.Amplitude();
    fft = new p5.FFT(); 
   

}


function mousePressed(){

 let lecture = sound.isPlaying();
 if(lecture == false){
      sound.play()
 }    else{
      sound.pause()
 }

}


function draw() {

   if (sound.isPlaying) {
    timeCode = sound.currentTime();
  }

  // Analyser le spectre
  let spectrum = fft.analyze();
  let bass = fft.getEnergy(20, 200);  // graves
  let highs = fft.getEnergy(8000, 16000); // aigus

  // Détection d'un pic (seuil à ajuster selon la musique)
  let threshold = 225; // valeur entre 0 et 255
  if (invertTimer <= 0 && (bass > threshold || highs > threshold)) {
    invertColors = !invertColors;   // inversion des couleurs
    invertTimer = invertDelay;      // reset du timer
  }
  invertTimer--;


  if(affichage6){
    background(100)
  }else{
    background(0)
  }

  if (affichage7){
  
    imageMode(CENTER)
    image(bgImg, width / 2, height / 2, 700, 700);
  }

//affichage des grilles
   if(affichage1){
      grille1();
   }  
   if(affichage2){
      grille2();
   }  
   if(affichage3){
      grille3();
   }    
      if(affichage4){
      grille4();
   }             
   if(affichage5){
      grille5();
   }

  if(affichage6){
    grille6();
   }           
   if(affichage7){
    grille7();
   }           
      if(lumieres){
      effetL();
   }   
   if (negatif) {
  filter(INVERT);
}       
}



function keyPressed(){

 if (keyCode === RIGHT_ARROW) {
    let nouvellePosition = sound.currentTime() + 10;

    nouvellePosition = min(nouvellePosition, sound.duration());
    sound.jump(nouvellePosition);
  }

  if (keyCode === LEFT_ARROW) {
    let nouvellePosition = sound.currentTime() - 10;
    nouvellePosition = max(nouvellePosition, 0);
    sound.jump(nouvellePosition);
  }

   if(key=='1'){
     affichage1 = !affichage1
   }
      if(key=='2'){
     affichage2 = !affichage2
   }
         if(key=='3'){
     affichage3 = !affichage3
   }
            if(key=='4'){
     affichage4 = !affichage4
   }
   if(key=='5'){
     affichage5 = !affichage5
   }
   if(key=='6'){
     affichage6 = !affichage6
     negatif = !negatif
   }
     if(key=='7'){
     affichage7 = !affichage7
   }
   if(key=='l'){
    lumieres = !lumieres
   }
    if (key === 'n' || key === 'N') {
    negatif = !negatif; // bascule le mode négatif
  }
}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}


function grille1(){  //fumée bleu rouge
  let level = amp.getLevel();
  temps += level * lissage; 

  // Couleurs extrêmes
  let bleu = color(196, 100, 50);  // bleu électrique
  let rouge = color(365, 100, 50); // rouge Daft Punk

  for (let x = marge; x < width - marge; x += grille) {
    for (let y = marge; y < height - marge; y += grille) {

      noStroke();

      let paramX = x * zoom;
      let paramY = y * zoom;
      let n = noise(paramX, paramY, temps)*1.6; 

      // interpolation bleu ↔ rouge
      let col = lerpColor(bleu, rouge, n);

      fill(col);
      ellipse(x, y, grille);
    }
  }
}


function grille2(){ //vagues cubes
      let level = amp.getLevel();
     
      temps = temps+level*lissage; 

     for (let x = marge; x <width-marge; x+=grille) {
      for (let y = marge; y<height-marge; y+=grille) {
 
         let paramX=x*zoom;
         let paramY =y*zoom;
         //ci dessous modifier les paramètres pour afficher des formes 
         let noise3d = noise(paramX,paramY,temps)*grille*2
         fill(random(345,360),100,random(40,70))
       square(x*noise3d*0.25,y*noise3d*0.25,grille*0.5)
       //
      }
 }
}


function grille3(){ //mouvements foule
        let level = amp.getLevel();
     
      temps = temps+level*lissage; 

   stroke(0)
  for (let x = marge-100; x <width-marge+100; x+=grille*3) {
      for (let y =marge-100; y<height-marge+100; y+=grille*3) {
       
         let paramX=x*zoom;
         let paramY =y*zoom;

         let noise3d = noise(paramX,paramY,temps)*2.6
         strokeWeight(noise3d*0.5)
         push()
         translate(x,y)
         rotate(noise3d*4)
         stroke(217, 100, 58);
         line(0+noise3d*0.5,0+noise3d*0.5,noise3d*25,noise3d)
         pop()
  }
}
}    


function grille4(){ //texte
  let level = amp.getLevel();
  temps += level * lissage; 
  textFont(fontTechno)
  textAlign(LEFT, BASELINE);
  noStroke();
  fill(217, 100, 58);

  for (let x = marge; x < width - marge; x += grille * 55) {
    for (let y = marge; y < height - marge; y += grille * 5) {

      let paramX = x * zoom;
      let paramY = y * zoom;

      let noise3d = noise(paramX, paramY, temps);

      let tailleTexte = map(noise3d, 0, 1, 6, 55);
      textSize(tailleTexte);

      
      text('TELEVISION RULES THE NATION', x+ noise3d*10, y);
    }
  }
}

function grille5() { //triangles
  let level = amp.getLevel();      
  temps += level * lissage;   
  
  
  if (invertColors) {
    background(0); // noir quand inversé
  } else {
    let accel = map(timeCode, 0, sound.duration(), 0.2, 5); 
    bgLum += accel;
    if (bgLum > 70) bgLum = 10;
    background(352, 100, bgLum); // rouge normal
  }


  let espacement = 85;             
  let tailleMin = 0;
  let tailleMax = 95;              

  noStroke();

  let ix = 0;
  for (let x = marge-100; x < width - marge+100; x += espacement/1.6) {
    let iy = 0;
    for (let y = marge-100; y < height - marge+100; y += espacement) {

 
      let paramX = x * zoom;
      let paramY = y * zoom;
      let n = noise(paramX, paramY, temps)*1.4;

     
      let taille = map(n, 0, 1, tailleMin, tailleMax) + level * 15;

    
     if (invertColors) {
        fill(352,100, bgLum); // rouge HSL
      } else {
        fill(0);            // noir
      }

      push();
      translate(x, y);

    
      if ((ix + iy) % 2 === 1) {
        rotate(PI);
      }

      let h = taille;      
      let b = taille;      
      triangle(0, -h / 2,-b / 2, h / 2,b / 2, h / 2);

      pop();
      iy++;
    }
    ix++;
  }
}


function grille6(){
  let level = amp.getLevel()*4;
     
      temps = temps+level*lissage; 

  if (positionsImages.length === 0) {
    let spacingX = grille*15;
    let spacingY = grille*6;

    for (let x = marge-1000; x < width - marge; x += spacingX) {
      for (let y = marge-1000; y < height - marge; y += spacingY) {
        let offsetX = random(-grille*3, grille*3);
        let offsetY = random(-grille*2, grille*2);
        positionsImages.push({x: x + offsetX, y: y + offsetY});
      }
    }
  }

  // Affichage des images aux positions fixes
  for (let pos of positionsImages) {
  let paramX = pos.x * zoom;
    let paramY = pos.y * zoom;
    let n = noise(paramX, paramY, temps)*3.15;  

  
    let c = map(n, 0, 1, 0, 100);
    tint(0,0,c); 

    image(imgListe, pos.x, pos.y, tailleImages, tailleImages);
  }

  noTint(); // réinitialise le tint pour les prochains dessins
  }



  function grille7(){


    let ecart = 300// modifier cette variable pour avoir de plus grandes variations
let level = amp.getLevel();
   temps = temps+level*lissage;
  //  background(255)
 for (let y = marge; y <height-marge; y+=grille*3) {
    beginShape()
    strokeWeight(4)
    for (let x = marge; x<width-marge; x+=grille*3) {
      stroke(0,100,46)
      strokeJoin(BEVEL);
       noFill()
      
       let paramX=x*zoom;
       let paramY =y*zoom;
       let noise3d = noise(paramX,paramY,temps)*1.7//obtenir des valeurs négatives et positives
       noise3d = map(noise3d,0,1,ecart*-1,ecart)
       noise3d = round(noise3d / 15) * 10;
      
     if(noise3d>0.5 || x>width-grille-marge-0.5 || x==marge){
            vertex(x,y+noise3d);// desssiner chaque points de la ligne
     }
 }
endShape()
  }
  }



  




function effetL() {
  if (!lumieres) return; 

  
  let bass = fft.getEnergy(20, 200);       
  let mids = fft.getEnergy(400, 2000);     
  let highs = fft.getEnergy(8000, 16000);  

  let threshold = 180; 

 
  if (bass > threshold || mids > threshold || highs > threshold) {
  
  let choix = floor(random(3));
  let c;
  if (choix === 0) c = color(230, 100, random(40,90)); // bleu
  else if (choix === 1) c = color(352, 100, random(40,90)); // rouge
  else c = color(0, 0, 100); // blanc

  
  let x1 = random(width);
  let y1 = 0;
  let x2 = random(width);
  let y2 = height;

  // Dessiner ligne avec opacité fade out
  let startTime = millis();
  let duration = 5000; // 1 seconde
  let fade = () => {
    let elapsed = millis() - startTime;
    if (elapsed > duration) return; 
    let alpha = map(elapsed, 0, duration, 0.6, 0);
    c.setAlpha(alpha);
    strokeWeight(random(8,35));
    stroke(c);
    line(x1, y1, x2, y2);
  };

  fade();
}
}
let positionsImages = []; 
let tailleImages = 120;   




