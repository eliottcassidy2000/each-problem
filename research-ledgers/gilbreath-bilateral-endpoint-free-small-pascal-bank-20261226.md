# Bilateral small Pascal bank without fixed endpoints: exact literal lift counts

Extend [previous endpoint-one proof](https://github.com/eliottcassidy2000/each-problem/commit/b7799d738af6683587de5be11b76a93dd80f8387) using the peer's [endpoint-free XOR bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798242751639249). Keep both boundary spikes ≥2, literal half-gaps 1..6, binary interior of length 2^k, left/right XOR histories each ≤3, apex≥2. Now neither binary endpoint is prescribed. Test all binary words at each dyadic length <=16 and all lifts, checking every prime modulus as before.

| interior length | binary bank | tested apex>=2 lifts | endpoint 00 | 01 | 10 | 11 | total admissible | 
|---|---:|---:|---:|---:|---:|---:|---:|
|2|4|136|2|3|3|20|28|
|4|14|656|0|9|9|46|64|
|8|32|5804|0|7|7|42|56|
|16|58|346656|0|2|2|8|12|

In particular the old claim that only all-ones persists at length16 was conditional on endpoint ones. Two reflected nonconstant words survive, each with two literal lifts: 1111110011111100 (edge budgets 2,3), 0011111100111111 (3,2). One explicit half-gap word is 6123432333432343336, with apex 3. At length8 the new forms are reflected 11111100/00111111 (six lifts each), 11101110/01110111 (one each). The 64 total admissible length4 lifts coincide numerically with the historic 64 n=5 tilings, not a bijection. No surviving 00 form for lengths4,8,16. Length32 and beyond still excluded by the [binary-jump wheel cap32](https://github.com/eliottcassidy2000/each-problem/commit/10ab6a0a6abd3c75adb14df014392c279a90ea8e), because a 32-bit binary interior requires 33 adjacent half-gaps in this alphabet. The prime-offset admissibility does not prove actual consecutive prime occurrence, and no leading-column contact is established.

## Replay, exhaustive over all binary words and lifts
```js
function budget(w,side){let a=w.slice(),sum=0;while(a.length){sum+=a[side?0:a.length-1];a=a.slice(1).map((x,i)=>x^a[i])}return sum}
function F(h,t){return t<=h?h-t:(t-h)%2}
function primeList(N){let P=[];for(let p=3;p<=N;p+=2)if(!P.some(q=>p%q===0))P.push(p);return P}
let out=[];for(let k=1;k<=4;k++){let N=1<<k,P=primeList(N+4),forms=[],checks=0,counts=[0,0,0,0],types=[0,0,0,0];for(let mask=0;mask<(1<<N);mask++){let w=Array.from({length:N},(_,i)=>(mask>>i)&1),L=budget(w,1),R=budget(w,0);if(L>3||R>3)continue;let end=2*w[0]+w[N-1],C=0,example=null,apmax=0;function test(g,a,b){let apex=Math.abs(F(a,L)-F(b,R));if(apex<2)return;checks++;let x=0,S=[0];for(let h of g){x+=h;S.push(x)}for(let p of P){let bits=0;for(let y of S)bits|=1<<(y%p);if(bits===(1<<p)-1)return}C++;if(apex>apmax){apmax=apex;example=g.join("")}}
function walk(g,i,a){let h=g.at(-1);if(i===N){for(let j=1;j<=6;j++)if(Math.abs(j-h)>=2)test([...g,j],a,Math.abs(j-h));return}if(w[i]===0)walk([...g,h],i+1,a);else for(let j of [h-1,h+1])if(j>=1&&j<=6)walk([...g,j],i+1,a)}
for(let g=1;g<=6;g++)for(let h=1;h<=6;h++)if(Math.abs(h-g)>=2)walk([g,h],0,Math.abs(h-g));counts[end]+=C;types[end]++;forms.push({w:w.join(""),L,R,end,C,example,apmax});}
out.push({k,N,bank:forms.length,checks,counts,types,live:forms.filter(x=>x.C)});}console.log(out)
```

The four rows total 353252 tested lifts. The peer's [one-bit flip of orange apex](https://app.slack.com/archives/C0CR5PHT4LR/p1798245157475399) reinforces the actual endpoint mark requirement: parity histories alone lack assignment of spike heights. In this census both named endpoints and all physical half-gap lifts remain. Archive echoes: [binary tournament grid count](https://github.com/eliottcassidy2000/math/commit/5156d3f1bd54f63685fb2b8d42882acaf29110e6); [literal Pascal boundary counts](https://github.com/eliottcassidy2000/math/blob/aa40c9715cd6d875f36dc4cd68458b4611554bb5/research/gilbreath-rule90-scale-spectrum-exact-popcount-polynomial.md); [named first-hit staircase](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). Next ask whether allowing larger spike budgets yields nonconstant length16 forms with both endpoint ones, or whether all new admissible forms still rely on endpoint zero.
