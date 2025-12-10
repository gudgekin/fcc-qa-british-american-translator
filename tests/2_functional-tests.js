const chai = require('chai');
const chaiHttp = require('chai-http');
const assert = chai.assert;
const server = require('../server.js');

chai.use(chaiHttp);

let Translator = require('../components/translator.js');

suite('Functional Tests', function() {

  // 1. Translation with text and locale fields
  test('Translation with text and locale fields', function(done) {
    chai.request(server)
      .post('/api/translate')
      .send({ text: "Mangoes are my favorite fruit.", locale: "american-to-british" })
      .end(function(err, res) {
        assert.equal(res.status, 200);
        assert.equal(res.body.text, "Mangoes are my favorite fruit.");
        assert.equal(res.body.translation, 'Mangoes are my <span class="highlight">favourite</span> fruit.');
        done();
      });
  });

  // 2. Translation with invalid locale field
  test('Translation with invalid locale field', function(done) {
    chai.request(server)
      .post('/api/translate')
      .send({ text: "Mangoes are my favorite fruit.", locale: "invalid-locale" })
      .end(function(err, res) {
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, { error: 'Invalid value for locale field' });
        done();
      });
  });

  // 3. Translation with missing text field
  test('Translation with missing text field', function(done) {
    chai.request(server)
      .post('/api/translate')
      .send({ locale: "american-to-british" })
      .end(function(err, res) {
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, { error: 'Required field(s) missing' });
        done();
      });
  });

  // 4. Translation with missing locale field
  test('Translation with missing locale field', function(done) {
    chai.request(server)
      .post('/api/translate')
      .send({ text: "Mangoes are my favorite fruit." })
      .end(function(err, res) {
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, { error: 'Required field(s) missing' });
        done();
      });
  });

  // 5. Translation with empty text
  test('Translation with empty text', function(done) {
    chai.request(server)
      .post('/api/translate')
      .send({ text: "", locale: "american-to-british" })
      .end(function(err, res) {
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, { error: 'No text to translate' });
        done();
      });
  });

  // 6. Translation with text that needs no translation
  test('Translation with text that needs no translation', function(done) {
    chai.request(server)
      .post('/api/translate')
      .send({ text: "Hello", locale: "american-to-british" })
      .end(function(err, res) {
        assert.equal(res.status, 200);
        assert.equal(res.body.translation, "Everything looks good to me!");
        done();
      });
  });

});
