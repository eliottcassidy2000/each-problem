# S6001: complete modular residue palette for a 3×3 magic balance frame

Source [magic-balance construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_magic_balance_20261117/README.md) gives physical ternary repair tiles and an obstruction for two residue choices in pairwise coprime banks. It notes that a three-residue palette mod primes >=5 allows only one nonzero magic axis. We classify the exact palette size of the balanced frame over EVERY odd cyclic modulus, including the order-three and order-five exceptions, then give the marked CRT consequence.

Let G=Z/mZ with odd m, and write deviations from the center of the standard 3×3 magic frame as

    a, −a−b, b
    −a+b, 0, a−b
    −b, a+b, −a.

Its set of residues is S(a,b)={−a,0,a}+{−b,0,b}. The magic line balance is exact over any ring; here only the additive cyclic group matters. Denote additive order of x by ord(x).

**Complete classification.**
- a=b=0: size1.
- Exactly one axis zero: size3.
- Both nonzero and one has order3: size3 iff the other lies in its order-three subgroup, otherwise size9.
- Both orders >=5: if b=±a, size5; if b=±2a or a=±2b, the size is min(7,ord of the undoubled generator). In the remaining case, size9.

In particular size7 occurs precisely in the double-axis case with order at least7. The mentioned cases exhaust sizes 1,3,5,7,9; no even cardinality can occur.

**Proof.** An odd cyclic group has no nonzero self-opposite point; S is symmetric about zero, so its size is odd. Zero-axis cases are immediate. If a has order3, {0,±a} is a subgroup H. S is the union of H,H+b,H−b. These are either one coset (b∈H), or three distinct cosets because G/H has odd order. For the remaining case, a collision between distinct grid pairs (i,j) and (i',j'), i,j∈{−1,0,1}, requires

    (i−i')a+(j−j')b=0.

Neither difference can vanish alone since each axis has order at least5. Each nonzero difference is ±1 or ±2. Multiplication by 2 is invertible in G, so the only collision ratios are b=±a, b=±2a or a=±2b. In the first case S={−2a,…,2a}, size5. In the doubled case S={−3a,…,3a} with the undoubled axis as generator, size min(7,ord(a)). All others are injective, giving9. QED.

An exhaustive integer check for every odd modulus 3 through129 and every ordered pair of residue axes gives 366,144 comparisons of the actual nine-cell support against this classification; all agreed.

## Prime-tag and prime-power consequences for actual tile banks

In the source's fixed-height coprime ordinal tile bank, each tile i controls an isolated residue read modulo its odd H-count h_i: other tile differences carry factor h_i, its own weight is a unit because the h_i are pairwise coprime. Let T_i be the set of actual accessible residues for that local read, including the common offset. Necessarily the actual magic grid's local deviations S(a_i,b_i) translated by its center must lie in T_i.

- |T_i|≤2 forces no active axis.
- |T_i|=3 allows two nonzero axes only if both lie in the same order-three subgroup; for 3∤h_i, at most one active axis.
- |T_i|≤5 and both nonzero outside the order-three case imply either b_i=±a_i (diagonal alignment), or the active axes lie in the same order-five subgroup with doubled ratio.
- |T_i|≤7 and both orders >=5 imply b_i=±a_i,±2a_i,±a_i/2. In particular over any prime >=11, a generic pair of nonzero locally independent axes needs all nine residues.
- For a prime-power tag h_i=p^e, the exceptional 3- or 5-order cases live only in the top valuation layer p^(e−1)Z/p^e. A small palette there cannot serve as two independent *unit-precision* axes.

For the residue-level problem alone these tests are exact once the proposed center and axes and actual T_i are supplied: check the inclusion at each tag and choose a local tile option for each cell. The CRT then gives the desired global grid residues. This does NOT guarantee the resulting integer counts satisfy the exact magic equations, since CRT leaves a multiple of the product modulus unpriced.

## Sharp check and geometric interpretation

A literal balanced 3×3 frame has two axes, but a 3-choice physical bank with each prime tag at least5 cannot pay them on the same tag without collapsing one. Pairwise coprime tags can distribute the two axes across different places; the original four-copy h=1521 construction instead uses coherent blocks and exact ordinal weights, not that CRT assumption. The order-three exception is the exact ramified analogue of the source's ternary cubic rearrangement, not a new perfect magic square of squares. The pairwise-coprime integer obstruction and the actual source's prime-power square-phase construction are preserved.

Three archive hooks: ternary tile H1521 and K values −2387/−2385/−2383 at fixed profile; eleven-copy coherent weights9 and2 realizing (k³−15k)/2; 389=4·97+1 center inverse with primitive step −2·37733. Cauchy KPS S14's run-conditioned candidate census and Kaczynski S170 mixed-surface orientation marks offer distinct examples where named local cardinality does not equal global gluing. Exact coloring/phase coordination, not a proof of Chan–Pak or square-entry magic existence.
