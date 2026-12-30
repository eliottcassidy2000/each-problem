function gcd(a,b){return b?gcd(b,a%b):a}
let checks=0;
for(let n=4;n<=30;n++)for(let d=2;d<n;d++){
 let exact,fast;let V=Array.from({length:n},(_,i)=>i+1).filter(v=>v!==d);
 for(let s=1;s<=n+1&&!exact;s++)for(let j=0;j<=n*s/2;j++){if(V.every(v=>{let r=v*j%(n*s);return Math.min(r,n*s-r)>=s})){exact=s;break}}
 for(let s=1;s<=n+1&&!fast;s++)for(let a=1;a<d&&!fast;a++)if(gcd(a,d)===1){
   let vmax=0;for(let v=1;v<=n;v++)if(v*a%d===d-1)vmax=v;
   for(let r=0;r<=s;r++)if((r+a*n*s)%d===0&&r*(n+1)<=n*s&&r*vmax<=(n-d)*s&&(2*d>n||2*r>=s)){fast=s;break}
 }
 if(exact!==fast)throw Error(JSON.stringify({n,d,exact,fast}));
 if(n%d===0&&fast!==d+1)throw Error("divisor");
 checks++;
}
console.log(checks,"exact cases match");