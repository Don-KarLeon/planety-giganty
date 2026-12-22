
function checkQuiz(){
  const total=5;let score=0,answered=0;
  for(let i=1;i<=total;i++){
    const chosen=document.querySelector('input[name="q'+i+'"]:checked');
    if(chosen){answered++;score+=Number(chosen.value);}
  }
  const out=document.getElementById('quiz-result');
  if(answered<total){out.textContent='Ответь на все вопросы: '+answered+' из '+total+'.';return;}
  out.textContent='Твой результат: '+score+' из '+total+'. '+(score===5?'Отлично! Ты хорошо знаешь планеты-гиганты.':score>=3?'Хороший результат! Повтори несколько фактов и попробуй ещё раз.':'Стоит ещё раз изучить материал — у тебя всё получится!'); 
}
