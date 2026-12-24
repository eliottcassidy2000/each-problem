# S6226: Fermat-grid survivor census by twisted run composition

Source: [Thue–Morse Fermat grid](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/thue_morse_fermat_lonely_grid_20261127/README.md). This extends its exact maximum to a full threshold census at dyadic thresholds, without primality or the periodic extremal-word theorem.

Let k=2^m (m≥1), N=2^k+1, and H(a)=min_{0≤j<k} ||2^j a/N||. For integer r≥2 put V_r(k)=#{1≤a<N:H(a)≥2^{-r}}. Then
[
 V_r(k)=\sum_{j\text{ odd},1≤j≤k}\frac{2k}{j}[x^k](x+x^2+\cdots+x^{r-1})^j.
]
Every doubling orbit has 2k elements, so V_r(k)/(2k) is the exact number of surviving orbits.

Proof: the 2k-bit repetend of a/N is the binary representation of a(2^k−1), namely a−1 followed by its k-bit complement. Every binary k-block occurs once. The distance bound is equivalent to absence of r consecutive equal bits in the cyclic repetend: equality at the dyadic boundary is impossible for nonzero a/N. Mark the change edges in the first k positions (including the edge to the complementary next bit). The edge pattern repeats after k and has odd weight j, precisely because the bits complement. The distances between changes are positive ≤r−1. Count by marking one of the j changes, choosing its location among k, choosing the first bit (two choices), and choosing an ordered composition of k into j admissible gaps. Divide by j. No assumption of primality enters. Exact period 2k follows from 2^k≡−1 mod N and every divisor of 2k other than 2k dividing k.

Transfer form: use states l=1,...,r−1 for the current run length; edges l→l+1 have weight 1 (if defined) and l→1 have weight ±1. Call the two matrices B_+, B_−. Then V_r(k)=tr(B_+^k)−tr(B_−^k). A closed run-length history corresponds bijectively to a change pattern with bounded gaps; the subtraction selects odd weight and contributes two. For r=3 the characteristic polynomials are x²−x−1 and x²+x+1; consequently V_3(2^m)=L_{2^m}+1, where L_0=2,L_1=1. This is exact even at composite Fermat numbers. As m grows the surviving density is asymptotic to (φ/2)^k, while the orbit count grows as φ^k/(2k). Thus the 1/8 loneliness filter is exponentially sparse but admits exponentially many orbits, a different statement than the unique optimal orbit.

Integer replay for k=2,4,8,16, thresholds r=2,3,4,5:
```
k  r=2 r=3 r=4 r=5
2  0   4   4   4
4  0   8   8   16
8  0   48  128 192
16 0   2208 17152 36320
```
Compare each numerator a by iterating x=2x mod N and rejecting when 2^r min(x,N−x)<N; compare against the composition coefficient by dynamic programming. All 16 cases matched.

Other archive interfaces: [dyadic simplex moment carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fourth_simplex_parity_cube_and_matching_response_20261126/README.md), [9/4 half cycles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/abc_pythagorean_fermat_half_cycles_20261127/README.md), [dihedral chord grids](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_dihedral_tournaments_and_lonely_chord_grids_20261127/README.md). The odd-change twist is a physical condition, not a statistic of the unmarked cycle; compare [Littlewood's named antihole correction](https://github.com/eliottcassidy2000/each-problem/commit/f23756e42a1935cf0a35dd77f68c7a35aa9ddfe2). Neither census implies Fermat primality or LRC in general.
