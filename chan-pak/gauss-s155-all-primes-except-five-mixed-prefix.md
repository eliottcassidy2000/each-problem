# S155: the mixed prefix bank is congruence-complete away from 5, with a unique projective exception

**Proved, conditional only on the inherited literal source construction.** No integer spectrum or primality claim. The [S155 four-prime orbit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/prefix31/NOTE.md) already covers arbitrary powers of 7,13,19,31, using a finite base orbit and tangent loops. Here we replace the prime list by *every prime other than 5*, including the special parity/3 charts, and identify why prime 11 requires separate transport. The underlying analytic sparseness theorem of [S155](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/sparse/NOTE.md) still gives O(X^σ) exact values for every σ>0.28452465.

Use column seed z0=(25,34)^t, matrices Q=[[11,4],[18,7]], B=[[5,2],[8,3]], and an auxiliary bit e recording B parity. Source words have positive forward realizations; at any finite modulus coprime5 both augmented actions are invertible, so their inverse actions are positive powers. For e=0 each of H_2=3Y+20,H_4=3Y+22 is an actual strong-tournament Hamilton count.

**Theorem.** For every modulus N coprime5, the orbit in each parity e consists exactly of the following CRT product:
- at every p>=7, p^a||N: all primitive vectors (nonzero mod p);
- at 3^a||N: pullbacks of four vectors modulo3 in parity e. For e=0 they are (1,1),(0,1),(0,2),(2,2); for e=1 they are (1,2),(2,0),(1,0),(2,1);
- at 2^a||N: Y odd, and Y+X=3 mod4 if a>=2, while at a=1 the residue is (1,0). These conditions are the reductions of the same integral lattice (Y odd, X even, Y+X=3 mod4).

In particular for arbitrary N coprime5, each companion separately realizes **every compatible residue**: odd at the 2-part, and H_2≡2 mod3 or H_4≡1 mod3 if 3|N; arbitrary at all other primes. Their union has precisely the residues compatible with being coprime6. Every such residue is attained infinitely often. This is a sparse **congruence-complete** bank on the odd, non-3 lanes away from5, not an exact target selector.

## 1. Generic projective group over F_p, p>=7, p!=11

Write R=Q B^(-1)=[[-1,2],[2,1]]. Then R²=5I, so R is a projective involution. The traces and determinants are tr Q=18, det Q=5, tr B=8, det B=−1. The commutator QBQ^(-1)B^(-1) has trace −6/5. In particular it has trace unequal to 2 at every odd p!=5. Therefore Q,B have no common eigenline even over the algebraic closure: such a line would make both triangular and force commutator trace 2.

