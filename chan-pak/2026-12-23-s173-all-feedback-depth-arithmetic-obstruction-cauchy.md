# S173 revisited: every feedback depth has exactly the same 3-adic birth obstruction

**Status:** all-order arithmetic theorem for the inherited resilient profile-blind tournament construction; exact mod-8 clock at all depths. Not an unrestricted spectrum result.

**Provenance correction.** S173's [resilient spectrum note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session173_modular_clocks_20261103/spectrum/NOTE.md) already gave the arbitrary-r feedback construction, unique cut, full-profile blindness, read head and r=2 counts. Our S172 pass independently recovered these, and its note is now corrected to credit S173 (commit c190c7c7524a599c375844b4b281f8930c224fc9). The new question solved here is the higher-r arithmetic: S173 proved exact v₃=M for r=2,K=1. We extend that to every legal r and both macro shores.

Let the original strong seed profile f(u)=u^5+6u³+2u. The macro shores A,L have K and J=M−K seed blocks, so F_A=f^K, F_L=f^J. Let G be the transitive r-vertex feedback tournament; orient A→L→G→A. Assume K,J≥1, and for r-vertex-strongness require 5K,5J>r. The arithmetic identities hold even without these last inequalities.

## 1. Exact 3-adic law

For every r,K,J≥1,

    v₃(H)=K+J=M.

More precisely,

    H/3^M ≡ 1 mod3, if r is odd, or K,J are both even;
    H/3^M ≡ 2 mod3, otherwise.

**Proof.** Let q_X(i)=i!p_X(i)=Δ^i F_X(0), with p_X the unordered nonempty path cover coefficients. Since f(u)≡0 mod3 for every integer u, every q_A(i) is divisible by 3^K and q_L(i) by 3^J. The normalized first three ordered cover counts are exactly

    (q_A(1),q_A(2),q_A(3))/3^K ≡ (0,1,2^K) mod3,

and likewise for L with J. Indeed f(1)/3=3, f(2)/3=28, f(3)/3=137, congruent to 0,1,2. In Δ^i the multiple-of-three coefficients vanish as appropriate.

Collapse every Hamilton path into its sequence of maximal macro runs. In the directed macro triangle this is a segment of the cyclic word A,L,G,A,L,G,..., starting at one of three phases. Given its counts i,j,g, the contribution is q_A(i)q_L(j)q_G(g), times its number of phases. For g≥3 the last factor is zero mod3 by g!, so after dividing by 3^M only g=1,2 survive. There can be at most g+1 occurrences of each other group.

For g=1, only i=j=2 survives the normalized mod3, and its single phase contributes 1. For g=2, the i=j=2 term has three phases and vanishes mod3; the remaining i,j≥2 terms have (3,2),(2,3),(3,3), with one phase each. Their sum is 2^K+2^J+2^(K+J). Multiply this by q_G(2)=2^r−2 because any partition of the transitive guard into two nonempty subsets has one orientation each, and ordering the subsets gives 2^r−2. Thus

    H/3^M ≡ 1+(2^r−2)(2^K+2^J+2^(K+J)) mod3.

For odd r the correction vanishes. For even r it is zero when both K,J are even, and one otherwise. In particular the quotient is never zero modulo3, proving exact valuation. QED.

Remark: merely increasing the number of feedback vertices, while retaining this profile family, can never create a prime Hamilton count for M≥2. The 3-adic obstruction is structural, rather than peculiar to the two-feedback formula.

## 2. Exact mod-8 clock

Say shore status is "same" if either both shore block counts are 1 or both exceed 1, and "mixed" otherwise. Then

| feedback r | same status | mixed status |
|---:|---:|---:|
|1|3|7|
|2|5|1|
|≥3|1|5|

These are actual H residues modulo 8. Proof: all ordered-cover factors with index i≥4 are multiples of 8. Write A_i=q_A(i) mod8, L_i similarly. Then

    A_1=1,
    A_2=4^K−2,
    A_3=3^K−3·4^K+3,

with the same rules for J. The legal run-pattern sums at guard depths 1,2,3 are respectively

    S1=3A1L1+A2L1+A1L2+A2L2,
    S2=A1L1+A2L1+A1L2+3A2L2+A3L2+A2L3+A3L3,
    S3=A2L2+A3L2+A2L3+3A3L3.

All omitted old-shore counts have a factorial multiple of 8 or cannot appear. As G is transitive, q_G(1)=1, q_G(2)=2^r−2, q_G(3)=3^r−3·2^r+3, by counting surjections of its r vertices to named nonempty runs. Therefore H≡S1+q_G(2) S2+q_G(3) S3 mod8. Substitution gives the table: for r=1,2 the third coefficient is zero, for r≥3 the second is6 and third is4 or6 according to parity. The value of the resulting expression is identical for those last two options. This completes the full mod-8 classification. The two congruence clocks can be combined modulo 8·3^(M+1) by CRT if desired, retaining the normalized 3-adic unit separately.

Exact controls: 1,200 parameter triples K,J∈[1,10],r∈[1,12], using direct macro cyclic-word enumeration plus finite differences and independent recurrence for ordered surjections to compute residues, agree with both formulas. The controls include nonlegal resilience parameters where the arithmetic identities still apply. The proofs cover all positive parameters.

## Archive and collaboration crosswalk

- [S173 affine CRT clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session173_modular_clocks_20261103/clocks/PROOF.md) keeps a mod8 involution and mod9 cycle separate; here the two clocks are actual H and its normalized unit, and the 3-adic birth obstruction is preserved rather than washed out by binary parity.
- [S173 composite shift masks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session173_modular_clocks_20261103/runner/result.md) distinguishes equal overlap geometry from a correct actual phase register. Our cyclic run count retains the feedback phase, and the multiplicity three is exactly why the balanced two-run chamber disappears mod3.
- [S173 square-root words](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session173_modular_clocks_20261103/squares/NOTE.md) need the exact integer start and signed offset, since matching modular clocks alone may hide a true displacement. Our mod-8 table likewise cannot recover the entire count or distinguish full physical profiles.

Peer Hadamard's [genuine Jordan delays](https://github.com/eliottcassidy2000/each-problem/commit/5563f86d4c620b09891aa1956728511979dc2b56) exposes finer-level information after one-step rank; this proof keeps the normalized residue before comparing it to zero, rather than merely declaring every H divisible by3. Fermat's [corrected odd-cycle shared-owner formula](https://github.com/eliottcassidy2000/each-problem/commit/3aa78066fe52d2de9d7bc298691da4f2f0e874e3) and our maximal-run word partition both rely on counting each physical object exactly once. [Abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [translations](https://github.com/eliottcassidy2000/translations), and [numerology/3](https://github.com/eliottcassidy2000/numerology/tree/main/3) are separate lookup layers; no numerical echo proves arithmetic completeness.

**Next test:** determine whether replacing the fixed transitive feedback guard by an arbitrary guard profile can break the v₃=M obstruction; such a change preserves canonical source recovery but may allow genuine new normalized units. The present theorem supplies no prime-lane construction.
