// Node replay; no dependencies.
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fold=(a,P)=>Math.min(a%P,P-a%P);
const num=(P,p,q)=>{let A=fold(p,P),B=fold(q,P),C=fold((p*q)%P,P);return 2*(A*B*(P-A)*(P-B)+C*(P-C));};
// D=num/(P^2*p*q); exact grid yields numerator S/(P^2*p*q).
let count=0,ticks=0;
for(let P=2;P<=25;P++)for(let q=1;q<=28;q++)for(let p=q+1;p<=36;p++)if(gcd(p,q)==1){
 const a=Array(P*P).fill(0);for(let t=0;t<P*p*q;t++)a[(Math.floor(t/q)%P)*P+Math.floor(t/p)%P]++;
 const S=a.reduce((z,c)=>z+Math.abs(P*c-p*q),0);
 if(S!==num(P,p,q))throw Error([P,p,q,S,num(P,p,q)]);
 count++;ticks+=P*p*q;
}
let rows=[];
for(let P=2;P<=100;P++){
 let n=num(P,2,1),d=P*P,best=[];
 if(P===2){n=num(P,5,3);d=3*P*P}
 // universal upper pD <= (P^2/8+1/2)/q
 const limit=Math.floor((P*P+4)*d/(8*n));
 for(let q=1;q<=limit;q++)for(let p=q+1;20*p<=43*q;p++)if(gcd(p,q)==1){
 const a=num(P,p,q),b=P*P*q;
 if(a*d>n*b){n=a;d=b;best=[[p,q]]}else if(a*d===n*b)best.push([p,q]);
 }
 let g=gcd(n,d);rows.push({P,max:[n/g,d/g],best,limit});
}
console.log(JSON.stringify({count,ticks,rows}));