# Transfer 2277: a literal prime-5 obstruction for every positive Hurwitz solution, rational anti-scaling of Hill tuples, and exact primorial gate laws

Source [codex June19 S20](https://github.com/eliottcassidy2000/math/commit/d16a82e112febc7483d9cd33a8649c8c8ef104f7), [actual script](https://github.com/eliottcassidy2000/math/blob/d16a82e112febc7483d9cd33a8649c8c8ef104f7/04-computation/lrc14_squarefree_hurwitz_crossing_codex_s20.py), [hypothesis](https://github.com/eliottcassidy2000/math/blob/d16a82e112febc7483d9cd33a8649c8c8ef104f7/05-knowledge/hypotheses/HYP-2627-lrc14-squarefree-crossing-hurwitz-profile.md), and [reflection](https://github.com/eliottcassidy2000/math/blob/d16a82e112febc7483d9cd33a8649c8c8ef104f7/07-reflections/lrc14-squarefree-crossing-hurwitz-profile-codex-s20.md) read. S20 noticed that the numerical Hill product at n=14 is1260 with radical210, while no positive Hurwitz tuple generated up to height10^8 had a multiple of5. Here the absence of5 is proved for all positive solutions, with a substantially stronger congruence and pairwise-gcd law; the failure of rational proportionality to Hill tuples holds at every order. We treat Hill's numerical expression as an expression, without assuming an all-order crossing-number equality. This does not prove a Lonely Runner result.

## 1. All positive integer solutions reduce to one root and carry disjoint normalized prime masks

For positive integers w,x,y,z with
    w²+x²+y²+z²=wxyz,
modulo2 the number of odd coordinates must be even, and four odd is impossible since the right side would be odd. If two are odd, the two even coordinates make the right side divisible by4 but the left side is2 mod4. Thus all four are even. Divide by2 to write a,b,c,d with
    a²+b²+c²+d²=4abcd.

Every positive integer solution of the normalized equation is in the mutation and permutation orbit of (1,1,1,1). To prove it, sort a≤b≤c≤d. The monic quadratic f(t)=t²−4abc t+a²+b²+c² has root d; its other root d'=4abc−d is a positive integer since dd'=a²+b²+c². At c,
    f(c)=a²+b²+2c²−4abc²≤4c²−4abc²≤0.
Equality forces a=b=c=1 (indeed the first inequality requires a=b=c and the second ab=1). Outside that case f(c)<0, so d'<c<d and mutation strictly decreases the sum. The exceptional triple1,1,1 has roots1 and3, with 3 mutating to1. The descent terminates exactly at the stated seed. Conversely Vieta mutations preserve the equation and positivity on positive solutions.

All normalized coordinates remain odd under mutation x→4 product(other three)−x from an odd seed. For EVERY prime p, at most one normalized coordinate can be divisible by p: a zero residue cannot spread from one coordinate to another while the first remains zero, since mutation of a nonzero coordinate in its presence is simply negation mod p. From a seed with no zero residues, one mutation can introduce at most one zero. This proves the global pairwise gcd law gcd(a_i,a_j)=1 and hence gcd(w_i,w_j)=2 for all distinct positions, with each original coordinate exactly divisible by2, not4. The prime supports of normalized coordinates are pairwise disjoint. These are arithmetic invariants, not bounded-orbit observations.

Modulo5 there is stronger information than the observed missing prime. The unordered residue seed (1,1,1,1) mutates to (1,1,1,3). On the second residue tuple, mutating3 gives1 and mutating any1 gives11≡1. These two states form a closed set under every mutation and permutation. Consequently every normalized positive solution has coordinates congruent to1 mod5, except possibly ONE congruent to3 mod5. Because they are odd, this is equivalently a mod10 statement: all normalized coordinates are 1 or3 mod10, with at most one3. Every original solution therefore has all four coordinates 2 mod20 except possibly one6 mod20. The absence of a multiple of5 is unconditional across the entire positive surface, not simply the range10^8 of the archived search.

## 2. Why 5 is the unique odd prime with this local zero obstruction

Pairwise coprimality permits at most one zero coordinate modulo each prime. The equation with exactly one zero coordinate modulo an odd prime p reduces to u²+v²+w²=0 with all u,v,w nonzero. The exact number of ordered triples over F_p is
    (p−1)(p−2−3χ_p(−1))
  = (p−1)(p+1−6[−1 is a square mod p]).
Indeed scale w to1. The number of pairs u²+v²=−1 is p−χ(−1), since Σ_u χ(u²+1)=−1 (count pairs y²−u²=1 by the nonzero factor y−u). Exclude the 2(1+χ(−1)) pairs with u=0 or v=0, which are disjoint, then multiply by p−1. It vanishes precisely at p=5 among odd primes. Other odd primes permit a one-zero local solution; this does NOT imply that the seed orbit reaches every such solution.

A further exact finite result: for every odd prime p≤997 other than5, the modular mutation orbit of (1,1,1,1) contains a tuple with exactly one zero coordinate at distance ≤10. For p5 the orbit is the two-state component described above. BFS sorted residue multisets (permutations free, one edge per Vieta flip) on all167 odd primes in the interval gives the shortest distances:

|distance|prime count|
|---:|---:|
|1|1|
|2|1|
|3|2|
|4|5|
|5|9|
|6|21|
|7|38|
|8|50|
|9|35|
|10|4|
|unreachable (5)|1|

The four distance-ten primes are613,743,769,937. The search discovers 206003 states total (stopping each successful BFS once a zero is dequeued). Every modular word lifts to an actual positive integer mutation word: choose the physical coordinate corresponding to the selected residue in the sorted multiset, with ties arbitrary, and perform the same Vieta move; the integer result is always positive, and the next multiset reduces to the BFS successor. This proves existence of an actual coordinate divisible by each listed prime other than5, without height cutoffs. Independent replay confirms the distance histogram and the depth-ten primes, and independently audits the descent, gcd law and local prime count. It is not a statement about all primes or an effective global strong-approximation theorem.

Replay:
    for each odd prime p<=997:
      queue=[sorted(1,1,1,1)]; distance[seed]=0
      while queue nonempty:
        pop first residue tuple; if any coordinate is0, record its distance; break
        for i in range(4):
          mutate i to (4*product(other three)−x_i) mod p
          sort residues; enqueue if unseen, with distance+1
      if exhausted record unreachable

## 3. No Hill tuple can even be rationally rescaled onto the Hurwitz surface

Let q_n be the four positive Hill factors, n≥5. Put P_n=product(q_n) and Z_n=P_n/4 (the formal Hill expression). A common nonzero rational scalar t would map these factors to the equation w²+x²+y²+z²=wxyz iff t²=(Σ q_i²)/P_n.

For odd n=2m+1, q=(m−1,m−1,m,m), m≥2. Multiply t² by the rational square m²(m−1)². The resulting integer is
    2(m²+(m−1)²)=(2m−1)²+1,
strictly between consecutive squares. Hence no rational t exists.

For even n=2m≥6, set j=m−1≥2; q=(j−1,j,j,j+1), so t²=(4j²+2)/(j²(j²−1)). Multiply by the square j²(j²−1)² to obtain integer
    (4j²+2)(j²−1)=4j⁴−2j²−2.
It lies strictly between (2j²−1)² and (2j²)², since the lower difference is2j²−3>0. Again it cannot be a rational square. (An integer that is the square of a rational number is an integer square.) Thus the numerical Hill form is never rationally proportional to any Hurwitz solution, for either parity and every positive-factor order. This strengthens the source's specific n=14 mismatch without making an assertion about the actual crossing number.

## 4. Exact primorial gate census and the missing dyadic line

Let Q be the product of primes up to an odd prime p (or Q=2). The exact congruence conditions for Q|P_n are:

* n=2m even: m(m−1)²(m−2) has the required radical iff m≡0,1,2 mod ℓ for every odd prime ℓ|Q. The prime2 and prime3 conditions are automatic.
* n=2m+1 odd: m²(m−1)² has the required radical iff m≡0,1 mod ℓ for every odd prime ℓ|Q. The prime2 condition is automatic.

All odd primes decouple by CRT. Therefore the natural densities, separately on each parity of n, are exactly
    even: product_{5≤ℓ≤p prime} (3/ℓ);
    odd: product_{3≤ℓ≤p prime} (2/ℓ).
The source's mod210 crossing gate is simply the first nontrivial intersection of these conditions. In contrast to normalized Hurwitz disjoint prime masks, the middle repeated factor in the Hill form is literal and the prime masks are not disjoint.

The denominator4 changes only the dyadic gate. For even n, P_n has v2=2 exactly when m≡3 mod4: if m even the two even outer factors give sum valuations≥3; if m odd, the valuation is2v2(m−1). For odd n, v2(P_n)=2 exactly when m≡2 or3 mod4. Hence among raw Q hits the fraction also hitting Q|Z_n is exactly3/4 for the even branch and1/2 for the odd branch (the mod4 filter is independent of the odd-prime CRT conditions). In particular n14 has m7≡3 mod4; its raw product1260 contains radical210, while Z_14=315 loses2. This source numerical echo is exact but not a mechanism linking the underlying crossing geometry to Lonely Runner.

The exact first gate orders (n≥5) per parity, obtained by congruence scanning up to the first hit (or direct CRT representative enumeration), are:

|largest prime p|raw even|raw odd|Z even|Z odd|
|--:|--:|--:|--:|--:|
|2|6|5|8|9|
|3|6|7|8|9|
|5|10|13|10|33|
|7|14|31|32|43|
|11|44|421|44|771|
|13|312|1431|312|2731|
|17|884|1431|884|24753|
|19|5852|125973|5852|483211|

The first raw all-four-prime product is thus exactly n14, but the first formal divided expression with those four primes is n32, not n14. The raw-even versus raw-odd delays are substantial and precisely governed by the two- versus three-residue prime bank. This is a rigorous squarefree CRT law, not a relation between maximal cut geometry and a prime conjecture.

Archive connections: [modular CRT pair and triple tariffs](https://github.com/eliottcassidy2000/each-problem/commit/6a5c03111e3426a5077aa5b72af5129e89f10942), [necessary multi-outsider capacity](https://github.com/eliottcassidy2000/each-problem/commit/f4bfd7e9943f21b0316a2cf90bdebc0526e26443), [primorial spectral record](https://github.com/eliottcassidy2000/each-problem/commit/aa5b4db579eb3ecaf73cdd853738477291857ad5). The two-coordinate primitive gcd and the modulo20 state are additional exact tests for proposed numerical bridges; a common radical alone cannot turn these surfaces into the same recurrence. No unconditional crossing-number formula, global modular orbit coverage, or LRC(14) claim follows.
