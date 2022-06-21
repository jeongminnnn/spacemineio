<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@100;400;700&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">

  <link rel="stylesheet" href="/css/reset.css">
  <link rel="stylesheet" href="/css/main.css">
  <script src="/js/main.js" type="text/javascript"></script>
  <script>
    window.addEventListener('DOMContentLoaded', function () {

      // focus
      document.querySelectorAll('input, textarea').forEach(function (ele) {

        ele.addEventListener('focus', (e) => {

          labelFunc(e.path[1].querySelector('label'))
        })
        
        ele.addEventListener('blur', (e) => {

          e.target.value = e.target.value.trim()
          if (!(e.target.value.trim())) {

            validCss(e.path[1].nextElementSibling, e.path[1], true)
          }
        })
      })

      // label click
      document.querySelectorAll('label').forEach(function (ele) {

        ele.addEventListener('click', (e) => labelFunc(e.target))
      })
    })

    function validLetter(thiss, direc) {

      let regExp;
      if(thiss.name === 'email') {

        validCss(event.path[1].nextElementSibling, event.path[1], true)
        regExp = (/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/)

        thiss.value.trim() === '' || !(thiss.value.match(regExp)) ? 
          validCss(event.path[1].nextElementSibling, event.path[1], true) : 
          validCss(event.path[1].nextElementSibling, event.path[1], false)
      } else {
        if(thiss.name === 'names' || thiss.name === 'compCountry') {

          regExp = /[^(가-힣ㄱ-ㅎㅏ-ㅣa-zA-Zㅣ\s)]/g
        }  else {

          regExp = null
        }

        thiss.value.trim() === '' || thiss.value.match(regExp) ? 
          validCss(event.path[1].nextElementSibling, event.path[1], true) : 
          validCss(event.path[1].nextElementSibling, event.path[1], false)
      }
    }

    function validSelec(thiss) {
      
      const shows = document.querySelectorAll('.opt__partnership')

      switch (thiss.value) {

        case '':
          validCss(event.path[1].nextElementSibling, event.path[1], true);
          shows.forEach((ele) => ele.style.display = 'none');
          thiss.style.color = '#ccc'
          break;

        case 'partnership':
          validCss(event.path[1].nextElementSibling, event.path[1], false);
          shows.forEach((ele) => ele.style.display = 'block');
          thiss.style.color = '#eee'
          break;

        default:
          validCss(event.path[1].nextElementSibling, event.path[1], false);
          shows.forEach((ele) => ele.style.display = 'none');
          thiss.style.color = '#eee'
          break;
      }
    }

    function formSubmit() {

      const validateEls = document.querySelectorAll('.contact__input input, .contact__input select, .contact__input textarea')
      let validateArr = Array.from(validateEls)
      const nonPartner = validateArr.find(ele => ele.parentElement.parentElement.style.display === 'none')

      if (nonPartner) {

        validateArr = validateArr.filter(ele => !(ele.parentElement.parentElement.className.includes('opt__')))
      }

      const isBlank = validateArr.find(ele => ele.value === '')
      const isError = validateArr.find(ele => ele.parentElement.nextElementSibling.style.display === 'block')
      isBlank || isError ? '' : contactForm.submit()
    }

    function labelFunc(thiss) {

      thiss.style.top = '5px'
      thiss.style.fontSize = '.5em'
      thiss.style.color = '#888'
    }

    function validCss(displays, colors, isEmpty) {
      if (isEmpty) {
        displays.style.display = 'block'
        colors.style.borderColor = '#c95d5d'
      } else {
        displays.style.display = 'none'
        colors.style.borderColor = '#eee'
      }
    }
  
  </script>
  <title>CONTACT | SpaceMine</title>
</head>

<body onload="init();">
  <div id="wrap" class="contact">
    <header id="header" class="contact"></header>

    <div id="container" class="contact">
      <div class="inner contact">
        <form id="contactForm" action="./control.php" method="POST">
          <fieldset>
            <legend>Contact Us</legend>
            <div class="contact__input">
              <p class="border-btm">
                <label for="names">First and Last Name</label>
                <input onkeyup="validLetter(this)" type="text" name="names" maxlength="30" />
              </p>
              <p class="error-msg" style="display:none;">Should contain only letters</p>
            </div>
            <div class="contact__input">
              <p class="border-btm">
                <label for="email">Email</label>
                <input onkeyup="validLetter(this)" type="email" name="email" maxlength="30" />
              </p>
              <p class="error-msg" style="display:none;">Invalid email address</p>
            </div>
            <div class="contact__input">
              <p class="border-btm">
                <select id="subjects" name="subjects" onchange="validSelec(this)">
                  <option value="" selected="selected">subject</option>
                  <option value="report a bug">report bug</option>
                  <option value="feedback">feedback</option>
                  <option value="questions">questions</option>
                  <option value="complaints">complaints</option>
                  <option value="partnership">partnership</option>
                </select>
              </p>
              <p class="error-msg" style="display:none;">Select the Subject</p>
            </div>
            <!-- opt__partnership -->
            <div class="contact__input opt__partnership" style="display:none;">
              <p class="border-btm">
                <label for="compName">Company Name</label>
                <input onkeyup="validLetter(this)" type="text" name="compName" maxlength="30" />
              </p>
              <p class="error-msg" style="display:none;">This field is required</p>
            </div>
            <div class="contact__input opt__partnership" style="display:none;">
              <p class="border-btm">
                <label for="compWeb">Website</label>
                <input onkeyup="validLetter(this)" type="text" name="compWeb" maxlength="50" />
              </p>
              <p class="error-msg" style="display:none;">This field is required</p>
            </div>
            <div class="contact__input opt__partnership" style="display:none;">
              <p class="border-btm">
                <label for="compCountry">Country</label>
                <input onkeyup="validLetter(this)" type="text" name="compCountry" maxlength="30" />
              </p>
              <p class="error-msg" style="display:none;">Should contain only letters</p>
            </div>
            <div class="contact__input opt__partnership" style="display:none;">
              <p class="border-btm">
                <label for="compDesc">Company Description</label>
                <textarea onkeyup="validLetter(this)" name="compDesc" cols="30" rows="1" maxlength="200"></textarea>
              </p>
              <p class="error-msg">This field is required</p>
            </div>
            <!--  -->
            <div class="contact__input">
              <p class="border-btm">
                <label for="msg">Message</label>
                <textarea id="msg" onkeyup="validLetter(this)" name="msg" cols="30" rows="1" maxlength="200"></textarea>
              </p>
              <p class="error-msg" style="display:none;">This field is required</p>
            </div>
          </fieldset>
          <p class="contact__btn">
            <a onclick="formSubmit();">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              SEND MESSAGE
            </a>
          </p>
        </form>
      </div>
    </div>

    <footer id="footer" class="ver1 statics"></footer>
  </div>
</body>

</html>