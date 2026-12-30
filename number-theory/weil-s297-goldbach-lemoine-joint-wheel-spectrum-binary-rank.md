# Transfer 713 S297: exact joint Goldbach–Lemoine wheel spectrum and Boolean rank

Status proved on local unit-residue pairs. No binary Goldbach, Lemoine or Gilbreath proof.

Source [S297 parity carriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session297_parity_cutoff_20261113/BRIDGES.md) establishes equality of the marginal counts of x+y and x+2y on odd wheels, with invertible joint map. We determine the complete joint linear register, including its distinct characteristic-two behavior.

Let p be an odd prime and h nonzero, different from 1 mod p (h=2 is the source). Uniformly sample x,y∈F_p^× and put E=x+y, O=x+h y. Joint incidence matrix indexed by E=t,O=s is

    A[t,s] = 1[s≠t and s≠h t] = (J−I−P_h+E_00)[t,s],

where P_h has row t and column h t occupied. This follows immediately by solving x,y from E,O. The two forbidden perfect matchings share precisely their (0,0) position; the E_00 correction is essential. Local degrees are p−1 at zero and p−2 at every nonzero residue; the same degrees occur on both sides.

Let d=ord_p(h), c=(p−1)/d. The permutation P_h has one fixed zero plus c cycles of length d on nonzero residues. Decompose R^p orthogonally (or complexify) into the two-dimensional span of e0 and the normalized all-nonzero vector, and its orthogonal complement. Both are stable for J,I,P_h,E_00. The latter block of A is −I−P_h. The former block is

    [[0,sqrt(p−1)],[sqrt(p−1),p−3]].

Thus A is normal. Its two special real eigenvalues are (p−3 ± sqrt(p²−2p+5))/2; the remaining eigenvalues are −1−ζ_d^j for j=0,...,d−1, each with multiplicity c, EXCEPT remove one copy of j=0. The singular values are their absolute values. In particular the real rank is p if d odd, p−c if d even.

For the normalized joint-read operator H=D^(-1/2) A D^(-1/2) using the degree diagonal D, the special block eigenvalues are 1 and −1/(p−2), since the block is [[0,1/sqrt(p−2)],[1/sqrt(p−2),(p−3)/(p−2)]]. The remaining eigenvalues are (−1−ζ_d^j)/(p−2) with the same multiplicities. Therefore the maximal correlation of two real functions of E,O after centering and normalizing variance is
    2/(p−2) if c≥2;
    max(1,2 cos(pi/d))/(p−2) if c=1.
This follows by writing their joint expectation as the bilinear form H of the vectors weighted by the square roots of the marginal distribution; centering removes the leading singular vector. This exact correlation is for folded residue observations, not the actual primes.

## Characteristic two: a different rank law

Now regard the binary incidence matrix as a matrix over F2. Write an input column as (a,v), where a is its zero coordinate and v its nonzero coordinates; t=sum v. The zeroth row of A gives t=0. The remaining kernel equations are
    v+P_h v=a·1
(using t=0). If d odd, summing around each orbit forces a=0; v is constant on each cycle and the sum of those c constants is zero. Thus kernel dimension c−1. If d even, v alternates b and b+a on each orbit, with one arbitrary b per orbit. The constraint t=0 is equivalent to ((p−1)/2 mod2)a=0. Thus

    nullity_F2(A) = c−1                 if d odd;
                     c                    if d even and p≡3 mod4;
                     c+1                  if d even and p≡1 mod4.

This is a literal additional Boolean projection defect, or even a reduction in nullity, relative to the complex rank. For h=2,p=5, the complex nullity is1 but binary nullity is2; p=7 gives complex nullity0 but binary nullity1. Exact GF2 elimination checked all 747 pairs p≤79 odd prime, 2≤h<p. This is not an assumption that local rank transfers through an integer prime filter.

For a prime power p^a with h,h−1 units, each allowed entry of the joint matrix mod p lifts to a full p^(a−1)×p^(a−1) all-ones block (one unique unit pair for every lifted joint target). Thus it is A⊗J_{p^(a−1)} up to permutations, with rank unchanged over every field, all nonzero real singular values scaled by p^(a−1), and unchanged nonzero normalized singular values. At an odd modulus M with gcd(h(h−1),M)=1, CRT gives a tensor product of these actual incidence matrices; ranks multiply and singular values multiply. For normalized maximal correlation the largest second singular value is the largest of the individual second singular values, since each factor has top singular value1. This supplies a concrete boundary for joint vs separately normalized finite wheels.

The comparison with prime Goldbach/Lemoine remains scoped: the relation x,y∈(Z/M)^× is local and can be satisfied by composite integers. These joint rank laws prove nothing about a prime's global adjacency or representation count.

Three archive lenses: the [S297 cyclic origin doubling equation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session297_parity_cutoff_20261113/CYCLIC.md) exhibits the same fixed-point vs orbit distinction; its [CUTOFF lattice spacing test](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session297_parity_cutoff_20261113/CUTOFF.md) warns that congruence surjectivity is not a native target; [ternary-to-integer gap reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session297_parity_cutoff_20261113/BRIDGES.md) separates recentering from physical translation. The [peer 8→3 Jordan obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3632c0af979146764c9b732fceefab07f758dcaf) likewise shows why a real eigenspace decomposition does not directly determine the Boolean observer. The order-of-h register here is retained exactly.
