/* Original illustrations drawn in Canvas; no external images, fonts or libraries. */
(function(){
  const P={dark:"#152d24",dark2:"#20392d",green:"#60836a",gold:"#c1a269",ivory:"#e6d8b6",soft:"#a49e83",shadow:"#6a7564"};
  function stroke(c,d,color,width=1){c.strokeStyle=color;c.lineWidth=width;c.lineJoin="round";c.lineCap="round";c.stroke(new Path2D(d))}
  function fill(c,d,color){c.fillStyle=color;c.fill(new Path2D(d))}
  function circle(c,x,y,r,color,sw=0){c.beginPath();c.arc(x,y,r,0,Math.PI*2);if(sw){c.strokeStyle=color;c.lineWidth=sw;c.stroke()}else{c.fillStyle=color;c.fill()}}
  function line(c,x1,y1,x2,y2,color,w=1){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
  function seed(n){return function(){n=(1664525*n+1013904223)>>>0;return n/4294967296}}
  function background(c,w,h,seedVal){
    let g=c.createRadialGradient(w*.5,h*.46,10,w*.5,h*.46,w*.63);
    g.addColorStop(0,"#3b5440");g.addColorStop(.58,"#20392e");g.addColorStop(1,"#152b23");c.fillStyle=g;c.fillRect(0,0,w,h);
    let r=seed(seedVal);
    for(let i=0;i<4100;i++){c.fillStyle=i%2?"rgba(225,213,179,.04)":"rgba(4,13,9,.07)";c.fillRect(r()*w,r()*h,.4+r()*1.7,.4+r()*1.7)}
  }
  function halo(c,x,y,r){circle(c,x,y,r,"#ba9b5c",1.1);circle(c,x,y,r-6,"#c0a66f64",.65);circle(c,x,y,r+12,"#bd9f6250",.8);for(let i=0;i<48;i++){let a=i*Math.PI/24;line(c,x+(r+7)*Math.cos(a),y+(r+7)*Math.sin(a),x+(r+13)*Math.cos(a),y+(r+13)*Math.sin(a),"#ba9b5c70",.65)}}
  function snake(c,d,head,angle,shade){
    stroke(c,d,"#101f19",23);stroke(c,d,shade,17);stroke(c,d,"#ddc38b55",1.6);c.save();c.translate(head[0],head[1]);c.rotate(angle);
    fill(c,"M-15 -8 Q-2 -14 12 -5 Q17 0 12 5 Q0 14 -15 8 Q-20 0 -15 -8Z",shade);stroke(c,"M-13 -7 Q0 -11 12 -4 Q16 0 12 4 Q0 11 -13 7","#bbac77",.85);
    circle(c,6,-4,1.8,"#e0c486");circle(c,6,4,1.8,"#e0c486");circle(c,6,-4,.8,"#192b21");circle(c,6,4,.8,"#192b21");stroke(c,"M13 0 L23 0 M23 0 l5 -3 M23 0 l5 3","#bd9b6d",1.1);c.restore();
  }
  function medusa(c){
    c.save();c.translate(22,23);c.scale(.94,.94);c.translate(15,-9);
    halo(c,400,272,218);circle(c,400,272,196,"#c4a36622",.9);
    // Sculpted mantle silhouette
    fill(c,"M159 601 Q185 533 269 500 L343 470 L343 408 L455 407 L465 469 Q550 496 585 526 Q636 565 648 601Z","#a7a58d");
    fill(c,"M159 601 Q188 537 270 509 Q307 496 340 476 L368 494 Q410 532 464 477 Q568 506 610 560 L648 601Z","#788470");
    fill(c,"M176 602 Q212 557 268 526 L330 506 Q373 584 394 601Z","#d0c9aa");
    fill(c,"M410 601 Q450 551 474 492 Q553 516 619 601Z","#b3b49b");
    for(let j=0;j<7;j++){stroke(c,"M"+(205+j*18)+" 600 Q"+(250+j*17)+" 554 "+(303+j*5)+" 521","#596c5a",1.5);stroke(c,"M"+(458+j*15)+" 600 Q"+(479+j*12)+" 566 "+(482+j*4)+" 520","#657663",1.4)}
    // Serpentine crown, dark mass.
    fill(c,"M272 342 Q220 293 234 210 Q221 158 275 128 Q293 92 353 93 Q391 62 449 93 Q507 89 532 139 Q561 171 563 218 Q591 268 527 348Z","#243f30");
    const snakes=[
      ["M305 306 C160 330 176 222 224 213 S212 157 139 194 S85 155 119 134",[119,134],-.65,"#55765b"],
      ["M290 225 C193 175 198 111 258 109 S305 63 257 44",[257,44],-2.6,"#738a67"],
      ["M341 167 C285 118 308 34 369 55 S412 19 386 8",[386,8],-2.6,"#7b8561"],
      ["M396 133 C389 64 475 43 502 95 S577 83 561 42",[561,42],-1.7,"#647f59"],
      ["M493 180 C590 158 607 103 558 116 S630 180 654 119",[654,119],-1.2,"#57765c"],
      ["M521 256 C616 238 641 216 619 176 S693 169 706 205",[706,205],1.3,"#7c936c"],
      ["M518 306 C625 294 635 352 606 369 S649 421 688 388",[688,388],-.6,"#566e52"],
      ["M276 322 C225 337 194 379 165 350 S104 370 112 411",[112,411],1.3,"#6e865f"],
      ["M319 173 C348 108 421 127 410 83 S340 80 336 113",[336,113],1.6,"#708e68"],
      ["M437 138 C473 94 540 154 510 184 S470 187 484 162",[484,162],-1,"#93a07c"]
    ];
    snakes.forEach(s=>snake(c,...s));
    // Neck in marble.
    let neck=c.createLinearGradient(338,0,472,0);neck.addColorStop(0,"#c4c0a1");neck.addColorStop(.62,"#dfd0ad");neck.addColorStop(1,"#78816e");
    fill(c,"M349 385 Q356 454 340 476 Q385 517 403 514 Q446 502 466 474 Q451 437 452 385Z",neck);
    stroke(c,"M354 423 Q366 469 385 486 M449 424 Q437 478 416 490","#78816f",1.8);
    // Face, broad brow and classical nose.
    let face=c.createLinearGradient(274,144,539,401);face.addColorStop(0,"#efe2c5");face.addColorStop(.48,"#d9cbae");face.addColorStop(.72,"#b3b39a");face.addColorStop(1,"#737e6d");
    fill(c,"M294 202 Q302 168 332 158 Q374 129 421 149 Q476 143 507 188 Q529 215 518 269 L508 324 Q500 361 465 400 Q440 433 403 440 Q370 434 339 406 Q304 375 291 336 Q270 288 283 244Z",face);
    fill(c,"M496 195 Q529 238 518 269 L508 324 Q501 364 465 400 Q437 430 414 437 Q462 386 475 347 Q481 310 476 276 Q501 237 496 195Z","#8c9780aa");
    // Hair at forehead and winding temple tendrils.
    fill(c,"M288 252 Q282 218 300 188 Q308 161 339 155 Q365 128 398 150 Q427 130 457 151 Q494 164 510 195 Q478 179 455 181 L427 165 Q409 190 386 181 Q367 173 359 164 Q333 178 321 201 Q303 216 288 252Z","#354d38");
    stroke(c,"M298 215 Q319 165 364 156 Q401 188 427 164 Q457 160 481 180","#8d9f75",2);
    // ears
    fill(c,"M286 269 Q255 258 270 297 Q275 327 295 323Z","#b5b49b");stroke(c,"M279 281 Q274 301 289 308","#7d8976",1.6);
    fill(c,"M513 269 Q540 255 535 293 Q527 325 510 324Z","#87927b");stroke(c,"M529 274 Q532 299 518 310","#596c5a",1.7);
    // brow, eyes, nose, mouth
    stroke(c,"M312 255 Q339 235 368 252 M433 254 Q466 234 493 256","#465b49",5);
    fill(c,"M312 274 Q340 252 369 274 Q339 294 312 274Z","#586a55");
    fill(c,"M432 274 Q465 252 493 274 Q465 294 432 274Z","#586a55");
    fill(c,"M318 275 Q340 264 363 275 Q340 285 318 275Z","#ede1c0");
    fill(c,"M438 275 Q465 264 487 275 Q465 285 438 275Z","#e2d6b2");
    circle(c,342,275,6.2,"#647a61");circle(c,465,275,6.2,"#647a61");circle(c,342,275,3.2,"#243b2b");circle(c,465,275,3.2,"#243b2b");circle(c,340,273,1.1,"#f5e4c0");circle(c,463,273,1.1,"#f5e4c0");
    stroke(c,"M387 267 Q381 301 373 317 Q382 328 394 322 M414 265 Q418 300 429 317 Q418 330 408 322","#7c826c",1.8);
    stroke(c,"M394 325 Q401 329 409 325","#626e5d",2);
    fill(c,"M367 359 Q385 349 399 354 Q416 347 437 360 Q408 368 401 367 Q385 368 367 359Z","#7e806b");
    stroke(c,"M367 359 Q396 364 437 360","#5b6d5a",1.5);
    stroke(c,"M382 381 Q402 386 420 379","#87917b",1.4);
    stroke(c,"M304 302 Q315 333 339 348 M502 302 Q491 335 472 350","#87947d",1);
    // Marble fracture around eye and cheek.
    stroke(c,"M486 166 L463 195 L472 215 L452 238 L464 247 L454 267 M472 215 L496 213 L505 229 M447 313 L435 339 L453 349 L441 367 L449 386","#63735e",1.2);
    stroke(c,"M448 314 L441 331 M463 195 L447 202","#f7e2bb",.9);
    // Fine hatching on shaded cheek and shoulders.
    for(let i=0;i<17;i++){let x=475-i*.9,y=305+i*3.1;line(c,x,y,x-9-i*.35,y+17,"#61735f40",.9)}
    for(let i=0;i<11;i++){line(c,288+i*2,296+i*4,301+i*2,310+i*4,"#7e806148",.8)}
    // Two final serpents frame the portrait.
    snake(c,"M296 209 C250 195 246 260 290 273 S273 362 250 348",[250,348],-2.9,"#647c5e");
    snake(c,"M498 198 C553 189 571 245 521 272 S552 338 582 312",[582,312],-.6,"#71876a");
    // Plinth
    fill(c,"M175 601 L625 601 L641 617 L160 617Z","#83917b");fill(c,"M160 617 L641 617 L641 628 L160 628Z","#415b49");
    line(c,160,617,641,617,"#d9c28a",1.3);
    c.restore();
  }
  function lover(c){
    halo(c,400,310,218);
    // profile silhouette, partially hidden by shield
    fill(c,"M145 620 Q157 516 258 475 L310 438 L307 374 Q262 314 291 220 Q308 165 371 160 Q432 154 466 205 L484 247 L500 268 L478 278 L474 312 L456 333 L439 351 L433 437 Q498 462 555 516 L592 620Z","#c8ba99");
    fill(c,"M276 256 Q257 195 299 155 Q352 105 423 144 Q472 170 480 223 L447 220 L415 191 L363 198 L333 249Z","#6d8066");
    stroke(c,"M277 254 Q268 186 310 157 Q347 132 388 144","#cfb67a",2);
    stroke(c,"M430 251 Q451 244 465 251 M459 250 l8 1 M457 311 Q468 310 474 307","#566953",3);
    fill(c,"M293 435 Q331 479 384 484 Q426 468 439 438 L480 461 L475 619 L170 619 Q178 514 293 435Z","#7e8b70");
    // sword behind shield
    fill(c,"M619 111 L640 86 L659 113 L651 482 L635 510 L620 483Z","#bcbfa6");
    stroke(c,"M640 114 L640 484","#596e58",2);
    fill(c,"M585 481 L691 481 L691 494 L585 494Z","#c1a269");fill(c,"M632 494 L644 494 L644 565 L632 565Z","#786a4f");
    circle(c,512,435,163,"#253f31");circle(c,512,435,147,"#b8a66e",2);circle(c,512,435,137,"#8c9c78",1);
    for(let i=0;i<24;i++){let a=i*Math.PI/12;line(c,512+145*Math.cos(a),435+145*Math.sin(a),512+157*Math.cos(a),435+157*Math.sin(a),"#cfb87c",1.5)}
    circle(c,512,435,58,"#b4ab7e");circle(c,512,435,46,"#788a68",1);circle(c,512,435,10,"#d0bb80");
    stroke(c,"M512 378 L512 493 M454 435 L570 435","#6a7c60",1);
    // decorative stars
    for(const [x,y] of [[127,199],[679,335],[164,398]]){line(c,x-5,y,x+5,y,P.gold,1);line(c,x,y-5,x,y+5,P.gold,1)}
  }
  function world(c){
    halo(c,402,306,220);
    // branches, petrified bird and stones
    stroke(c,"M102 546 Q250 476 389 523 Q502 484 702 546","#9caa83",6);stroke(c,"M248 505 Q219 457 173 449 M567 516 Q628 465 673 468","#a9b48b",2.3);
    fill(c,"M302 468 Q346 424 345 374 Q289 349 234 319 Q272 316 334 327 Q306 300 277 275 Q334 270 367 298 Q393 251 457 263 Q512 270 531 303 L566 311 L536 324 Q532 366 499 382 Q473 422 430 438 L416 486 L381 487 L390 449 Q340 472 302 468Z","#cfc3a0");
    fill(c,"M333 326 Q395 306 434 349 Q423 401 367 431 Q374 373 333 326Z","#9fa88c");
    for(let i=0;i<6;i++)stroke(c,"M"+(348+i*8)+" "+(333+i*4)+" Q"+(390+i*4)+" 360 "+(371+i*4)+" "+(407-i*1.8),"#61745e",1.6);
    circle(c,504,304,5,"#425a47");circle(c,505,303,1.4,"#e5daba");
    stroke(c,"M473 280 L464 301 L477 315 L462 334 L471 357 M464 301 L448 306","#66765f",1.6);
    // hovering bee, etched
    c.save();c.translate(229,231);c.rotate(.15);c.beginPath();c.ellipse(0,0,25,14,0,0,Math.PI*2);c.fillStyle="#c4aa68";c.fill();for(let x=-15;x<=8;x+=10)line(c,x,-11,x,11,"#5c6a4d",3);
    c.beginPath();c.ellipse(-8,-20,9,20,-.5,0,Math.PI*2);c.strokeStyle="#cbd3b5";c.lineWidth=1.7;c.stroke();c.beginPath();c.ellipse(8,-18,9,19,.45,0,Math.PI*2);c.stroke();c.restore();
    fill(c,"M197 556 L235 507 L279 537 L286 566Z","#89967b");
    fill(c,"M510 560 L545 505 L594 516 L617 572Z","#adb498");
    fill(c,"M326 560 L383 527 L423 560 L410 590 L341 586Z","#b3bba0");
    fill(c,"M547 506 L568 546 L617 572 L594 516Z","#788970");
    stroke(c,"M346 561 L383 547 L398 561 L391 584 M545 505 L557 525 L550 541","#536b53",1.2);
  }
  function mirror(c){
    halo(c,400,306,215);
    // reflection as a small bust within a fractured mirror
    c.save();c.translate(400,314);c.beginPath();c.ellipse(0,0,162,230,0,0,Math.PI*2);c.fillStyle="#a99261";c.fill();c.beginPath();c.ellipse(0,0,145,212,0,0,Math.PI*2);c.fillStyle="#6b8275";c.fill();c.clip();c.translate(-400,-314);
    c.globalAlpha=.74;c.save();c.translate(139,110);c.scale(.66,.66);medusa(c);c.restore();c.globalAlpha=1;
    stroke(c,"M307 101 L390 223 L362 283 L453 345 L414 411 L506 532 M390 223 L504 195 M362 283 L254 393 M453 345 L533 320","#e0d3ae",2.4);c.restore();
    fill(c,"M385 522 L415 522 L427 604 L373 604Z","#b9a16d");fill(c,"M335 599 L466 599 L487 618 L316 618Z","#a58f60");
  }
  function draw(canvas,type){
    if(!canvas)return;
    const w=800,h=650;canvas.width=w;canvas.height=h;
    const c=canvas.getContext("2d");background(c,w,h,314);
    if(type==="medusa")medusa(c);else if(type==="lover")lover(c);else if(type==="mirror")mirror(c);else world(c);
    // subtle line frame and corners
    c.strokeStyle="#b4996149";c.lineWidth=1;c.strokeRect(14,14,w-28,h-28);
    for(const [x,y,sx,sy] of [[23,23,1,1],[w-23,23,-1,1],[23,h-23,1,-1],[w-23,h-23,-1,-1]]){line(c,x,y,x+sx*28,y,"#bfa469",1);line(c,x,y,x,y+sy*28,"#bfa469",1)}
  }
  window.drawMedusaArt=draw;
})();
