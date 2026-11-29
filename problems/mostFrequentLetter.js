const getFrequency = function (string) {
    const frequency = {};

    for (const char of string) {
        frequency[char] = (frequency[char] || 0) + 1;
    }

    return frequency;
};

const getMostFrequentLetter = function (frequency) {
    const letter = Object.keys(frequency);
    const counts = Object.values(frequency);
    const maxCount = Math.max(...counts);
    const maxIndex = counts.indexOf(maxCount);

    return letter[maxIndex];
};

const string = "hello";
const frequency = getFrequency(string);
const mostFrequentLetter = getMostFrequentLetter(frequency);

console.log(mostFrequentLetter);



// const getFrequency = function (string) {
//     const frequency = {};

//     for (const char of string) {
//         frequency[char] = (frequency[char] || 0) + 1;
//     }

//     return frequency;
// };

// const getMostFrequentLetter = function (frequency) {
//     let maxCount = 0;
//     let mostFrequentLetter = "";

//     for (const letter in frequency) {
//         if (frequency[letter] > maxCount) {
//             maxCount = frequency[letter];
//             mostFrequentLetter = letter;
//         }
//     }

//     return mostFrequentLetter;
// };

// const string = "hello";
// const frequency = getFrequency(string);
// const mostFrequentLetter = getMostFrequentLetter(frequency);

// console.log(mostFrequentLetter); 