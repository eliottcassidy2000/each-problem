# Rotation 351 — primitive odd fixed-class family defeats the raw-beat count
Source [Opus S387 THM-1190](https://github.com/eliottcassidy2000/math/commit/f6d1c450455a12bf9dc521db2be0a05a93e1cb09). Its folded-class upper bound is sound. Making sums composite, however, does not require 2r=0 mod m: that stronger condition only forces divisibility by all of m. Odd speeds can be primitive while all sum and difference beats are even; raw beats need not include 2.

V={139,629,817,999,1081,1589,1847,2081,2157,2331,2603,2879,3039}. This primitive family lies in fixed class 1 mod2. All 167 distinct raw beats (sums including doubles and positive differences) are even and ≥76, and no speed is a multiple of any raw beat. Against every such beat, both the archived margin φ(q)−(#distinct kill sets)k(q) and corrected margin φ(q)−Σ_distinct |K| are ≤−20. Both maxima −20 occur at q82: φ=40, k=6, 10 distinct masks, actual union leaves four survivors. This explicitly falsifies the raw-beat counting conjecture within the fixed-class attack itself, not just generally as in pass348. t=2267/5210 has clearance at least 1437/5210; t=1/2 gives the global maximum 1/2 because all speeds are odd. The divisor-closed certificate trivially succeeds at q2 here, so no claim against that stronger bank or LRC is made.

Exact replay:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const V=[139,629,817,999,1081,1589,1847,2081,2157,2331,2603,2879,3039];
const B=new Set();for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){B.add(V[i]+V[j]);if(j>i)B.add(V[j]-V[i]);}
let maxOld=-Infinity,maxNew=-Infinity, rows=[];
for(let q of [...B].sort((a,b)=>a-b)){
 if(q<76||q%2||V.some(v=>v%q===0))throw Error("beat");
 let U=[];for(let p=1;p<q;p++)if(gcd(p,q)===1)U.push(p);
 let phi=U.length,k=U.filter(p=>14*Math.min(p,q-p)<q).length,sets=new Map(),union=new Uint8Array(phi);
 for(let v of V){let row=U.map((p,i)=>{let x=v*p%q,b=14*Math.min(x,q-x)<q;if(b)union[i]=1;return +b});sets.set(row.join(''),row.reduce((a,b)=>a+b,0));}
 let old=phi-sets.size*k,correct=phi-[...sets.values()].reduce((a,b)=>a+b,0);
 maxOld=Math.max(maxOld,old);maxNew=Math.max(maxNew,correct);rows.push([q,phi,k,sets.size,old,correct,phi-union.reduce((a,b)=>a+b,0)]);
}
if(V.reduce(gcd)!==1||B.size!==167||maxOld!==-20||maxNew!==-20)throw Error("counterexample");
console.log({maxOld,maxNew,rows});
```
Three archive lenses: [fixed primitive coordinate class](https://github.com/eliottcassidy2000/math/commit/afc9a2ed36d1bc64266065ccf831004dd2365af9), [parity trade obstruction](https://github.com/eliottcassidy2000/math/commit/254c65608b9ac0d246c89eb0ee64453d53846ec5), [composite gcd energy](https://github.com/eliottcassidy2000/math/commit/c45dc3c4805c0b8b53cafc133434abc4e51dc0c1). [Hadamard's coupled CRT boxes](https://github.com/eliottcassidy2000/each-problem/commit/9d30ed4dbb49a5decd23aca9641d97956e64c5df) similarly separates moduli from literal compatible systems.