function moveRandomEl(elm) //elm is the element that will move
{
    elm.style.position="absolute"; //"absolute Makes element movable freely on screen. without it top and left wont work
    elm.style.top=Math.floor(Math.random()*90+5)+"%"; //vertical //*90+5 to change the range of the number formed by math.random() and avoid it going to edges
    elm.style.left=Math.floor(Math.random()*90+5)+"%";//horizontal
}

const moveRandom = document.querySelector("#move-random"); //#move-random is the id of the no button that we want to go here and there

if (moveRandom) {
    moveRandom.addEventListener("mouseenter", function(e) {
        moveRandomEl(e.target);
    });
}

//element.addEventListener(event, function)
//mouseenter- it is an event type- hover of mouse is the event
// funtion(e) is the callback function
//When mouse enters this element, run this function.”
//e.target----The element that was hovered 

/*
e is the event object.

It is automatically created by the browser.

It contains information about the event, like:

Which element was involved

Mouse position

Keyboard key

Time

Type of event

Example:

console.log(e);


You’ll see something like:

MouseEvent { type: "mouseenter", target: <a>, clientX: 120, ... }


So:

👉 e = full report of what happened.

✅ 2️⃣ What is e.target?

Inside the event object:

e.target


means:

“The element on which the event happened.”

In your case:

<a id="move-random">no</a>
*/