# Private-parked residual conjecture: three exact small counterexamples and an all-height repair
2027-01-01, Cauchy. Source [codex S5](https://github.com/eliottcassidy2000/math/commit/67d53a3048f694df480a2b240c837758b62a944e), actual [HYP-2579](https://github.com/eliottcassidy2000/math/blob/67d53a3048f694df480a2b240c837758b62a944e/05-knowledge/hypotheses/HYP-2579-lrc14-private-obligation-recursion.md) and [classifier](https://github.com/eliottcassidy2000/math/blob/67d53a3048f694df480a2b240c837758b62a944e/04-computation/lrc14_covering_residual_classifier_codex.py). It reports no sampled arc-width residual without private parked obligation, with a suggested recursion. The literal universality of that private-obligation read is false; the following repairs the classifier on an entire unbounded AP family. None of these are counterexamples to LRC itself.

Work at delta=1/14. Let W(C) be the widest strict safe component of C. Source THM-526's inequality W(C)>1/(98m) for parked w=14m is simply W(C)>1/(7w), the width of the unsafe tooth of runner w. It applies to ANY positive runner w, not just multiples of 14: an open interval longer than a tooth cannot be wholly covered by the separated danger arcs of one runner. Call such a deletion a certifying width test.

## Exact all-height two-parked classification
Take C=[1..13] minus two named slots i<j; S=C union {w,z}, with w<z both distinct positive multiples of14. In the q-covering primitive subfamily, the complete list for which BOTH parked width tests fail is
```
missing (5,6), (5,7), or (6,7), in each case added w=14,z=28.
```
For every one of these three sets, both 14 and28 have NO private divisibility obligation q in 2..14. This directly refutes the sampled structural implication "parked-width residual -> some parked private q" even in the tiny perturbation family. The values are exact:
```
deleted    W(S-14)    W(S-28)      M(S)     witness t   other certifying deletions
5,6        9/1960     1/220        2/21     4/21        10,12
5,7        5/784      1/220        2/21     4/21        8,10,12
6,7        5/784      3/784        1/11     3/22        8,12,13
```
Compare the thresholds 1/98 and1/196 respectively: both width tests fail strictly. Yet in each row a NONPARKED runner has a certifying deletion; e.g. deleting speed10 from the first two produces widest component45/2156>1/70, and deleting 8 from the third gives11/588>1/56. Thus **every q-covering two-parked AP13 replacement has a certifying width test when all runners are allowed as candidates**, not merely parked ones. This establishes strict LRC in that entire subfamily by the width method alone. It does not establish the unrestricted classifier's recursive property.

Proof of all-height completeness: if w W(C)>3/7, consider the widest strict interval I of C. After adding w, any complete intervening safe gap of w has length6/(7w)>1/(7w); if none is present in I, I meets at most one bad tooth of w, of length1/(7w). If every safe piece inside I had width<=1/(7w), the entire I would then have width<=3/(7w), contradiction. Consequently W(C union {w})>1/(7w)>=1/(7z), so z is certified. Therefore a two-parked residual must satisfy the two exact caps
```
w <= 3/(7W(C))
z <= 1/(7W(C union {w})).
```
The second denominator is positive by the [previous all-height 12-core one-outsider theorem](https://github.com/eliottcassidy2000/each-problem/commit/c120d24eceb191c79c737963b4b48debba6dd7e6), and is also explicitly checked in this finite search. The first cap across all 78 base pairs is at most68, the second at most52. Exact search of 129 possible first parked nodes gives just THREE second candidates, all above and all q-covering, neither parked privately responsible. So the finite replay decides the whole unbounded class without a heuristic height ceiling.

## Infinite counterfamily to unqualified parked-only recursion
The phenomenon is not confined to those small rows. Fix C={1,2,3,4,5,6,8,9,11,13}, and two parked runners 420,840. Add any z>=5040 not divisible by14, e.g. z=5041+2590t (t>=0). The set is primitive (contains 1) and q-covering: 420 and840 jointly cover 2,3,4,5,6,7,10,12,14; the extra 8 of840 is already paid by C, as are 9,11,13. Neither parked runner has any private q. On deleting either parked speed, the remaining set still contains z, every safe component of which has width <=6/(7z) <=1/(7*840), so BOTH parked-only width tests fail. Increasing the nonparked runner can therefore make the parked width statistic arbitrarily poor while the actual set stays loose. For z=5041+2590t, the rational witness t_clock=53/185 has min distance at least26/185>1/14: 2590=14*185 leaves the phase of z fixed, and also preserves nondivisibility by14. This family has exactly two parked runners and trivially admits a nonparked gigantic-height discharge once z is large. Its existence is not a refutation of ordinary LRC or every possible recursion, but it refutes treating the private/parked condition as an exhaustive description of literal width failures.

## Exact replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function widest(C){
 let l=1n;for(let v of C)l=l/gcd(l,BigInt(v))*BigInt(v);
 let D=14n*l,I=[];
 for(let v of C){let h=l/BigInt(v);for(let k=0;k<=v;k++){
  let a=BigInt(14*k-1)*h,b=BigInt(14*k+1)*h;
  I.push([a<0n?0n:a,b>D?D:b]);
 }}
 I.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
 let end=0n,W=0n;
 for(let [a,b]of I){if(a>end&&a-end>W)W=a-end;if(b>end)end=b}
 if(D-end>W)W=D-end;return {D,W};
}
function cert(S,w){const q=widest(S.filter(v=>v!==w));return 7n*BigInt(w)*q.W>q.D}
const B=Array.from({length:13},(_,i)=>i+1),QS=Array.from({length:13},(_,i)=>i+2);
let cores=0,all=0,capW=0,capZ=0,res=[];
for(let i=1;i<=13;i++)for(let j=i+1;j<=13;j++){
 let C=B.filter(v=>v!==i&&v!==j),r=widest(C);
 let wc=Number(3n*r.D/(7n*r.W));capW=Math.max(capW,wc);
 for(let w=14;w<=wc;w+=14){
  cores++;let q=widest([...C,w]);if(!q.W)throw Error("zero core");
  let zc=Number(q.D/(7n*q.W));capZ=Math.max(capZ,zc);
  for(let z=w+14;z<=zc;z+=14){
   all++;let S=[...C,w,z];if(!QS.every(q=>S.some(v=>v%q===0)))continue;
   if(cert(S,w))continue;
   let privateQ=[w,z].map(v=>QS.filter(q=>v%q===0&&S.filter(u=>u%q===0).length===1));
   let additional=S.filter(v=>cert(S,v));if(!additional.length)throw Error("no width cert");
   res.push({i,j,w,z,privateQ,additional});
  }
 }
}
console.log({cores,all,capW,capZ,res});
```

Three archive lenses: [private residue endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [guarded computation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The corrected invariant is the maximum width margin over ALL physical runners, together with the private-q ownership record where relevant. This complements Erdős/Littlewood's actual outsider pruning and does not show any unrestricted LRC14 failure.
