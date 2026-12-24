# S6236 — all-dyadic phase programming of literal Pythagorean siblings

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_collatz_pythagorean_mills_20261128/README.md) gives four odd mod-eight phases in every sufficiently large cubic shell. The consecutive-address literal +2 family in that note in fact reaches every odd residue mod 2^r for every r≥2 by a bounded suffix after ANY prescribed binary prefix. This is an all-order construction, not an extrapolation of the 16-suffix census.

Use its L(j)=1280j²+68j−65+29(f(j−1)+f(j)+j+[j odd]), with f(2u)=f(u)+u+[u odd], f(2u+1)=f(u). Substitute j=4m+3 and telescope twice:
L(4m+3)=20480m²+31166m+11833+58 f(m).
Let M=2^{r−2}, f(m)=2c(m), and retain state (m mod2M,c mod M). The update is (m,c)→(2m+b,c+(1−b)ceil(m/2)). For desired odd residue R mod4M, choose b∈{0,1} to make 11833+31166b≡R mod4. If m≡b mod2M, the polynomial portion of L agrees with that at b mod4M. Then the remaining task is c(m)≡q modM, where
q=29^{-1}(R−20480b²−31166b−11833)/4 (mod M).
The fraction is taken as an ordinary integer before the modular inverse.

Literal suffix compiler, for an arbitrary prefix t of m:
1. Append k=r−1 zeros, making m≡0 mod2M while keeping the exact resulting c0.
2. For each i=0,...,r−3, append a block of width 2r−1, either all zeros or the binary word for z=2^{i+2}+1 followed by k zeros, padded on the left with zeros. Each returns the address to zero mod2M. Its c increment is respectively 0 or −2^i modM.
3. Choose the nonzero blocks according to the bits of c0−q modM, then append b. The address is b mod2M and c=q.
Indeed f(z)=2^{i+1} and f(2^k z)=(2^k−1)z+f(z)+1. Dividing by 2 yields c(2^k z)≡−2^i modM since k=r−1. Leading padding from zero changes no register. Every block therefore has its own signed binary gain. The whole suffix has exactly K=(r−1)+(r−2)(2r−1)+1=2(r−1)^2 bits. At r=2 the bank is empty and M=1; the residue choice still works.

The j values take the form 4(2^K t+s)+3 with 0≤s<2^K. Given an integer N, take the first prefix block wholly above j0=least j with 1280j²−65>N. Its chosen j is at most j0+8·2^K+4. Since L(j)=1280j²+O(j) uniformly, the target window length is O(2^K √N+4^K) with absolute constants. Both literal siblings fit every sufficiently large c-power shell, c>2, for each fixed r. Moreover uniformly in growing r with 2(r−1)^2≤(c/2−1−δ)log₂ h, fixed δ>0, every odd lower phase mod2^r occurs with both siblings inside the parent shell, since N=h^c. At c=3 this allows r−1 up to sqrt((1/4−δ/2)log₂ h). This prices the physical suffix length and gives an unbounded phase alphabet along an actual nested cubic tree. A fixed desired odd child phase is obtainable by selecting the lower member; its upper sibling is the next Pythagorean-spine step as in source. No exact height, primality, or Collatz convergence claim.

Replay: independent exact integer evaluation of f and L, r=2,...,12, every odd target, prefix t∈{0,1,3,27,127,78557,2^127−1}, 28,658 checks. Larger r follow the block identity, not a search. The all-order construction is intentionally not optimal in suffix length.

Archive lenses: [common carry clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_collatz_carry_clock_20261128/README.md), [mod-eight synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_mod8_synthesis_span3_20261115/README.md), [Fermat half-cycle spinors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/abc_pythagorean_fermat_half_cycles_20261127/README.md). Compare [Hadamard's repeated matched repair count](https://github.com/eliottcassidy2000/each-problem/commit/c25474383932d47c78ddd7cedf1b725224fbe7fd): repeating the same gain creates only r+1 heights; our varied −2^i gains create every residue in the named bank.
