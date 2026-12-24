# Four affine completion classes persist over every Paley prime p>=7

Archive transfer 6548, December 24, 2026. [Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/1083_crt_wedge_height_archive_20261202/README.md).

Use p≡3 mod4 prime, Z/p×Z/3, Paley-forward base residues and the forced displacement 1. Require all additive translations and multiplication of the base coordinate by every quadratic residue (at p=19 this is the source's −2 multiplier group; at general p a single −2 multiplier may generate a smaller subgroup). For this specified symmetry group, affine invariant completions have A⊂{0,1,2}, 1∈A, vertical v=1 or2; base/layer inversions pair them into the same four candidates I=(A={1},v=1), II=({1},2), III=({1,2},1), IV=({0,1,2},1). The order-19 calculation extends exactly by Fourier. Let ω=e^(2πi/3), α=Σ_{a∈A}ω^{a}; base nontrivial Paley eigenvalues η=(-1±i√p)/2 each multiplicity (p−1)/2. At layer frequency zero the eigenvalue is |A|η+(3−|A|)conj(η)+1. At layer frequency one it is αη−conj(αη)+ω^v; at frequency two its conjugates over base indices. At trivial base use η=(p−1)/2. All nonprincipal eigenvalues have form −1/2+ib; principal is s=(3p−1)/2. Since trace A²=0, Σb²=s²+(3p−1)/4 is common. Four-cycles are trace(A⁴)/4, hence comparison reduces to T=16Σb⁴. Direct substitution gives
I: 3(p−1)p²+18p⁴;
II: 3(p−1)p²+2(p−1)(72p+144)+18(p−2)⁴;
III: (p−1)(33p²+144p+18)+18;
IV: 81(p−1)p²+18p.
Divide all six pair differences by the common positive 6p(p−1)(p−3). In order I−II,I−III,I−IV,II−III,II−IV,III−IV the quotients are 24,3p+7,3p−1,3p−17,3p−25,−8. Hence all four T distinct at every integer p>=7, giving exactly four isomorphism classes. At p=7 their order is I>IV>II>III; at p>=11 I>II>IV>III. At p19 recover the four exact counts 190323,178011,157491,161595. The affine group has order 3p(p−1)/2, so all path counts multiples of that integer. No conditional Moore graph required.
