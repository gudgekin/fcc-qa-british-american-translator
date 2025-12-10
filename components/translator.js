const americanOnly = require('./american-only.js');
const americanToBritishSpelling = require('./american-to-british-spelling.js');
const americanToBritishTitles = require("./american-to-british-titles.js")
const britishOnly = require('./british-only.js')

class Translator {

  americanToBritish(text) {

    let result = text;

    // Combine dictionaries manually
    const dictionary = {};

    // americanToBritishSpelling entries
    for (let word in americanToBritishSpelling) {
      dictionary[word] = americanToBritishSpelling[word];
    }

    // americanOnly entries
    for (let word in americanOnly) {
      dictionary[word] = americanOnly[word];
    }

    // sort multi-word phrases by length descending in 'keys'
    const keys = Object.keys(dictionary).sort(function(a, b) {
      return b.length - a.length;
    });

    // replace words/phrases
    keys.forEach(function(word) {

      const britishWord = dictionary[word];
      const regex = new RegExp('\\b' + word + '\\b', 'gi');
      // wrap replacement in <span> only if it actually changes
      const replacement = word.toLowerCase() !== britishWord.toLowerCase()
        ? `<span class="highlight">${britishWord}</span>`
        : britishWord;

      result = result.replace(regex, replacement);
    });

    // titles
    for (let title in americanToBritishTitles) {

      const britishTitle = americanToBritishTitles[title];
      const escapedTitle = title.replace(/\./g, '\\.');
      const regex = new RegExp(escapedTitle, 'gi');

      result = result.replace(regex, function(match) {

        // remove period
        let cleaned = match.endsWith('.') ? match.slice(0, -1) : match;

        // preserve capitalization and wrap in span
        if (cleaned[0] === cleaned[0].toUpperCase()) {
          return `<span class="highlight">${britishTitle.charAt(0).toUpperCase() + britishTitle.slice(1)}</span>`;
        } else {
          return `<span class="highlight">${britishTitle}</span>`;
        }

      }); 
    } // end titles

    // American time -> British time
    result = result.replace(/(\d{1,2}):(\d{2})/g, function(match, hours, minutes) {
      return `<span class="highlight">${hours}.${minutes}</span>`;
    });



    return result;

  } // end americanToBritish

  britishToAmerican(text) {
    
    let result = text;

    // Combine dictionaries manually
    const dictionary = {};

    // britishOnly entries
    for (let word in britishOnly) {
      dictionary[word] = britishOnly[word];
    }

    // Convert British spelling to American
    for (let word in americanToBritishSpelling) {
      const americanSpelling = word; // american word
      const britishSpelling = americanToBritishSpelling[word];
      dictionary[britishSpelling] = americanSpelling;
    }

    // sort multi-word phrases by length descending in 'keys'
    const keys = Object.keys(dictionary).sort(function(a, b) {
      return b.length - a.length;
    });

    // replace words/phrases
    keys.forEach(function(word) {
      const americanWord = dictionary[word];
      const regex = new RegExp('\\b' + word + '\\b', 'gi');
      result = result.replace(regex, function(match) {
        return `<span class="highlight">${americanWord}</span>`;
      });
    });

  // titles (britishToAmerican)
  for (let title in americanToBritishTitles) {
    const americanTitle = title;
    const britishTitle = americanToBritishTitles[title];
    const escapedTitle = britishTitle.replace(/\./g, '\\.');
    const regex = new RegExp('\\b' + escapedTitle + '\\b', 'gi');

    result = result.replace(regex, function(match) {
      // preserve capitalization
      const replacement = match[0] === match[0].toUpperCase()
        ? americanTitle.charAt(0).toUpperCase() + americanTitle.slice(1)
        : americanTitle;

      // wrap in highlight span
      return `<span class="highlight">${replacement}</span>`;
    });
  } // end titles (britishToAmerican)


    // British time -> American time
    result = result.replace(/(\d{1,2})\.(\d{2})/g, function(match, hours, minutes) {
      return `<span class="highlight">${hours}:${minutes}</span>`;
    });


    return result;

  } // end britishToAmerican


  translate(text, locale) {

    if (!text || !locale) {
      return { error: 'Required field(s) missing' };
    }

    if (text.trim() === '') {
      return { error: 'No text to translate' };
    }

    let translation;

    if (locale === 'american-to-british') {
      translation = this.americanToBritish(text);
    } else if (locale === 'british-to-american') {
      translation = this.britishToAmerican(text);
    } else {
      return { error: 'Invalid value for locale field' };
    }

    if (translation === text) {
      return { text, translation: "Everything looks good to me!" };
    }

    return { text, translation };

  } // end translate

}

module.exports = Translator;