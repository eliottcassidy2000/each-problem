# S204: exact dyadic band edges and limiting product law

**Proved**, conditional only on the archived physical four-register construction. This sharpens the fixed-family gap obstruction, not the full odd Hamilton spectrum.

Pinned archive: [physical control](https://github.com/eliottcassidy2000/math/blob/9e2699ee112e88966d540bdece7f68e2f0265f50/session204/multiport-control/RESULT.md), [exact prefix formula](https://github.com/eliottcassidy2000/math/blob/de909f7fc3a14c2e687bbafe259d6ed5d2bc317a/session204/multiport-inverse/RESULT.md), [minimum-start ancestry](https://github.com/eliottcassidy2000/math/blob/b24f5de0ea0cf7fe9bfab803b378307a946451e9/session204/minimum-start-spine/PROOF.md), [target-dependent rebuilding](https://github.com/eliottcassidy2000/math/blob/055ee26514746a29402fe76c09624eb5be64d186/session204/target-dependent-rebuilding/RESULT.md).

## Theorem 1: sharp shell extrema

For binary word b_1..b_n let K_j=15*2^j-V(prefix j) and T=7b_1+sum_{j=2}^n b_j(K_{j-2}-b_{j-1}). The physical output is B=12K_n+7+2T. Put m=floor(n/2), l=ceil(n/2).

The unique minimizer is 1^m 0^l and unique maximizer 0^m 1^l. Their exact counts are

    min B=168*2^n+12*2^l+14*2^m-7,
    max B=195*2^n-13*2^l-15*2^m+21 (n>=2).

For n=1 these are 367 and 369. The empty word is 187.

Proof: flip b_i from 0 to 1, holding every other bit fixed. For i>=2 the exact difference in B is

    -12*2^(n-i)+2(K_(i-2)-b_(i-1))
       -2b_(i+1)-2 sum_(j>=i+2) b_j 2^(j-i-2),

where a nonexistent next bit is zero. The last two terms in magnitude are <=2^(n-i); the second term lies between 7*2^i and 7.5*2^i. Thus the difference is strictly negative if 2i<=n and strictly positive if 2i>=n+1. For i=1 and n>=2 it is negative since its positive term is only 14; n=1 gives +2. All coordinate signs are independent of the other digits, proving uniqueness. Substitute the extremal words into T: at the minimum T=7*2^m-7; at the maximum, m>=1, T=15*2^(n-1)-15*2^(m-1)-2^(l-1)+1. This gives the two formulas. The exact shell-to-shell missing interval is therefore (max_n,min_(n+1)); both endpoints are attainable, and disjoint shells are already proved by the repinned source.

## Theorem 2: the entire normalized cloud

For a uniformly sampled n-bit word, B/2^n converges in distribution to the product of independent uniforms A on [14,15] and C on [12,13]. Its density is

    log(z/168)       168<z<180
    log(15/14)       180<=z<=182
    log(195/z)       182<z<195
    0                elsewhere.

The mean is 725/4=181.25, variance 4399/144. The support endpoints agree with the sharp discrete extrema.

Proof: define x=V(w)/2^n and y=V(reverse w)/2^n. For j>=2, K_(j-2)/2^(j-2)=15-x+e_j with 0<=e_j<2^(-(j-2)). Hence T/2^n=(15-x)y/2+O(n/2^n): the omitted first-bit summand and each adjacent-bit correction are separately bounded by a constant times 2^-n. Then B/2^n=(15-x)(12+y)+O(n/2^n). Truncate x and y at floor(n/2) bits; these disjoint prefix/suffix digit banks are independent, uniformly spaced binary grids. Coupling each to a continuous uniform by adding independent uniform tails gives error O(2^-floor(n/2)+n/2^n). For the product density integrate da/a from max(14,z/13) to min(15,z/12). Independence gives the moments via Var(A)=Var(C)=1/12. This is the same finite-to-continuum distinction as the S199/S201 digit/physical-section limits, but here the two ends of ONE word generate the independent factors, not two independent source parameters.

Exact checks: all 262,142 words of lengths 1..17 match extrema; already n=4 has only 15 distinct values, so the product density is not a claim of injectivity or continuous occupancy. At length 17 exactly 124,613 distinct outputs occur, range 22,029,817..25,548,565.

## Crosswalk

The prefix law uses the actual binary multiport read, the minimum-start multiplicative budget restricts ancestry (not output magnitudes), and the target-dependent finite menu permits changing contexts (not covered by the fixed-shell obstruction). Euclid's S9 independent binary-walk rotation inspired the two-end digit splitting: independence is obtained by named disjoint coordinates, not by an unmarked covariance test ([Euclid S9](https://github.com/eliottcassidy2000/each-problem/commit/782904ed7f20d827677ac6e3b6dc64c2814c3484)). Exact shell edges can price how many different physical contexts are needed; the unbounded menu and eventual F(8,137) remain open.
