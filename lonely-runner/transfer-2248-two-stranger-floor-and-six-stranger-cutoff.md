# Transfer 2248 — Sharp all-height two-stranger floor 2/27, and an effective six-stranger reduction

Source: [kind-pasteur June 18 S3](https://github.com/eliottcassidy2000/math/commit/5323e5d3233ca74772c1cd34e9ff1371f3589fc1), including its exact k=2 finite check and MISTAKE-076. The source treated q-covering boards, and correctly notes that mixed S3 is infinite. Its claim that infinitude itself precludes an effective cutoff for possible failures does not follow.

## Theorem 1 (unconditional, exact)

Let P be ANY eleven-element subset of {1,...,13}, and 13<a<b arbitrary integers. Set M(S)=max_t min_{v∈S} ||vt||. Then

**M(P ∪ {a,b}) ≥ 2/27**,

with equality exactly for P={1,2,3,4,5,6,7,8,9,11,13} and (a,b)=(20,24) or (20,36). Both have witness t=8/27. No covering, gcd normalization, or upper speed cutoff is assumed. This is a strict improvement over 1/14 on that entire two-stranger slice.

Proof. Put α=2/27 and W(C) equal to the greatest length of a closed α-safe interval of the core C, or zero if no positive interval exists. The interior of any positive such interval is strictly safe: an individual tent attaining α at an interior point must cross below α because 0<α<1/2 is not an extremum.

Use *closed* danger teeth for a strict witness. For a<b, their widths are 2α/a and 2α/b; any b-tooth is shorter than the gap (1−2α)/a between consecutive a-teeth. Thus a b-tooth never bridges two a-teeth, and every connected component contains at most one a-tooth and at most two b-tooth overhangs. Its length is ≤2α/a+4α/b<6α/a, including tangencies. If a>floor(6α/W(P)), the positive safe core interval is longer than every closed danger component, so it has a strictly safe interior point for both added speeds. Otherwise finitely many a remain. Their W(P+a) are all positive by exact replay below. If b>floor(2α/W(P+a)), the same argument for one remaining tooth gives strictness. Equalities in these width bounds are deliberately left in the finite bank.

The complete exact computations give:
- 78 P, minimum W(P)=2/351.
- 1511 first-stranger rows in the cutoff bank, a≤78, minimum W(P+a)=1/540; no zero widths.
- 1488 final rows, b≤80; exactly two zero positive-width cases, precisely the equality pairs above.
- In those two cases exact tent-vertex maximization gives 2/27 at 8/27, proving the lower bound even in the zero-width case. All other finite rows have positive width, hence strictness.

An independent agent used BigInt endpoint merging and exact tent-candidate evaluation to reproduce every table entry, including the cutoff counts and both equality cases. Both equality cases have 8/27 as unique maximizing point in [0,1/2], although uniqueness is not needed for the theorem.

## Theorem 2 (effective finite reduction from the lower-order LRC)

Use the computer-assisted lower-order theorem of [Sungkawichai and Trakulthongchai, *Eleven, twelve, and thirteen lonely runners*, arXiv:2604.23906v3](https://arxiv.org/abs/2604.23906v3), proving the k nonzero speed assertion for k≤12. (This result is used as published, not reproved here.) Write the 13 increasing speeds v_1,...,v_13, put α=1/14. If M(S)≤α, then for every k=7,...,12 and r=13−k,
[
 v_{k+1} \le \left\lfloor \frac{6(k+1)}{7-r}v_k\right\rfloor.
]
Consequently if v_7≤13 then any possible non-strict board has successive bounds v_8≤624, v_9≤16848, v_10≤336960, v_11≤5559840, v_12≤80061696, v_13≤1040802048. The statement covers any relative sizes of up to six large speeds, not merely an aligned cluster. It gives a finite (very large) search for each bounded seven-speed prefix, not a completed census. No unrestricted LRC conclusion follows.

Proof. The first k runners have a witness at level 1/(k+1). Since their tents have slopes of magnitude ≤V=v_k, around that witness there is an interval I of length W=2(1/(k+1)−α)/V=r/[7(k+1)V] on which the prefix is safe at level α, strictly in the interior. For any remaining speed v, the periodic indicator of its danger teeth has period 1/v and mean 2α; the primitive of its centered indicator oscillates by exactly 2α(1−2α)/v, as seen by integrating its two constant slopes over a full tooth and its complement. Hence on ANY interval of length W, its closed danger set has measure at most 2α W+2α(1−2α)/v. Let m=v_{k+1}. Summing over r speeds bounds all their danger within I by (r/7)W+6r/(49m). If m>6(k+1)V/(7−r) this quantity is strictly below W, leaving a positive-measure set of strict witnesses; a single pairwise intersection assumption is not needed. Contraposition proves the inequality at every prefix, and iteration gives the displayed integer bounds.

This is an effective reduction of counterexamples, not a bound on all S3 configurations. The earlier infinite family in the source is compatible with the finite failure bank because sufficiently separated scales are guaranteed safe. For seven or more unbounded strangers the sum of danger means is at least one and this proof deliberately stops.

## Exact finite replay (JavaScript, integer operands)
```js
const g=(a,b)=>b?g(b,a%b):a, mod=(x,m)=>((x%m)+m)%m;
function sweep(S,p,q){let D=q*S.reduce((a,b)=>a/g(a,b)*b,1),I=[];for(const v of S)for(let k=0;k<v;k++){let l=mod(k*D/v-p*D/(q*v),D),r=l+2*p*D/(q*v);I.push([l,Math.min(r,D)]);if(r>D)I.push([0,r-D]);}I.sort((a,b)=>a[0]-b[0]);let M=[];for(const [l,r] of I){if(M.length&&l<M.at(-1)[1])M.at(-1)[1]=Math.max(M.at(-1)[1],r);else M.push([l,r]);}let B=Math.max(...M.map(x=>x[1]-x[0]));if(M[0][0]===0&&M.at(-1)[1]===D)B=Math.max(B,M[0][1]+D-M.at(-1)[0]);let W=Math.max(...M.slice(1).map((x,i)=>x[0]-M[i][1]),M[0][0]+D-M.at(-1)[1]);return {B,W,D,M};}
function pair(a,b,p,q){if(a>b)[a,b]=[b,a];let d=g(a,b),A=a/d,B=b/d,D=q*A,h=p*B,u=p*A,js=new Set([0]);for(const z of [h-u,h+u,-h-u,-h+u]){let j=Math.floor(mod(z,D)/q);for(let k=-1;k<=2;k++)js.add(mod(j+k,A));}let best=0,at=0;for(const j of js){let l=mod(q*j-h,D),r=mod(q*j+h,D);let le=l<u?l+u:l>D-u?l-(D-u):0;let re=r<u?u-r:r>D-u?D+u-r:0;let w=2*h+le+re;if(w>best){best=w;at=j;}}return [best,D*b,at];}
function F(a,b){let d=g(a,b);return [a/d,b/d];}
const base=Array.from({length:13},(_,i)=>i+1),cores=[];
for(let i=0;i<13;i++)for(let j=i+1;j<13;j++)cores.push(base.filter((x,k)=>k!==i&&k!==j));
const p=2,q=27;
let minW=[1,1],minWA=[1,1],rows=0,checks=0,maxA=0,maxB=0,zero=[];
for(const P of cores){
 const w=sweep(P,p,q);
 if(!w.W) throw Error('core zero');
 if(w.W*minW[1]<minW[0]*w.D)minW=[w.W,w.D];
 const A=Math.floor(6*p*w.D/(q*w.W));maxA=Math.max(maxA,A);
 for(let a=14;a<=A;a++){
  const s=sweep([...P,a],p,q);
  if(!s.W)throw Error('prefix zero');
  if(s.W*minWA[1]<minWA[0]*s.D)minWA=[s.W,s.D];
  const B=Math.floor(2*p*s.D/(q*s.W));maxB=Math.max(maxB,B);
  for(let b=a+1;b<=B;b++){checks++;if(!sweep([...P,a,b],p,q).W)zero.push([P,a,b]);}
  rows++;
 }
}
function M(S){
 let best=[0,1,0],ds=new Set(S.map(x=>2*x));
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){ds.add(S[i]+S[j]);ds.add(Math.abs(S[j]-S[i]));}
 for(const d of ds)for(let k=0;k<=d/2;k++){
  let h=Math.min(...S.map(v=>Math.min(mod(v*k,d),d-mod(v*k,d))));
  if(h*best[1]>best[0]*d)best=[h,d,k];
 }
 return [F(best[0],best[1]),F(best[2],best[1])];
}
const minima=zero.map(([P,a,b])=>[P,a,b,M([...P,a,b])]);

if(JSON.stringify([F(...minW),F(...minWA),rows,checks,maxA,maxB])!=='[[2,351],[1,540],1511,1488,78,80]')throw Error('cutoffs');
const target=[1,2,3,4,5,6,7,8,9,11,13];
if(JSON.stringify(minima)!==JSON.stringify([[target,20,24,[[2,27],[8,27]]],[target,20,36,[[2,27],[8,27]]]]))throw Error('minima');
console.log('verified', minima);
```
All sweep widths use integer endpoint grids q·lcm(S). M candidate times are k/(2v) or k/(v±w); every maximum occurs at such a bend or crossing of affine tent branches. Positive widths are unchanged by whether touching danger intervals are merged, since singleton gaps have zero length. In this bank all integral operations are below the JavaScript exact-integer limit; the independent BigInt replay separately verifies the results.

Archive links: [two-runner width compiler](https://github.com/eliottcassidy2000/each-problem/commit/387f8732e62f5330039b8fb462402f6c4e02fa20), [all-height single replacement](https://github.com/eliottcassidy2000/proven-conjectures/commit/aec3a28434106f6e644966e4c5633c7989ce4fbb), [uniform fattening](https://github.com/eliottcassidy2000/proven-conjectures/commit/6dfb718f2132b59bbebea5c2ad3a778dca5425e2), [common-slope seven-cluster theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/2740ee6b85a61406bc9a2be14c1e93d794569b95). The current two-stranger classification is a different sharper floor, and the second theorem does not assume common fast slope.