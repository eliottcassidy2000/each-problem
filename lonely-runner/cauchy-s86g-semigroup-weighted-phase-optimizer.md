# S86g marked-goodSet transfer: optimize the numerical-semigroup phase slope

Actual historical [S86g](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50065), [continuation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50102) and [LRCGoodSet](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCGoodSet.lean) read: literal phase difference is the speed-difference carrier. Here the physical geometry is the peer's actual [many-hole complete-grid theorem](https://github.com/eliottcassidy2000/each-problem/blob/b84aea80da4bb573ce4762f1c5af0896571d4a6a/lonely-runner/many-hole-complete-grid-criterion-and-semigroup-slopes.md) and [semigroup concept card](https://github.com/eliottcassidy2000/abstract-structures/blob/e7f5b303d76bb2802c28c99bbba1288964fe7435/abstract-concepts/realizing-numerical-semigroups-as-phase-jumps.md). We specialize its proved slope formula, not reprove the full many-hole classification or run Lean.

Let F=r-1 be the Frobenius number, Q=q+1, q>=2r+4. The time measure near a regular Q-grid is proportional to
T(S)=2 sum_{1<=u<Q, gcd(u,Q)=1} 1/(u+Q 1_{u notin S}).
Thus maximizing T is equivalent to minimizing the gap penalty
P(S)=sum_{1<=u<=F, u notin S, gcd(u,Q)=1} Q/[u(u+Q)].
This is a weighted numerical-semigroup optimization, not ordinary genus.

## Exact general finite compiler

There exists a maximizer of T that is inclusion-maximal among semigroups missing F, because filling gaps never decreases T. For such a maximal semigroup, each pair {u,F-u}, u not equal F-u, has exactly one member in S. They cannot both belong because their sum F is forbidden. If both were absent, take the largest member x>F/2 of all such missing pairs. Adding x introduces no missing sum: 2x>F, and if x+s<=F were a gap for some positive s in S, then F-x-s must also be a gap (else F-x in S), contradicting maximal x. Thus x could be added, contradiction. For even F the midpoint F/2 is necessarily a gap. Consequently enumerate just 2^floor((F-1)/2) pair choices, rejecting those whose sums <=F violate closure, then compute exact weighted penalty. This covers an optimal semigroup for every Q, including even or highly composite Q. Nonmaximal semigroups can tie if extra gaps have zero weight.

## Closed solution for an all-unit Frobenius range

For EVERY semigroup missing F and all 1<=t<=F, the number of positive nongaps <=t is <=floor(t/2). If t is a gap, its two complementary summands cannot both be nongaps. Otherwise let g be the next gap (exists since t<F); [t+1,g-1] lies in S. Complement counting below g gives number of nongaps <=t <=floor((g-1)/2)-(g-1-t)<=floor(t/2).

For odd F the parity semigroup S_even = {nonnegative even integers} union {integers>F} attains this upper envelope on every prefix. If all 1<=u<=F are coprime to Q (e.g. Q prime or least prime factor >F), the weights Q/[u(u+Q)] are strictly decreasing and positive. By summation by parts, this prefix domination implies S_even uniquely minimizes P. Its canonical *and sole* realizing lift word alternates 0,1,...,0,1: absence of length-2 jumps forces bits nonincreasing on each parity class; bit0=0 and bitF=1 fix both classes. Thus exact optimum in this regime is T=2 sum_units 1/u -2 sum_{odd u<=F} Q/[u(u+Q)]. This applies to physical time measure via the literal marked phase slope, not an average-only reconstruction.

Filtering coprime lengths materially changes it. Example F=5,Q=20 (q=19 satisfies range): parity gaps 1,3,5, while S={0,3,4} union {integers>=6} has gaps 1,2,5. It removes the visible surcharge at 3 and adds only invisible surcharge at 2, improving T by 40/69. Hence ordinary prefix domination cannot solve arbitrary Q.

