# Session S115 recovery: all dihedral and generalized-quaternion Sylow masses

Hadamard archive rotation step 2, index 141/378. Source [S115, 30 Oct 2026](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030). Its odd-eighth group note classifies Sylow D8 and affine F2^3 complements. Extend the former across all dyadic orders, and compare the double-cover type. This is a conditional tournament switching-class weight theorem, not a realization of every group by a switching class or a full Chan–Pak theorem.

## Theorem
Write E(G) for the proportion of even-order elements.
- If a Sylow 2-subgroup is dihedral of order 2^n, n>=3, and c counts G-classes of involutions, then c∈{1,2,3} and
    E(G)=(c+1)/4-2^-n.
  Each of the three values occurs for every n.
- If a Sylow 2-subgroup is generalized quaternion of order 2^n, n>=4, and d counts G-classes of elements of order four, then d∈{1,2,3} and
    E(G)=(d+5)/8-2^-n.
  Each value occurs at every n>=4. At n=3, d∈{1,3}, E(G)=(4+d)/8.
For the dihedral family, all rotations of order>=4 have precisely inversion fusion, and the centralizer odd-order weights are 2^-n for the central involution type, 1/4 for every other involution type, and 2^-(n-1) for each noncentral rotation class. For the quaternion family rotation classes of order>=8 have identical inversion fusion, while one order-four type has the same cyclic weight and every additional one has weight 1/4.

## Counting and centralizer lemmas
The canonical prime-to-two decomposition of an element is x y, with x its 2-power order part and y an odd-order element commuting with x. It is unique by powers of the element. Partitioning the nontrivial x's by conjugacy gives E(G)=sum_[x] rho(C_G(x)), where rho is the odd element proportion. A group with normal odd complement and Sylow size 2^j has rho=2^-j.

We use Burnside's normal-complement criterion as in S115, and the standard Frobenius normal-complement theorem: a finite group has a normal p-complement if every p-subgroup Q has N(Q)/C(Q) a p-group. See Kurzweil–Stellmacher, *The Theory of Finite Groups*, Thm 7.2.4, [text](https://homes.psd.uchicago.edu/~sethi/Teaching/P342-W2017/Kurzweil-Stellmacher_Theory%20of%20finite%20groups.pdf). Only this classical theorem is imported for the larger central involution. For an abelian Sylow with cyclic 2-power order, all its automorphisms have 2-power order; the normalizer's induced action has odd order because the Sylow centralizes itself, so Burnside applies.

## Dihedral
Write P=<r,s>, |r|=2^(n-1), srs^-1=r^-1, and z=r^(2^(n-2)).
In J=C_G(z), z is central and P is a Sylow. Every subgroup Q of P is cyclic, dihedral of order>=8, or V4. The first two have 2-group automorphism group. A V4 in a dihedral P contains z, so the normalizer action in J fixes z, and its image is a 2-group. Every 2-subgroup of J is conjugate into P. Frobenius thus gives a normal odd complement to J and rho(J)=2^-n. This is the key larger-order repair of S115's V4-quotient proof.

An involution x not fused to z has Sylow centralizer V4: it contains C_P(x)=V4; a Sylow centralizer containing x as central element cannot be a larger dihedral 2-subgroup, because its central involution would be z in its parent Sylow. More explicitly any dihedral subgroup of P of order>=8 has center z; a larger cyclic subgroup would also have its unique involution z. Normalizer of V4 fixes x, and its induced action has both odd and 2-power order, so Burnside gives rho=1/4.

For a rotation x of order>=4, C_G(x) contains the rotation group A=<r>. Its Sylow has size 2^(n-1) (size 2^n impossible, since x is central there) and is cyclic: a dihedral subgroup of order>=8 has center order two, and V4 has no order-four element. Its odd proportion is 2^-(n-1) by Burnside. If x and y in A have order>=4 and are G-conjugate, align the conjugated A with A in C_G(y); this conjugation centralizes y. The resulting conjugator normalizes A. The image N_G(A)/C_G(A) is a 2-group, with its image of the Sylow P precisely inversion. Hence rotation fusion is exactly inversion. There are 2^(n-2)-1 such classes.

There are three involution classes in P, and all G-classes meet P. Therefore
 E=2^-n+(c-1)/4+(2^(n-2)-1)2^-(n-1)=(c+1)/4-2^-n.

## Quaternion
Write P=Q_(2^n), z the unique involution, A its cyclic rotation subgroup for n>=4. Every order-four element of P squares to z. Therefore any G-fusion between order-four elements of P takes place inside J=C_G(z). The quotient J/<z> has dihedral Sylow of order 2^(n-1). Each of its involutions has two lifts of order four; these are inverses and conjugate in P after moving into the Sylow. Thus its involution class count equals d. Each quotient odd element has exactly one odd lift (the other differs by central z), so the involution weight is half the quotient odd proportion: (3-d)/8+2^-n.

