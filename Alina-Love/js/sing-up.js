const btn = document.querySelector('.btn')
const log_input = document.querySelector('#Name_1')
const pass_input = document.querySelector('#Name_2')

function singup() {
    var login = log_input.value
    var password = pass_input.value

    if (login == '' || password == '') {
        alert('Заполните все поля пожалуйста \n(^-^)');
    } else {
        alert('Доброе утро солнышко, я очень сильно тебя люблю. И сильно надеюсь что наша любовь продержится очень долго, что бы не было сорр из-за пустяков, хочу чтобы понимали друг друга. Солнышко, сегодня 3 декабря новый день и возможности. Из разговора 2 декаюря в переписке в вк. Я понял что ты очень ценишь мое отношение к тебе, оно не изменится котенок. Люблю тебя сильно сильно))')
    }

}

btn.onclick = singup;