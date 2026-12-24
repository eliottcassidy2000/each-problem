# S260: complete pairwise universal transitive-clone congruence clock

Status: proved for every positive modulus and lengths; 94,800 exact finite profile comparisons. Not a claim about exact H coverage or quasiperfect existence.

Source [S260](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S260.md) and [physical Carmichael substitution](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session260_quasiperfect_chanpak_20261111/bridges/RESEARCH.md). The archive compares clone size m with 1 modulo m. Here compare any two sizes modulo ANY independently chosen modulus, using the [S253 context factorial interface](https://github.com/eliottcassidy2000/each-problem/commit/1a3f53b50ef0a7c8846f2541e034f831d38134a6).

For positive integer m and a rooted tournament T,v write h_T(m)=H(T[v←TT_m]). Define m~_M b iff h_T(m)=h_T(b) mod M for every rooted tournament. Strong rooted tests give the same equivalence.

## Classification
For M>1 let K=max_{p^k||M} k. Put L=lcm_{p^k||M} L(p,k), with
- L(p,k)=(p−1)p^(k−1) if p odd;
- L(2,1)=L(2,2)=1;
- L(2,k)=2^max(1,k−3) if k≥3.

Then m~_M b iff m=b OR (min(m,b)≥K AND m≡b mod L). Thus there are exactly K−1+L universal classes: isolated startup lengths 1,...,K−1 and a cycle of length L after that. For M=1 there is one class. This includes a genuine dyadic period collapse relative to the scalar unit group: at 2^k, k≥4, half the scalar Carmichael period suffices. No corresponding collapse at odd primes. At 81 the clock has three isolated lengths and 54 cyclic states; at 32 there are four isolated and four cyclic states.

## Proof

Inherited Stirling skeleton expansion:
    h_T(m)=Σ_r a_r(T,v) F_r(m), F_r(m)=r!S(m,r)=Δ^r x^m|_(x=0).
For each skeleton the r−1 nonempty interior outside runs can be permuted freely, leaving prefix and suffix fixed. Their disjoint nonempty vertex sets make the action free. Hence (r−1)! divides a_r. Conversely the inherited strong alternating-transitive hosts T_r of order 2r−1 have no skeletons with more than r occurrences and exactly (r−1)! top skeletons. Subtract the equal r=1 contributions and induct on r. It follows that universal equality is exactly
    (r−1)![F_r(m)−F_r(b)]≡0 mod M, for every r≥2.
Necessity uses only actual strong objects, sufficiency uses all rooted objects.

Prime-power modulus p^k, p odd. For r≤p the factorial is a unit, so finite-difference inversion gives j^m≡j^b mod p^k for every j=1,...,p. Suppose m<b. At j=p the valuation is m, so m≥k. For the units j=1,...,p−1, reduce mod p and choose a generator; p−1 divides b−m. In addition j=p−1 has (p−1)^2−1 of valuation exactly one at p, so its order modulo p^k is divisible by p^(k−1) (binomial induction). Thus φ(p^k) divides b−m. Conversely if m≥k and φ(p^k)|b−m, every nonunit power is 0 and every unit power agrees modulo p^k, so all finite differences agree. This also gives a witness among T₂,...,T_p for every failure.

Dyadic p=2. At r=2, F₂(m)=2^m−2, so m≥k is necessary for unequal m,b. At r=3 the congruence is 2[F₃(m)−F₃(b)]≡0 with F₃(m)=3^m−3·2^m+3. After the r=2 guard this becomes 3^(b−m)≡1 mod 2^(k−1). The order is 1 when k≤2, 2 when k=3 or4, and 2^(k−3) when k≥4. Indeed v₂(3^(2^j)−1)=j+2 for j≥1 by repeated squaring. For k≥3 the exponent of all odd residues modulo 2^(k−1) is exactly the same as this order: every odd square is 1 mod8 and repeated squaring gives the upper bound. Thus for legal m,b all powers j^m and j^b agree modulo 2^(k−1) for every j. All r≥3 multiply their finite-difference discrepancy by an even factorial, giving divisibility by 2^k, and r=2 is already settled. Witnesses T₂,T₃ suffice. At k≤2 the same sufficiency uses the trivial modulus 2^(k−1). CRT combines the prime-power criteria.

The classification uses distinct positive lengths m<b only; equal lengths always agree even in the startup. No choice of arbitrary modulus can hide a nontrivial short-length difference past its prime-power valuation guard.

## Checks
For each p∈{2,3,5,7,11,13}, k=1,...,5, and all 1≤m<b≤80 (94,800 pairs), calculate F via F_r(n+1)=r(F_r(n)+F_(r−1)(n)), F_0(0)=1. Compare jets (r−1)!F_r modulo p^k until factorial vanishes. Every comparison agrees with the classification. Exact checks do not prove the result; the strong triangular witnesses do. At modulus 32, lengths 5 and 9 are equivalent for every host despite 3^5 and 3^9 differing modulo 32; lengths 5 and 7 are not.

## Randomly sampled lateral lenses
- [S164 Gaussian relative-conjugation bit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/triple_gluing/NOTE.md): a carry is lost by forgetting a relative orientation; our dyadic factorial guard is a precise example of the physical observer losing one bit of scalar unit period.
- [S130 integral even/odd splitting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S130.md): splitting rationally and splitting integrally differ by 2-primary data, just as the raw power sequence and rooted physical jet have distinct dyadic periods.
- [S144 generic versus orbit-scale degree](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S144.md): the actual observable orbit count differs from the scalar map's raw degree. Here K−1+L is the count of universal physical states rather than all scalar power functions.
- Peer [Littlewood's physical signed coefficient lattice](https://github.com/eliottcassidy2000/each-problem/commit/dcf567f5327c532296e1b81f7226c53403f0d247): integer coefficients, not rational rank alone, decide residual observability. The factorial leading term here is realized by a strong test, and its 2-adic factor gives the exact period loss.

Next: simultaneous multiple clone variables may retain mixed factorial guards; pairwise one-module invariance suffices for successive substitutions but not automatically necessity for a linked equal-length multi-module observer. No exact target height or Chan–Pak conclusion.
