# Single-core signature gaps: uniform positive density obstruction by endpoint-product law

Source [monad-compute S2](https://github.com/eliottcassidy2000/math/commit/963883784945a24595973244a5eb1e9d7c528909) proves finite completeness and observes a dense gap set for r(s). We turn that observation into an all-scale rigorous lower density bound.

For a binary canonical word s of length L starting with 1 and ending with 0,

    r(s) = sum_{i<j, s_i=1,s_j=0} f(j-i-1),
    f(0)=1, f(t)=2^(t-1) for t>=1.

As in the source, initial zeros and final ones contribute nothing. For L>=3, r>=2^(L-3). Let A(R) be the number of distinct achievable positive integers r<=R. Then

    limsup_{R->infinity} A(R)/R <= log 2.

In particular the gaps have lower asymptotic density at least 1-log 2 = 0.30685... among positive integers, and among odd H=1+2r in this single-core construction. This is not an assertion of the exact density, and not a global Hamilton gap result.

## Proof

Number positions 0,...,L-1. Keep the two named binary endpoints

    u_L=sum_i s_i 2^(-i), v_L=sum_j (1-s_j) 2^(j-(L-1)).

They both belong to [1,2). For uniformly random canonical words the pair converges in distribution to independent uniform [1,2] variables U,V: any fixed number of leading and trailing interior bits are disjoint, independently uniform, and the omitted tails in the binary sums are uniformly geometrically small. More quantitatively one may use floor((L-2)/2) bits at each end, with only one possibly shared position omitted.

The exact product estimate is

    r(s)/2^(L-3) = u_L v_L + O(L 2^-L),

uniformly. Indeed replace all f(j-i-1) by 2^(j-i-2) for i<j, making an additional +1/2 for adjacent inversions. Compare with the unrestricted double sum (1/4)sum_{i,j}s_i(1-s_j)2^(j-i)=2^(L-3)u_Lv_L. The discarded i>=j terms have total O(L) by the geometric series for each row. Each adjacent correction also costs at most 1/2, so the absolute discrepancy is O(L). Hence the distribution of scaled r converges uniformly in its cumulative distribution function to that of UV: the limit is continuous, so weak convergence gives uniform convergence of distribution functions.

For 1<=t<=4 the product CDF is explicitly

    F(t)= t log t - t + 1             if 1<=t<=2,
    F(t)= t - 3 + t log(4/t)          if 2<=t<=4.

This follows by integrating the permitted interval for V over U in [1,2].

Write R=alpha 2^k with 1<=alpha<2. Its candidate word length is at most k+3 by the original endpoint bound. All lengths 2..k+1 have at most 2^k-1 canonical words in total (we may overcount every one). Length k+2 contributes at most 2^k[F(2alpha)+o(1)] words, and length k+3 at most 2^(k+1)[F(alpha)+o(1)] words. The error is uniform in alpha by the preceding convergence. Reverse-complement is an involution preserving r; every orbit has two words except its fixed words, of which there are at most O(2^(L/2)) at length L (and zero at odd L). Summing these exceptions through k+3 gives O(sqrt(R)), so the number of distinct r cannot exceed half of the count of the above canonical words plus o(R). Divide by R:

    A(R)/R <= [1+F(2alpha)+2F(alpha)]/(2alpha)+o(1)
           = log 2 + o(1).

The last identity is exact: substituting the two CDF pieces cancels every nonlogarithmic term and the log alpha terms. This is uniform across the full dyadic annulus, not only along dyadic cutoffs.

## Exact shortest- and longest-range refinement

There is also a sharp length-specific minimum. For L>=3 the endpoint pair contributes 2^(L-3). Each interior bit at index j contributes either f(j-1) to the first endpoint or f(L-j-2) to the last endpoint. Choose at each position the cheaper alternative; since the former increases and latter decreases, choose zeros then ones, so no further interior inversion is created. Thus

    r_min(L)=2^(L-3)+sum_{j=1}^{L-2} min(f(j-1),f(L-j-2)).

This is attained by the word 1, an initial block of zeros, a final block of ones, 0 (ties handled in nondecreasing interior order). For L>=4 it simplifies to 2^(L-3)+2^(L/2-1) for even L, and 2^(L-3)+3·2^((L-5)/2) for odd L>=5; L=2,3 minima are 1,2. The maximum at length L is achieved by a single descent 1^a0^b with a,b balanced: swapping an adjacent 01 to 10 never decreases r, since all affected separations increase. Its exact count is 2^(L-1)-2^(a-1)-2^(b-1)+1. This supplies an exact finite cutoff improvement in addition to the asymptotic density bound.

Three archive lenses: [separate return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The observed endpoint binary fractions become asymptotically independent, while reverse-complement exactly cuts the candidate count. Unlike the finite source observation, the lower gap density is a theorem at arbitrary scale. The global H=21 question remains separate.
