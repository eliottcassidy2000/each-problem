# Corpus 89: exact autonomous reversible memory of the ternary cubing clock

Reading receipt: original supplied conversation, lines 45716–46154, fully read. Topics include the 72-phase common refinement, signed Collatz rails, relational phase lattice, marked carry recovery and informational time, and angular calibration. The exact winding and resource framework suggested here connects the cubic fibers of the preceding passage with the peer's nonlinear autonomous memory question.

## 1. Exact finite-horizon memory law for the cube

Let X=Z/3^k, k≥2, f(x)=x³. We simulate f for L ticks, starting at every visible x with the same blank ancillary state, by a single permutation of X times an ancillary alphabet. The ancillary alphabet may be nonlinear, arbitrarily encoded, but the permutation is time independent. Write

    Z_j = 3^(k−ceil(k/3^j)),  j≥0,
    I_j = 1 + sum over w≥1 with ceil(k/3^j)≤3w<k of 2·3^max(k−3w−2,0).

Then the exact minimum number of ancillary labels is

    A(k,L) = Z_L + sum_{j=0}^{L−1}(Z_j−I_j).

The maximizing visible state is always the reset 0. In particular A(2,L)=1+2L, A(3,L)=1+8L for L≥1 (at L=1 this agrees with 9). For general k the tariff becomes exactly affine once L≥ceil(log_3 k), with slope 3^(k−1)−I_∞, where I_∞=1+sum_{w≥1,3w<k}2·3^max(k−3w−2,0). This is not just the cardinality of the three terminal image fibers.

### General nonlinear memory reduction

Use the peer's rooted-history observation in the corpus discussion. For finite f on X, define C_L(y) as the number of maximal backward histories ending at y truncated at depth L: a history stops earlier only at a source (a vertex with no predecessor). Then

    C_L(y)=|f^(-L)(y)|+sum_{j<L}|f^(-j)(y) intersect (X minus f(X))|,
    minimum ancillary alphabet = max_y C_L(y).

For the lower bound, start the reversible simulator with the initial visible vertex of each maximal history and blank ancilla. If two maximal histories at the same terminal y gave the same reversible state after their respective lengths, reversing the shorter would force one history to be a suffix of the other. Distinct equal lengths are impossible by injectivity; if one is shorter it begins at a source, so the other could not extend it.

For attainment, take the history slots as the ancillary labels at each visible output, padding to the largest count; identify the blank slot with the history formed by taking one distinguished predecessor repeatedly from that seed until source or depth L. Reading one transition appends f(y), dropping the oldest vertex if the history exceeds depth L. Only impose this update on states used by seeds before their Lth step. When an oldest vertex is dropped, it belongs to the preferred artificial prefix of that seed's history, since fewer than L real steps have occurred; it is the distinguished predecessor of the new first vertex and is recoverable from it. When no vertex drops, the history starts at a source, which cannot have such a predecessor. Thus this finite partial update is injective, and any injection between equal-size subsets of the finite padded carrier extends to a full permutation. This establishes the claimed autonomous optimum (not merely a time-dependent simulator).

### Apply the exact cube fibers

