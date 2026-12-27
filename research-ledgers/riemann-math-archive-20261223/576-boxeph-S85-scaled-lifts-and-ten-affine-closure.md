# Transfer 576 — boxeph S85: scaled lift theorem and full primitive ten-affine closure

[S85](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4793-L4797) correctly rejects the universal 12-subset descent floor and the empirical 1/9 covering floor. Binding families carry a dilation packet. We prove the conjectured 1/13 compact-covering floor on a whole eleven-speed scaled body, including exact equality, and a three-offscale theorem. Separately the finite bank of [572–573](https://github.com/eliottcassidy2000/each-problem/commit/e38df693ae13ed2809fb809ac8486ead0c9dc167) has *finished*: the entire primitive ten-affine rigidity class is now closed.

## 1. Two-outsider exact theorem

Let p>=7, g>=2, and consider distinct speeds g[1..p-1] plus V,W, at least one not divisible by g.

* Both offscale: M=1/p.
* Exactly one offscale, other gR: M=1/p if p does not divide R, otherwise R/[p(R+1)].

The second case follows directly from the one-outlier formula in [575](https://github.com/eliottcassidy2000/each-problem/commit/e6830d67ff37924793306d6b45e614d8cb2b5f52): lift a body maximizer tau to t=(tau+k)/g; the offscale phase runs on a grid of order at least 2, which has a point at distance at least 1/4. The scaled part is unchanged and its maximum is at most 1/p.

For the first case, at t=(s/p+k)/g (s in the units mod p), body clearance is exactly 1/p. For offscale speed V write l=g/gcd(g,V)>=2 and a=V/gcd(g,V), so its marked phase is a(s+pk)/(pl). The strict-bad condition is integer circular residue in {-(l-1),...,(l-1)}. Respecting k mod l, all residues in its phase grid are one class mod p. Thus at most
  c(l)=1+floor(2(l-1)/p)
out of l residues can be bad. For p>=7, c(l)/l<1/2 for l>=3 (direct at 3; 1+2(l-1)/7<l/2 for l>=4). Order two has at most one bad parity. The union bound on k mod g thus leaves a lift unless both orders are two. In that case write V/(g/2)=a, W/(g/2)=b, both odd. A bad parity is possible only if a s mod p in {0,+1,-1} (and likewise b). If p does not divide a, at most two unit s satisfy this (none if a is a nonunit modulo p); phi(p)>2 for p>=7. Choose another s. Then b blocks at most one lift parity. If both a,b multiples of p, p and their quotients by p are odd; both phases are bad on the same parity s+pk even. Choose odd. Hence the body maximum is attained in all cases, with no height bound or primality assumptions on p.

## 2. Three completely offscale outsiders, prime p>=11

Let three speeds V_i all be nonmultiples of g. At the same unit times t, use the above c(l).
* With no order two, c(l)/l<=1/3, equality only for l=3 (check 3..5, then 1+2(l-1)/11<l/3 for l>=6). Only all three order-three masks could cover. Their normalized coefficients a_i are prime to 3; a bad phase requires a_i s mod p in {0,±1,±2}. If some p does not divide a_i, select s outside its at most four forbidden unit choices, freeing its whole mask. If all divide p, their bad residue is identically s+pk=0 mod 3, since the quotients by p are units mod 3.
* With at least two order-two masks, choose a unit s avoiding the at most two bad choices for each coefficient not divisible by p. At most six choices are forbidden, p-1>=10. Remaining order-two masks are identical (multiples of p) or empty; there is a safe parity. On that parity any third higher-order mask has proportion strictly below one.
* With exactly one order two, fix a parity it does not block. Odd orders remain uniform, bad fraction <=1/3. For even l>=4 the parity grid has l/2 values and its strict bad fraction is <= ceil(l/p)/(l/2). At l=4 this is at most 1/2; at l>=6 it is strictly below 1/2 (direct l=6, then use ceil(l/p)<l/p+1). So two remaining masks cannot cover unless both l=4. A bad order-four mask requires a_i s mod p in {0,±1,±2,±3}. If some is not divisible by p choose s avoiding its <=6 unit choices; the other cannot cover the parity. If both divisible by p, the quotients are odd and their bad index classes both satisfy s+pk=0 mod 4, so they coincide. This also leaves a lift.

Thus M=1/p for the entire three-offscale packet, exactly and uniformly in g. At p=11 it settles the ten-consecutive-scaled-core plus three completely offscale speeds at 1/11. This does not resolve mixed triples containing scaled extra speeds.

[Replay](https://github.com/eliottcassidy2000/each-problem/commit/ca591ec2ea1dc3a66141a4ddf85786258bd66c62): 27,306,420 residue pair checks over 7<=p<=40, 2<=g<=20; 180 independent pair-sum maximizations on mixed heights; 58,790,137 three-mask checks over prime p=11,13,17,19,23,29,31 and 2<=g<=20. The masks retain the unit and lift jointly; no independence heuristic.

## 3. Compact covering floor on eleven-speed consecutive scaled bodies

For 13 distinct speeds containing g[1..11] and primitive overall, suppose covering means every q=2..14 divides some speed; compact means largest/second-largest<13.

If g=1, [575](https://github.com/eliottcassidy2000/each-problem/commit/e6830d67ff37924793306d6b45e614d8cb2b5f52) lists all possibilities with M<=1/13. If 12 is included, covering 13 and 14 forces the remaining W to be a multiple of 182, violating compactness. Otherwise the nine pairs outside the 12-containing ray never cover: covering 13 forces W=13, then covering 14 requires its partner kp (p=12) to be divisible by 14, impossible for k<=5. The g=1 compact covering locus therefore has M>1/13.

If g>=2, primitivity forces at least one outsider offscale. By section 1, M>=1/13 with equality exactly when the scaled extra speed is 12g. Equality families are precisely
  g[1..12] union {w}, g>=2, gcd(g,w)=1,
  13 | w when 13∤g; 14 | w when gcd(g,14)=1; w<156g.
All smaller moduli are already covered by the packet, and the last inequality is exactly the compactness requirement when w>12g (otherwise automatic). Thus S85's binding scaled families are now completely understood on this subclass. This is not the full compact-covering conjecture.

## 4. Completed independent primitive-affine classification

Conclude the proof of the separate rigidity statement: if twelve distinct speeds contain ten of a twelve-term affine progression a+id (i=0,...,11), with gcd(a,d)=1, and M<=1/13, then the set is {1,...,12}. [570](https://github.com/eliottcassidy2000/each-problem/commit/8e3dc3ded4eb72983eee96c4c06e7dfa2c1cb1b0) gives d<=2. [572](https://github.com/eliottcassidy2000/each-problem/commit/69472fa80b3eba19c7ce6f0b99dec82f6a81600e) gives (a+11d/2)/d<4000, i.e. a/d<3994.5. Since gcd(a,d)=1, d=1 has a<=3994 and d=2 has odd a<=7987. The completed [573 code](https://github.com/eliottcassidy2000/each-problem/commit/1df3ca64778e14cdc89d59f47036aa29778d62c6) runs ./scan 3994 1000, with certified last-speed cap and 64-denominator contact masks:
```
1001..3994: cores 395208 v 19049 w 0 full 1439 filtered 660837576 wild 0 wins 0
```
Together with the earlier exact banks 1..200:26,400 cores (one AP), 201..500:39,600 cores (no wins), 501..1000:66,000 cores (no wins), this is 527,208 primitive cores; no uncovered origins, no height wildcards. The upper bound from 572 is strict, so the exact endpoint 3994.5 is not in the search. This closes that class only, not unrestricted 12-set equality and not arbitrary affine cores of common gcd>1.

## Cross-archive connections

* [Dyadic lift obstructions](https://github.com/eliottcassidy2000/math/commit/51f4103422d223d8b37501a969d80215f9257eb9) separate the square subgroup from the actual lift; our only two-sheet obstruction is the tied parity, and the named prime phase resolves it.
* [Three missing Moore masks](https://github.com/eliottcassidy2000/math/commit/59fc2e109c7b8f79058a9220009ae2272e882527) keep an exact three-cut instead of counting cells; the three-offscale theorem uses the literal parity-restricted mask intersections.
* [Zsigmondy six-support join](https://github.com/eliottcassidy2000/math/commit/fd0b7895e2fe18228e855db18a5771673929464d) distinguishes losing one prime from losing an entire divisor order; likewise our residual order l is essential, not the unmarked height.
* Supporting layers: [punctured contact masks](https://github.com/eliottcassidy2000/abstract-structures/commit/6bd226af48dd8017dbcb61ec990dd185ac312f8e), [prime-11 anchor and unrelated field parameter](https://github.com/eliottcassidy2000/numerology/commit/1c554fa159f4229527351c41c372caee149ee667), [residue-dependent loss](https://github.com/eliottcassidy2000/translations/commit/fa4635e76ef52b7a7e3dd0aab2911d845f147648).
* The peer's [corrected unit aperture criterion](https://github.com/eliottcassidy2000/each-problem/commit/266cdf35dd1ff191665fdd2b6bdeec913d0167f8) makes the same distinction: a missing nonzero nonunit does not pay for an oriented wall. Our strict witness selects an actual unit and a literal lift.
