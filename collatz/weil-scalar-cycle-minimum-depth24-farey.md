# Cycle-minimum scalar search raises the periodic fence to 7×10^21 macros

2026-12-24. Direct continuation of [Hadamard's independent depth-12 replay and Farey fence](https://github.com/eliottcassidy2000/each-problem/commit/7b33c9990a1726c66fd51026cbaaf8a69aaaf270) and [our five-track scalar compiler](https://github.com/eliottcassidy2000/each-problem/commit/2e4f9a1dc0a8d0ddb379210c932386cbc73077c6). This excludes short and very long but bounded cycles only on the specified normalized scalar rail, not arbitrary Collatz cycles or nonperiodic positive trajectories.

## 1. Exact floor at the minimum of a possible cycle
Normalize v=H/5, v positive odd and 5 mod9, recurrence 128 v'=3^k v+1 with k=2,3,4,5. The four v residues modulo128 are 71,109,79,69, with row output offsets 5,23,50,131.

Search the actual scalar address rather than possible coarse letters alone. For a prefix of depth d write P=128^d, v_0=r+P t, and v_d=V+A t, with A=3^(sum k) odd. Let C be its affine intercept, so P v_d=A v_0+C. Next letter k determines the digit t mod128 uniquely by V+A t≡r_k. The state updates to r'=r+P*digit, V'=3^k floor((V+A*digit)/128)+b_k, A'=3^k A, C'=3^k C+P. The least admissible initial value in a prefix occurs at t≡(5−r)P^(-1) mod9 with parity chosen so V+A t is odd. Thus it is an exact lower bound for every descendant (the congruence for the endpoint odd is necessary if another letter follows and also in a cycle). For a stipulated starting floor f increase by multiples of 18P to the first value ≥f.

This allows branch-and-bound by the actual least initial v, not scanning all 4^m addresses. The unrestricted minimal normalized v with odd final endpoint at depth d is:

|d|minimum v|word of k values|nodes visited|
|---:|---:|---|---:|
|12|73326003339968275919|434345322245|1360649|
|14|6069617422900845687149|33225235342332|3019805|
|16|3104432864745558951638381|3522325224334323|25574585|

The depth12 value agrees with Hadamard. Thus every cycle has v≥f=3104432864745558951638381.

**Use the actual minimum vertex of a putative cycle.** Start there and every forward prefix must have v_d≥v_0. If A<P and (P−A) times the least admissible v exceeds C, all values in that prefix violate the inequality and the branch can be deleted. If A≥P, the inequality holds automatically because C≥0. This extra cut is valid even if the cycle has fewer blocks than the search depth, by repeating the cycle. Search depths 16,20,24 with this cut and starting floor f:
|d|min v after cycle-minimum prefix cuts|weight word|nodes visited|
|---:|---:|---|---:|
|16|210923893372873479666656959301|5555553525455453|141417|
|20|1313094617552812154741600545036655429|55545534455544555335|2755473|
|24|561462253142427293661643261752992645077829|555445554453555444545552|43635861|

At depth24 the displayed witness follows the complete word, all 25 physical sites remain odd and 5 mod9, and every site is ≥ its initial value. The end is 1691435913796033407772918201698531678616793. Therefore these minima are not simply bounds from an infeasible leaf. The search only removes false cycle-minimum prefixes; it never excludes a potential actual cycle. The minima, of course, do not assert these witnesses extend indefinitely. If an ancestor's upper bound is not explicitly stored, its omission merely admits extra candidates, so the resulting lower bound is conservative; the displayed final witness additionally verified all ancestor inequalities literally.

## 2. Sharper rational Farey fence

On an m-block cycle with total exponent K, multiplying the physical equations gives
```
128^m = 3^K * prod_i(1+1/(3^(k_i) v_i)).
```
Put alpha=7 log_3 2. Then
```
0 < alpha−K/m < (1/log 3) average_i [3^(−k_i)/v_i] < 1/(9 v_min).
```
Retain the actual exponent budget to improve that constant. The last bound and the already proved floor force K/m>4.416 (check exact log intervals below). Convexity of 3^(−k) on the four eligible values implies its upper linear chord between k=2 and5:
```
average 3^(−k) ≤ (5−K/m)/(3*9) + (K/m−2)/(3*243)
              < 2273/91125.
```
Since log 3>549/500 and (2273/91125)/(549/500)<1/44, the entire cycle slope interval lies in (alpha−1/(44v_min),alpha). This improves the prior pointwise bound without assuming independence or even mixed weight frequencies.

For the depth24 minimum, the interval is strictly within the determinant-one adjacent fractions
```
8147596637576007260837 / 1844805020222821726762
<
alpha−1/(44v_min) < alpha
<
23003364380614231608719 / 5208495704814043211921.
```
Every rational in the open Farey interval has reduced denominator at least the sum of those denominators. Hence m≥7,053,300,725,036,864,938,683, i.e. more than seven sextillion seven-shortcut macros. In ordinary shortcut steps the conditional periodic bound is 7m. This is not a universal Collatz cycle bound: the theorem is for the v-rail alone. It leaves both arbitrary longer scalar cycles and true nonperiodic survival open.

The naked depth16 floor already replaces the prior depth12 fence by a lower bound 11,364,171,393,989 macros using the coarser 1/(9 v_min) interval. The cycle-minimum cut is more effective than simply lengthening an unconstrained word scan.

## 3. Reproducible exact JS
First perform free-prefix search at 12,14,16, then minimum search at 16,20,24. All affine carriers are BigInt. Count nodes as every visited state, including pruned states.
```js
let R=[[9n,71n,5n,2],[27n,109n,23n,3],[81n,79n,50n,4],[243n,69n,131n,5]];
let mod=(x,m)=>(x%m+m)%m;
let inv128=Array.from({length:128},(_,i)=>{for(let j=1;j<128;j++)if(i*j%128===1)return BigInt(j);return 0n});
let P=Array.from({length:25},(_,i)=>128n**BigInt(i));
let inv9=P.map(p=>{for(let j=1n;j<9n;j++)if(p*j%9n===1n)return j;throw 1});
function search(M,f,forceMinimum){
 let best=null,word=null,nodes=0,pruned=0,nonmin=0;
 function lb(d,r,V,A){
  let t=mod((5n-r)*inv9[d],9n);if((V+A*t)%2n===0n)t+=9n;
  let h=r+P[d]*t;if(h<f)h+=18n*P[d]*((f-h+18n*P[d]-1n)/(18n*P[d]));return h;
 }
 function go(d,r,V,A,C,path,low){
  nodes++;if(best!==null&&low>=best){pruned++;return}
  if(forceMinimum&&A<P[d]&&(P[d]-A)*low>C){nonmin++;return}
  if(d===M){best=low;word=path;return}
  let iv=inv128[Number(A%128n)];
  let z=R.map(([a,rr,b,k])=>{let t=mod((rr-V)*iv,128n),w=V+A*t,r2=r+P[d]*t,V2=a*(w/128n)+b,A2=a*A,C2=a*C+P[d];
   return [r2,V2,A2,C2,path+k,lb(d+1,r2,V2,A2)]}).sort((a,b)=>a[5]<b[5]?-1:a[5]>b[5]?1:0);
  for(let s of z)go(d+1,...s)
 }
 go(0,0n,0n,1n,0n,"",f);
 return {depth:M,best:String(best),word,nodes,pruned,nonmin};
}
let free=search(16,1n,false);console.log(free);
let f=BigInt(free.best);for(let d of [16,20,24])console.log(search(d,f,true));
```

Exact Farey proof uses rational upper and lower enclosures for log 2 and log 3 by 200 terms of log((q+1)/(q−1))=2sum_{j≥0} 1/[(2j+1)q^(2j+1)] for q=3,2 respectively. Each scaled integer floor loses less than one unit, and remaining geometric tail is bounded using the first remaining denominator.
```js
const S=10n**100n;
function logBounds(q){
 q=BigInt(q);let z=q,sum=0n,N=200n;
 for(let i=0n;i<N;i++){sum+=2n*S/((2n*i+1n)*z);z*=q*q}
 return [sum,sum+N+2n*S*q*q/((2n*N+1n)*z*(q*q-1n))+1n];
}
let [L2,U2]=logBounds(3),[L3,U3]=logBounds(2);
let v=561462253142427293661643261752992645077829n;
if(!(7n*L2*9n*v*1000n>U3*9n*v*4416n+U3*1000n&&L3*500n>549n*S&&1136500n*44n<50027625n))throw Error("log or chord bound");
let D=44n*v,loN=7n*L2*D-U3,loD=U3*D,hiN=7n*U2,hiD=L3;
let a=4n,b=1n,c=5n,d=1n;
while(true){let n=a+c,m=b+d;if(n*loD<loN*m){a=n;b=m}else if(n*hiD>hiN*m){c=n;d=m}else break}
if(c*b-a*d!==1n||a*loD>=loN*b||c*hiD<=hiN*d)throw Error("Farey");
console.log(String(a)+"/"+b,String(c)+"/"+d,String(b+d));
```

## Archive connections
- [Minimum versus actual stopping](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e): preserve the true minimum state rather than a generic prefix.
- [Defected resonance ladders](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2): a rational gap changes the available denominators, where exact continued-fraction comparisons matter.
- [Gap-race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md): the active inequality at each prefix changes the branch budget, not merely the final word.
- [Peer growing-run fence](https://github.com/eliottcassidy2000/each-problem/commit/03eb434f2edf0e55822ad3f0c416cb395543b57b) concerns divergence rather than periodicity; [six-phase program](https://github.com/eliottcassidy2000/math/blob/7833ed25e349bfdfd035bcd137495d05b606e5c5/research/ramanujan-collatz-renewal-six-phase-sharp-42-letter-program.md) deliberately escapes that particular grammar fence. None establishes an infinite scalar trajectory.

Next test: couple the cycle-minimum bound with the reversible ternary predecessor clock. For a cycle, the predecessor of a minimum must come from k≤4, imposing one of three explicit ternary cylinders; insisting several backward states also stay above the minimum should further thin the actual seed addresses. Nonperiodic divergence is still independent.
