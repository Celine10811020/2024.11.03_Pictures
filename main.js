var number;
var PICTURE_NUM = 21;

$('.image').show();
$('.previous').show();
$('.next').show();

$('.previous').on('click', goPrevious);
$('.next').on('click', goNext);

document.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowLeft') {
    goPrevious();
  }else if (e.key === 'ArrowRight') {
    goNext();
  }
});

window.onload = function() {
  number = 1

  initialization();
  showPicture();
};

function showPicture()
{
  var image = document.getElementById("image");

  image.src = "./picture/20241103 (" + number + ").jpg";

  document.getElementById('descript').innerHTML = Description[number];

  console.log(date.value + " " + number);
}

function goPrevious()
{
  if(number > 1)
  {
    number--;
  }

  showPicture();
}

function goNext()
{
  if(number < PICTURE_NUM)
  {
    number++;
  }else
  {
    return;
  }

  showPicture();
}
