# One-apex counts mix modulo M and still miss targets in every progression

Orient a transitive order and mark the vertices beaten by an added apex with bits a_i=1. By the [cut formula](backward-count-fibres-weighted-cuts.md), its Hamilton count is 1+2f with
`f=sum_{i<j} a_i(1-a_j)w(j-i)`, where w(1)=1 and w(d)=2^(d−2) for d≥2. Indeed the reverse two-path seam has 2^(d−1) placements of the intervening sites; the forward seam contributes one extra only for d=1.

## Independent guarded swaps

Write M=2^k q with q odd. Choose T≥max(3,k+1), the smallest such multiple of ord_q(2) (use order 1 for q=1). Partition contiguous free fair bits into blocks of length L=T+1+2(k+2) with marked sites i,j=i+T and k+2 guard bits on each side. Within each block pair all configurations with opposite marked bits by swapping 10↔01. The change of f modulo M is independent of all bits outside the block: outside contributions cancel modulo q by 2^T=1, and vanish individually modulo 2^k by the separation. Therefore, conditional on the pair/singleton labels, the unresolved swaps are independent.

In two particular pairs every nonswitch bit in the block is zero except a_(i−1)=b, b=0 or1. For 10→01 their increments differ by 1−2^(T−1). This is odd, and is congruent to 1/2 mod q, so is a unit mod M. Every nontrivial character consequently contracts in at least one of these two pairs. With B free blocks, each nontrivial Fourier mean is at most
`[1−2^(1−L)(1−cos(pi/M))]^B` in modulus. This holds uniformly over prescribed outside bits. The swap leaves the ordinary binary integer of the row fixed mod M too (both marked sites have at least k bits to their right), so the same bound holds with any simultaneous twist by that integer.

Since L≤M+3 log_2 M+10, the exponent is at least of order n/(2^M M^6) when a constant fraction of n bits are free and M=O(log n). In particular the convergence is faster than any inverse polynomial in n uniformly for M≤(1−epsilon)log_2 n, epsilon>0 fixed. The fixed-M result is exponential in n.

## Absolute target ceiling

Trim leading zeros and trailing ones. For a nontrivial row of width n the result starts at 1 and ends at 0; these trimmings do not affect f. Set U_n=sum_i a_i 2^(−i) and V_n=sum_j (1−a_j)2^(j−n−1). Expansion gives H/2^n=U_nV_n+O(n2^(−n)): wrong-order terms sum to O(n2^(−n)), and the adjacent correction is at most n2^(−n). Prescribing the first and last floor(n/4) bits pins the product up to an exponentially small error, leaving the middle for the swaps. Couple these end bits to two independent uniforms on [1/2,1], whose product CDF F has bounded density. It follows uniformly in threshold x and residue r that the proportion below x in normalized height and in r mod M is F(x)/M plus exponentially small endpoint error and the Fourier bound above.

For X=a·2^n, 1≤a<2, no trimmed row of width >n+2 contributes, by the first-to-last cut term. Count all widths through n, plus the F(a/2) and F(a/4) portions at n+1 and n+2, and identify reverse-complement rows. They give the same H and residue; fixed rows cost O(sqrt X). One may discard widths below n/2 at cost O(sqrt X), applying mixing uniformly to the rest. Dividing by X/(2M), the number of admissible odd targets in residue 1+2r mod 2M up to lower-order error, gives the covered fraction at most
`[1+F(a/2)+2F(a/4)]/(2a)+o(1)=ln 2+o(1)`.
The identity follows by integrating the product of the two uniform coordinates, splitting at x=1/2. Thus at least 1−ln 2 of the odd targets in each progression are missing, even though the residues and scale asymptotically separate. Uniformity also holds when M≤(1−epsilon)log_2 log_2 X. This is not a statement about unrestricted tournaments.

The [October word-mass count](https://github.com/eliottcassidy2000/math/commit/cb3e06b22e362ff4d4479119108bb28a194dbc90) gives the unrestricted-progression ln 2 ceiling. The new ingredient here is mixing each marked progression without changing the binary coordinate, and quantifying a growing range of moduli. [A complementary exact backward decoder](https://github.com/eliottcassidy2000/each-problem/commit/e776413393e5f8c0550d12f32bc2d6704116b40f) has the opposite limitation: it gives numerical uniqueness in a cone but still needs a physical seed.