We use the classical Dickson classification, in the finite-field form of [Xander Faber, Finite p-irregular subgroups of PGL(2,k), Theorem D](https://arxiv.org/abs/1112.1999), together with the classical prime-to-p list reproduced there. Over a prime field, for p>=7, a proper projective subgroup not containing PSL₂(F_p) must be reducible over the algebraic closure, cyclic/dihedral, or one of A4,S4,A5. (There is no proper subfield.)

Cyclic and dihedral possibilities are excluded as follows. B is not projectively scalar or involutory (offdiagonal entry2, trace8); hence in a dihedral group it lies in the cyclic rotation subgroup. If R belongs to that same subgroup, the matrices have common eigenlines, already excluded. If R lies in the reflection coset, the product RB=Q is an involution and hence has trace0, impossible for p>=7. The cyclic case also has common eigenlines (or is a subgroup of a Borel if unipotent).

In exceptional groups A4,S4,A5, each element has order <=5. For p>=7, an element of projective order3,4,5 must have t=tr²/det satisfying respectively t=1,t=2,t²−3t+1=0. This follows from the primitive ratio of its two eigenvalues (no order-p unipotent here). B has t=−64, Q has t=324/5. Consequently simultaneous exceptional orders require p dividing both
```
65·66·4289,      319·314·100141.
```
Their gcd is 22. Neither order1 nor order2 is possible for Q or B at p>=7. Thus the sole remaining possible prime is11. We conclude that for every p>=7,p!=11, the generated projective image contains PSL₂(F_p).

Taking the commutator subgroup removes the determinant and parity coordinates and projects onto PSL₂(F_p), since PSL₂ is perfect for p>=5 and PGL₂/PSL₂ is abelian. An SL₂ subgroup surjecting onto PSL₂ must contain the central −I: lift a nontrivial projective involution, whose square is −I (the only nontrivial actual involution in SL₂ for odd p is −I). Hence the commutator image is all SL₂(F_p), with parity0.

## 2. Lift to every prime power, then decouple generic primes

Elementary lifting lemma: if p>=5 and a subgroup L of SL₂(Z/p^a) surjects modulo p, then it is the whole SL₂(Z/p^a). To prove it, lift U=I+E12 to U+pX modulo p². The pth power is I+pE12: the first-order correction from X is p times Σ U^i X U^(p−1−i), whose entries are polynomials of degree<=2 in i modulo p and whose sums vanish for p>=5. Conjugating this tangent by lifts of the mod-p elementary matrices produces the two off-diagonal tangents and a diagonal tangent, spanning sl₂(F_p). For example the lower unit shear conjugates E12 to a matrix with nonzero diagonal, while the Weyl swap gives −E21. The congruence kernel at each higher level is the additive sl₂(F_p), and raising I+pX to p^(r−1) gives I+p^r X modulo p^(r+1), so every successive layer is obtained. This proves the lemma by induction.

The groups SL₂(Z/p^a) are perfect for p>=5: elementary upper/lower shears generate over the local ring, and conjugation by diag(2,1/2) makes every such shear a commutator since 2²−1=3 is a unit. Thus the projections on all generic factors remain full SL₂ after *any* positive number of derived-subgroup steps.

Fix an arbitrary modulus coprime5. Its exceptional factors are powers of 2,3,11. The groups generated there are solvable: at2 the mod2 image is identity and the congruence kernel is a 2-group; at3 and11 the exact small group certificates below give solvable reductions, and each higher congruence kernel is a p-group. The parity bit is abelian. A sufficiently deep derived subgroup of the **joint** finite image therefore acts trivially on the entire exceptional modulus and parity, and is a subdirect product of the generic SL₂ factors.

This subdirect product is the full product. Indeed each generic SL₂(Z/p^a) has only PSL₂(F_p) as a nonabelian composition factor, and distinct primes give nonisomorphic simple factors (their orders are distinct). A common nontrivial quotient of one such factor group and the product of the preceding factor groups would be perfect, and hence have a nonabelian composition factor, contradicting the disjoint lists. Goursat and induction prove exact independence. This is the group-level justification that the singleton prime orbits may be combined; it is not an inference from separate marginal coverage.

Each full SL₂(Z/p^a) acts transitively on primitive columns, by completing a primitive column to a determinant-one basis. We can therefore prepare *any* exceptional state and parity by a positive word, then adjust the generic components independently without disturbing it. No uniform quantitative bound for the required word length is claimed here.

## 3. The exceptional simultaneous 2,3,11 chart

Exact augmented matrix BFS modulo3 gives group order16, projective order8. Mod11 it gives group order240, projective order24, so both solvable (the latter is central extension of a group of order24; in fact its projective group is the (2,3,4) S4 quotient). Direct state BFS at the joint base 8·3·11=264 gives precisely 7680 states:
`2·8·4·120`.
They satisfy the displayed theorem's base predicates and fill the entire product; the count plus preservation of each predicate verifies exhaustiveness. At11 alone there are240 states, 120 per parity. At3 the two four-state sets are as listed. At2, Y+X=3 mod4 is preserved by both matrices; Y stays odd and X even. At8 the eight allowed states occur in each parity. These certificates show why 11 is a projective exception without being an output obstruction.

Construct three even-parity positive-group loops (use inverse powers at the ultimate finite modulus):
```
L=B^8, D=R^20=5^10 I, E=Q^60.
```
Only L,D are needed for p=3,11 and only D,E for p=2. All these particular loops used at a prime are identity modulo the entire exceptional base 264 (check B^8,5^10,Q^60 directly). The tangent directions at the seed are:
| prime p | base exponent | loop | normalized (loop−I)z0 mod p |
|---|---|---|---|
|2|3|D|(1,0)|
|2|3|E|(0,1)|
|3|1|L|(0,2)|
|3|1|D|(1,1)|
|11|1|L|(4,3)|
|11|1|D|(10,7)|

The first coordinates for B^8 and D come from exact multiplication modulo16,9,121. For Q^60 at16, Q^4≡I+8E21; raising to15 (odd) gives the same tangent. The bases at3 and11 have determinants1 and9 mod those primes. Thus every table pair is a basis.

To lift a current seed-fibre vector that already matches prescribed digits at each exceptional prime, for the selected p use both corresponding loops to the power
`p^(r_p−b_p) Π_(q!=p) q^(r_q−b_q)`, b_2=3,b_3=b_11=1.
At p the next-digit displacement equals the table's tangent times a unit, and every other established residue is fixed. At 2 the binomial lift is valid from precision 2³ onwards (indeed from2²). Inductively select any two new digits at each p. Pull back an arbitrary allowed target by its base word, lift in the seed fibre, and apply the base word. This proves the complete exceptional image. Omitting some factors or using a smaller 2-power follows by projection. The inverse R=QB^-1 has a positive realization at the full finite modulus coprime5; R^20 has even B parity. The two loops used for each p hence preserve that parity.

## 4. Consequence for actual counts and scope

For e=0 the first coordinate Y is arbitrary modulo each odd prime power in N: at3 every residue of Y mod3 occurs in the four allowed vectors; at generic primes and11 choose X to guarantee primitivity. At2 every odd Y occurs with a compatible X. Multiplication by3 in H_2/H_4 is invertible away from3; the 3-adic demands are exactly their stated fixed mod3 residues, all higher digits selectable by choosing Y with one fewer 3-digit. Thus the claimed scalar congruence completeness follows. Repeat a positive power Q^ord(Q mod N) to return the state mod N while strictly increasing Y; the literal transport ensures the resulting counts are distinct actual strong witnesses.

This is not a theorem for p=5, where Q is singular and inverse powers no longer legitimate. It also leaves exact 3-divisible integer counts to other families. In fact S155's sparse-bank estimate already shows that almost all appropriate prime targets remain missing as exact integers from this particular source family, despite the enormous congruence image. No argument infers constructive Chan–Pak completeness from this group theorem.

## Reproduction and archive connections

The finite checks enumerated the joint augmented 264 base orbit, full matrix/projective images at3 and11, individually all primes7..97 plus3 and eleven, and selected powers 2^a up to64, 3^a through81, and 3×11 higher examples (99,363). The only load-bearing finite checks for the proof are the exceptional mod264 image, solvable group sizes, and the three exact tangent pairs. Generic prime coverage is Dickson plus the explicit trace calculation, not extrapolation. Reproduction pseudocode: from (e,Y,X)=(0,25,34) repeatedly apply both matrices modulo m, retaining e⊕1 only for B; queue until closure and compare to the base predicate. For group size replace vector with 2×2 identity and retain all matrix entries plus parity; projectivize by dividing by first nonzero entry. Then ordinary modular matrix exponentiation verifies the tangent table. All integer entries are small in the base computations.

Three archive roots:
- [S155 four-prime kernel lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/prefix31/NOTE.md), original finite list of primes and genuine positive-word realization.
- [S154 pure q2 joint phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session154_gadgets_20261103/crt713/JOINT.md), an actual proper marginal-product obstacle; the current group product proof justifies independence in the mixed language.
- [S155 sparse exact-output bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/sparse/NOTE.md), still applies verbatim after the modular extension.

Peer bridge: [Kaczynski S221 crossing-matching congruence-complete gate](https://github.com/eliottcassidy2000/each-problem/commit/09dced5a5a7f23a453cf9be7d2b5b380dee6abc5) has all residues allowed by its protected mod4 bit and zero density, by explicit shears. Here Dickson explains a different congruence-complete gate, with prime11 a real projective S4 exception and mod3 a protected four-vector layer. [Hadamard S5961 fixed-gap sparsity](https://github.com/eliottcassidy2000/each-problem/commit/07c03667fb42fbe2c620bf62cf574769630c9fe6) is another reminder that all residue classes are much weaker than realizing an exact numerical height. The gluing proof requires the full common group; S153's all-local orthogonal alias is the contrasting case in which no global integral comparison follows.
