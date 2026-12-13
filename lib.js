(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.FlywheelLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function positive(raw,label){const v=num(raw,label);if(v<=0)throw Error(label+' يجب أن يكون أكبر من صفر.');return v;}
function omega(rpm){return 2*Math.PI*rpm/60;}
function energy(massRaw,gyrationRaw,rpmRaw){
  const m=positive(massRaw,'كتلة العجلة (kg)'),k=positive(gyrationRaw,'نصف قطر الدوران (m)'),N=positive(rpmRaw,'سرعة الدوران (rpm)');
  const I=m*k*k,w=omega(N);
  const E=0.5*I*w*w;
  return {inertia:I,angular:w,energy:E,kilojoules:E/1000};
}
function released(massRaw,gyrationRaw,rpm1Raw,rpm2Raw){
  const m=positive(massRaw,'كتلة العجلة (kg)'),k=positive(gyrationRaw,'نصف قطر الدوران (m)'),N1=positive(rpm1Raw,'السرعة الابتدائية (rpm)'),N2=positive(rpm2Raw,'السرعة النهائية (rpm)');
  if(N2>=N1)throw Error('السرعة النهائية يجب أن تكون أقل من الابتدائية.');
  const I=m*k*k,w1=omega(N1),w2=omega(N2);
  const drop=0.5*I*(w1*w1-w2*w2);
  const mean=(w1+w2)/2;
  return {inertia:I,drop,kilojoules:drop/1000,fluctuation:(w1-w2)/mean,mean};
}
function massFor(energyRaw,gyrationRaw,rpmRaw){
  const E=positive(energyRaw,'الطاقة المطلوبة (kJ)'),k=positive(gyrationRaw,'نصف قطر الدوران (m)'),N=positive(rpmRaw,'سرعة الدوران (rpm)');
  const w=omega(N);
  const m=2*E*1000/(k*k*w*w);
  return {mass:m,angular:w,inertia:m*k*k};
}
return {energy,released,massFor,fmt};
}));