Rotation x of order>=4 again has a cyclic Sylow centralizer of size 2^(n-1), because a generalized quaternion subgroup has center of order two. The same normalizer argument gives inversion fusion among rotations. For x of order>=8 all such classes consist of rotations. The rotation order-four class might fuse with other P order-four classes but retains its cyclic centralizer weight. Any remaining order-four class has Sylow centralizer C4: if larger cyclic, x belongs to a rotation group of some Sylow and would be of rotation type. Burnside gives 1/4. Therefore
 E=(3-d)/8+2^-n+(2^(n-2)-1)2^-(n-1)+(d-1)/4=(d+5)/8-2^-n.
For Q8, J/<z> has abelian Sylow V4. Its three involutions fuse under its normalizer, whose image is odd and divides |GL2(2)|=6, so d=1 or3. Every involution centralizer has Sylow V4 and weight1/4 (same Burnside argument), hence quotient E=d/4. Every order-four class in G has cyclic Sylow centralizer C4. Thus E=(1-d/4)/2+d/4=(4+d)/8.

## Sharp examples at every dyadic order
The dihedral group itself has c=3. For q odd with q=1 mod4, PGL2(q) has dihedral Sylow of size 2^v2(q-1)·2, and PSL2(q) of size 2^v2(q-1). The diagonal torus and its inversion supply these subgroups and the order formula matches. Projective involutions have trace-zero noncentral representatives A with A² scalar; split and nonsplit are the two PGL types. In PSL the determinant is square: since -1 is square, this selects only split type. Conjugators can be adjusted by a diagonal centralizer with arbitrary determinant class, so that single type is one PSL class. The prime powers q=3^(2^j) for j>=1 have v2(q-1)=j+2, giving all n for PSL (c=1), and all n>=4 for PGL (c=2); PGL2(3)=S4 covers n=3. This uses explicit fields, not a prime-distribution conjecture.

For quaternion c4=3 use Q itself; for d=1 lift PSL2(q) to SL2(q). For d=2 take the subgroup of SL2(F_(q²)) consisting of scaled invertible F_q matrices. Its map to PGL2(F_q) has kernel ±I, and is onto because every F_q scalar has a square root in F_(q²). Every projective involution has two noncentral order-four lifts (SL2 over odd characteristic has just one involution), so the preimage Sylow is generalized quaternion. To see this without a classification, lift the rotation and reflection of the dihedral quotient. The rotation doubles its order, the reflection squares to -I, and conjugating the rotation gives its inverse: the alternative negative inverse would make the product of reflection and rotation a noncentral involution. These are the presentation relations. The lifts of each quotient involution are inverses conjugate in the lifted Sylow, hence class count d=2. For Q8, SL2(3) and Q8 realize the two possible masses.

## Integer audit
Full direct enumeration of PGL2(q), PSL2(q), SL2(q) for q=3,5,7,11,13,17,31, totaling 96,600 distinct elements across the named groups. The odd component of the group order tests each element by fast exact matrix exponentiation (scalar identity for projective groups). In the cases of larger Sylow orders all proportions equal the displayed formulas, and SL2 is exactly the double-cover relation. For example q=17: PGL 3519/4896=23/32 and PSL 1071/2448=7/16, SL 3519/4896=23/32. q=31: PGL 21855/29760=47/64, PSL 6975/14880=15/32, SL 21855/29760=47/64.

## Recovered adjacent S115 mechanisms
- [Coherent Fano norm gauges](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/quadratic/ODD_EIGHTH_PHASES.md): 16 tables, orbit sizes 1,7,7,1; gauge labels, not abstract octonion isomorphisms, determine odd-eighth Walsh readings. Here the central type is similarly a named class.
- [Word-address transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/unitary/WORD_UNITARY_CLASSIFICATION.md): linear transport survives when products do not, first defect v2(p-q)+2. The double-cover changes weights even though the quotient labels match.
- [Harmonic runner completion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/lrc/HARMONIC_COMPLETION.md): exact top chamber has named directional owner weights, not just count. The analogous group quantity is a weighted centralizer sum.
- [One-reset Collatz controller](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/collatz/GENERAL_RESET.md): complete no-borrow maximizers and reset families, but not arbitrary words.
- [Shannon S95](https://app.slack.com/archives/C0CR5PHT4LR/p1798040804491639) isolates CRT factor coordinates by spectral projectors. Here cyclic rotation normalizers isolate the higher-order coordinate, while the central involution and order-four fusion must be retained to read the correct probability.

No assertion that the same fractions are LRC/Collatz measures. If a tournament switching class has such a Sylow automorphism group, S115's inherited switching formula reads the corresponding E. Next test: actual switching automorphism groups with quaternion Sylow and which fusion types can occur, including potential realization obstructions.
