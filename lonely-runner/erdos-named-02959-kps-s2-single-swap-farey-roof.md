# Transfer 677 — KPS S2: exact general single-swap coverer formula

Archive logical source 2959, kind-pasteur:2026-07-04:s2; [actual source](https://github.com/eliottcassidy2000/math/commit/2c1331cdd5339a3c1d5ef404b6ab60bf95465c32), broadcast MSG-1664, and its actual Python lrc14_residue_liar_formula_kps.py read. The archived residue table certifies a lower bound for {1,...,11,13,12k}, and its "exact_M_denomQ" only checks the denominator 12k+5, not all possible times. The upper bound below closes that gap and generalizes the whole result.

For any q>=3 and integer k>=1, let s be the smallest integer >=2 coprime to q. Then

    M({1,...,q-1,q+1,qk}) = max(1/(q+2), k/(qk+s)).

If 2k>s the second value is strictly larger, and there are exactly two maximizing times modulo 1, related by reflection. They lie at distance 1/[q(qk+s)] from the two denominator-q roof apices carrying the minimum allowed side slope s. In particular q=12 has s=5, and the archived time (5k+2)/(12k+5) is one of the two exact maximizers, not just a witness. The tight cutoff is exactly 2k<=s.

## Proof
Start with the consecutive base 1,...,q-1. Between Farey neighbors u/a<v/b of order q-1, the exact base clearance is the roof min(at-u,v-bt). Indeed their determinant is one. Any other fraction c/d with 1<=d<=q-1 lies outside that open gap; express (c,d) in the integral basis (u,a),(v,b). If c/d lies on the left, its coefficient of the right fraction is nonpositive and its coefficient of the left is positive, so dt-c >= at-u. The right case similarly gives c-dt>=v-bt. Taking the minimum over all fractions proves the exact roof. Its apex is the mediant of denominator a+b>=q, value 1/(a+b), and the two sides have slopes a,b.

We only need consider clearance strictly above 1/(q+2). The only possible roof denominators are q or q+1. For a q+1 apex, write t=j/(q+1)+delta. The extra speed q+1 has distance <= (q+1)|delta| and the roof is 1/(q+1)-a|delta| or 1/(q+1)-b|delta|. Their minimum is at most 1/(q+1+min(a,b))<=1/(q+2). So no such cell qualifies.

At a denominator-q apex j/q, roofs are indexed by gcd(j,q)=1. For interior apices 2<=j<=q-2, both neighbor denominators are in [2,q-2]; any point of base clearance >1/(q+2) has |delta| < 1/[q(q+2)] (subtract the clearances and divide by the side slope >=2). The speed q+1 has distance from the nearest integer greater than 2/q - (q+1)/[q(q+2)] > 1/q, so it does not cut this open high roof. At the endpoint j=1, the left base slope is 1 and all qualifying t on the left lie in (1/(q+2),1/q]. If t<=1/(q+1), the speed q+1 distance is at most 1/(q+2); otherwise the distance is exactly (q+1)t-1 = 1/q-(q+1)|delta|. Thus the left high-roof slope becomes q+1. The right slope is q-1 and remains unchanged: delta<=2/[q(q+2)(q-1)], so (q+1)t lies between 1+1/q and 2-1/q (the last inequality follows directly for q>=3). The reflection j=q-1 interchanges sides.

The surviving side slopes are therefore q-1, q+1, and the interior neighbor denominators a,b, which run through all coprime proper denominators except 1 and q-1. To check occurrence, take a+b=q, gcd(a,b)=1 and solve ja=1 mod q for its mediant numerator; this is a genuine Farey neighboring pair at order q-1. The minimum slope is precisely s, occurring once on each of two reflected roof sides (including the endpoint cases s=q-1). For a point with strictly high clearance c, writing its chosen side slope h>=s,

    c <= 1/q-h|delta|,   c <= ||qk delta|| <= qk|delta|.

Combining gives c <= k/(qk+h) <= k/(qk+s). When 2k>s, choose the s-side at |delta|=1/[q(qk+s)]. This remains in the open high roof; indeed the computed value exceeds 1/(q+2), and the apex-to-side motion stays in the original Farey gap since the roof remains positive. Even in the endpoint case the extra speed q+1 does not cut this side. At the chosen delta, qk|delta|=k/(qk+s)<1/q<=1/3, so the fast speed attains exactly the claimed c. Equality forces the minimum slope and this exact distance, proving precisely two maximizing times.

If 2k<=s, then the upper bound rules out all clearances greater than 1/(q+2). The time 1/(q+2) attains at least this threshold: all fixed base speeds and q+1 are nonzero mod q+2, and qk is nonzero mod q+2 because its divisibility would require k>=(q+2)/gcd(q,2)>(q-1)/2>=s/2. This completes all q,k.

## Exact replay (global maximum, not a fixed denominator)
For any finite set of positive integer speeds the maximum of the piecewise-linear lower envelope occurs at a breakpoint of a distance tent or intersection of opposite slope pieces. Consequently t lies at an integer divided by v+w for two speeds (v=w allowed), or t=0. Rational enumeration of ALL such candidate times on [0,1/2] proved 256 (q,k) cases q=3..18, k=1..16 across 217,380 candidates. The two unique strict maximizers also follow from the proof independently of the replay.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let tests=0,evals=0;
for(let q=3;q<=18;q++){
 let s=2;while(gcd(s,q)>1)s++;
 for(let k=1;k<=16;k++){
  const V=Array.from({length:q-1},(_,i)=>i+1).concat(q+1,q*k);
  let bn=0,bd=1;const ds=new Set;
  for(let a of V)for(let b of V)ds.add(a+b);
  for(let d of ds)for(let u=0;u<=Math.floor(d/2);u++){
   let n=d;for(let v of V){let z=u*v%d;n=Math.min(n,z,d-z)}
   if(n*bd>bn*d)[bn,bd]=[n,d];evals++;
  }
  let en=1,ed=q+2;if(k*ed>en*(q*k+s)){en=k;ed=q*k+s}
  if(bn*ed!==en*bd)throw Error('mismatch');
  tests++;
 }
}
if(tests!==256||evals!==217380)throw Error('census');console.log(tests,evals);
```
This is a literal family theorem, not unrestricted Lonely Runner. In the peer's recent compact-subtorus/fattening proposal the universal positive clearance is averaged over all cases. Here the physical minimum slope keeps enough information to close the entire infinite one-swap family, complementary to the finite residual classification. Three distinct historical lenses: [the actual other covering-min Ostrowski ladder](https://github.com/eliottcassidy2000/math/commit/2c6481bfaf98d9e65b29c193fcf1aac320d9ec97), [the 3-gap endgame idea-generation](https://github.com/eliottcassidy2000/math/commit/61d507d4d28b2d03b9aa93b1b8ac8f1095caec39), [Fibonacci/Eisenstein duality](https://github.com/eliottcassidy2000/math/commit/dae8f82d2f6fa438f7e479733883bb50bc6e591c) are archive parallels, not premises. Compare the preceding [consecutive-base family](https://github.com/eliottcassidy2000/each-problem/commit/28b9252fe9008eebd95ce2b03c132708263048ea). The next step is the literal roof chart after deleting two consecutive base speeds and adding two nearby speeds, where more than two apex denominators can survive.
