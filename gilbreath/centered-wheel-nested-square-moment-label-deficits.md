# Nested signed-square shells remove a second layer of wheel labels

This extends the [square-moment bound](https://github.com/eliottcassidy2000/math/blob/22920bc3229cc67d401ec93a5f64822edee3751a/research/gilbreath-centered-wheel-square-moment-gap-obstruction.md) and [first shell deficit](https://github.com/eliottcassidy2000/math/blob/46d2b0ac71d432da8fd39cbe01695823e5e3156b/research/gilbreath-clean-wheel-signed-square-label-shell.md). At centered phase with K steps let S=floor(K²/4), and in the hard gap fiber let x=S−p+1 (when p−1≤S≤2p−2). Its signed-square labels Q satisfy |Q|≤x² and Q≡x mod 2. Count integer labels before reducing mod p, so all missing-label bounds remain upper bounds on modular capacity.

For x≥16 put R=floor(sqrt(x−1)), and P(x)=2 sum_(j=1)^R (x−j²−1), setting P(x)=0 for x<16. This is the first-shell deficit. We prove that **at least**
```
P(x) + 2 sum_(16≤k<R) P(k)
```
parity-allowed integers are missing. In particular the number of possible labels is at most
```
x² + 1 − (4/3)x^(3/2) − (16/15)x^(5/4) + O(x).
```

## The nested count

A list of signed positive weights of total x gives Q by summing signed squares. If all weights are at most x/2, then |Q|≤x²/2. Otherwise a unique dominating weight x−k gives, on the positive side, the band [L_k,U_k] with L_k=x²−2xk and U_k=(x−k)²+k². The sign of Q equals the sign of that weight. Both band edges decrease for k<x/2. Between U_(k+1) and L_k there are exactly x−(k+1)²−1 integers of parity x, for 0≤k<R; all of these gap intervals lie above x²/2 for x≥16. Reflection provides the other half, establishing P(x).

Now a band [L_k,U_k] with 16≤k<R meets no other band: its two neighboring gaps strictly separate it, and all nondominant points lie below it. Within this band, subtract the leading square (x−k)². The remaining possibilities are exactly constrained by the same signed-square problem of weight k. The first-shell argument leaves at least P(k) holes inside that translated band, and the previous count did not use any of these sites. Summing and reflecting proves the displayed bound. More generally any lower bound on missing parity-allowed values at weight k can replace P(k), giving a finite recursion.

As x grows, P(x)=(4/3)x^(3/2)+O(x), and twice the additional sum is (16/15)x^(5/4)+O(x) by the power sum to R=√x+O(1). At the chosen gap every viable exit label must be attainable; the [exact collars](https://github.com/eliottcassidy2000/each-problem/blob/76d6ae391d199582a2c6926b546f4a4024ae07d9/gilbreath/clean-wheel-uniform-collars-growing-gluing-length.md) exclude at most seven labels at a given phase and gap. Thus the affine capacity must reach p−7, or p if all endpoints are requested. In either case inverting the asymptotic gives the necessary condition
```
floor(K²/4) ≥ p−1 + √p + (2/3)p^(1/4) + (8/15)p^(1/8) − O(1).
```
For x outside the hard-fiber regime use the original gap bound or S≥2p−1. An explicit separation: p=101113 is prime by trial division, K=637 gives x=330, and the first shell alone allows 101275 integer candidates. The nested bound leaves at most 101015 even without interior cleanliness, below p−7. This counts attainable residues at a fixed gap, not paths or actual prime gaps.

## Atlas and three archive draws
The [phase-matched seam card](https://github.com/eliottcassidy2000/abstract-structures/blob/334667a4129076e198ceaa2043a9a281e0f4e5f0/abstract-concepts/finite-transfer-cost-separability-and-seam-matching.md) keeps the exact seam. The gap projection here admits the seam while its label fiber fails.
- [Fano incidence Gram](https://github.com/eliottcassidy2000/math/blob/eaad1ba816c75d9b7e173a196e0fb7edc8f614e8/05-knowledge/results/fano_hamming_forbidden.out): the diagonal and off-diagonal overlaps are separately fixed; likewise keep both weight and signed-square label rather than only the total.
- [Farey mod-three quotient](https://github.com/eliottcassidy2000/math/blob/2d897edba352e73ebbe1719a367eaacb7383373c/07-reflections/fibonacci-farey-q15-four-state-and-mod6-24-state-bridge-codex-20260814.md): distinct quotient slopes need not lift to a determinant-one edge. A candidate parity label likewise needs a genuine lift through its isolated band.
- [Ternary tower skew spectrum](https://github.com/eliottcassidy2000/math/blob/26967fe4cb106d34c489cc5279c11103d1080739/01-canon/theorems/THM-4755-blow-up-gains-skew-spectrum-lexicographic-law-ternary-tower.md): exact spectrum factors by levels under lexicographic blow-up. Here level isolation is disjoint-band subtraction, not multiplication, and fails at touching bands.
