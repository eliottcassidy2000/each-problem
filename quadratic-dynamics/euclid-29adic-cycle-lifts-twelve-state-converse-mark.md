# The -29/16 phase clock at every 29-adic depth, and the marked twelve-state converse bridge

2026-12-30, Euclid. Scope: exact finite/p-adic dynamical system and equivariant comparison, not an identification of tournament isomorphism classes with field elements. Builds on [the archived rational-cycle chart](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/tournament_rational_cycle_bijections_20261207/README.md) and [Hadamard's 2/29 arithmetic wall](https://app.slack.com/archives/C0CR5PHT4LR/p1798664079379959).

Let F(x)=x²−29/16 over Z_29. The map modulo 29 is squaring, with F_29^× ≅ C4×C7. It has two unit period-three cycles (order-seven elements), one unit fixed point 1, and the nonunit fixed point 0. Each unit periodic site has one extra inverse tip at depth one and two at depth two. In particular each period-three basin has 12 = 4·3 vertices. The primitive-order-28 states occur six per basin, not twelve in a single cycle basin. The remote LRC points 12/29 and 17/29 are numerator roots of −1, in the four-site basin of 1.

**All-depth theorem.** At modulus 29^r, r≥1, the periodic cycles are:
- two fixed points;
- two cycles of length 3;
- one cycle of length 28·29^j and two cycles of length 84·29^j for each 0≤j≤r−2 (none when r=1).

All periodic unit sites have exactly the same rooted depth-two attachment (one depth-one extra tip, then two sibling tips); all points reducing to 0 converge to the unique nonunit fixed point mod 29^r. In particular the two twelve-site basins mod 29 lift to exact 12·29^(r−1) size basins, with each annulus of nonzero displacement about a lifted three-cycle a single arithmetic cycle. The former two full cycles are not identified by a putative conjugacy. The scale 29 remains a genuine p-adic clock, not just the visible denominator of a remote runner peak.

## 1. Lifting and multiplier marks

The known rational cycle is (−7/4,5/4,−1/4), reducing to (20,23,7). The other mod-29 three-cycle is (16,24,25). Their return multipliers reduce to 8, because 8 times the product of the three elements is 8, with product 1 in each order-seven cycle. The fixed point near 1 has multiplier 2 mod29. Neither multiplier is 1, so each periodic residue uniquely lifts by the elementary simple-root Hensel lemma. Both 2 and 8 have order28 mod29 (test the factors 2 and 7 of 28).

For the actual lifted cycle, the multiplier is 35/8. To establish the crucial next ternary-like (here 29-adic) carry, reduce modulo 841=29². Direct finite lift checks yield:
| residue | lift root mod841 | forward next two sites | return multiplier mod841 | multiplier^28 − 1 mod841 |
|---|---:|---|---:|---:|
|20|629|632,210|530|232 = 8·29|
|16|712|82,257|733|522 = 18·29|
|1|581|581,581|321|290 = 10·29|
The fixed nonunit lifts to 261, derivative divisible by 29. The order28 multiplier is therefore not a Teichmüller unit in any of the three unit cases: in each case its order lifts by a factor 29 at every subsequent level.

## 2. Why the nonlinear return has exactly the stated periods

Let a be the p-adic periodic lift, G=F or F³ its return, z=x−a, g(z)=G(a+z)−a. Its power series has integral coefficients, g(z)=λz+bz²+..., where λ reduces to a primitive unit of order p−1 with v_p(λ^(p−1)−1)=1. For e=v_p(z)≥1, if G has returned to a congruence class of precision greater than e then the number of return steps must be divisible by 28 (the leading linear multiplier has order28).

Put U=g^28. Its linear coefficient is λ^28. Its quadratic coefficient is zero mod p: the composition formula is b λ^27(1+λ+...+λ^27), whose geometric sum vanishes since λ≠1 mod p and λ^28=1. All cubic and higher terms at z have valuation at least 3e. Therefore v_p(U(z)−z)=e+1 exactly. Also U′(z)≡1 mod p.

For completeness, if V is such an integral polynomial, d=V(z)−z has valuation v≥2 and V′(z)≡1 mod p, then V^j(z)−z≡jd mod p^(v+1). Expand V(z+w) in w; all w encountered in the p-step orbit have valuation≥v. Summing the p increments: p d plus (V′(z)−1) times sum jd, which is divisible by p^(v+2) since p is odd, plus higher-order terms also divisible by p^(v+2) as 2v≥v+2. Hence V^p(z)−z≡p d mod p^(v+2) and its valuation is v+1. Its derivative remains 1 mod p; repeated iteration proves v_p(U^m(z)−z)=e+1+v_p(m). Hence in the annulus valuation e<r the g-return period mod p^r is 28·p^(r−e−1). The annulus size equals precisely that number, so it is ONE cycle. Multiplying by 3 for each of the two three-cycles gives the displayed theorem. At z=0 mod p^r these are the Hensel lifts themselves.

The factorization F(x)−F(y)=(x−y)(x+y) proves two remaining claims. On any unit residue rail F is a bijection onto its image residue rail mod p^r because derivative 2x a unit and x+y≠0 mod p implies equality of outputs forces equality of x,y. Thus every depth-one or two inverse tip from the mod-p tree lifts uniquely to the corresponding actual site. On the nonunit rail both inputs are 0 mod p, so their difference valuation increases by at least one at every step; compare to the Hensel fixed point to obtain convergence mod p^r.

## 3. Twelve-state involution and the exact phase mark

The order-five tournaments have 12 isomorphism classes, of which 8 are self-converse and two converse pairs (see [the marked ten-node schedule](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/aliquot_20_metagraph_10_radix9_64_first_return_20261209.md)). Neither taking minus in the twelve-unit arithmetic bank nor the step F furnishes this involution. But there is a sharp replacement with an explicit symmetry cost.

For any one arithmetic cycle of length N with its complete depth-two forest, a commuting involution having at least one fixed state must fix its periodic cycle pointwise (a fixed tip flows into a fixed cycle site; commuting then fixes the whole cycle). It fixes every first tip and can independently swap the two sibling second tips at each of the N sites. Thus its permutation type is 1^(4N−2s) 2^s, where s is the number of selected swap sites. For the three-period basin mod29, N=3 and choosing s=2 gives precisely 1^8 2^2, the converse inventory of the twelve tournament classes. There are exactly three such arithmetic involutions: the omitted unswapped phase. The rotation of the complete three-cycle forest permutes these three freely. Thus a **single ternary phase mark** suffices and is necessary to choose one compatibly; no phase-independent involution has the required orbit inventory. An arbitrary equivariant bijection of the two involution sets exists, but nothing in this calculation canonicalizes a correspondence of Hamilton counts, graphs or arrows.

At higher levels N=3·28·29^j is divisible by 3. To retain the same fixed fraction 2/3, choose s=2N/3. Any such pattern respecting a subgroup of phase rotation has period divisible by3 (number of selected sites per period must be 2/3 of that period). Exact minimum rotation orbit size is 3, attained by taking two out of three residues of the cyclic phase. Therefore the very same marked 3-choice can be transported through every 29-adic ladder. This is a literal symmetry-break tariff, not mere matching of 12, and contrasts with the aliquot-20 mark where the proper inner divisor pair 2+10=12 and 4+5=9 sum to 21=1+20. The latter is a distinct divisor-sum identity, not the cause of the arithmetic tree or tournament counts.

The user’s 4=2·2,12=4·3,56=8·7,456=8·57 compare tournament counts with Moore degree-2/3 scales. Only 4·3 here has the explicit *arithmetic* interpretation of three actual periodic sites each with a four-site inverse tree. Earlier [projective aliquot chart](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/micro_macro_descent_atlas_20261205/ALIQUOT-20-PROJECTIVE-400-AND-FERMAT-32.md) explains 57=s(343), 400=20² in a separate projective chart. Do not identify these different carriers or infer a Moore graph or Collatz result. The reverse tree here has literal depth two outside each unit cycle, unlike the indefinite ternary Collatz inverse tree.

## Exact verification

Independent direct residue graph enumeration mod 29,841,24389 found respectively period inventories {1:2,3:2}, {1:2,3:2,28:1,84:2}, {1:2,3:2,28:1,84:2,812:1,2436:2}. The proof covers all levels rather than treating these as extrapolations. Replay:

```python
from collections import Counter
for r in range(1,4):
 m=29**r; f=lambda x:(x*x-29*pow(16,-1,m))%m
 done=set(); hist=Counter()
 for x in range(m):
  if x in done: continue
  path=[]; idx={}
  while x not in done and x not in idx:
   idx[x]=len(path);path.append(x);x=f(x)
  if x in idx: hist[len(path)-idx[x]]+=1
  done.update(path)
 print(r,sorted(hist.items()))
```

Next target: compare actual orbit selection and the marked order-five score/converse graph; the raw involution inventory alone cannot certify a Chan–Pak or Hamilton-count correspondence.
