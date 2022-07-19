<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- FONT -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@100;400;700&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">

    <!-- NOTO SANS -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@500;700;900&display=swap" rel="stylesheet">

  <!-- COMMON -->
  <link rel="stylesheet" href="/css/reset.css">
  <link rel="stylesheet" href="/css/common.css">
  <script src="/js/common.js" type="text/javascript"></script>

  <!-- CONTACT -->
  <script defer src="./js/contact.js"></script>

  <title>CONTACT | SpaceMine</title>
</head>

<body class="contact">
  <div class="wrap">
    <header>
      <div class="inner">
        <h1>
          <a href="/" title="SpaceMine"><img src="/img/header_logo.png" alt="SpaceMine"></a>
        </h1>
        <nav>
          <ul>
            <li><a href="/news/" title="news">NEWS</a></li>
            <li><a href="https://spacemine.gitbook.io/spacemine_whitepaper/" title="gitbook">GITBOOK</a></li>
            <li><a href="/aboutus/" title="about_us">ABOUT US</a></li>
            <li><a class="active" href="/contact/" title="contact">CONTACT</a></li>
          </ul>
        </nav>
      </div>
      <div class="mob-header mobile">
        <p class="ham-btn mobile">
          <span></span>
          <span></span>
          <span></span>
        </p>
        <ul>
          <li><a href="/news/" title="news">NEWS</a></li>
          <li><a href="https://spacemine.gitbook.io/spacemine_whitepaper/" title="gitbook">GITBOOK</a></li>
          <li><a href="/aboutus/" title="about_us">ABOUT US</a></li>
          <li><a class="active" href="/contact/" title="contact">CONTACT</a></li>
        </ul>
      </div>
    </header>

    <main> 
      <div class="inner">
        <form action="./control.php" method="POST">
          <fieldset>
            <legend>Contact Us</legend>
            <div>
              <p>
                <label for="names">First and Last Name</label>
                <input type="text" name="names" maxlength="30" required/>
              </p>
              <p class="hidden">Should contain only letters</p>
            </div>

            <div>
              <p>
                <label for="email">Email</label>
                <input type="email" name="email" maxlength="30" required/>
              </p>
              <p class="hidden">Invalid email address</p>
            </div>

            <div>
              <p>
                <select name="subjects">
                  <option value="" selected="selected">subject</option>
                  <option value="report a bug">report bug</option>
                  <option value="feedback">feedback</option>
                  <option value="questions">questions</option>
                  <option value="complaints">complaints</option>
                  <option value="partnership">partnership</option>
                </select>
              </p>
              <p class="hidden">Select the Subject</p>
            </div>

            <!-- opt__partnership -->
            <div class="opt__ptn isNone">
              <p>
                <label for="compName">Company Name</label>
                <input type="text" name="compName" maxlength="30"/>
              </p>
              <p class="hidden">This field is required</p>
            </div>

            <div class="opt__ptn isNone">
              <p>
                <label for="compWeb">Website</label>
                <input type="text" name="compWeb" maxlength="50" />
              </p>
              <p class="hidden">This field is required</p>
            </div>

            <div class="opt__ptn isNone">
              <p>
                <label for="compCountry">Country</label>
                <input type="text" name="compCountry" maxlength="30" required/>
              </p>
              <p class="hidden">Should contain only letters</p>
            </div>

            <div class="opt__ptn isNone">
              <p>
                <label for="compDesc">Company Description</label>
                <textarea name="compDesc" cols="30" rows="1" maxlength="200"></textarea>
              </p>
              <p class="hidden">This field is required</p>
            </div>

            <div>
              <p>
                <label for="msg">Message</label>
                <textarea class="txtarea-msg" name="msg" cols="30" rows="1" maxlength="200"></textarea>
              </p>
              <p class="hidden">This field is required</p>
            </div>

          </fieldset>

          <p class="submit-btn">
            <a>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              SEND MESSAGE
            </a>
          </p>
        </form>
      </div>
    </main>

    <footer>
      <div class="inner">
        <p class="copyWrap">&copy; <span class="copy-year"></span> by SPACEMINE</p>
        <p class="snsWrap">
          <a href="https://t.me/spacemineio" title="telegram">
            <img src="/img/footer_sns0.png" alt="telegram">
            <img class="hidden" src="/img/footer_sns0_1.png" alt="telegram">
          </a>
          <a href="https://twitter.com/account/access" title="twitter">
            <img src="/img/footer_sns1.png" alt="twitter">
            <img class="hidden" src="/img/footer_sns1_1.png" alt="twitter">
          </a>
          <a href="https://www.youtube.com/channel/UCJoKxChBqYXknKMdPnbybaw" title="youtube">
            <img src="/img/footer_sns2.png" alt="youtube">
            <img class="hidden" src="/img/footer_sns2_1.png" alt="youtube">
          </a>
          <a href="https://github.com/SpaceMineOfficial/SpaceMine/releases" title="github">
            <img src="/img/footer_sns3.png" alt="github">
            <img class="hidden" src="/img/footer_sns3_1.png" alt="github">
          </a>
        </p>
        <p class="emailWrap">info@space-mine.io</p>
      </div>
    </footer>
  </div>
</body>

</html>