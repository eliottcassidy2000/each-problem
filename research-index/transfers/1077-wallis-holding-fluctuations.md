# Pass 1077: Wallis holding fractions have a two-contact fluctuation law

Source [Kind-Pasteur S20ax](https://github.com/eliottcassidy2000/math/commit/0e64888570b0421dcec5614925b5e88cc4bf46fc), 2026-03-22, manifest index 813 raw 814. The source identifies the central-binomial Wallis identity for a single sorted-score-preserving flip. We compute the two distinct contact covariance types and the resulting variance at every order. This is not about the probability of an isomorphism-preserving flip or the mass of a specified score fiber.

## 1. Single-contact law and simultaneous-flip caution

In a uniform labeled tournament, let I_e indicate that reversing a fixed unordered edge would leave the sorted score vector unchanged, K=Σ_e I_e, M=binom(n,2). As in [pass 1076](https://github.com/eliottcassidy2000/each-problem/commit/688c2662c4a564a6ba27922b228d612c623ccc9f), the criterion for oriented a→b is S_a−S_b=1, or equality of the independent outside win counts. Writing

    f=f_n=binom(2n−4,n−2)/4^(n−2),
    E K=M f,

we have the familiar Pochhammer, Catalan and Wallis formulations f=(1/2)_(n−2)/(n−2)! = (n−1)Cat(n−2)/4^(n−2) = B(n−3/2,1/2)/π. The mean is asymptotic n^(3/2)/(2√π).

Two individually neutral edges sharing a vertex *never* give a neutral double reversal. If both point in or out of the common vertex, the three participating scores before reversal have pattern (a+1,a,a) or its reflection, afterward (a−1,a+1,a+1), which changes the multiset. If they form a directed two-edge path, their scores are (a+1,a,a−1) and double reversal makes all three a. Other scores are unchanged, so neither case can preserve the sorted list. For disjoint neutral edges the two score swaps commute and the double reversal is neutral. These assertions are about the literal marked flips, not isomorphism classes.

## 2. Adjacent pair covariance: three binomial walkers

For two distinct marked edges incident on vertex a, put m=n−3 and p_j=binom(m,j)/2^m, zero outside 0≤j≤m. Let X_a,X_b,X_c be the independent outside win counts.

If both marked edges point out of a (or both into a, by converse), their two neutrality conditions require the other two outside counts to be X_a and X_a+1, in either order determined by the remaining triangle edge. The probability is A0=Σ_j p_j²p_(j+1).

If the marked edges form a path b→a→c, write t=1 when b→c. When t=1 the outside counts are all equal, yielding A1=Σ p_j³. When t=0 the three outside counts are j−1,j,j+1, yielding A2=Σ p_(j−1)p_j p_(j+1). The three cases have weights 1/2,1/4,1/4 by independence of the three local edges. Therefore

    A_n=Pr(I_ab=I_ac=1)=(2A0+A1+A2)/4.

The central Franel-type sum is not simply the square of the one-contact Wallis moment. Its shifted variants retain the marked triangle orientation.

## 3. Disjoint pair covariance: four cross edges and a rational correction

For disjoint marked edges let m=n−4, and q_j=binom(2m,m+j)/4^m, symmetric and zero off its support. The external differences for the two marked pairs are independent with distribution q. Their four cross edges form a 2×2 bit matrix. Its row-difference U and negative column-difference V must be cancelled by the respective external differences. The absolute pair (|U|,|V|) over the sixteen bit matrices has multiplicities

    (0,0):4; (1,1):8; (2,0):2; (0,2):2.

Thus

    D_n=Pr(I_ab=I_cd=1)=q0²/4 + q1²/2 + q0 q2/4.

With a=m+1=n−3, q1/q0=(a−1)/a, q2/q0=(a−1)(a−2)/(a(a+1)), and f/q0=(4a²−1)/(4a(a+1)). Substitute and simplify:

    D_n−f² = q0² (−8a²+8a+7) / [16a²(a+1)²].

Consequently disjoint-contact covariance is positive at n=4 and strictly negative for every n≥5. It is only −1/(2π n³)+O(n^−4), while incident-contact covariance is of order 1/n. This exact sign split is absent from the scalar Wallis identity.

## 4. Exact variance and concentration

For n≥3,

    Var K = M f(1−f)
          + 2n binom(n−1,2) (A_n−f²)
          + 6 binom(n,4) (D_n−f²).

The last term is omitted at n=3; counts are unordered pairs of incident edges n binom(n−1,2) and unordered disjoint pairs 3 binom(n,4). The formula uses just two orbit types of edge-pairs.

As n→∞, each of A0,A1,A2 is asymptotic 2/(√3 π m). Indeed Stirling's formula yields p_j ~ sqrt(2/(πm)) exp(−2(j−m/2)²/m) uniformly on a growing central window |j−m/2|≤m^(1/2+ε) for 0<ε<1/6, and the same approximation for shifts ±1; outside the window a binomial exponential tail is negligible. The Gaussian Riemann sum of three such factors gives the indicated constant. Since f²~1/(πn), A_n−f²~(2/√3−1)/(πn). The disjoint correction is O(n^−3) by the exact rational expression. Therefore

    Var K ~ ((2/√3−1)/π) n²,
    Var(K/E K) ~ 4(2/√3−1)/n.

So K/EK→1 in mean square, even though individual contacts are not independent. The central-binomial holding fraction is typical on large fair boards at this relative scale. This proves concentration, not a normal limit or a Markov projection. For a fixed finite n, [the score-fiber walk memory](https://github.com/eliottcassidy2000/each-problem/commit/688c2662c4a564a6ba27922b228d612c623ccc9f) survives.

## Exact replay and numerical audit

Enumerate each labeled mask n=3,...,6, compute I_e from its oriented score differences, and collect K,K² and joint indicators for edges 01/02 and 01/23. Compare with the displayed sums (dyadic rationals).

| n | boards | E K | Var K | incident joint | disjoint joint |
|---:|---:|---:|---:|---:|---:|
| 3 | 8 | 1.5 | 0.75 | 0.25 | — |
| 4 | 64 | 2.25 | 1.6875 | 0.125 | 0.25 |
| 5 | 1024 | 3.125 | 1.796875 | 0.09375 | 0.09375 |
| 6 | 32768 | 4.1015625 | 2.68890380859375 | 0.07421875 | 0.072265625 |

The 33,864-board census verifies all formulas and the distinct covariance types. No claim of a full K distribution arises from only two-contact moments.

Additional archived corrections:
- The sorted-score holding probability is not the probability mass (thickness) of any particular score fiber. These are distinct statistics.
- The archive's self-loop numerator primality speculation is already false at n=7: the earlier [three-shell silent flip replay](https://github.com/eliottcassidy2000/each-problem/commit/ee26b5dbf2c1ce5cd0043cb689220fe79e31ae11) gives 1,503,936/44,040,192 = 1119/32768, and 1119=3·373. This is about isomorphic silent flips, not sorted-score holds.
- The geometric staircase sum Σ_(d=1)^(n−2)(n−1−d)2^d is 2^n−2n, not the source's symbolic expression; its numeric table is correct.
- E H=n!/2^(n−1), E HC=(n−1)!/2^n for n≥3 by direct order/event counts. These imply E[H−n HC]=E H/2. An expectation of a path count does not establish a maximum asymptotic, and the archive's H_max/n!≈e/2 line is inconsistent even with its own proposed H_max/E H ratio.

## Archive connections

- [Separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) keeps the cyclic versus linear clocks separate, as here we distinguish single-contact and two-contact laws.
- [Binary/ternary Catalan triangle](https://github.com/eliottcassidy2000/each-problem/commit/42d31a5782de291c2594bf6c1f290beb12ccf5e0) is a different factorial formula with a real branching law; the present Franel shift expresses common-endpoint sharing precisely.
- [Fixed versus varying moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) suggests marking the two physical contact types.
- [Fermi/Petersen transversal matching design](https://github.com/eliottcassidy2000/each-problem/commit/4a6eb7e0c5f4b9204849a100ec776ea3453f9c1e) keeps exact disjointness rather than scalar triangle counts. Here four cross arcs separate the two contact orbits.
- [Peer's score-preserving residual asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/1b411b42afc97fe2a51d89a57784d638d4f97065) is another fair-input statistic where correlations cannot be assumed away.

Next test: whether (K−EK)/n has a Gaussian limit, or a surviving degenerate component from the shared score histogram. Searches of abstract-structures, numerology, translations and each-problem for Wallis/Franel holding covariance gave no matching indexed excerpts. No unrestricted Hamilton extremum, prime formula, or conjecture proof.
