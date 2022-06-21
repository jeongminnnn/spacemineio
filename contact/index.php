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

        window.addEventListener('DOMContentLoaded', function() {

            document.querySelectorAll('input').forEach(function(ele) {

                ele.addEventListener('focus', (e) => {
                    labelFunc(e.target.parentElement.querySelector('label'))
                })
            })
            document.querySelectorAll('label').forEach(function(ele) {

                ele.addEventListener('click', (e) => {
                    labelFunc(e.target)
                })
            })
            document.querySelector('textarea').addEventListener('click', (e) => {
                labelFunc(e.target.parentElement.querySelector('label'))
            })
            document.querySelector('textarea').addEventListener('focus', (e) => {
                labelFunc(e.target.parentElement.querySelector('label'))
            })
            document.querySelector('select').addEventListener('change', (e) => {
                e.target.style.color = '#eee'
            })
        })        

        function formSubmit() {

            const validateEls = document.querySelectorAll('.contact__input > *:not(label)')
            const validateArr = Array.from(validateEls)
            const found = validateArr.find(ele => ele.value === '')

            !found ? contactForm.submit() : ''
            // !found ? alert() : blankFunc(found);
        }

        function labelFunc(thiss) {

            thiss.style.top = '5px'
            thiss.style.fontSize = '.5em'
            thiss.style.color = '#888'
        }

        function blankFunc(found) {

            found.parentElement.style.borderColor = 'red'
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
                        <!-- <p>feel free to contact us and we will get back to you as soon as we possible.</p> -->
                        <div class="contact__input">
                            <label for="names">First and Last Name</label>
                            <input type="text" name="names" maxlength="30"/>
                        </div>
                        <div class="contact__input">
                            <label for="email">Email</label>
                            <input type="email" name="email" maxlength="30"/>
                        </div>
                        <div class="contact__input">
                            <!-- <label for="subjects">Subjects</label> -->
                            <select id="subjects" name="subjects">
                                <option value="subject" selected="selected">subject</option>
                                <option value="report a bug">report bug</option>
                                <option value="feedback">feedback</option>
                                <option value="questions">questions</option>
                                <option value="complaints">complaints</option>
                                <option value="partnership">partnership</option>
                            </select>
                        </div>
                        <div class="contact__input">
                            <label for="msg">Message</label>
                            <textarea id="msg" name="msg" cols="30" rows="1" maxlength="200"></textarea>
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

        <footer id="footer"  class="ver1 statics"></footer>
    </div>
</body>
</html>