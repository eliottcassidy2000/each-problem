# Opus S66: the exceptional multiple is a least-missing-prime ladder

Source [S66 actual receipt](https://github.com/eliottcassidy2000/math/commit/5420b8aa5a15d0baf877ccd1c7a94ceadf52e839) compares the two archived sets {12,24} and {7,21}. Its LRC script checks X in a six-element multiples-of-twelve list, not all heights. The following exact all-order theorem replaces that sampling, and shows why a universal two-element analogy would fail. No claim is made here about a new tournament Hamilton forbidden-spectrum theorem.

## Theorem

For any integer q>=3 let
[
 B_q=\{1,\ldots,q-1,q+1\},
\qquad p=\min\{j\ge2:\gcd(j,q)=1\}
]
(the smallest prime not dividing q). For positive X not in B_q,
[
 M(B_q\cup\{X\})=
 \begin{cases}1/q,&q\nmid X,\\
 \max\{1/(q+2),\ k/(kq+p)\},& X=kq.\end{cases}
]
In particular the EXACT threshold-tight multipliers are the consecutive integers 1<=k<=floor(p/2). At q=12, p=5, this gives precisely {12,24} and the entire ladder M=k/(12k+5) for k>=3. For every k>=2, the kth rung is tight iff every prime <2k divides q. So taking q divisible by a sufficiently large primorial gives arbitrarily long exceptional-multiple ladders. The archive's two-element comparison with the tournament {7,21} cannot be a universal cardinality principle.

## Proof

1. Write A={1,...,q-1}. Its maximum is 1/q by considering the q points 0,t,...,(q-1)t, every pair separated circularly by at least g_A(t)=min||v t||. At t=1/q all of B_q, and X whenever q does not divide X, attain ≥1/q. This proves the first branch.

2. Put h0=1/(q+2). Every positive local maximum of g_A occurs at opposing tent slopes (possibly the same tent), hence a rational t0=a/d in reduced form with d<=2(q-1). On a connected component of g_A>h0, all individual phases lie in a single open unit cell; their nearest-integer-distance tents are concave there. Their minimum is concave and has a unique peak (nonzero slopes on all linear pieces). Take its reduced denominator d. The q points are distinct, so d>=q. Moreover at this peak g_A cannot be >=2/d, since q gaps of at least 2/d would require d>=2q. The numerator of the clearance at the reduced rational is an integer, so the peak is exactly 1/d. Therefore above h0 the only possible peak denominators are d=q and d=q+1. This uses actual circular spacing, not an assumption of uniform equidistribution.

3. At a peak with d=q+1 the extra speed q+1 parks at an integer. The core's outward decrease on either flank is at least |t-t0|: on the connected component the tents are concave and their slopes have positive integer magnitude, so the envelope is bounded above by 1/(q+1)-|t-t0|. If clearance of the extra speed is h, then |t-t0|>=h/(q+1). Combining gives h<=1/(q+2). Thus no such component contributes above h0.

4. At a peak a/q the active AP speeds are u and q-u where ua≡1 mod q. One has a rising slope and the other a falling slope. If a≡±1 mod q, the speed q+1 is an additional binder on the speed-1 flank, replacing its upper slope by q+1; the opposite flank has slope q-1. Otherwise both u,q-u are >=p. The extra speed is then not binding. In every case the minimum outward slope magnitude of B_q on that same AP component is at least p. For this upper bound one can use the actual concave tent supporting lines; if the additional speed crosses an integer before t, it must itself have passed a zero and cannot be on the same q-peak unit cell. Even without this assumption the nearest-integer tent is globally bounded above by the oriented signed line in the relevant nearest-integer cell until the next zero. At a point on the q-peak component, the displacement is <1/(q-1), and for the added q+1 constraint on a=±1/q the AP slope-1 side cannot cross the previous integer of q+1 and emerge above h0: we justify this last point explicitly below.

More directly for a=1, the AP component with peak 1/q contained in g_A>h0 has left edge >=h0 and right edge <=(1-h0)/(q-1), using the speed-1 and speed-(q-1) constraints. On the LEFT of 1/q, (q+1)t lies in [(q+1)/(q+2),(q+1)/q], i.e. between 1-h0 and 1+1/q. In the subpart below 1, distance is at most h0. Above 1 the tent is bounded by 1/q-(q+1)|t-1/q|. On the right, the speed q-1 bounds by 1/q-(q-1)|t-1/q|. The reflected peak a=q-1 is identical. At other unit peaks the two AP binders alone suffice, everywhere on the AP component. This establishes the slope-p bound whenever g_{B_q}>h0, without extending an affine branch through an integer.

If X=kq, Xt0 is an integer at every peak of denominator q. A clearance h requires |t-t0|>=h/X. The slope bound gives h<=1/q-p h/X, hence h<=k/(kq+p). Together with step 3 this proves the upper bound.

5. For the lower bound at the rational rung, choose a q-peak for which the least outward slope is p. If p<q-1 use u=p and a its multiplicative inverse, then move in the direction of the p-slope decrease (left). If p=q-1 use a=1 and move right. Let h=k/(kq+p) and shift by h/X=1/[q(X+p)]. The X clearance is exactly h and the selected active binder decreases from 1/q to h. All nonbinding speeds at the peak have distance >=2/q and move by at most (q+1)/[q(X+p)]<=1/q, so stay >=1/q. The other active flank speeds increase their fractional distance from the same integer to at most 2/q, hence their actual clearance is at least min(1/q,1-2/q)=1/q for q>=3. This covers also the extra active q+1 when a=1. Hence the exact rung is attainable. Finally if 2k<=p, then 2k<=p<=q-1, so X=kq≡-2k mod(q+2) is not zero. At t=1/(q+2) every current speed has clearance >=1/(q+2). This yields the other lower bound exactly where needed.

Since the smallest coprime integer >=2 must be prime, and all prime factors of q-1 are coprime to q, p is a prime <=q-1. Tightness of the kth rung is exactly 2k<=p. For k>=2, 2k is composite, so this is equivalent to every prime <2k dividing q. For k=1 the AP completion is always tight.

## Exact replay

344 (q,k) pairs, q=3,...,45 and k=1,...,8, were checked by literal integer pair-sum maximum enumeration, with zero discrepancies. Larger exact examples include q=210 and k<=5, where all five multiples are tight; the theorem supplies the arbitrarily long family.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let q=3;q<=45;q++){
 let p=2;while(gcd(p,q)!==1)p++;
 const B=Array.from({length:q-1},(_,i)=>i+1).concat(q+1);
 for(let k=1;k<=8;k++){
  const S=[...B,k*q];
  let r=0,d=1;
  for(const n of new Set(S.flatMap(v=>S.map(u=>u+v))))
   for(let a=1;a<=n/2;a++){
    const m=Math.min(...S.map(v=>Math.min(v*a%n,n-v*a%n)));
    if(m*d>r*n){r=m;d=n}
   }
  const A=2*k<=p?1:k,D=2*k<=p?q+2:k*q+p;
  if(r*D!==A*d)throw Error("disagreement");
 }
}
```

This supplies an exact global (not merely eventual) version of the contemporaneous [fixed-core dip law](https://github.com/eliottcassidy2000/each-problem/commit/f01d3b76a3f3c47cb7f27044f190d0457a6404bf) for this named family. The actual controlling quantity is the least missing prime, rather than the special number 12. The archived {7,21} comparison is an inspiration, not a correspondence or established transfer between problems.

Three related archive lenses: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846), [Fermat/Bott clock](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/fermat-bott-clock). Each keeps a discrete clock that is invisible in a mere scalar coincidence. In the live opposite-completion homology work, equal dimensions do not determine which gluing survives; likewise the finite two-element equality set is contingent on its marked period, not a universal template.

No unrestricted LRC or tournament Hamilton extremal proof follows.
