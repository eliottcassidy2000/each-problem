# Full one-stranger AP ladder and its marked extremizers
2027-01-01. Named chronological transfer 685/5399, index 2967, Klein S126. [Actual source receipt](https://github.com/eliottcassidy2000/math/commit/c7812b50933832ff8bd705a5279cc8b3628aa7ce), two computation scripts and log. The source checked finite boxes and sampled dilated near-AP families. This is not a proof of an isolated point in the entire eleven-runner spectrum; in particular a finite Farey denominator scan cannot establish the global spectral gap. Here a useful entire infinite family DOES have the claimed ladder, with full marked extremizer rigidity.

## Exact theorem
For n>=4,d>=1 and an integer m distinct from d,2d,...,(n−1)d, let U=d{1,...,n−1}∪{m}. Then
```
M(U)=1/n                      if dn ∤ m,
M(U)=k/(nk+1)                 if m=dnk, k>=1.
```
For m=dnk, k>=2, the complete maximizing set of t modulo 1 is the d-fold lift of {k/(nk+1),1−k/(nk+1)}. For d=1 and n∤m, all maximizers are exactly primitive j/n. Thus even the globally unbounded dilation and stranger height in this family require no truncation. For n=11 the nontrivial one-stranger spectral gap is exactly 1/276; it does not prove the general gap.

Proof: first d=1. Use the Farey sequence of order n−1 on [0,1]. In any consecutive gap A/b<C/e, the determinant bC−eA=1 and b+e>=n. The two distances from b t to A and e t to C bound the AP core minimum from above:
```
g(t)<=min(bt−A,C−et)<=1/(b+e).
```
The upper envelope is attained by those two lines at mediant T=(A+C)/(b+e). Thus g(t)>1/(n+1) is possible only when b+e=n, and on such a gap
g(t)<=1/n−min(b,e)|t−T|<=1/n−|t−T|.
At t=j/n with gcd(j,n)=1 the actual AP core has g(t)=1/n, and the above upper bound shows these are all global core maximizers. If n∤m then every such t also clears 1/n for the new runner.

If m=nk, on every b+e=n gap one has mT integer; its reach is <=nk|t−T|. The max of min(1/n−x,nkx) for x>=0 is k/(nk+1), at x=1/(n(nk+1)). Outside these gaps g(t)<=1/(n+1)<=k/(nk+1). At t=k/(nk+1), each core speed j<=n−1 has phase jk/(nk+1) between t and 1−t since (j+1)k<=nk<nk+1; nkt=k−t and its reach is t. Hence equality is attained. If k>=2, the strict margin above 1/(n+1) confines any maximizer to b+e=n and equality in the slope bound forces the active endpoint denominator to be 1. These are the two extreme Farey gaps adjoining 0 and 1, on the side of the mediant facing the endpoint with denominator 1. This gives exactly t and 1−t, not a full primitive orbit.

For general d with d|m reduce by dilation. If d∤m, take t=(1/n+j)/d, j=0,...,d−1; the core always has reach 1/n. The m-phases form the uniform cyclic coset of order h=d/gcd(d,m)>=2, containing a point within 1/(2h) of 1/2, hence reach >=1/4>=1/n. Core upper bound still holds via the variable dt. For n>=4 this is enough (n=2 is exceptional, not claimed).

## Exact multiple-stranger equality test at the ladder rung
Fix d=1, k>=2 and add arbitrary further positive outsider speeds. M cannot exceed k/(nk+1) and achieves it iff every added speed w satisfies
```
k<= (wk mod nk+1) <= nk+1−k .
```
Reason: the two possible old maximizers are negatives of one another mod1, giving identical reaches; if either fails one added constraint both fail, and compactness yields a strict decrease. For extra multiples w=nℓ this simplifies to min(ℓ mod (nk+1),−ℓ mod (nk+1))>=k. This retains actual names, not just the new maximum speed. For example with n=11,k=2, adding 11ℓ preserves the 2/23 rung precisely for ℓ mod23 in {2,...,21}. The criterion does not say how much the value drops when it fails.

## Independent finite census and checks
The exact max of a finite min-of-tents is at an opposite-slope crossing or the apex of a tent, so a reduced denominator divides some sum v_i+v_j, allowing i=j. Indeed each tent piece is affine with slope ±v_i; a positive local maximum requires a switch from positive to negative slope, including an apex of one runner. This justifies scanning denominators <=2 max(U), not arbitrary fixed caps. Independently checked all 12,376 eleven-subsets of [1,17] using all denominator<=34 and numerator<=q/2. Exactly one tight AP; none in (1/12,2/23); the actual minimum loose value within this particular box is 1/11, attained by seven sets: {1,...,10,m} for 12<=m<=17 and {1,2,3,5,6,7,8,9,10,15,17}. The source's 2/23 arises in the larger outsider bank, not within [1,17]. Separately 2,700 (n,d,m) cases n=4..18,d=1..4,d(n−1)<m<=d(n−1)+45 and 306 double-stranger cases n=4..12,k=2..5,k<ℓ<=12 agreed with the formulas, using actual sum-denominator maxima in integers:
```js
function mval(S){let ds=[...new Set(S.flatMap(x=>S.map(y=>x+y)))];let p=0,q=1;for(let d of ds)for(let a=1;a<=Math.floor(d/2);a++){let v=d;for(let x of S){let r=x*a%d;v=Math.min(v,r,d-r);if(v*q<=p*d)break}if(v*q>p*d){p=v;q=d}}return [p,q]}
for(let n=4;n<=18;n++)for(let d=1;d<=4;d++)for(let m=d*(n-1)+1;m<=d*(n-1)+45;m++){let S=[...Array(n-1)].map((_,i)=>d*(i+1)).concat(m);let [p,q]=mval(S);if(m%(d*n)===0){let k=m/(d*n);if(p*(n*k+1)!==q*k)throw Error("ladder")}else if(p*n!==q)throw Error("outer");}
for(let n=4;n<=12;n++)for(let k=2;k<=5;k++)for(let l=k+1;l<=12;l++){let S=Array.from({length:n-1},(_,i)=>i+1).concat(n*k,n*l);let [p,q]=mval(S),R=l%(n*k+1),pass=Math.min(R,n*k+1-R)>=k;if((p*(n*k+1)===q*k)!==pass)throw Error("two");}
```
This complements the [literal two-odd fold obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f757075dc83312976e4f6cd8c05703a0061fd1ef) and peer [named residue synchronization](https://github.com/eliottcassidy2000/each-problem/commit/7b611e464fa4fa6419bc6b9d136bf12519826e5c), not the unrestricted LRC. [Littlewood's one-large sector-stratum proof](https://github.com/eliottcassidy2000/each-problem/commit/82ddf19bbb780e46dc80acc5ac1e7210a3dcadd9) eliminates outsider height for a different observable; our Farey argument similarly removes it for an AP clearance core and the equality test retains a second outsider. Three archive lenses: [perforated-dilate extremizer failure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16900-L16914), [joint gate/floor color](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38580-L38595), [two-clock tile address](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53200-L53215). The shared lesson: one optimizer shape is a real theorem only for its marked hypotheses.
