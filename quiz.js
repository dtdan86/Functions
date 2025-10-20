// JavaScript Document
var questions = [
 ['How many moons does Earth have?', 1],
 ['How many moons does Saturn have?',31],
 ['How many moons does Venus have?', 0]
];

function quizgame() {
	var score=0;
	for (var i=0; i<questions.length; i++) {
		var count = 3
		while (count > 0) {
			var answer = prompt(questions[i][0],'');

			 if (answer == questions[i][1]) {
				 score += count;
				 var alertMessage = 'Correct! You earned ' + count; 
				 if (i == 2) {
					 alertMessage += '. You completed the quiz game.';
				 } else {
					 alertMessage += '. Next question.';

				 }
				alert(alertMessage);
				 count = 0;
			 } else {			
				 count--;
				 if (count > 0) {
					 alert('Wrong! Try again');
				 } else {
					if (i < 2) {
						alert('Wrong! Next question.')
					} else {
						alert('Wrong! You completed the quiz game.')
					}		
				 }
			 }  
		}
	}
	return score;
}

var message = 'You got ' + quizgame();
message += ' points.'
document.write('<p>' + message + '</p>');

