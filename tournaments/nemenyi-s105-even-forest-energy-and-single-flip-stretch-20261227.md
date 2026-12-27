# S105 — actual low-degree energy classes and single-edge noise

Source: [S105 Phi_3 cone and level-four spectrum](https://github.com/eliottcassidy2000/math/commit/101a043a330314f9c8164c2c3f0bc373227a810e). The archive's degree sequence (1,1,1,2,3) is erroneous for its 5-site 4-edge supports: they are length-four paths, degree sequence (1,1,2,2,2). At n=6, two separate wedges supply the second class. The corrected all-order normalized energy formula in S104 yields exact individual counts and weights:
- 4 edges, one path: 60 binom(n,5) supports, magnitude 2/(n)_4 after normalization;
- 4 edges, two wedges: 90 binom(n,6) supports, magnitude 4/(n)_4.
Thus ratio of the second energy to first is n−5, equal only at n=6, and E4=2(n−4)^2/(n)_4 for n>=4 (zero when n=4).
For 6 edges:
 E6=[2(n−6)+4(n−6)(n−7)+(4/3)(n−6)(n−7)(n−8)]/(n)_6
for n>=6, interpreting factors as zero when there are too few vertices. All previous finite inherited magnitudes follow directly from the contraction proof. The general fixed-degree asymptotic is E_(2k)~(2^k/k!) n^(-k); the most spread-out forest of k disjoint wedges wins by a whole power of n per lost component.

Let U be a uniform random edge and flip it, on a uniform random tournament T. The squared flip effect on X=H/mu−1 has exact expectation (4/M) sum_{k>=1} (2k) E_(2k), M=binom(n,2): each character changes by twice its value precisely when U is in its support. From the low degrees,
 E2=2/n−2/n²−2/n³−2/n⁴+O(n⁻⁵);
 E4=2/n²−4/n³−14/n⁴+O(n⁻⁵);
 E6=4/(3n³)−4/n⁴+O(n⁻⁵);
 E8=2/(3n⁴)+O(n⁻⁵).
The prior [exact variance expansion](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) agrees through n^-4; all residual energy is nonnegative O(n^-5). Multiplication by degree <=n−1 still bounds the high-degree contribution by O(n^-4). Hence
 sum 2k E_(2k) = 4/n+4/n²−12/n³+O(n^-4)
 E[(X(T^U)−X(T))²] = 32/n³ +64/n⁴−32/n⁵+O(n^-6).
The RMS single-edit effect divided by the standard deviation of X is asymptotic to 4/n. This is an exact averaged local sensitivity scale, contrasting with the peer H-preserving half-converse map whose worst single edit can move quadratically many physical arcs. Small RMS cannot in itself bound worst-case distortion, determine the Hessian of a particular score class, or guarantee optimizer convergence.

The archived 1/3,7,21 are indeed 1/Phi_3(1), Phi_3(2), Phi_3(4), and Phi_3(b) is the Eisenstein norm of 1-b*omega. That arithmetic identity has no implication for the actual variance beyond the verified n=3,4 coincidence, or for the general Hamilton-value spectrum.
