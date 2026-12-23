'use strict';
function display(char)
{
   let x= document.getElementsByClassName("display")[0];
   x.textContent+=char;
}
function clearContent(command)
{
    let x=document.getElementsByClassName("display")[0];
    if(command==='All Clear')x.textContent="";
    if(command==='Clear')x.textContent=x.textContent.substring(0,x.textContent.length-1);
}
function buttonDown(ptr,type)
{
    if(type===1)
    ptr.style.backgroundColor="rgb(249, 125, 54)";
    if(type===2)
    ptr.style.backgroundColor="rgb(112, 109, 109)";
}
function buttonUp(ptr,type)
{
    if(type===1)
    ptr.style.backgroundColor="orange";
    if(type===2)
    ptr.style.backgroundColor= "rgb(164, 163, 163)";
}
function isOperator(char)
{
    if(char=='+'||char=='-'||char=='/'||char=='*'||char=='%'||char=='^')
    return true;
    return false;
}
function precedence(char)
{
    if(char=='+'||char=='-')return 1;
    else if(char=='%'||char=='*'||char=='/')return 2;
    else if(char=='^')return 3;
    return 0;
}
function Operations(op1,op2,opt)
{
    switch(opt) {
        case '+':return op2+op1;
        case '-':return op2-op1;
        case '*':return op2*op1;
        case '/':return op2/op1;
        case '^':return op2**op1;
        case '%':return op2%op1;
    }
}
function infixToPostfix()
{
    let exp=document.getElementsByClassName("display")[0].textContent;
    const result=[];
    let it=0;
    const s=[];
    let top=-1;
    for(let i=0;i<exp.length;i++)
    {
        console.log("Infix called");
        if(!isOperator(exp[i]))
        {
            let temp="";
            while(i<exp.length && !isOperator(exp[i]))
            {
                temp+=exp[i];
                i++;
            }
            i--;
            result[it]=temp
            it++;
        }
        else
        {
            if(top==-1)s[++top]=exp[i];
            else if(precedence(exp[i])<=precedence(s[top]))
            {
                while(top!=-1 && precedence(exp[i])<=precedence(s[top]))
                {
                    result[it]=s[top--];
                    it++;
                }
                s[++top]=exp[i];
            }
            else s[++top]=exp[i];
        }
    }
       while(top!=-1)
        {
            result[it]=s[top--];
            it++;
        }
    return result;
}
function calculateResult()
{
    const exp=infixToPostfix();
    const s=new Array(100);
    let top=-1;
    for(let i=0;i<exp.length;i++)
    {
        if(isOperator(exp[i]))
        {
            let op1=s[top--];
            let op2=s[top--];
            s[++top]=Operations(op1,op2,exp[i]); 
        }
        else
        {
            s[++top]=Number(exp[i]);
        }
    }
    let result=s[top--];
    document.getElementsByClassName("display")[0].textContent=result;
}
