function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6UJJQhVl5TI":
        Script1();
        break;
      case "6m5OGW0vuQr":
        Script2();
        break;
      case "6D6Bwfecv4L":
        Script3();
        break;
      case "5gQlUDCjWqp":
        Script4();
        break;
      case "5jBrseESnCt":
        Script5();
        break;
      case "66lZcLjacxf":
        Script6();
        break;
      case "5eV8AoYgjo0":
        Script7();
        break;
      case "6N08YMmXfIW":
        Script8();
        break;
      case "62w14lfD9c2":
        Script9();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  player.once(() => {
const target = object('5d8KIw4zMuT');
const duration = 750;
const easing = 'ease-out';
const id = '6WSdhL7Ys65';
const pulseAmount = 0.07;
const delay = 1250;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

};
