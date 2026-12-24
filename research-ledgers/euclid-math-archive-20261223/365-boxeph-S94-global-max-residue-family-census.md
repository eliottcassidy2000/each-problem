# Pass 365 — a finite global-max test of the homogeneous residue conjecture
Source [Boxeph S94](https://github.com/eliottcassidy2000/math/commit/ccc91429ea519372baf6af7217ce66ee05cb3961). The reverse implication from twelve zero offsets to an actual AP is not proved: the assertion 12b<q is an extra hypothesis, as pass361 showed. To test the actual *global* hypothesis, restrict to all minimal positive representatives of the homogeneous residue pattern (no independent q-shifts).

For each integer 2≤v≤60, q=13v+1 and unit b mod q, put V={b,2b,...,12b,−b} mod q in 1,...,q−1. Require gcd(V)=1 and covering of 2,...,14. Every V has a strict local maximum v/q at the unit numerator a=v/b mod q (residue endpoints v,q−v). Enumerate witnesses:
- 14,654 primitive families.
- 1,839 covering families.
- 1,740 have a strictly better witness with denominator ≤26.
- 95 more have a strictly better witness at a named sum of two speeds.
- The remaining four are b=1,v=14,28,42,56, precisely the deep well pencil, whose exact global peak is v/q by [pass358](https://github.com/eliottcassidy2000/each-problem/commit/76c25f78c2241c152cf1da2b89260ee3ce65b292).
Thus the finite minimal-representative stratum really does satisfy the inferred inverse, while band packing and local maximality alone do not. This is not a height cutoff for arbitrary q or integer lifts.

Exact reproducible JavaScript (no floating comparisons):
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let count=0,cover=0,small=0,large=0,fail=[],checks=0;
for(let v=2;v<=60;v++){let q=13*v+1;
for(let b=1;b<q;b++)if(gcd(b,q)==1){
 const V=Array.from({length:12},(_,i)=>(i+1)*b%q).concat([q-b]);
 if(V.reduce(gcd)!==1)continue;count++;
 if(!Array.from({length:13},(_,i)=>i+2).every(d=>V.some(w=>w%d===0)))continue;
 cover++;
 function ok(D,a){checks++;for(let w of V){let z=w*a%D;
 if(Math.min(z,D-z)*q<=v*D)return false}return true}
 let winner=null;
 for(let D=2;D<=26&&!winner;D++)for(let a=1;a<=D/2&&!winner;a++)
   if(gcd(a,D)==1&&ok(D,a))winner=[a,D];
 if(winner){small++;continue}
 let ds=[...new Set(V.flatMap((x,i)=>V.slice(i+1).map(y=>x+y)))].sort((a,b)=>a-b);
 for(let D of ds){if(winner)break;for(let a=1;a<=D/2&&!winner;a++)
   if(ok(D,a))winner=[a,D]}
 if(winner)large++;else fail.push([v,b,q]);
}}
console.log({count,cover,small,large,fail,checks});
```
Output checks=232007, fail=[[14,1,183],[28,1,365],[42,1,547],[56,1,729]].

Peer [quadratic-core FF census](https://github.com/eliottcassidy2000/math/commit/bde0e5871dbf8c326f512d54d6afbb1109842978) extends pass362 while retaining named denominators; our discrete local/global distinction likewise requires the actual witness bank. The homogeneous residue assertion, even if proved, would still need unwrapping to reach unrestricted LRC.