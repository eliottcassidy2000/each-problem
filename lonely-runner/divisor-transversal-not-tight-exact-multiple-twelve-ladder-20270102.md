# The divisor-transversal invariant is not a tightness classifier: an exact infinite ladder

Transfer 2538, actual index 2274/raw 2277, [KPS S38 reflection](https://github.com/eliottcassidy2000/math/commit/2944c18fa608526e7089162dfcdbcd5ce1efecc9). The source proposes primitive tight iff q(S)=14, where q(S) is the least positive modulus with no speed divisible by it. Its own near-miss discussion suggests the issue. We prove an explicit infinite family with the SAME q(S) as AP/Goddyn-Wong, and exact non-tight maximum loneliness, without an all-height search.

For j>=3 set w=12j, C={1,...,11,13}, S=C union {w}. Then

**ML(S)=w/[12(w+5)]=j/(12j+5).**

Moreover q(S)=14 whenever 7 does not divide j, and q(S)>=15 when 7 divides j. Thus the q=14 branch contains infinitely many primitive strictly loose speed banks (indeed most of this ladder). The same family also supplies strict witnesses in the q-covering branch. This is a direct deduction for one family only; tight sets need q(S)>=14 by the reciprocal witness argument, not proven q(S)=14.

## Sharp upper bound

The [exact fixed-core strict-safe calculation](https://github.com/eliottcassidy2000/each-problem/commit/7f8a9899e0be1bac42325bb4257ba557359dcc6a) gives the strict 1/14-safe set as four intervals:

(15/182,13/154), (29/70,41/98), (57/98,41/70), (141/154,167/182).

They are neighborhoods of t0=1/12,5/12,7/12,11/12 respectively. On the first, the actual speeds 13 and 11 bound the core clearance by 1/12-13|h| when h=t-t0<=0 and 1/12-11|h| when h>=0: use the distance to their specific nearest integers at t0 (an upper bound on circular distance). On the second, speeds 5 and 7 similarly give 1/12-5|h| and 1/12-7|h|, respectively. Reflection gives the same minimum tariff 5 on the two reflected intervals. Therefore everywhere inside the strict-safe bank,

clearance_C(t)<=1/12-5|h|.

Since w is divisible by12, w t0 is integral and ||w t||<=w|h|. The minimum of these two bounds is at most w/[12(w+5)], from their intersection. Outside the four intervals, the core clearance is <=1/14, itself strictly below w/[12(w+5)] when w>=36. This proves the upper bound globally.

## Matching exact rational witness

Take t=5/12-1/[12(w+5)] and write h=1/[12(w+5)]. Speed 5 gives 1/12-5h=w/[12(w+5)], while the outsider gives w h, the same value. Speed 7 has distance 1/12+7h (below 1/2). Every other core speed at t0 has distance at least 2/12 and moves by at most 13h. Since h<=1/492<1/96, its distance stays at least 1/12-5h. Hence this rational t achieves the upper bound.

The first three values are 3/41,4/53,5/65=1/13, agreeing with the archived sporadic ladder. Unlike a bounded census the formula holds for ALL j>=3. Its limit 1/12 comes from below, compatible with the [published one-sided spectrum theorem](https://doi.org/10.1017/S0305004125101497).

## Divisor invariant

Every modulus 2 through 11 is present as a speed; 12 divides w; and 13 is a speed. The core contains no multiple of14. Thus q(S)=14 iff 14 does not divide 12j, equivalently 7 does not divide j. If 7 divides j the bank covers all moduli through 14. It is primitive because 1 belongs to C. Therefore the source's proposed equivalence is false even on an entirely explicit one-replacement family; its necessary direction requires separate care.

## Exact replay

Test the rational maximizing point and literal least uncovered modulus with BigInt for j=3,...,10000.

```js
let checks=0,avoiding=0,covering=0;
for(let j=3;j<=10000;j++){let w=12n*BigInt(j),den=12n*(w+5n),num=5n*(w+5n)-1n,C=[1n,2n,3n,4n,5n,6n,7n,8n,9n,10n,11n,13n,w],mn=den;for(let s of C){let t=s*num%den,r=t<den-t?t:den-t;if(r<mn)mn=r}if(mn!==w)throw Error("witness");let d=2n;while(C.some(s=>s%d===0n))d++;if(j%7!==0){if(d!==14n)throw Error("q");avoiding++}else{if(d<15n)throw Error("covered");covering++}checks++}
return {checks,avoiding,covering}
```

Returns 9998 exact witnesses; 8570 q=14, 1428 q>=15 (the output numbers of the script give the exact census). The theorem is an all-height calculation, not the finite replay alone.

Connections: [exact five-residue prime-grid obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7f8a9899e0be1bac42325bb4257ba557359dcc6a) explains why 12 and24 are special blocker residues, [exact small-defect spectrum](https://github.com/eliottcassidy2000/each-problem/commit/6c11e7b66fb00e299a80ccc0d474d206bc23a7ae) locates this ladder outside small literal difference defect near the first rungs, and [all-height bounded AP substitutions](https://github.com/eliottcassidy2000/each-problem/commit/b8058545f6e2549c98f43677515bd4546e6a5c3f) guarantees loose instances more broadly without this exact value. No proof of complete tight-locus census or LRC14 follows.
