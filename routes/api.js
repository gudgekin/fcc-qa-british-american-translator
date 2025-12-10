'use strict';

const Translator = require('../components/translator.js');

module.exports = function (app) {
  
  const translator = new Translator();

  app.route('/api/translate')
    .post((req, res) => {
      
      const { text, locale } = req.body;

    console.log("POST /api/translate body:", req.body); // <-- debug line

      // 1. Empty text
      if (text === '') {
        return res.json({ error: 'No text to translate' });
      }

      // 1. Required fields
      if (!text || !locale) {
        return res.json({ error: 'Required field(s) missing' });
      }



      // 3. Invalid locale
      if (locale !== 'american-to-british' && locale !== 'british-to-american') {
        return res.json({ error: 'Invalid value for locale field' });
      }

      // 4. Translate
      let translation;
      if (locale === 'american-to-british') {
        translation = translator.americanToBritish(text);
      } else {
        translation = translator.britishToAmerican(text);
      }

      // 5. Check if translation is identical
      if (translation === text) {
        translation = 'Everything looks good to me!';
      }

      // 6. Return response
      res.json({
        text,
        translation
      });
      
    });
};
