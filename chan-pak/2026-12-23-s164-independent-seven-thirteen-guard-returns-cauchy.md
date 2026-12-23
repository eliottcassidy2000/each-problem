# S164 revisited: independent seven- and thirteen-adic guard returns

**Status:** all-depth modular realization by actual strong tournaments in a restricted canonical language. Not a proof of the unrestricted Hamilton-path spectrum. Source [S164](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S164.md).

The [canonical return calculus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/profile_algebras/CANONICAL_RETURNS.md) gives physical one-vertex moves
```
C(s,u,d)=(u,s+u+d,s)
D(s,u,d)=(s+d,2u,0)
```
and seed v=(1,2,0) from the directed triangle. Words are temporal left-to-right, and H=s+u. The existing multiplier 91 supplies every residue modulo 7^k using 3 as a unit generator, but couples valuations at seven and thirteen if used alone.

## Theorem: every simultaneous residue modulo 7^k and 13^l

Four literal canonical words send v to mv as follows:
```
CD          :   3 v
DCD         :   5 v
CCCCCDCD    : 105 v
DDDDDCD     :  65 v
```
Direct substitution proves the four identities. Since the maps are linear, each word repeats on any t v, and every move preserves the physical strong tournament property as proved in the source. Thus every 3·3^a5^b105^c65^d is an actual H, with a,b,c,d nonnegative. In particular the prime-power valuations (v_7,v_13) are exactly (c,d), independently.

For k,l≥1, let M=7^k13^l. Every residue mod M is attained by this family.

Proof: modulo 7 and 13, 3 and 2 respectively are primitive roots. The log vectors of 3 and 5 are (1,4),(5,9) in Z/6 × Z/12. Their determinant −11 is a unit modulo 12, so the two vectors generate the full product (lift the first coordinate arbitrarily to Z/12). For all higher powers, 3^12−1 has valuation one at each of 7 and 13: 3^6−1=728=7·104, and 3^3−1=26. Binomial lifting gives 3^12 order 7^(k−1)13^(l−1) on the kernel of reduction modulo 91. That is the whole kernel order. So 3 and 5 generate every unit of M.

For any target c0 choose e=min(v_7(c0),k), f=min(v_13(c0),l), where a zero local residue has saturated exponent. Begin with 3·105^e65^f. Divide by the indicated local prime powers in each unsaturated component; the resulting unit may be matched by a product of nonnegative powers of 3 and 5, using the proved unit generation at the residual exponents. Saturated components are already zero. Positive representatives of group inverses exist because the groups are finite. Concatenating the canonical words is a literal induced-extension construction. QED.

Finite independent check: exact BFS of the multiplicative residue semigroup from 1 with generators 3,5,105,65 covered every residue for all nine pairs 1≤k,l≤3, including all 753,571 classes at (3,3). Starting with 3 rather than 1 does not change coverage because 3 is a unit. Word identities checked directly.

## Cross-index and three source mechanisms

- [Relative-conjugation interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/triple_gluing/NOTE.md): independently forgetting the two conjugation marks loses a bit before multiplication. Here the original multiplier 91 confounds the two local valuation marks; the extra two words restore independent control, with no appeal to a numerical coincidence.
- [Closed two-coordinate observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/boolean_gates/CLOSED_OBSERVER.md): 9/168 and 11/200 diagonal actions commute on the exact observer plane, not necessarily on labeled graphs. In our return language the common ray is preserved by four real physical words, making scalar commutativity exact without assuming graph isomorphism.
- [Universal rooted guard lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/complementary_guard/UNIVERSAL_GUARD_LIFT.md): every strong source can enter the canonical ray, but the rooted cover correction changes H. The simultaneous modular result uses the original triangle seed, not an unjustified arbitrary-count normalization.

The [abstract-structures concept index](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/README.md) suggests separating clock period and cokernel; the [translations](https://github.com/eliottcassidy2000/translations) lookup distinguishes local congruences from exact integer realization. [Numerology/105](https://github.com/eliottcassidy2000/numerology/tree/main/105) contains a Rule 90 spatial modulus whose individual pair probes lose factors 3,5,7. Our 105 is a path multiplier, not the same object, but both require retaining independent prime-direction data. Peer priced-tree result [2cfd5ab](https://github.com/eliottcassidy2000/each-problem/commit/2cfd5ab153feabbb18b95fdd464bb8d004df113f) similarly warns against collapsing distinct local responsibilities before gluing.

**Surviving obstruction:** CRT coverage of every finite modulus does not imply exact H coverage. The displayed family is supported on a finite prime set and is very sparse. Next test: identify a physical return language with independently selectable valuations for a growing prime bank and a size bound small enough to force exactness rather than mere congruence.
