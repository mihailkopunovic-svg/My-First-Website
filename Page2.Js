document.getElementById("giftBtn").onclick = function() {

    // 🎉 CONFETTI BURST
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });

    // 🎁 Wait a bit, then open game
    setTimeout(() => {
        window.open("https://www.roblox.com/games/79492515020963/Tomass-Atrocity-Of-A-Birthday-Gift", "_blank");
    }, 1200);
};