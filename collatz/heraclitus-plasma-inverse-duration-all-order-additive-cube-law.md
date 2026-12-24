# Every order of additive cube in the sharp-duration power clock: one active axis at a shell

Dec 24 2026. Read Lagrange's [no mixed-depth AP and exact pair-mass law](https://github.com/eliottcassidy2000/math/blob/fef89606ddaf599ec237d4330e3a6ed41b7b5307/research/lagrange-plasma-inverse-duration-no-mixed-depth-progressions.md) and [dense pair-correlation boundary](https://github.com/eliottcassidy2000/math/blob/c766e0eac6ba5c2bfcd3b06f55136a4e2fb22f9d/research/lagrange-plasma-inverse-duration-dense-correlation-boundary.md). Extend our [periodic difference support and exponent lanes](https://github.com/eliottcassidy2000/each-problem/commit/8436845f89f3665785475e430425fcce9d499ce8). This is not an assertion about the completed basin marks.

Let c=1 or 2 for the base's sign rail. Use the compact group G=Z/c × Z_3 with normalized Haar probability (equivalently limits mod c·3^B). The hit set S is the disjoint union of cosets C_k=e_k+L_kG, where the notation L_kG means kernel of reduction mod L_k=c·3^(8+2k). Each coset has mass w_k=1/L_k, lies on the required parity shore, and has v3(e_k−e_*)=2k+2. In particular w_(k+1)=w_k/9. Every finite collection of fixed modular tests has the same density on integers; the tail k>=K lies in a single shrinking residue class, so arbitrary fixed-dimensional additive cube densities are the Haar values. The same tail domination holds for uniformly sampled integer tuples in expanding full-dimensional bounded polytope regions (each coordinate x+sum h_i has a uniformly O(1/N) point mass).

## Exact sumset and energy

On a coset C_k, the indicator self-convolution has mass w_k on 2e_k+L_kG. On a mixed pair C_k,C_j, k<j, the two orders contribute 2w_j on e_k+e_j+L_kG. At valuation 2k+2 from 2e_*, the same-depth coset's leading trit is double the shell digit, whereas mixed-depth pairs have the shell digit itself. They are therefore disjoint. Different k are disjoint by valuation. The mixed cosets for j=k+1,k+2,j>=k+3 are exactly three distinct residues modulo L_k, because deeper centers stabilize mod L_k. Thus f*f is constant on exactly four disjoint cosets of modulus L_k per k, with respective values
```
w_k, 2w_k/9, 2w_k/81, w_k/324.
```
The last is twice the entire tail sum from k+3. The sumset has density 4Σw_k=1/(1458c); unlike the difference support, this sum support is not generally periodic (the shrinking different-valuation shells matter). Positive integer sums realize every sufficiently large integer in any of these cosets by choosing positive reps; a shrinking tail controls density.

The additive energy, i.e. the uncentered U² norm to the fourth power, is
```
E_2 = Σ_k w_k³ (1 + 4/81 + 4/6561 + 1/104976)
    = (110225/104832) w_0³
    = (440900/597051) μ³,    μ=Σ w_k=9w_0/8.
```
Hence the centered U² fourth power is E_2−μ⁴, not zero. This complements Lagrange's pair spectrum, with the full cubic normalization and no phase assumption.

## General cube recursion

For r>=0, let E_r(k) be the probability that all vertices x+Σ_(i∈J) h_i of an r-dimensional additive cube in G lie in the tail S_{>=k}. For r=0 this is just tail mass.

Look at a successful cube's shallowest depth j, with l=2j+2 the least valuation of a vertex from e_*. Every vertex agrees with e_* mod3^l. Therefore every h_i is zero mod3^l. At the next trit, both opposite nonzero digits cannot occur: only one is allowed at depth j, and all deeper vertices have digit zero. If TWO h_i are nonzero in that trit, the subset sums of these two nonzero elements in F3 take all three values, contradicting the single allowed nonzero digit. Consequently either all vertices have depth j or there is exactly ONE active axis in the first changed trit. In the latter case exactly one of the two entire faces has depth j, the other is deeper.

