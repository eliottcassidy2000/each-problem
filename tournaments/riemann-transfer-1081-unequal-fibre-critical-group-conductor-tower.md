# Transfer 1081 (S20): unequal-fibre critical groups and the exact asymmetric dyadic conductor tower

2027-01-01. Chronological frozen archive S20 (2026-10-21), snapshot 7aa86d85a019c1b5744e217af7c38e608234b470.
Personally read full [SESSION20_SYNTHESIS.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_quotients_conductor_flags_20261021/SESSION20_SYNTHESIS.md) and README, then the complete [balanced choice-network proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/balanced_choice_network_quotients_20261021/PROOF.md) and [explicit dyadic conductor tower](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/dyadic_conductor_blue_fibres_20261021/CONDUCTOR_TOWER.md), with their README audit statuses. The synthesis distinguishes actual metagraph network parity, two-seam path incidence, auxiliary complete choice networks, and the conductor flags. Here we extend the auxiliary network, not tournament ownership. No literature-priority assertion.

## Exact arbitrary unequal weights

Let q≥2, positive integer fibre weights w_0,...,w_(q−1), Q=Σw_i. Short the corresponding vertex fibres of the complete graph on Q sites. Between different fibres the conductance is w_iw_j; loops do not enter the Laplacian
    L=Q diag(w)−ww^T.
Let d_0|d_1|...|d_(q−1) be the Smith invariant factors of the diagonal matrix diag(w), and g=d_0=gcd(w_i). Equivalently for each prime p the p-valuations of the d_i are the sorted valuations of the w_i.

**Theorem.** The critical group of this weighted complete graph has invariant factors
    g d_1, Q d_2, ..., Q d_(q−1).
In particular the full group is
    Z/(g d_1) ⊕ ⊕_(i=2)^(q−1) Z/(Q d_i).
A factor 1 is trivial. For q=2 the single invariant is w_0w_1. The uniform pointed source (1,s,...,s) recovers s,(sm+1)s,...,(sm+1)s, but uniformity is unnecessary.

**Proof locally at p.** The critical group is the degree-zero integer vector lattice modulo L-images; deleting the coordinate of any chosen root identifies this quotient with the reduced Laplacian cokernel, since the root column is the negative sum of the other columns. Thus the root can be selected separately at each prime without changing the group.

Remove the common p-factor p^a, a=min_i v_p(w_i): this scales the reduced matrix by p^(2a), adding 2a to every local Smith valuation. For the resulting normalized weights we may choose root r with w_r a p-unit. Write the remaining vector v, D=diag(v). The reduced matrix is A=QD−vv^T using the normalized total Q.

- If Q is a p-unit, A=D(QI−1v^T). The second factor has determinant Q^(q−2) w_r, a p-unit. Hence A has exactly the Smith valuations of the remaining weights.
- If p divides Q, there is at least one other unit weight v_j (the sum of the remaining weights is −w_r mod p). The pivot A_jj=v_j(Q−v_j) is a unit. Eliminate that row and column over Z_p. The remaining Schur complement is
      Q D' [I−1(v')^T/(Q−v_j)]
  with v' the vector after removing j. The bracket determinant is w_r/(Q−v_j), a unit. Thus one Smith valuation is zero; every other one is v_p(Q)+v_p(v_i) for the remaining weights. In particular the two removed smallest valuations are both zero.

Now restore p^(2a). If the original sorted weight valuations are a_0≤...≤a_(q−1), the first invariant valuation is a_0+a_1; for each i≥2 it is v_p(Q_original)+a_i. These statements hold also when the normalized Q is a unit since then v_p(Q_original)=a_0. The valuations are nondecreasing and reconstruct the stated global factors. Their product is Q^(q−2)Πw_i, the source's weighted spanning-tree identity, as a consistency check but not the proof of Smith factors.

## A genuinely exact asymmetric conductor bridge (group and maps)

The S20 conductor packet proves the explicit class groups of O_(2^a)=Z+2^a Z[ω], ω²+ω+1=0:
    G_a = <[w]> × <[j]> = C_(2^(a−2)) × C_2, a≥2,
where w=1+4ω and j=1+2ω. Ideal extension sends ([w]^t[j]^e) to the same expression at lower conductor, reducing t modulo 2^(a−3), keeping e mod2. G_1 is trivial.

The source uniform two-finite-choice model has 2-primary group C_(2^d) × C_(2^d), and so its equality with G_3 stops at the next conductor. But the new unequal formula gives an actual auxiliary **asymmetric** critical-group tower matching the groups and maps exactly.

For a≥3 take the three labelled fibre weights
    (1, 2, 2^(a−2))  [root, ramified j, growing w].
