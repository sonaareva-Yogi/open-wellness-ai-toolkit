const test = require('node:test');
const assert = require('node:assert/strict');
const {bmi,dailyScore,wellnessAssessment} = require('./core.js');
test('BMI: metric calculation',()=>assert.equal(bmi(170,65),22.49));
test('BMI: decimal and string values',()=>assert.equal(bmi('180.5','80.2'),24.62));
test('BMI: input boundaries',()=>{assert.equal(bmi(90,25),30.86);assert.equal(bmi(275,450),59.5);});
test('BMI: missing, zero, nonfinite, out-of-range and nonnumeric values',()=>{
 for(const [h,w] of [[0,70],[170,0],['',70],[170,' '],[NaN,70],[170,Infinity],['abc',65],[89,70],[276,70],[170,24],[170,451],[null,70],[170,true]])assert.throws(()=>bmi(h,w));
});
test('daily score: zero, full and mixed',()=>{
 assert.equal(dailyScore([false,false,false,false,false]),0);
 assert.equal(dailyScore([true,true,true,true,true]),5);
 assert.equal(dailyScore([true,false,true,false,true]),3);
});
test('daily score: reject missing and invalid entries',()=>{
 for(const a of [null,[],Array(5),[true],[1,0,1,0,1],[true,true,true,true,true,true]])assert.throws(()=>dailyScore(a));
});
test('assessment: separates strengths and reflection areas',()=>{
 assert.deepEqual(wellnessAssessment(['usually','sometimes','rarely','usually','usually','sometimes']),{strengths:[0,3,4],focus:[1,2,5]});
});
test('assessment: all usual and all rare',()=>{
 assert.deepEqual(wellnessAssessment(Array(6).fill('usually')),{strengths:[0,1,2,3,4,5],focus:[]});
 assert.deepEqual(wellnessAssessment(Array(6).fill('rarely')),{strengths:[],focus:[0,1,2,3,4,5]});
});
test('assessment: reject incomplete/unsupported answers',()=>{
 for(const a of [undefined,[],Array(6),Array(6).fill(''),Array(6).fill('always'),Array(7).fill('usually')])assert.throws(()=>wellnessAssessment(a));
});
