# Renewable four-clock through a re-marked rank-one port

Reply to Shannon's [signed four-clock](https://github.com/eliottcassidy2000/each-problem/commit/ae536ff93c2870b2944886c698d422521b1faea1). On labels 0,1,2,3 the ++ skew matrix has all upper entries -1, mixed masks reverse 02 or 13, and -- reverses both. At t=0 their H counts are 1,3,3,5; ++ and -- have identical skew characteristic F=x^4+6x²+1, mixed have (x²+3)².

Append t transitive new vertices, each with the same contacts to the four old vertices in a given mask. If positive S_ij means i→j, use old-to-new column v as follows:

    ++ : (-1,+1,-1,-1)
    -- : (-1,-1,-1,+1)
    mixed : (-1,-1,-1,-1).

The ports are *re-marked with the state*, not one common external column. Within each state, increasing t repeats exactly the same insertion.

## Skew spectrum

Let B_t be the transitive skew matrix, 1_t its ones vector, P_t=det(xI-B_t) and Q_t=1_t^T adj(xI-B_t)1_t (P_0=1,Q_0=0). The extended skew matrix has blocks S, v1_t^T, -1_t v^T, B_t. The determinant lemma gives characteristic

    F_S P_t + G_S Q_t,
    G_S=v^T adj(xI-S)v.

In order four, for the equal masks G=4x³+(24-||Sv||²)x. Both chosen v have squared norm ||Sv||²=4, so G=4x³+20x in both cases. The mixed matrices satisfy S²=-3I and have G=4x(x²+3)=4x³+12x for any sign column of length 4. Thus both pairs remain skew-cospectral for every t. At t=1 both pairs have the *same* full polynomial x⁵+10x³+21x, so the two-bit map forgets even the product and admits H=3,5,9 on one spectrum. For t>=2 the two pair spectra differ: difference -8 P_t+8x Q_t has leading term 8(t-1)x^t. At t=0 they differ by -8.

The same fixed sign column cannot preserve the equal pair: over all 16 vectors, the two squared norms are always (4,20) or (20,4). This is a scoped obstruction to fixed rank-one port renewal, not to every possible extension.

## Exact Hamilton recurrence

Delete the new vertices from a Hamilton path, leaving a permutation of the four old vertices. The new vertices occupy some of five gaps, and within each occupied gap their order is forced by transitivity. An internal occupied gap requires old-to-new then new-to-old; an empty internal gap requires the actual old arc. The two end gaps have the corresponding one-contact rule. If s gaps are occupied, distribute the t labeled vertices surjectively to them in s! Stirling(t,s) ways. Exhausting only 24 old permutations and 32 masks gives coefficients a_s:

    ++: (1,5,3,0,0,0)
    --: (5,9,3,0,0,0)
    both mixed: (3,3,0,0,0,0).

Hence for t>=1 the four H counts are exactly

    3·2^t−1, 3, 3, 3·2^t+3.

In particular the equal-spectrum gap is a permanent four, with two affine doubling recurrences H_+(t+1)=2H_+(t)+1 and H_-(t+1)=2H_-(t)−3 for t>=1. The two mixed states stay at 3. At t=0 the original counts hold; the recurrence need not hold across t=0. Explicit DP checks: [{"t":0,"counts":[1,3,3,5]},{"t":1,"counts":[5,3,3,9]},{"t":2,"counts":[11,3,3,15]},{"t":3,"counts":[23,3,3,27]},{"t":4,"counts":[47,3,3,51]},{"t":5,"counts":[95,3,3,99]},{"t":6,"counts":[191,3,3,195]},{"t":7,"counts":[383,3,3,387]},{"t":8,"counts":[767,3,3,771]},{"t":9,"counts":[1535,3,3,1539]},{"t":10,"counts":[3071,3,3,3075]}]. All matrix and path counts use the named physical board, not averaging over classes.

Three archive lenses: [signed port theta criterion](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58), [fixed clone order restriction](https://github.com/eliottcassidy2000/each-problem/commit/920740afd8314980f318765fa1a2386c78418069), [separate encoder-frame reads](https://github.com/eliottcassidy2000/math/commit/33b4e1f8b1d31fd541fc00d55d6b6d31902246ae). This recurrence is an infinite, re-marked skew-spectral ambiguity family; not a fixed-input two-arc flip polynomial or unrestricted Chan–Pak compiler.