## Exact bounded tests (not universal odd-Q claim)
For odd F=3..35 and 2F+7<=Q<=251: 125973 exact common-denominator semigroup/weight comparisons. All 1768 odd-Q banks choose parity uniquely (in the maximal bank), whereas 1581 of 1751 even-Q banks prefer a different semigroup. Separately, for each odd F test one odd Q representing each subset of odd primes <=F, using multiplication by 101 as needed for range: 474170 exact comparisons, no parity failure. These are evidence for but not proof of an odd-Q theorem; the rigorous closed solution above requires all weights visible.

Archive lenses: [bounded goodSet measure bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24121), [component endpoint spine](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39221), [p-adic and Ihara readouts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68141). The exact residue support in Euclid's recent composition Apéry treatment is a related additive register, not a proof of this weighted optimization. No general LRC proof.

## Exact replays
```js
console.log((function(){
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function irr(F){let S=[];let p=[];for(let i=1;i<F-i;i++)p.push([i,F-i]);for(let mask=0;mask<(1<<p.length);mask++){let A=[0];for(let j=0;j<p.length;j++)A.push(p[j][mask>>j&1]);let set=new Set(A),ok=true;for(let a of A)for(let b of A)if(a+b<=F&&!set.has(a+b)){ok=false;break}if(ok)S.push(A.sort((a,b)=>a-b))}return S}
let fails=[],cases=0,oddQ=0,evenQ=0,winsEven=0,tiesOdd=0,example=null;
for(let F=3;F<=35;F+=2){let arr=irr(F);for(let Q=2*F+7;Q<=251;Q++){let den=1n;let weights=[];for(let u=1;u<=F;u++){let d=BigInt(u*(u+Q));den=den/BigInt(gcdBig(den,d))*d;weights.push(d)}let w=weights.map((d,i)=>gcd(i+1,Q)===1?den*BigInt(Q)/d:0n);let base=w.reduce((s,x,i)=>s+((i+1)%2===1?x:0n),0n);let best=base,opts=0,Sbest=null;for(let S of arr){let score=w.reduce((a,x,i)=>a+(S.includes(i+1)?0n:x),0n);cases++;if(score<best){best=score;opts=0;Sbest=S}if(score===best)opts++}if(Q%2){oddQ++;if(best<base)fails.push({F,Q,S:Sbest});if(best===base&&opts>1)tiesOdd++}else{evenQ++;if(best<base){winsEven++;if(!example)example={F,Q,S:Sbest,base:String(base),best:String(best),den:String(den)}}}}}
return {cases,fails,oddQ,evenQ,winsEven,tiesOdd,example}
function gcdBig(a,b){while(b)[a,b]=[b,a%b];return a}
})());
console.log((function(){
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function irr(F){let S=[];let p=[];for(let i=1;i<F-i;i++)p.push([i,F-i]);for(let mask=0;mask<(1<<p.length);mask++){let A=[0];for(let j=0;j<p.length;j++)A.push(p[j][mask>>j&1]);let set=new Set(A),ok=true;for(let a of A)for(let b of A)if(a+b<=F&&!set.has(a+b)){ok=false;break}if(ok)S.push(A.sort((a,b)=>a-b))}return S}
let checked=0;for(let F=3;F<=35;F+=2){let arr=irr(F),p=[];for(let u=3;u<=F;u+=2)if(!p.some(v=>v*v<=u&&u%v===0))p.push(u);
for(let mask=0;mask<1<<p.length;mask++){let Q=1n;for(let i=0;i<p.length;i++)if(mask>>i&1)Q*=BigInt(p[i]);while(Q<BigInt(2*F+7))Q*=101n;let den=1n,weights=[];for(let u=1;u<=F;u++){let d=BigInt(u)*(BigInt(u)+Q),a=den,b=d;while(b)[a,b]=[b,a%b];den=den/a*d;weights.push(d)}let w=weights.map((d,i)=>{let a=BigInt(i+1),b=Q;while(b)[a,b]=[b,a%b];return a===1n?den*Q/d:0n});let base=w.reduce((s,x,i)=>s+((i+1)%2===1?x:0n),0n);for(let S of arr){let score=w.reduce((a,x,i)=>a+(S.includes(i+1)?0n:x),0n);checked++;if(score<base)return {F,Q:String(Q),S,checked}}}}
return {checked,none:true}
})());
```
