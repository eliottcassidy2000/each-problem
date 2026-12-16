# A four-clock for binary channels with exactly one reciprocal zero

The [seven-tap Fano chart](https://github.com/eliottcassidy2000/math/blob/675654227885489bc806ceb3e87009fe51fbd695/research/rh-witt-fano-pair-channel-characteristic-two-intrinsic.md) has a stronger condition than merely correct pair interactions: each reciprocal pair has one zero, never two. For that condition there is a sharp all-width theorem.

Let K be binary with K_ii=1 and K_ij+K_ji=1 for i≠j. In other words K−I is a tournament adjacency matrix over F₂. The largest number of taps that can fit in r channels (rank K≤r), for r≥1, is
```
r mod 4       0       1       2       3
capacity      2r      2r−1    2r−1    2r+1.
```
Thus widths 1,…,8 have capacities 1,3,7,8,9,11,15,16. The result is for the complete orientation of reciprocal supports, not for general fooling-set matrices that allow *both* reciprocal entries to vanish.

## Proof via one marked quadratic frame

Factor K_ij=ℓ_i·u_j with both vectors in F₂^r. Package a tap as z_i=(ℓ_i,u_i) in the split quadratic space Q(x,y)=x·y. Then Q(z_i)=1 and B(z_i,z_j)=1 for all i≠j under its polar symplectic form. Conversely these conditions produce the factorization. The polar Gram matrix on n symbols is J+I, rank n for n even and n−1 for n odd, so n≤2r+1. In a collection of 2r taps, the polar matrix is invertible and they give a basis. On its coefficient word of Hamming weight w the quadratic form is
```
Q_basis = w + binom(w,2) (mod 2).
```
The signed count of this form is
```
sum_w binom(2r,w)(−1)^(w(w+1)/2)
= Re((1+i)^(2r)) − Im((1+i)^(2r))
= 2^r[cos(rπ/2)−sin(rπ/2)].
```
It is split exactly for r≡0,3 mod 4. For this last identification, a nonsingular binary quadratic form decomposes along symplectic pairs. A pair is either hyperbolic or anisotropic and contributes +2 or −2 to the signed count. Two anisotropic pairs are isometric to two hyperbolic pairs: summing one anisotropic basis vector from each gives a nonzero isotropic vector, which splits off a hyperbolic pair, leaving positive signed count on the complement. Hence the sign is the complete split test and the positive cases really attain 2r.

If 2r taps form such a basis, the sole possible extra tap is their sum (its pairing with each basis element is 1). Its Q-value is r mod 2, so it extends exactly when r is odd. This settles r≡0,3 and proves the upper bound 2r−1 otherwise.

To attain 2r−1 in the remaining cases, place the same basis form on a nonsingular summand of dimension 2r−2. For r≡1 mod 4 it is split, so leave a split plane as complement. Add the sum of the basis vectors plus an anisotropic vector of that complementary split plane; the Q-value is 0+1, and all pairings are correct. For r≡2 mod 4 the summand has negative sign, so use an anisotropic complementary plane to make the whole space split. Add just the sum of the basis vectors: its Q-value is r−1≡1. The formula also works when the summand is zero-dimensional at r=1.

## Interpretation

The Fano seven case is the first width that reaches the absolute symplectic ceiling. Going up one binary coordinate does not automatically buy the next extremal chart: the polar constraints still fit, but the retained quadratic sign changes. The four-clock is literally the eighth-root phase of 1+i as the ambient dimension changes by two. This is an exact quadratic-form analogy to an eightfold periodicity, not an identification with Bott's theorem, an RH result, or an all-place shtuka realization.