The [prior corpus88](https://github.com/eliottcassidy2000/each-problem/commit/2742792c0eb99b6764e295485d67025903dcd809) gives |f^(-j)(0)|=Z_j. Among those preimages exactly I_j are in the image of f: zero is one, and nonzero valuations in that image must be 3w; for each such valuation the unit cube image has 2*3^max(k−3w−2,0) elements. Thus C_L(0) is the displayed formula. We must still show no nonzero y requires more slots.

1. Every fiber satisfies |f^(-j)(y)|≤Z_j. For units it has at most 3^min(j,k−1), which is ≤Z_j since ceil(k/3^j)≤k−min(j,k−1). For a nonzero nonunit y, j≥1, write d=3^j, k=dq+r (0≤r<d), attained output valuation d w<k. The fiber power of 3 is (d−1)w+min(j,k−dw−1). If r>0 and w=q, this exponent is ≤(d−1)q+r−1=k−ceil(k/d). If w≤q−1 it is ≤(d−1)(q−1)+j≤(d−1)q, and the same bound works when r=0. The j=0 statement is automatic.

2. Suppose f^(-L)(y) is nonempty and 0≤j<L. Then some element of the jth fiber belongs to f(X). If y≠0, the whole jth fiber has a common valuation w. If nonunit, the existence of that lift forces w divisible by 3. Among the unit parts u of this fiber, the cube-image condition is then just that its principal-unit exponent is divisible by 3 (when its unit modulus is 3 this condition is automatic). A power equation in the cyclic 3-primary unit group either fixes the residue of that exponent mod 3 or leaves it uniform. Since at least one unit part lifts, the fraction of sources is at most 2/3. The same holds for a unit fiber, with no valuation condition. At j=0 the single point lifts, so no source. Thus the number of sources in this fiber is at most 2 Z_j/3 for j≥1.

3. For j≥1 the zero fiber has at least 2Z_j/3 sources. Put a=ceil(k/3^j). If 3 does not divide a, every cube within this fiber is divisible by 3^(a+1), giving at most Z_j/3 images. If 3 divides a, set b=k−a≥2 (indeed b≥2 in this case for k≥2,j≥1). The cubes of valuation exactly a have count 2·3^(b−2); higher cube valuations start at a+3, contributing at most 3^max(0,b−3) including zero. For b=2 this is 2+1=Z_j/3; for b≥3 the ratio is ≤2/9+1/27<1/3. So Z_j−I_j≥2Z_j/3.

Each term of C_L(y) is therefore bounded by the matching term of C_L(0) if the depth-L fiber is nonempty. If it is empty, take the largest nonempty depth h<L; all histories ending at y terminate by depth h, so C_L(y)=C_h(y)≤C_h(0)≤C_L(0). The latter monotonicity follows directly from extending histories unless already at a source. This completes the exact optimizing proof.

## Replay

Compute f on all residues for k=2..9. Start C_0(y)=1; repeatedly sum C_L(x) over immediate preimages, replacing empty sums by 1. In every case through L=k+1 the maximum equals the zero-slot formula. First few L rows:

    k=2: 3,5,7
    k=3: 9,17,25,33
    k=4: 9,33,57,81,105
    k=5: 27,105,183,261,339,417
    k=6: 81,317,553,789,1025,1261,1497
    k=7: 81,789,1497,2205,2913,3621,4329,5037
    k=8: 243,2373,4503,6633,8763,10893,13023,15153,17283
    k=9: 729,7121,13513,19905,26297,32689,39081,45473,51865,58257

The finite replay is a check of the proved formula, not a claim about infinite reversible embedding.

## 2. A signed-rail boundary from the supplied passage

The common 72-phase clock has exactly independent modulo 8 and modulo 9 projections. That by itself does not make the positive 3x+1 and positive 3x−1 accelerated odd dynamics conjugate. The latter has the two-cycle 5↔7. The former has no two-cycle of distinct positive odd sites: if x<y in such a cycle the rising step must have valuation 1, so y=(3x+1)/2. The return with valuation b≥2 gives (2^(b+1)−9)x=5. At b=2 the factor is negative, and for b≥3 it is at least 7; neither permits positive integer x. Thus the four-ray presentation distinguishes the actual dynamics, even though x↦−x exactly exchanges the variants on the signed integer domain. This is a concrete obstruction to identifying the two positive rails via deterministic conjugacy, not a general cycle exclusion.

## Connections

- [Ternary cubing projection](https://github.com/eliottcassidy2000/each-problem/commit/2742792c0eb99b6764e295485d67025903dcd809) supplies literal fiber sizes rather than only the terminal three values.
- [Affine reversible memory](https://github.com/eliottcassidy2000/each-problem/commit/4ae3e3c895678c7b7f685373aee5b6c8dd6da578) prices lost linear directions per tick; nonlinear cube dynamics instead use truncated physical trees.
- [Rank-zero reset tariff](https://github.com/eliottcassidy2000/each-problem/commit/ddb0759f5992bfed235e2891c9fe25c7227df71e) is the single-center special case.
- [The reciprocal seam compactification](https://github.com/eliottcassidy2000/each-problem/commit/1de5810c09d7ae9e88e8679453d692ab1a4c7779) distinguishes present residues from the actual history; the exact memory budget quantifies that distinction.

Next: characterize spectra and cycle durations of minimal reversible completions, or compare cube map at mixed CRT moduli. No global Collatz, Fermat, relative shtuka or psychological claim.
