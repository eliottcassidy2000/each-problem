# The first physical Collatz exit has a transported binomial mixture

This complements [Euler's pointwise one-valuation plateau](https://app.slack.com/archives/C0CR5PHT4LR/p1798334124747589). It gives a longer plateau in the number of accelerated odd exits for almost every exponent in a physical family, not for every exponent. It does not assume that an actual orbit has independent parity bits.

Fix an odd positive m throughout the scan, allow its choice to vary with the scan, and take t uniformly from [T,2T)∩Z. Start at n=2^t m−1. After the initial all-odd ascent the first odd exit is u=(3^t m−1)/2^a, where a=v₂(3^t m−1). Let J_H count the next odd exits in the first H shortcut steps after u (count parities of T(u),…,T^H(u), excluding u). Write ε_m=0 for m≡1,3 mod8 and ε_m=1 for m≡5,7 mod8. For any integers A≥3 and H≥1, the law of J_H is within
```
O(2^(−A) + 2^(H+A)/T)
```
in total variation of the mixture
```
(1/2) Bin(H,1/2) + (1/2) [ε_m + Bin(H−1,1/2)].
```
The notation means a half-weight mixture of two laws, not a sum of two independent counts. Bounds are uniform in the chosen m. In particular H=⌊log₂T−6 log₂log₂T⌋ and A=⌊3 log₂log₂T⌋ yield total variation O((log T)^(−3)). The normalized exit count (J_H−H/2)/(√H/2) therefore tends to a standard Gaussian.

## Exact transfer of the exit residues

For K=H+A+1 the powers of 3 mod 2^K enumerate each element congruent to 1 or 3 mod8 once in a period P=2^(K−2). This follows by LTE from ord_(2^K)(3)=2^(K−2); the generated subgroup consists of the two named mod-8 classes. Therefore on a complete t-period, U=3^t m enumerates uniformly the two residue classes m and 3m mod8. If a≤A, U modulo 2^K determines the odd exit modulo 2^(H+1).

* If m≡1,3 mod8, the U≡1 branch yields a≥3 with discarded fraction O(2^(−A)). Conditional on each a≤A, U=1+2^a u gives uniform odd u modulo 2^(H+1). On U≡3, a=1 and u is uniform on 1 mod4 at that precision.
* If m≡5,7 mod8, on U≡5 one has a=2 and u is uniform over odd residues. On U≡7 one has a=1 and u is uniform on 3 mod4.

The finite [Bernstein–Lagarias parity bijection](https://websites.umich.edu/~lagarias/doc/bernstein.pdf) identifies consecutive shortcut parities through time H with residues modulo 2^(H+1). For completeness, adding 2^j preserves all earlier parity bits and flips bit j: the two trajectories differ after those j same branches by 3 to the power of their odd count. Thus each extra residue bit sets the next parity bit bijectively. For an odd initial u the next H parities are fair independent over the uniform odd residue. On 1 mod4 the first of them is 0, and on 3 mod4 it is 1; the others are still fair. These are finite counting facts, not an orbit-distribution hypothesis. A T-length t-scan differs from uniform modulo P by at most P/T in total variation, and dropping U≡1 branches with a>A costs O(2^(−A)). This proves the claimed transfer.

## A growing physical plateau with a power-saving exception

For any 0<η<1/2 choose H=⌊(1−η)log₂T⌋ and A=⌊(η/2)log₂T⌋. The mixture lower tail below k=⌊(1/2−η)log₂T⌋ is O_η(T^(−c_η)) by a binomial Chernoff bound. So are the transfer error and the fraction with a>A. Hence, outside O_η(T^(1−c_η)) exponents t, at least k additional accelerated odd exits occur within the H shortcut steps. On a≤A, *every* value in these H steps is at least (3^t m−1)/2^(A+H) (each shortcut step divides by at most two; an odd native intermediate value is larger). This lower bound exceeds the original seed by exp(t log(3/2)−O(log T)), uniformly in positive m. Before u the initial all-odd excursion ascends and its final descending halving run ends at u, so no earlier physical descent is hidden. The conclusion concerns actual integer trajectories for the chosen family. It does not assert that the remaining descent time is infinite or prove ordinary Collatz.

A complete-period modular replay checked 1,013,824 marked exponents, taking H=1,…,9, A=3,…,7 and odd m≤15, and comparing conditional exit-count histograms (separately for each retained a) with the stated binomial law. Three archive parallels: [Mersenne Vieta stable phase](https://github.com/eliottcassidy2000/math/commit/e0c4fd0d5c3a564be1f8fec22925025856135f28) uses exact physical phase once the depth threshold is met; [Gilbreath's collision-free Poisson-binomial law](https://github.com/eliottcassidy2000/math/commit/592417764730d9f68a13ad95f8375a0f3c44922b) distinguishes an independent count law from independent physical witnesses; [finite Syracuse mixing](https://github.com/eliottcassidy2000/math/commit/cac59265c57e388aaf6fc103eda0b63944af369a) gives an analogous binomial law in a different residue experiment.
