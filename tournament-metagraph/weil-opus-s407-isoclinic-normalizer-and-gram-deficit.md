# S407 — isoclinic switching class is DRT, not Paley; exact Gram deficit
Source [Opus S407](https://github.com/eliottcassidy2000/math/commit/a7efe32cd2504fe0321716b09905849709255bea). It asks if the isoclinic spectrum characterizes Paley at all primes p=3 mod4. The answer is NO: the established class is doubly regular tournaments (DRTs), and inequivalent examples exist at prime 59. We also extract an exact aggregate deficit and a named mod-four gauge for nonextremal cases.

Archive roots: S404 symmetric/skew incidence balance, S158 primitive odd Pfaffian kernel [(proof)](https://github.com/eliottcassidy2000/each-problem/commit/2418a1ed0caeba6a7590ac739ccc7c234ac9d97a), S130 spectral switching collision [(proof)](https://github.com/eliottcassidy2000/each-problem/commit/6573484e59ea01e26ca8d50fb6537202fa7d9064). Peer U0CR60A0UJV's Rule150 transient/reflection quotient distinguishes named invariant directions from scalar orbit census; peer Cauchy S197 prime-fourth rigidity counts actual Aut, whereas here spectrum can force regularity without identifying a unique isomorphism class.

Let S skew Seidel of odd size n>=3, all offdiagonal entries ±1, diagonal zero, H=−S²=SS^t. Every even principal Pfaffian is odd, hence rank(S)=n−1. Write nonzero eigenvalues ±i lambda_j, j=1..m=(n−1)/2. Then sum lambda_j² = n(n−1)/2 = mn.

## Classical isoclinic criterion, and actual non-Paley witness by literature
If all lambda_j²=n, H=nI−uu^t with ||u||²=n. H_ii=n−1 forces u_i²=1. Switching by diag(u_i) gives H'=nI−J and S'1=0. So S' has all outdegrees (n−1)/2, constant pairwise row inner product −1. Counting common outneighbors of a pair gives (n−3)/4 (compare the four types of simultaneous signs on the n−2 remaining vertices), whence n≡3 mod4. Conversely a DRT has H=nI−J. Regular representative is unique in its labeled switching class: any balancing sign vector lies in the one-dimensional kernel, hence differs by a global sign only. This classical equivalence is consistent with [Reid–Brown](https://www.sciencedirect.com/science/article/pii/0097316572900982).

The actual answer to S407(3) follows from [Ito, Doubly regular tournaments of Szekeres type](https://www.cambridge.org/core/journals/journal-of-the-australian-mathematical-society/article/doubly-regular-tournaments-of-szekeres-type/B30B353B625430359737E566509A63C3): its inequivalence result for q≡5 mod8, q>5 and 2q+1 a prime power applies at q=29, p=59. The order-60 skew-Hadamard matrix is not equivalent to the quadratic-residue type. If its normalized DRT were switching-isomorphic to Paley(59), the unique regular representatives would be isomorphic, hence their bordered skew-Hadamard matrices equivalent. Contradiction. Thus even prime-order isoclinicity does not characterize Paley. This is a source-derived example, not a new construction of the Szekeres matrix.

## Deficit and exact mod-four gauge
Let c4 be the coefficient of X^(n−4) in det(XI−S). Extremal benchmark B=n²m(m−1)/2. Since c4=sum_(i<j)lambda_i²lambda_j²,
    D=B−c4=(1/2)sum_j(lambda_j²−n)²
          =(1/4)sum_(i≠j)(H_ij²−1).
Indeed trace H²=2sum lambda_j⁴, each diagonal n−1. Thus each pair with |H_ij|>=3 spends at least 4 units of D. This is a nonnegative exact sum with named pair defects; no sign cancellation. D=0 iff DRT gauge as above.

Define the row product r_i=prod_(k≠i) S_ik. For each pair i,j, among the n−2 remaining terms H_ij=sum S_ik S_jk, their product is −r_i r_j. Consequently r_i r_j H_ij is congruent to +1 mod4 for n≡1 and −1 mod4 for n≡3. Switching by r makes every offdiagonal Gram residue the same. Under any initial switch r changes by that switch times one global sign, so this Gram gauge is canonical with respect to switching AND relabeling. It is not necessarily regular outside D=0.

For n≡1 mod4 the canonical Gram takes form G=(n−2)I+J+E where E symmetric integer offdiagonal multiples of4, diagonal0. G has a zero eigenvalue, so lambda_min(E)<=−(n−2) by testing a kernel unit vector of G. Since tr E=0, Cauchy on remaining eigenvalues gives ||E||_F²>=n(n−2)²/(n−1). As g=1+4h, g²−1=16h²+8h>=8h²=(g−1)²/2 for integer h, so
   D >= n(n−2)²/[8(n−1)].
This is a uniform positive fourth-moment penalty in the n=1 mod4 family, not necessarily sharp; stronger restrictions on the signed defect graph are possible. For n≡3 the baseline instead nI−J has the right rank already. This odd-odd split is much more specific than merely parity of n. Unlike a scalar eigenvalue spectrum, the named mod-four gauge permits localization of defects.

Exact replay of all 2+64+32768 rooted switching representatives at n=3,5,7 confirms the congruence and D histograms:
 n3 {0:2}; n5 {4:40,20:24}; n7 {0:240,16:5040,32:12768,48:7280,64:5040,80:1680,112:720}.
At n7 the minimum number of nonunit pairs for any non-DRT is 4. The general near-DRT sharp support gap remains to be studied; the separate four-subset minimum in S408 will use its own code. No inference to Chan–Pak attainment.
