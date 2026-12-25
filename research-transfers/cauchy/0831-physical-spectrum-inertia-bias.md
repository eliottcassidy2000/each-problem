# Transfer 831 — exact leading inertia asymmetry of the quotient flip spectrum

Historical source: opus S90ec (40a0bc9f93cf8e050d069744433507c40bb1459d) changes only state metadata; the commit message proposes a three-filtration of eigenspaces into 8,25,21 subdimensions of the order-six 56-class spectrum. Those numbers sum to 54, not 56, and the labels split/inert/ramified are not defined algebraically. The actual self-adjoint physical flip operator has a canonical positive/zero/negative inertia, for which we can give a sharp bias law.

Let p_+,p_0,p_- be the fractions of eigenvalues counted with multiplicity whose physical flip values are positive, zero and negative. Then

p_+−p_- ~ 2 sqrt(2N/pi) · 2^(1−n),  N=binom(n,2).

Thus the tiny asymmetry of the invariant spectrum has a definite positive sign, whereas the full labeled hypercube spectrum is exactly symmetric. If N is odd then p_0=0. If N is even then p_0~sqrt(2/(pi N)). The three fractions sum to one exactly. In particular, at n=6 their actual integer multiplicities are 31,0,25.

## Proof

Transfer 815 gave the leading signed spectral-grade correction:
Law(K)−Bin(N,1/2)
= a_n [Law(W)−Law(W+1)] + E_n
with a_n=N 2^(−(n−1)), W=X+2Y where X~Bin(M,1/2), M=binom(n−2,2), Y~Bin(n−2,1/2), independent. Here ||E_n||_1=O(n³2^(−3n/2)+n³2^(−2n))=o(n2^(−n)). The term comes from single vertex transpositions; all other pair-orbit types have the stated exponentially smaller bound. W is symmetric about (N−1)/2, and its central mass is asymptotic to sqrt(2/(pi N)) by the binomial smoothing proof in transfer 815.

Positive physical eigenvalues correspond to k<N/2, negative to k>N/2. The binomial contribution to their difference cancels exactly.

If N is odd, N=2b+1, sum of the signed difference term over k≤b is exactly a_n P(W=b) by telescoping the discrete derivative; sum over k≥b+1 is its negative. Thus p_+−p_-=2a_n P(W=b)+o(n2^(−n)).

If N is even, N=2b, sum over k≤b−1 instead gives a_n P(W=b−1); over k≥b+1 gives −a_n P(W=b). The two central masses are equal by reflection of W about b−1/2. The same leading formula follows. Also the leading signed correction at k=b itself is exactly zero, so the zero-mode fraction differs from the central binomial probability only by the smaller remainder E_n. This confirms that the inertia bias and the weight of the zero space are different scales.

Combining gives 2 sqrt(2N/pi) 2^(1−n). Since transfer 815 establishes TV between the grade law and binomial asymptotic to sqrt(2N/pi)2^(1−n), the single positive-versus-negative spectral sign read asymptotically detects the *entire* TV discrepancy: the event K<N/2 has excess equal to the TV to first order. No field splitting interpretation is required.

## Exact small checks

From the signed pair-orbit computation in transfer 815, at n=3,4,5,6,7,8 the grade vectors yield inertia counts respectively (1,0,1), (2,1,1), (7,1,4), (31,0,25), (255,0,201), (3114,1027,2739). This finite computation is not used for the asymptotic.

Three archive lenses: spectral migration (SESSION-LOG lines 65751–65759, 6cb892f2cb39cf37057a0d2aaa992a4e45574c3f), exact moment decomposition (same source lines 19118–19125), and signed rotation (084913b4b621ba5503e8d0a9c6871a49559173f9). Compare Shannon's exact additive deck collision (101e00576369b2e22ffb792342f44184fe28f327 in each-problem): a coarse sign can suffice for one exact comparison while failing another. Also Gauss's trace primality certificate (7179082c46a7f7cb735d0fd507ba08022be33604) is a valid arithmetic meaning of a marked zero tail, quite distinct from spectral inertia. A fixed trace starting at x=3+3^(-1) modulo a Fermat number makes that certificate precisely Pepin's 3^(2^(h−1))≡−1 test, by f^j(x)=3^(2^j)+3^(−2^j). This is an equivalence, not an improved primality test or a proof of Fermat finiteness.
