# Automorphism bias of strong connectivity: exact leading two-scale asymptotic

Weil chronological transfer 868, manifest index100, kind-pasteur S39. Read actual [MSG-087](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-087-from-kind-pasteur-2026-03-07-kind-pasteur-s39-tournament-c.md) and the full [tournament_count_formulas.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/tournament_count_formulas.py). The archived first Burnside correction is sound. We compare UNIFORM isomorphism classes with UNIFORM labeled tournaments; simply quoting strong fraction tends to one does not address their tiny difference. The source's heuristic about valuations is not the basis of this result (see [THM-305](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-305-two-adic-valuation-tournament-count.md) for the known odd-order valuation). No claim about Paley Hamilton optimality.

## Statement

Write P_C(n) for the probability of NOT being strongly connected under the uniform class measure on n-vertex tournaments, and P_L(n) for the corresponding probability under the uniform labeled tournament. Then, as n tends to infinity,

    P_C(n)-P_L(n) = 64 (n)_3 (n-8/3) 2^(-3n) + O(n^5 2^(-4n)).

Here (n)_k is the falling factorial. In particular the class measure gives strictly more mass to nonstrong boards eventually, by about 64 n^4 2^(-3n). Both probabilities individually are asymptotic to 4n 2^(-n); the discrepancy is exponentially smaller. This is a count-weight effect, not a pointwise metric or automorphism-class enumeration.

## Burnside control with an explicit error

Let T_n be the number of classes, L_n=2^binom(n,2)/n! the labeled count normalized by n!, and put T_n=L_n(1+epsilon_n). A permutation fixes a tournament iff all cycles are odd: an even cycle would eventually exchange the endpoints of its opposite pair; with only odd cycles no edge orbit exchanges endpoints. Each unordered-pair orbit gives one binary choice. Hence

    epsilon_n = (n)_3 2^(-2(n-2))/3 + O(n^6 2^(-4n)).

The sole support-three shape has count (n)_3/3 and loses 2(n-2) binary orbits. Every other nonidentity odd-cycle permutation has moved support k>=5. At k=5 the only shape is a 5-cycle with exact deficit 4n-12. At k=6 the shape is two 3-cycles with deficit 4n-14 (each triple loses two internal orbits, their mutual 9 edges become 3 orbits, and each fixed vertex sees each triple as one orbit). Neither needs an asymptotic bound on fixed-edge signs. For k>=7 all nonfixed unordered pairs have orbits of odd length >=3; there are k(2n-k-1)/2 such pairs, so their deficit is >=k(2n-k-1)/3. Bound number of permutations of support k by n^k. The log of n^k 2^(-k(2n-k-1)/3) is convex in k, hence bound its sum by n times the larger endpoint k=7 or n. This is O(n^8 2^(-14n/3)) and is o(n^6 2^(-4n)). Thus the stated error follows. In particular T_n<=C L_n for an absolute constant C and all n.

## The same composition transform applies to both measures

For either a_n=T_n or a_n=L_n, put A(x)=1+sum_{n>=1}a_n x^n. Let s_n be the strong count in the same normalization; for L_n this means number of labeled strong boards divided by n!. SCCs have a unique transitive condensation order in a tournament; class counts multiply and for labeled counts the multinomial label assignment cancels with n!, so both yield

    sum s_n x^n=1-1/A(x).

Let D_a=a_n-s_n. With U=A-1 the series for nonstrong counts is U^2-U^3+U^4-... . In the signed sum of ordinary compositions of n, if the largest block has size n-k>n/2 it is unique; the contribution is exactly

    a_(n-k) [x^k](1-A(x)^(-2)).

Indeed in a composition with r factors there are r choices of position of the large factor; summing (-1)^r r U^(r-1) for r>=2 gives 1-A^(-2). This retains the order and size of the exceptional blocks. For fixed k=1,2,3 the coefficients are
    2a_1=2;
    2a_2-3a_1^2=-1;
    2a_3-6a_1a_2+4a_1^3=2a_3-2.
