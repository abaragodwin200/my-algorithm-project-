function analyzingSentence() {
    const sentence = document.getElementById("sentence").value;

    let charCount = 0;
    let wordCount = 0;
    let vowelCount = 0;


    for (let i = 0; i < sentence.length; i++) {
        let ch = sentence[i];

        if (ch === ".") break;

        charCount++;

        if ("aeiouAEIOU".includes(ch)) {
            vowelCount++;
        }

        if (ch === " ") {
            wordCount++;
        }

    }

    wordCount++;

    document.getElementById("result").innerHTML = `<b>Sentence length:</b> ${charCount}<br>
    <b>Words:</b> ${wordCount}<br>
    <b>Vowels:</b> ${vowelCount}`;

}

