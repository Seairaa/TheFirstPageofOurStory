
function scrollToStory() {
  document.getElementById('story').scrollIntoView({
    behavior: 'smooth'
  });
}

function showLetter() {
  const letter = document.getElementById('letter');

  if (letter.style.display === 'block') {
    letter.style.display = 'none';
  } else {
    letter.style.display = 'block';
  }
}
