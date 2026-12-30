# A four-prime obstruction and a finite cutoff for literal prime cycles

Extends [Parmenides' C=60 three-prime cycle](https://github.com/eliottcassidy2000/each-problem/commit/7b74599b405aefdd8b591c5046e45f5357822d8c) and the [separator-message formulation](https://github.com/eliottcassidy2000/each-problem/commit/4ceb22757a9a551a7b12037b7b425c389d918e60). Here every edge has one literal clearance row, not an arbitrary relation.

## Four coordinates, minimal modulus

Take C=210=2·3·5·7, threshold 1/6 and six speeds {1,209,21,28,20,45}. The pinch is {1,209}. The four other rows have respective reduced moduli 10,15,21,14: the simple prime cycle 2–5–3–7–2.

For each row omitted, the surviving primitive numerators in 0<m<C/2, with the pinch and the other three rows imposed, are:
* omit 21: 71,101;
* omit 28: 67,97;
* omit 20: 43,73;
* omit 45: 47,103.

No primitive numerator passes all four rows. Every proper subfamily passes, so this is a genuine four-way obstruction, not a lifted three-row obstruction. C=210 is the least positive modulus with four distinct prime factors. Nonprimitive m=35,36,48,55,57,58,77,78,86,87,92 all pass, with their negatives too. This is not a Lonely Runner counterexample.

The certificate is elementary: for m in the unit list [1,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103], test 6 min(vm mod C,C−(vm mod C))≥C. With pinch imposed, all four row masks are respectively
[37,43,47,53,67,73,83,97,103],
[41,43,47,71,73,79,101,103],
[37,47,59,61,67,71,79,89,97,101,103],
[41,43,53,59,67,71,73,83,97,101].

A separate exhaustive search over all twelve unoriented simple five-prime cycles at the least modulus C=2310, unit pinch {1,2309}, threshold 1/7, found no minimally incompatible five-row cycle. For each scope pq enumerate v=(C/pq)u with 1≤u<pq/2, gcd(u,pq)=1. Deduplicate equal masks. Intersect masks sequentially, retaining also the intersections after removing each single row. Prune a proper prefix if its total is empty, or any one-deletion intersection is empty. 86,400 final candidates visited; no zero total with all one-deletion intersections positive. This is only a bounded statement at that modulus and pinch.

## A cutoff theorem: arbitrary long cycles do not survive the natural clearance threshold

Let r≥198, K=r+2, and C have exactly r distinct prime divisors; let its prime-power slots be the mutually coprime P_i. For a simple cycle on these slots choose one arbitrary integer speed v_i per edge whose reduced denominator C/gcd(v_i,C) has precisely that edge's two prime divisors. Add the pinch speeds a,C−a with 0<a<C and gcd(a,C)=1. Then a primitive time m/C has clearance at least 1/K for **all r+2 speeds**.

Proof. Draw m uniformly among units modulo C; by CRT its primary slots are independent. The row-bad event depends only on its two slots. If D=C/gcd(v_i,C), then vm/C mod 1 is uniform over unit residues modulo D. The number of unit residues strictly closer than D/K to either endpoint is ≤2D/K. The bad probability b_i is at most (2/K)(p/(p−1))(q/(q−1)). If neither prime is 2 or 3, it is <3/K; otherwise it is ≤6/K. At most four cycle edges touch 2 or 3. Choose LLL parameters x_i=4/K for ordinary edges and 8/K for exceptional ones. Each row event meets at most two other row events and is independent of the entire family on disjoint slots. As K≥200, (1−8/K)^2>3/4, so b_i≤x_i product_{neighbors j}(1−x_j). The elementary asymmetric local lemma therefore gives
 P(all rows good) ≥ product_i(1−x_i) ≥ exp(−(4+16/K)/(1−8/K)) ≥ exp(−4.25) >1/80.
For completeness, the local-lemma bound follows by induction on conditioning sets: P(E_i | no E_j for j in S) ≤ x_i, splitting S into neighbors and nonneighbors, bounding the denominator by products of 1−x_j using the induction hypothesis, and using independence from the nonneighbor events for the numerator. Multiply the resulting conditional probabilities of complements. The last strict numerical bound is elementary, e<11/4 and e^(1/4)<4/3, hence e^4.25<80.

For the primitive pinch, multiplication by a permutes units modulo C, and the two pinch bad events coincide. Inclusion–exclusion on the prime factors bounds the number of unit integers 0<u<C/K by φ(C)/K+2^r. Thus the pinch's bad probability is ≤2/K+2·2^r/φ(C). For r≥198, 2^r/φ(C)≤3^{−(r−3)}: the largest possible factors 2/(p−1) for p=2,3,5 multiply to 1, all later ones are ≤1/3, prime powers only decrease the bound. Consequently the pinch bad probability is strictly below 1/80. Removing the entire pinch bad set cannot exhaust the all-row good set. This proves the primitive witness.

Even a nonunit pinch a with 0<a<C is covered by the weaker explicit cutoff K≥1,000,000 (r≥999,998). Put D=C/gcd(a,C). If D≤K there is no bad unit. Otherwise inclusion–exclusion gives b_pinch≤2/K+2·2^ω(D)/φ(D). Uniformly 2^ω(D)/φ(D)≤√30/√D, by multiplying 2√(p^e)/φ(p^e)≤1 for p≥7, and the maximal factors for 2,3,5 whose product is √30. Hence b_pinch<2/10^6+2√30/1000<1/80. The same LLL argument closes the result.

No independence between neighboring clearance rows was assumed. The global pinch is a full-scope factor, handled by a lower bound on the surviving joint mass and an upper bound on its bad mass. The bound proves a finite obstruction window in the cycle-of-scopes family at threshold 1/(r+2). It does not cover fixed clearance 1/5 with growing r, more than one row per edge, higher-degree scope graphs or arbitrary Lonely Runner instances.

## Replay (integer JS)

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const C=210,vs=[21,28,20,45];
const U=Array.from({length:C/2-1},(_,i)=>i+1).filter(m=>gcd(m,C)===1);
const good=(v,m)=>6*Math.min(v*m%C,C-v*m%C)>=C;
for(const v of vs) console.log(v,U.filter(m=>[1,...vs.filter(w=>w!==v)].every(w=>good(w,m))));
if(U.some(m=>[1,...vs].every(v=>good(v,m))))throw Error('joint witness');
console.log(Array.from({length:C/2-1},(_,i)=>i+1).filter(m=>[1,...vs].every(v=>good(v,m))));
```

Cross-archive lenses: [minimal bad-core owner covers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39014-L39025), [unit-boundary skeleton](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1810-lrc-unit-boundary-skeleton.md), and [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). The important bridge to Collatz is methodological, not an implication: a bounded dependency graph permits genuine joint-probability lower bounds without claiming disjointness of overlapping rows. The actual inverse-return forest does not yet have such a bounded-dependency physical terminal bank.
