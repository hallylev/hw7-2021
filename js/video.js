var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window")

	let video = document.querySelector(".video#player1");
	video.autoplay = false; 
	console.log("Autoplay is set to false")
	video.loop = false;
	console.log("Loop is set to false")

	document.querySelector("#play").addEventListener("click", function() {
 		console.log("Play Video"); 
		video.play();  
		document.querySelector("#volume").innerHTML = video.volume * 100 + "%"; 
	});
	
	document.querySelector("#pause").addEventListener("click", function() {
 		console.log("Pause Video");
		video.pause(); 
	});

	document.querySelector("#slower").addEventListener("click", function() {
		video.playbackRate = video.playbackRate * 0.9;  
		console.log("Slow down video");
		console.log("Speed is " + video.playbackRate);
	}); 

	document.querySelector("#faster").addEventListener("click", function() {
		video.playbackRate = video.playbackRate / 0.9;  
		console.log("Speed up video");
		console.log("Speed is " + video.playbackRate);
	});

	document.querySelector("#skip").addEventListener("click", function() {  
		let advancedTime = video.currentTime + 10 ; 
		if (advancedTime > video.duration){
			video.currentTime = 0; 
		} else {
			video.currentTime = advancedTime; 
		}
		console.log("Skip Ahead");
		console.log("Video current time is " + video.currentTime);
	});
	
	document.querySelector("#mute").addEventListener("click", function() { 
		if (video.muted == false ) {
			video.muted = true; 
			document.querySelector("#mute").innerHTML = "Unmute"; 
			console.log("Mute");

		} 
		else {
			video.muted = false; 
			document.querySelector("#mute").innerHTML = "Mute"; 
			console.log("Unmute");

		}	

	});

	document.querySelector("#slider").addEventListener("change", function() {
		var output = document.querySelector("#volume");
		console.log(this.value); 
		output.innerHTML = this.value  + "%"; 
		video.volume = this.value / 100; 
		
	});   

	document.querySelector("#vintage").addEventListener("click", function() { 
		var element = document.querySelector("#player1");
  		element.classList.add("oldSchool"); 
		console.log("Old school")
	}); 

	document.querySelector("#orig").addEventListener("click", function() { 
		var element = document.querySelector("#player1");
  		element.classList.remove("oldSchool"); 
		console.log("Original")
	});


});