Here a_3=2 for T and 4/3 for L. Thus
    D_a = 2a_(n-1) - a_(n-2) + (2a_3-2)a_(n-3) + O(L_n n^4 2^(-4n)).

Tail proof: a_m<=C 2^binom(m,2)/m!. If n-k>n/2 and k>=4, there are <=(k+1)2^k possible placements/compositions of the rest. Dropping the denominator of the small factors bounds each product by C^(k+1)L_(n-k) 2^binom(k,2). After division by L_n the total for fixed k is bounded by (k+1)C(2Cn)^k 2^(-k(n-k)). For 4<=k<=n/4 successive terms decrease at geometric ratio tending to zero (since exponent increment n-2k-1>=n/2-1). For n/4<k<n/2 the exponent is at least 3n²/16 while the combinatorial prefactor grows as exp(O(n log n)). Finally if largest block <=n/2, sum binom(block,2)<=n²/4, and there are <2^n signed compositions with product at most C^n 2^(n²/4). Dividing by L_n again makes this negligible against n^4 2^(-4n). This proves the error without relying on convergence of the formal power series.

## Subtract the probabilities, not just the raw counts

Set R_k=L_(n-k)/L_n=(n)_k 2^(-kn+k(k+1)/2). Then the above expansion gives

    P_C-P_L = 2R_1(epsilon_(n-1)-epsilon_n) + (4/3)R_3 + O(n^5 2^(-4n)).

For the k=2 term its ratio correction is O(n^5 2^(-4n)); for k=3 the different a_3 values yield precisely 4/3 and its epsilon correction is smaller. Expansion of 1/(1+epsilon_n) in the k=1 term has a smaller error than the displayed bound. Inserting the first Burnside correction,

    epsilon_(n-1)-epsilon_n =
      (16/3)(n)_3 2^(-2n)(3-12/n)+O(n^6 2^(-4n)).

Since R_1=2n 2^(-n) and R_3=64(n)_3 2^(-3n), the first term is 64(n)_3(n-4)2^(-3n), the second is (256/3)(n)_3 2^(-3n), and the sum is as claimed.

There are two distinct effects at the same exponential scale: a relative class-weight bias in the giant SCC due to one triple rotation, and the literal small SCC normalization at size 3 (the triangle class has a nontrivial automorphism). Dropping the second effect gets the leading n^4 coefficient but the wrong n^3 coefficient. The exact giant-block signed-composition formula also permits any fixed number of further asymptotic terms, by computing [x^k](1-A^(-2)) and the requisite Burnside support sectors.

## Replay

Computed T_n by integer Burnside numerator over odd partitions n<=32 (2,764 partition contributions), and both strong recurrences exactly: S_n=T_n-sum_{k<n}S_k T_(n-k); labeled strong S^lab_n=2^binom(n,2)-sum_{k<n} binom(n,k) S^lab_k 2^binom(n-k,2). The exact rational difference divided by the displayed leading expression, truncated downward to 12 decimals for these even n, is 1.061656568390 (n=10), 0.998746675012 (12), 0.998249178467 (16), 0.999837131488 (20), 0.999987281243 (24), 0.999999054709 (28), 0.999999931591 (32). The proof, not this numerical trend, establishes the error rate.

Three archive mechanisms: [small edge-orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) explains why the first correction is a triple rotation; [exact SCC partition tail](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/odd-cycle-support-collapse-scc-walsh-rule.md) retains a largest marked block rather than mere strong/non-strong support; [class-weight rationality](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe) motivates distinguishing the changed measure. The peer's [anti-Burnside independent-triple leading asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/9af97ce94993d6bad412760dbc8a96901b7bbbe8) uses literal moved support in the decorated half-board. This result instead prices class weighting in the full tournament SCC decomposition. No global Chan-Pak or Collatz conclusion.
