# Sharp two-solid prime and prime-power filters: tetrahedral and octahedral

Conversation pass 80, chunk 115 lines 43720–44171 reads the p-adic contraction and positive-height obstruction. The source archive already proves two tetrahedral/noncube summands suffice modulo every prime power ([complete local counts](https://github.com/eliottcassidy2000/math/blob/993fdb55fdaaac682d2431761162c1b87a066f66/research/pollock-complete-prime-power-local-solid-summand-counts.md)). This note sharpens the *global two-slot* obstruction for prime powers, not the five- or seven-slot Pollock conjectures.

Use T(x)=(x³−x)/6 (x≥1, corresponding to the conventional tetrahedral index x−1), O(x)=(2x³+x)/3 (x≥0). Both zero summands are allowed. Put s=x+y, d=x−y; then s,d have matching parity, and
24(T(x)+T(y))=s(s²+3d²−4),
6(O(x)+O(y))=s(s²+3d²+2).
The shared cubic seam is shifted by exactly six in the quadratic factor. In particular, s must divide 6N for T, and 3N for O. A factor of the correct **integer size** is needed, not merely a congruent one.

## Exact prime targets
The only prime sums of two nonnegative tetrahedral numbers are 2,5,11: 1+1,1+4,1+10. For prime p≥7, s|6p and s≥p would give 24p≥p(p²−4), impossible since p²>28. Thus s|6. Checking s=2,3,6 (s=1 cannot occur) yields only the prime 11. The primes 2,3,5 are checked directly, giving 2,5. All three representations are positive.

The only prime sums of two nonnegative octahedral numbers are 2,7,19: 1+1,1+6,0+19. For prime p≥3, s≥p would force 6p≥p(p²+2), impossible. Thus s|3, and s=1,3 gives only 7 and 19. If both summands must be positive, 19 disappears. The only prime sum of two nonnegative cubes is 2, by x³+y³=(x+y)(x²−xy+y²) and x²−xy+y²≥(x+y)²/4.

## Tetrahedral prime powers — exact large-prime reduction
For p>36 and e≥1, a representation N=p^e as T(x)+T(y) exists **iff** e=3k and the positive integer equation
3v²=2p^(2k)+1
has an integer solution. The representation then has x=p^k+v, y=p^k−v, up to exchange. Both are positive.

Proof: for N≥2, s≥4 and (6N)^(1/3)≤s≤(36N)^(1/3), the [archived pair selector height window](https://github.com/eliottcassidy2000/math/blob/24938dd0f8bdfd75d7c63fd82713c810b8488b1c/research/pollock-prime-index-local-pairs-and-divisor-braid-cluster-gap.md). Directly, |d|≤s−2, so 24N≤4s³ and 24N≥s(s²−4)≥(2/3)s³. Since s=d₀ p^j with d₀|6, write e=3k+r. If r=1,2, j≤k gives s≤6p^k<(6p^e)^(1/3), and j≥k+1 gives s≥p^(k+1)>(36p^e)^(1/3), using p>36. If r=0, this window forces j=k and d₀=2 or3. For z=p^k, s=3z gives z²+3d²=4, impossible; s=2z gives d=2v and 3v²=2z²+1. Conversely such v satisfies 0<v<z for z>1, so x=z+v,y=z−v meet all conditions. In particular p must be ±1 mod12 from 3v²=1 modp. The case k=1,p=109 was already found in the archive, and this proves the same Pell filter for every power k. No claim that the prime-power Pell branch is finite.

## Octahedral prime powers — one surviving base, one isolated exception
For prime p≥7 and e≥1, the complete reduction is:
- p=19,e=1, the zero-plus-nineteen representation;
- p=7,e=3k+1 where 3d²=5·7^(2k)−2 has an integer solution;
- no others.

In the second branch use z=7^k, x=(3z+d)/2,y=(3z−d)/2. The equation forces odd d, |d|<3z, so both arguments are positive integers. Examples k=0 (7=O(1)+O(2)), k=1 (2401=O(6)+O(15)). No assertion for k≥2 without solving its separate exponential equation.

Proof: for N=p^e>1, s³/6<N≤(2s³+s)/3≤s³, so N^(1/3)≤s<(6N)^(1/3). Since s=d₀ p^j with d₀=1 or3, and p≥7, write e=3k+r. For r=0, only j=k,d₀=1 can fit; but O(s)<s³ for s>1, impossible. For r=2, j≤k gives N≤18p^(3k)+p^k<p^(3k+2) (p²≥49), while j≥k+1 gives N>s³/6≥p^(3k+3)/6>p^(3k+2). For r=1, likewise j≥k+1 impossible; j≤k−1 or j=k,d₀=1 insufficient since N≤s³. Therefore s=3z, z=p^k. The exact equation is
3d²=(2p−9)z²−2.
The upper height bound gives p≤18+1/z²≤19, so p is one of 7,11,13,17,19. Modulo 3 excludes 11,17 since p≡2 mod3 gives 1−2≡2. For k≥1, mod p requires −6 to be a quadratic residue, which excludes 13 and19 (the nonzero square sets mod13 and19 are {1,3,4,9,10,12} and {1,4,5,6,7,9,11,16,17} respectively). At k=0, p13 gives d²=5 (no), p19 gives d²=9 (zero summand), p7 gives d²=1. This proves the reduction, with the 7-branch equation as stated.

## Exact replay and local distinction
Independent divisor/square tests across all primes 7..199 and exponents 1..18 (774 targets, arbitrary precision) agree with both filters. O hits only (7,1),(7,4),(19,1); the T p>36 hit is (109,3). Separately verified the known local cubic image count (2p+χ(−3))/3 over all p≤1000,p≥5 (76,122 target checks), and all one-image/two-image residue counts over moduli 2..500 (125,249 target residues); two cover all, one image has cardinality m∏_{p|m,p≥5}(2p+χ(−3))/(3p). This latter equality follows from the known image/simple-root lifting lemma and CRT, not from the global pair classifications. The gap between local and global prime-power support is absolute.

Three archival roots and a live connection:
- [Five-to-eleven Petersen sum](https://github.com/eliottcassidy2000/math/blob/9ea739b3856ce26b7d692e49b70f27c95a31d13f/research/pollock-petersen-five-sum-balanced-all-moduli.md): a correct five-slot chart has a genuinely higher-order index budget; the two-slot factor cannot simply be extrapolated.
- [27–125 trace unit orthogonality](https://github.com/eliottcassidy2000/math/blob/65d48ef18e2c698431ae867a9d7eee7713d1dd70/research/27-125-trace-unit-orthogonality-petersen-pollock-fermat.md): cube scale and local quadratic signs are distinct tests; both are explicit above.
- [Slab discriminant clock](https://github.com/eliottcassidy2000/math/blob/fdef9558f068e5369d3b88f09f575a5a9573eae5/research/platonic-slab-zonotope-score-discriminant-clock.md): tetrahedral and octahedral offsets are distinct physical seams, exactly −4 versus +2 here.
The [archived prime-index local-pair lift](https://github.com/eliottcassidy2000/math/blob/24938dd0f8bdfd75d7c63fd82713c810b8488b1c/research/pollock-prime-index-local-pairs-and-divisor-braid-cluster-gap.md) supports the local side even for prime indices, but not the two-slot height.

Next test: the 7-branch as a prime-power constrained Pell orbit and the effect of adding one, two or more named solid summands. These exact restrictions do not prove that five tetrahedrals or seven octahedrals always suffice.