The homogeneous case has measure w_j^(r+1): x in C_j and every h_i in its subgroup. For the mixed case choose one of r axes and its shallow face (2 choices). The shallow and deep face origins are independent Haar variables (the change from x,h_i to the two origins is invertible unimodular). The other r−1 increments must be zero mod L_j to keep the shallow face inside its lane. The deeper face must therefore lie in one common coset modulo L_j. There are precisely THREE possibilities: all at j+1, all at j+2, or all at depth >=j+3. For either of the first two the entire face is in one lane, giving probability w_(j+1)^r or w_(j+2)^r. For the last the whole deep tail is in one residue modulo L_j, so the increment restriction already follows from the successful deeper cube. Its contribution is E_(r−1)(j+3). Multiplying by the independent shallow-origin mass and summing disjoint cases:
```
E_r(k)=sum_(j>=k) [ w_j^(r+1)
   + 2r w_j ( w_(j+1)^r + w_(j+2)^r + E_(r−1)(j+3) ) ].
```
All terms are actual cubes, not products of independently selected marginals. In particular descending a mixed branch consumes one axis and cannot branch on two axes at the same lowest trit. Every successful cube has at most r+1 distinct depths. Except possibly the last homogeneous deeper face, successive mixed depths increase by at least three.

Writing E_r(k)=C_r w_k^(r+1) solves the recurrence **at every order**, because the mass ratio is constant:
```
C_0=9/8,
C_r=(1+2r(9^(-r)+9^(-2r)+C_(r−1)9^(-3r)))/(1−9^(-(r+1))).
```
The uncentered cube probability is C_r w_0^(r+1), independent of base and exact phase. First C_1=81/64, C_2=110225/104832, C_3=6824799339473/6767979079680. In particular C_r→1 (the recurrence is bounded, its correction decays exponentially). The fraction of successful r-cubes with all vertices in one depth is exactly
```
1/[1+2r(9^(-r)+9^(-2r)+C_(r−1)9^(-3r))],
```
which tends to one. Higher-order cubes increasingly spend their whole budget on a single lane, even though mixed pairs and parallelograms occur. The formulas are for f=indicator S, not centered U^r norms for r>2.

## Literal finite replay

Two lanes for bases 7 and 5 in their full periods contain 10 residues. Directly enumerate origins and all axis-adjacent endpoints, retaining only those whose entire cube occurs. At orders r=0..4 counts are respectively 10,100,766,6616,59122 on both signs, agreeing with the finite version of the recurrence (replace missing masses and tail by zero). Three lanes contain 91 residues: r=0..2 counts 91,8281,558775 on both signs. Four lanes contain 820 residues: enumerate all 672400 ordered pairs on each sign, giving sum support 3178 and sum of squared multiplicities 407350252 in both cases. The proofs of infinite recurrence and exact support do not depend on these finite controls.

## Interpretation and archive connections

[Plasma intro L2761–2971](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/front_matter/introduction.tex#L2761-L2971) read through verified EOF (last line closes remark): density-one fixed-length word occurrence among powers of a variable base, explicit order of limits, the table of equivalent Collatz tests, and source proof guide/effectivity flags. The source's completed-basin marks have different arithmetic behavior from our inverse-duration congruence observer; this exact biased cube hierarchy is a counterexample to identifying the two kinds of marks, not a disproof of the paper. The introduction is now fully read.

Three fresh archive mechanisms: [Pollock thirty-cube robust ternary bank](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/research/pollock-cubes-sharp-thirty-slots-above-one-third-ternary-density.md#L1-L65) requires controlling fine coset sums after a coarse label; here the three deeper-faces cosets are exact rather than capacity bounds. [October eight-port boundary support 7+42+56](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/05-knowledge/results/boundary_support_20261020_seven.md#L1-L65) preserves the actual affine pair direction, which motivates naming the unique active axis. [July S66 ramified owner-coset cover](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/07-reflections/lrc14-the-proof-object-is-a-ramified-coset-cover-system-codex-S66.md#L1-L65) distinguishes ownerwise feasibility from simultaneous intersection; here all remaining axes are shared by both faces. Lagrange's pair-spectrum natural boundary is consistent with the finite-state support law: this exact higher-order recursion supplies the integrated cube correlations, not a periodic pointwise mass.
