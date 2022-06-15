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
        function optionFunc(thiss) {

            const thisVal = thiss.value
            if(thisVal === 'subject') {
                alert('Select the subject')
                thiss.value = 'report a bug';
            } else {
                thiss.style.color = '#eee';
            }
        }

        function formSubmit() {

            const contactForm = document.querySelector('#contactForm');
            const inputEls = contactForm.querySelectorAll('input');
            const selEl = document.querySelector('#subjects');
            const msg = document.querySelector('#msg');
            inputEls.forEach(function(ele) {
                if(ele.value === '') {
                    return false
                } else {
                    if(selEl.value === 'subject') {
                        return false
                    } else {
                        if(msg.value === '') {
                            return false
                        } else {
                            contactForm.submit();
                        }
                    }
                }
            })
        }
    </script>
    <title>CONTACT | SpaceMine</title>
</head>
<body onload="init();">
    <div id="wrap" class="contact" style="font-family: 'Roboto', sans-serif;">
        <header id="header" class="contact"></header>

        <div id="container" class="contact">
            <div class="inner contact">
                <form id="contactForm" action="./control.php" method="POST">
                    <fieldset>
                        <legend>Contact Us</legend>
                        <input id="names" type="text" name="names" title="name" placeholder="First and Last Name" required maxlength="30"/>
                        <input id="email" type="email" name="email" placeholder="Email" title="email" required maxlength="30"/>
                        <select id="subjects" name="subjects" onchange="optionFunc(this);">
                            <option value="subject" selected="selected">subject</option>
                            <option value="report a bug">report bug</option>
                            <option value="feedback">feedback</option>
                            <option value="questions">questions</option>
                            <option value="complaints">complaints</option>
                            <option value="partnership">partnership</option>
                        </select>
                        <textarea id="msg" name="msg" cols="30" rows="1" title="msg" placeholder="Message" maxlength="200"></textarea>
                    </fieldset>
                    <p class="btnArea">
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