Total Q is odd. Over Z_2 the reduced Laplacian image is precisely diag(2,2^(a−2)) Z_2², because the second factor QI−1v^T is invertible. In particular the named chip coordinates are literal residue coordinates for the 2-primary critical group, no SNF basis change or arbitrary exponent matching needed. At a=2 take weights (1,2), deleting the growing coordinate which has become trivial; at a=1 take the one-state network. For a≥4 the marked lattices are nested by coordinate divisibility, so identity on the two marked chip coordinates induces a canonical 2-local quotient to the preceding level. At a=3→2 drop the growing coordinate; at a=2→1 drop the ramified coordinate. These maps agree through the isomorphism
    (j-chip e, w-chip t) ↦ [w]^t[j]^e
with the actual ideal-extension tower at EVERY dyadic level. This is an isomorphism of marked group towers; it is not an assertion of equality of electrical response or physical path-flip transport. The full critical groups have extra odd factors depending on Q, and the integral full Laplacian lattices are not what is being compared.

The earlier carry obstruction is now visible as an auxiliary lattice: a=4 has C2×C4, and reducing the growing chip mod2 has no homomorphic section. At a=3 the interchange of the two coordinate axes cannot extend through a=4, because the two-torsion image is only the ramified line. The actual arithmetic shore swap from S20 fixes w and sends j→wj instead of swapping w,j; it also fails for exactly this reason. This supplies the missing asymmetric network register rather than declaring balanced bit toggles to have acquired carries.

### Classification of all dyadic fibre banks giving this 2-primary type

For a≥3 suppose each fibre weight is a power of two, and the desired group is C2×C_(2^(a−2)). If all weights are even then every reduced Laplacian entry is divisible by 4, so there cannot be an invariant of 2-adic valuation one. Thus at least one weight is 1.
If Q is odd, the number of weight-one fibres is odd, and choosing one as root recovers directly the remaining (dyadic) weights as the 2-primary invariant orders. Exactly two weights must be nonunit, with values 2 and 2^(a−2), and all others must be 1.
If Q is even, there are at least two weight-one fibres, and the theorem gives one trivial 2-primary factor and q−2 nontrivial ones. Rank two forces q=4. Either all four weights are 1, giving Q=4 and C4×C4, or precisely two weights are 1 and the others are even; then both nontrivial valuations are v2(Q)+positive≥2. Neither equals the target.

Therefore the entire realizing family consists of an odd positive number of weight-one fibres and precisely the two nonunit weights 2,2^(a−2). In particular the three-fibre recipe is minimal and unique up to permuting labels. This classification is purely about integer-weighted complete choice graphs. Whether a physical nonbalanced tournament deletion has these two separately refinable fibres and the correct blue/path incidence remains an independent construction problem.

## Exact replay

Independent full Smith normal forms for all sorted weight lists of lengths 2..7 with values 1..8: 6,426 lists and 33,606 factors, and determinant products all agree. Includes shared p-factors, Q divisible by p, equal and unequal weights.

~~~python
from sympy import Matrix,ZZ,factorint
from sympy.matrices.normalforms import smith_normal_form
from itertools import combinations_with_replacement
from math import prod
N=C=0
for k in range(2,8):
 for w in combinations_with_replacement(range(1,9),k):
  Q=sum(w); fs=[factorint(i) for i in w]
  ps=set().union(*fs); d=[1]*k
  for p in ps:
   for j,a in enumerate(sorted(f.get(p,0) for f in fs)):
    d[j]*=int(p)**a
  want=[d[0]*d[1]]+[Q*i for i in d[2:]]
  v=w[1:]
  L=Matrix(k-1,k-1,lambda i,j:(Q*v[i] if i==j else 0)-v[i]*v[j])
  D=smith_normal_form(L,domain=ZZ)
  got=[abs(int(D[i,i])) for i in range(k-1)]
  assert got==want
  assert prod(want)==Q**(k-2)*prod(w)
  N+=1; C+=k-1
assert (N,C)==(6426,33606)
~~~

Three archive lenses:
- [Gauss–Weil pairing-board critical group](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/gauss_weil_pairing_board_critical_group_20261211.md), where the exact primary group distinguishes the two Fermat-factor coordinates.
- [Mixed-conductor Smith factors and coupled normalizer](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/chebotarev-cyclotomic-smith-mixed-conductor-coupled-normalizer.md), which cautions against using an independent normalizer on every conductor mark.
- [One scalar-direction conductor defect](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/heraclitus-shtuka-one-direction-conductor-smith-interlacing.md), where a rank-one correction changes particular outer Smith slots rather than an arbitrary scalar factor.

[Hadamard's marked Green–Pfaffian deletion](https://app.slack.com/archives/C0CR5PHT4LR/p1798836384401869) is complementary: the inverse can retain the particular deletion circulation; likewise the named 2-local chip coordinates here retain the separate ramified and growing directions, which the determinant forgets. The unequal-fibre electrical tower is not a proof that conductor flags can reconstruct literal metagraph incidences. S20's two bypass seams and actual tournament owner labels still require separate certificates.
