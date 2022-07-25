window.addEventListener('DOMContentLoaded', () => {

  document.querySelectorAll('label').forEach(el => {

    el.addEventListener('click', inputEventHacndler.labelClick)
  })
  document.querySelectorAll('input, textarea').forEach(el => {

    el.addEventListener('focus', inputEventHacndler.inputFocus)
  })
  document.querySelectorAll('select').forEach(el => {

    el.addEventListener('change', inputEventHacndler.selectChg)
  })
  document.querySelector('select').addEventListener('change', inputEventHacndler.selectChg)

  document.querySelector('.submit-btn a').addEventListener('click', inputEventHacndler.formSubmit)
})

function validateCss(target, err) {

  if(err === true) {

    target.classList.add('error-empty')
    target.nextElementSibling.classList.remove('hidden')
  } else {

    target.classList.remove('error-empty')
    target.nextElementSibling.classList.add('hidden')
  }
}

const inputEventHacndler = {

  labelClick: e => {

    e.target.nextElementSibling.focus()
    validateCss(e.path[1], true)
  },
  inputFocus: e => {

    e.path[1].classList.add('input-focus')
    e.target.addEventListener('keyup', e => {

      validator(e)
    })
  },
  selectChg: e => {

    const ptnInputEls = document.querySelectorAll('.opt__ptn')
    ptnInputEls.forEach(el => {

      if(e.target.value === 'partnership') {

        el.classList.remove('isNone')
      } else {

        el.classList.add('isNone')
      }
    })
  },
  formSubmit: e => {

    const validateArr = Array.from(e.path[2].querySelectorAll('fieldset > div > p:first-child'))
    const notValid = validateArr.find( el => el.classList.contains('error-empty'))

    let emptyChkArr = Array.from(e.path[2].querySelectorAll('input, select, textarea'))
    emptyChkArr = emptyChkArr.filter( el => !(el.parentElement.parentElement.className.includes('isNone')))
    const isEmpty = emptyChkArr.find( el => el.value === '')

    notValid || isEmpty ? console.log('notValid') : e.path[2].submit()
  }
}

function validator(e) {

  const str = e.path[0].value
  let inputType
  e.path[0].required ? inputType = e.path[0].type : inputType = 'etc'

  const regExp = {
    email: /^[0-9a-zA-Z]([-_\.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_\.]?[0-9a-zA-Z])*\.[a-zA-Z]{2,3}$/i,
    text: /[^(가-힣ㄱ-ㅎㅏ-ㅣa-zA-Zㅣ\s)]/g,
    etc: null
  }
  const nullChk = str.match(regExp[inputType])
  let isValid

  !nullChk ? isValid = true : isValid = false

  if(inputType === 'email') isValid = !isValid

  if(isValid) {

    validateCss(e.path[1], false)
    if(str.trim() === '') validateCss(e.path[1], true)
  } else {

    validateCss(e.path[1], true)
  }
}