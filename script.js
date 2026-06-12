const notes = {

1: "I am far from the richest person in the world. But you make me feel like I have a fighting chance to be the richest woman. When you look up at me during a day well spent together, with the most intoxicating loving eyes, and a firm arm wrapped around me sharing each others heat, I feel like the richest girl in the world. I’d do anything for just another second I get to spend in your gaze. ",

2: "For as long as the blood in my veins continue their course and my brain remains to function, you will always be loved in the purest, most inexhaustible form. There's familial love whose foundation lies in blood, and brotherly love whose foundation lay in shared experiences or passion, but the love I feel for you is entirely untethered to myself, boundless and exquisite and entirely unconditional.  ",

3: "Nobody's path is without its rocks and thorns, it's an unfortunate and necessary truth that is done mostly alone. I have stumbled and fallen and gotten up countless times, even after the many days I did not want to. The world tests you, and the people met along the way can often be cruel. But If I were to be plucked off of my trail and redirected to the very beginning, I’d walk through every painful part of it again if I knew you were there waiting at the end of it. Everything is as it should be, and I find it so beautiful how far I came to be here, how much happiness was at the end of a tunnel I did not see light within.  ",

4: "You possess the kind of natural beauty that goes beyond how you look in a certain color or sweater, you make me feel like an outsider to the world of competitive luring, uninterested in even viewing another in such a way. I am so enamoured with you and you alone. ",

5: " I’m still growing up into the one that you call your love. Every argument, every set back, everything is necessary. At the end of the day we are just two young people, trying to get it all right because we both truly care for each other. That’s all anyone could ask for. ",

6: " I love the way you talk, your use of words. I could listen to you talk till the end of the world. You are so uniquely alluring, and I hope you understand that no one else alive wears a smile like you do.  ",

7: "And you're charming, you are so goddamn charming. I can't get you out of my head, but the best things are those things that you can’t seem to ever forget.   ",

8: "I value your existence and heart so highly. Everytime I look at you I am reminded of how worthy you are holding onto. You bring out a part of me I am proud of, one more excited for avenues of life I never even knew of, you make me feel safe and push me towards growth so I am someone worthy of helping you hold all of your burdens.  ",

9: "I am so excited for what the future holds for us. For when we grow beyond what we dreamt for ourselves, beyond what either of us ever expected to get ourselves into.  ",

10: "You mean the world to me, fitting as it brought us together. Everything just needed to happen exactly right. You were someone I didn’t know I needed in a time I didn’t want to need anyone and I couldn’t be more thankful. ",

11: `Depollute me, pretty baby ˚˖𓍢ִ໋🦢˚
Suck the rot right out of my bloodstream
Oh dilute me, gentle angel
Water down what I call being grateful
Oh you kissed me, just to kiss me
Not to take me home
It was simple, it was sweetness ⋆˚࿔
It was good to know`,

12: "You make me want to embrace more of myself. You bring out a childish crafty lover girl in me that I haven’t seen in a while. These past four months have felt so rich and lavishly spent, and I can’t wait for what memories are in store for us this following semester. "

};

function showNote(number) {

    document.getElementById("noteText").innerText =
        notes[number];

    document.getElementById("popup").style.display =
        "block";
}

function closeNote() {

    document.getElementById("popup").style.display =
        "none";
}

