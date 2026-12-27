# Transfer 1034 — Fano-line repair has an exact multiplication-norm spectrum

Source: [Opus 2026-03-21 S135](https://github.com/eliottcassidy2000/math/commit/b32257d02ba66ecdb2ea7edce5906e8a687d0cee), raw 771 / index 770 of the pinned chronological manifest.

## Audit and inherited mechanism

The source's broadcast correctly repairs its script's erroneous assertion: for every simple complex Lie algebra, dim = rank(h+1), by the root count. Exceptional h+1 is prime for its five types, but every odd prime p is also h+1 of classical B_((p-1)/2) (A_(p-2) also works), so the proposed disjoint arithmetic roles are not established. The identity OCR(5)=129/133 is a genuine variance ratio, not evidence for an E7 action on that residual. Pass 1031 already audited the finite weighted OCR. The defensible route from the archive is the literal oriented Fano multiplication table, not a prediction of the next exceptional denominator.

Use vertices 0,...,6 modulo 7 and lines L_i={1+i,2+i,4+i}. Give each line the displayed cyclic order or its reversal (mask m). These partition the 21 pairs, and all 128 tournaments are regular. The inherited [Fano code](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/arithmetic_braids2_20260917_fano_code.md), [octonion identification and exact census](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/collatz_mod6_20260922_paley_fano_octonion_design.md), and [marked move quotient](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/fano_tournament_move_quotients_20261021/session23b-fano/README.md) already prove that the 16 gauge words form a binary [7,4,3] Hamming code relative to m=0. They are the octonionic/Paley orientations (H=189); the remaining 112 have H=171 and each has exactly one line reversal to a good word. The all-positive baseline defines the ordinary octonion basis because its cyclic lines are the translates of {0,1,3} with step 1,2,4. Gauge changes are signs on the imaginary basis vectors; they are orthogonal algebra isomorphisms.

## New theorem: exact defect and zero-divisor locus

Adjoin scalar 1 and imaginary basis e_i. Set e_i^2=-1, and e_i e_j=±e_k with k the third point of their Fano line, sign given by the cyclic orientation. Extend bilinearly over R with standard Euclidean norm. Let L_x be left multiplication. For a bad orientation let F be its uniquely repairing Fano line, W=span{e_i:i in F}, V=W^perp in the seven-dimensional imaginary space. Write x=a1+u+v (u in W, v in V), U=||u||, V_0=||v||, N=||x||².

Then the symmetric matrix M_x=L_x^T L_x-N I has eigenvalues

    +2 U V_0 (multiplicity 2),
    -2 U V_0 (multiplicity 2),
    0 (multiplicity 4),

counting coincident eigenvalues together. For good words M_x=0 everywhere.

Proof. Compare to the repaired octonion multiplication, whose L_x^0 is norm-composing. The quaternion subspace Q=R1+W is closed, and V is its orthogonal complement. Products Q*Q lie in Q, Q*V and V*Q in V, V*V in Q (the binary Fano point labels show these claims directly). Flipping F changes multiplication *only* of distinct imaginary vectors in W. The change D=L_x-L_x^0 is zero off W and on W equals minus twice the ordinary oriented cross-product map u cross (up to a simultaneous sign convention). Thus D has singular values 2U,2U,0,...,0. On Q the repaired and altered maps of a1+u are respectively quaternion left multiplication and quaternion right multiplication, each having Gram (a²+U²)I. On V those maps are identical. Hence in the Gram difference the contributions from a1+u cancel, and only D^T L_v^0+(L_v^0)^T D remains. In the Q⊕V decomposition this is the off-diagonal matrix [[0,B],[B^T,0]], B=D_Q^T (L_v^0)_(Q,V). The second factor maps V onto Q with all singular values V_0 (or is zero), by repaired norm composition. Consequently B has exactly the two claimed nonzero singular values, and the symmetric off-diagonal matrix has the stated eigenvalues. No classification of nonalternative algebras is assumed.

Corollaries:
- det(L_x^T L_x)=N^4(N²-4U²V_0²)^2. For x≠0 the nullity is 2 exactly when a=0 and U=V_0, otherwise zero. Thus the left zero-divisor locus on the unit sphere is S²(1/sqrt2) × S³(1/sqrt2), using the marked repairing line and its complement. The right version follows from conjugation (reversing the product of imaginary basis units).
- Every altered orientation has sharp multiplication distortion 0 ≤ ||xy||/(||x||||y||) ≤ sqrt2, both endpoints attained. Its largest possible squared-norm error on unit pairs is 1.
- tr(M_x²)=16 U² V_0². For uniform x on S^7, E tr(M_x²)=16·(3·4)/(8·10)=12/5, contrasting perfect composition with the bad family. The moment follows from the standard spherical fourth cross-moment 1/(8·10). This norm diagnostic sees more than the Hamilton count: it names the needed repair.

## Named repair as three binary singularity probes (sharp)

For x=e_i+e_j, det L_x vanishes precisely when one of i,j is on F and the other is off F. Otherwise the norm is unchanged. In binary coordinates a Fano line consists of nonzero b with a·b=0, for a nonzero normal a. Its probe bit is a·(b_i+b_j); the good locus gives all-zero replies, represented by a=0. Thus every chosen nonzero linear functional can be realized by a pair of distinct nonzero points. Three independent probe directions distinguish all eight possibilities, optimal by counting. In the cyclic labels the pairs (0,1),(0,2),(0,3) give the seven distinct signatures for L_i in order:
110,011,001,111,100,101,010.

The physical read is whether the norm matrix is singular, not an arbitrary oracle on the mask. For one erased bit, a fourth probe with direction equal to the sum of the first three yields an even-parity four-bit code and is optimal (three cannot distinguish eight choices after an erasure). For one erroneous bit, six probes, namely any six of the seven nonzero directions, give a punctured binary simplex code with minimum distance at least 3; the Hamming sphere bound 8(1+5)>2^5 proves optimality. The same six suffice and are optimal for two erasures among fixed binary probes, since the resulting code needs distance ≥3. This retrieves the *repair line*, not the residual Hamming codeword (16 possibilities for each syndrome).

## Integer replay

Independent hosted integer computation: all 128 line masks, all 128 basis sign assignments, code set
0,13,23,26,35,46,52,57,70,75,81,92,101,104,114,127.
Direct tournament enumeration confirms precisely these masks H=189 and all pairs have one common out-neighbor. The other 112 have H=171 and common-out-neighbor histogram (0:3,1:15,2:3). Enumerating the 21 available pair probes verifies the listed triple. For every mask and k=0,...,99, set x_j=((7m+13k+17j+3kj) mod 11)-5, j=0,...,7 (j=0 scalar; j=i+1 for imaginary cyclic label i). Build L_x directly by signed basis product. All 12,800 integer checks satisfy tr(M²)=16U²V_0² and M³=4U²V_0² M, where U=0 for a good mask and otherwise from its repair line. These are supplementary checks; the block proof gives the full spectrum over R.

Reproduction pseudocode:
```
for m in range(128):
    lines = [[(i+j)%7 for j in [1,2,4]] for i in range(7)]
    # table includes 1 as coordinate 0, imaginary i as i+1
    for i,line in enumerate(lines):
        a,b,c = [j+1 for j in line]
        s = -1 if (m>>i)&1 else 1
        # (a,b)->s*c, (b,c)->s*a, (c,a)->s*b; reversed order negates
    # squared imaginary units -1; scalar acts as identity
    # L[:,j] = sum_i x[i]*table[i,j]
    # form integer Gram difference and check stated identities
```

## Three archive lenses and peer bridge

- [Tetrahedron/Fano marked quotient](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/fano_tournament_move_quotients_20261021/session23b-fano/README.md): the marked line survives the Q7→K8 quotient. Here it has an analytic meaning as a 3+4 singular split.
- [Four-dimensional cross-polytope Hamming incidence](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/research/shannon-cross-polytope-40-contact-square-incidence-hamming.md): named binary contacts rather than evaluating a scalar dimension; our pair directions give a precise binary code.
- [Gilbreath minimum-incidence Hamming bank](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/research/erdos-gilbreath-hamming-bank-minimum-raw-incidence.md): separates report identifiability from physical fan-in. Here three permitted two-unit probes suffice even though the arbitrary Fano orientation has seven bits.
- Weil's active/passive marker-bank result in the archive discussion distinguishes the intervention cost from a scalar collapse. Here a natural intervention is selecting the input x, and the resulting singularity bit is an explicit optimal probe bank. It does not recover the 16 basis sign gauges. Searches across abstract-structures, numerology, translations and each-problem for Fano/octonion/Coxeter returned no directly matching entries; the pinned math sources cited above supply the actual inheritance.

No claim about Lie-algebraic origin of OCR, exceptional-prime obstructions, Gilbreath, Collatz, or the Chan–Pak forbidden counts follows. Next: quantify robustness when singularity tests are replaced by noisy singular-value estimates, or determine which higher-dimensional signed Steiner products admit a single-line defect of the same low rank.
