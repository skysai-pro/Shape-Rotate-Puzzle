window.InitUserScripts = function()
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
window.Script2 = function()
{
  var player = GetPlayer();
var rotation = player.GetVar('rotation');
var duration = player.GetVar('duration');
var targetShape = player.GetVar('targetShapeA');

var target = document.querySelector('[data-acc-text="' + targetShape + '"]');

if (!target) return;

var current = target._rotDeg || 0;
current += rotation;
target._rotDeg = current;

gsap.to(target, {
    duration: duration,
    rotation: current,
    ease: 'power2.inOut'
});
}

window.Script3 = function()
{
  var player = GetPlayer();
var rotation = player.GetVar('rotation');
var duration = player.GetVar('duration');
var targetShape = player.GetVar('targetShapeB');

var target = document.querySelector('[data-acc-text="' + targetShape + '"]');

if (!target) return;

var current = target._rotDeg || 0;
current += rotation;
target._rotDeg = current;

gsap.to(target, {
    duration: duration,
    rotation: current,
    ease: 'power2.inOut'
});
}

window.Script4 = function()
{
  var player = GetPlayer();
var rotation = player.GetVar('rotation');
var duration = player.GetVar('duration');
var targetShape = player.GetVar('targetShapeC');

var target = document.querySelector('[data-acc-text="' + targetShape + '"]');

if (!target) return;

var current = target._rotDeg || 0;
current += rotation;
target._rotDeg = current;

gsap.to(target, {
    duration: duration,
    rotation: current,
    ease: 'power2.inOut'
});
}

window.Script5 = function()
{
  var player = GetPlayer();
var rotation = player.GetVar('rotation');
var duration = player.GetVar('duration');
var targetShape = player.GetVar('targetShapeD');

var target = document.querySelector('[data-acc-text="' + targetShape + '"]');

if (!target) return;

var current = target._rotDeg || 0;
current += rotation;
target._rotDeg = current;

gsap.to(target, {
    duration: duration,
    rotation: current,
    ease: 'power2.inOut'
});
}

window.Script6 = function()
{
  var player = GetPlayer();
var rotation = player.GetVar('rotation');
var duration = player.GetVar('duration');
var targetShape = player.GetVar('targetShapeE');

var target = document.querySelector('[data-acc-text="' + targetShape + '"]');

if (!target) return;

var current = target._rotDeg || 0;
current += rotation;
target._rotDeg = current;

gsap.to(target, {
    duration: duration,
    rotation: current,
    ease: 'power2.inOut'
});
}

window.Script7 = function()
{
  var player = GetPlayer();
var rotation = player.GetVar('rotation');
var duration = player.GetVar('duration');
var targetShape = player.GetVar('targetShapeF');

var target = document.querySelector('[data-acc-text="' + targetShape + '"]');

if (!target) return;

var current = target._rotDeg || 0;
current += rotation;
target._rotDeg = current;

gsap.to(target, {
    duration: duration,
    rotation: current,
    ease: 'power2.inOut'
});
}

window.Script8 = function()
{
  var player = GetPlayer();
var rotation = player.GetVar('rotation');
var duration = player.GetVar('duration');
var targetShape = player.GetVar('targetShapeG');

var target = document.querySelector('[data-acc-text="' + targetShape + '"]');

if (!target) return;

var current = target._rotDeg || 0;
current += rotation;
target._rotDeg = current;

gsap.to(target, {
    duration: duration,
    rotation: current,
    ease: 'power2.inOut'
});
}

window.Script9 = function()
{
  var player = GetPlayer();
var rotation = player.GetVar('rotation');
var duration = player.GetVar('duration');
var targetShape = player.GetVar('targetShapeH');

var target = document.querySelector('[data-acc-text="' + targetShape + '"]');

if (!target) return;

var current = target._rotDeg || 0;
current += rotation;
target._rotDeg = current;

gsap.to(target, {
    duration: duration,
    rotation: current,
    ease: 'power2.inOut'
});
}

};
