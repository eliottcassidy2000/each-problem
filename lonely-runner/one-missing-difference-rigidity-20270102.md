# Exact one-missing-difference rigidity and the 13-speed boundary

Chronological transfer 2496, [KPS S31n, THM-560](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1298-from-kind-pasteur-2026-06-22-kps-s31n-thm-560----structure.md). The source proves that difference-closed sets are dilated consecutive sets, observes GW is sporadic, and asks for near-structured classification. Here the first nonzero deficit is completely classified. Define A={0}∪S, n=|S|, and D(A)=|(A−A)_{>0}\A|, counting distinct positive missing differences, not ordered difference multiplicities.

## Theorem, all n>=5

If D(A)=1, after dividing by gcd(A), A is exactly one of
- {0,1,...,n+1} without a single r, 1<=r<=n;
- {0,1,...,n+2} without {1,n+1}.

Conversely all these primitive sets have D=1. For D=0 there is only the consecutive dilation as already proved in THM-560.

Proof. Put d=min(A\{0}). Partition A into maximal chains with step d. Every chain root b besides 0 is greater than d, and b−d is a distinct positive missing difference. Thus there are at most two chains. One chain gives D=0, so exactly two. Write them as {0,d,...,a d} and {b,b+d,...,b+c d}, where a+c=n−1 and a>=1.

If b is a multiple of d, divide by d; the chains become two integer intervals separated by a gap. For a>=2 a gap of length >=2 is impossible since b−1,b−2 would give two different missing differences. If a=1 then c>=3, and if b>=4, the positive within-second-chain differences 2 and 3 are both missing. Hence in all cases exactly one hole separates the chains.

If b is not a multiple of d, a=1 would imply c>=3 and the differences 2d,3d from the second chain are both absent; thus a>=2. If b>2d, b−d and b−2d are two different missing differences below the second chain. Therefore d<b<2d. The positive differences b−d and 2d−b are both below d, so they must be equal. Hence b=3d/2, and the true gcd is d/2. Dividing produces the two chains {0,2,...,2a} and {3,5,...,3+2c}, with the mandatory missing difference 1. Their differences also force c<=a, because 2(a+1) would otherwise be missing, and a<=c+3, because the difference 2a−3 otherwise exceeds the second-chain maximum and is absent. For a−c=1 or 2 this is the single omitted 1 form; for a−c=0 or 3 it is the double-hole form.

Conversely every single-hole form has the hole realized as a difference (r+1−1 if r>1, 3−2 if r=1) and no other possible missing difference. In the double-hole form the hole 1 is realized, but n+1 cannot be a difference because the sole potential unordered pairs {0,n+1},{1,n+2} each contain a missing point. Thus exactly one missing difference. The classification is sharp.

## 13-speed consequence

For n=13, every normalized D=1 speed set has strict Lonely Runner clearance above 1/14. The exact maximum over t of min_{v in S} ||v t||, by missing r in the single-hole case, is:

| r | M | one maximizing t |
|---:|---:|---:|
|1|1/8|1/16|
|2|2/17|8/17|
|3|2/19|6/19|
|4|2/19|5/19|
|5|2/21|4/21|
|6|2/23|4/23|
|7|1/11|3/22|
|8|1/8|1/8|
|9|1/9|1/9|
|10|1/10|1/10|
|11|1/11|1/11|
|12|1/12|1/12|
|13|1/13|1/13|
| double-hole |2/17|1/17|

The minimum of these maxima is 1/13. The exact maximization only requires times a/q, 1<=q<=2 max(S), 0<=a<=q: each distance is a continuous piecewise-linear sawtooth with slopes ±v, and a maximum of their lower envelope occurs at a peak or at an intersection of rising and falling active affine segments, with denominator at most v+w. Endpoints are included. The following literal replay checks all candidate times via integer cross-products.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function LR(S){let n=0,d=1,ts=new Set();
 for(let q=1;q<=2*S.at(-1);q++)for(let a=0;a<=q;a++){
  let v=Math.min(...S.map(s=>Math.min(s*a%q,q-s*a%q)));
  if(v*d>n*q){n=v;d=q;ts.clear()}
  if(v*d===n*q){let g=gcd(a,q);ts.add(a/g+'/'+q/g)}
 }let g=gcd(n,d);return {M:n/g+'/'+d/g,times:[...ts]}
}
for(let r=1;r<=13;r++)console.log(r,LR(Array.from({length:14},(_,i)=>i+1).filter(x=>x!==r)));
console.log('extra',LR([...Array.from({length:12},(_,i)=>i+2),15]));
// Separate structural controls:
let checks=0,counts={};
for(let n=5;n<=9;n++){let a=[0],cnt=0;
 function go(j){
  if(a.length===n+1){
   checks++;let s=new Set(a),D=new Set;
   for(let i=0;i<a.length;i++)for(let b=i+1;b<a.length;b++)if(!s.has(a[b]-a[i]))D.add(a[b]-a[i]);
   if(D.size===1){
    cnt++;let g=a.reduce(gcd),A=a.map(x=>x/g),W=A.at(-1);
    if(!(W===n+1||(W===n+2&&!A.includes(1)&&!A.includes(n+1))))throw Error(a.join(','));
   }return
  }
  for(let k=j;k<=18-(n+1-a.length)+1;k++){a.push(k);go(k+1);a.pop()}
 }go(1);counts[n]=cnt
}
console.log(checks,counts);
```

151,334 anchored finite sets checked, n=5..9 up to width18. The classification proof itself is not finite-width dependent. The GW 13-speed tight example {1,...,11,13,24} has D=11 (missing 12 and 14,...,23), so it lies far beyond the first defect. Any other sporadic tight set must have at least two distinct missing differences. This closes the first near-structured rung, not the complete sporadic classification or unrestricted LRC14.

Finally, the source's statement that the pairwise-resonance cuts and safe cuts coincide needs qualification: the frequencies are the same in the difference-closed case, but equality walls t=j/d and threshold walls t=(j±1/14)/d are not the same endpoints. The packing argument is sound without this stronger subdivision identity.
