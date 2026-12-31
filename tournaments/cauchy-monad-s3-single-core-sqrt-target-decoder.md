# Monad-compute S3: square-root complete target decoder for single-core signatures

Actual source [S3 gap-structure census](https://github.com/eliottcassidy2000/math/commit/c692d1b6397cc2f3fd8c48c7e3f858d30a4defa7). Its finite census through 2^20 is valuable, but finite window densities near one half do not establish a limiting density of exactly one half. The preceding [S2 endpoint-product proof](https://github.com/eliottcassidy2000/each-problem/commit/fe93658f64b0793db6c5326a6f01a938078cd7c1) gives rigorous lower gap density 1-log 2. Here we give a different structural result: an exact sublinear-in-value target decision algorithm.

For a word W let U(W) be its binary value (first bit most significant), and V(W)=U(reverse(complement(W))). For arbitrary finite nonempty words A,B, the exact weighted inversion count satisfies the **rank-one seam plus parity correction**

    r(AB)=r(A)+r(B)+ceil(U(A)V(B)/2).

Proof: each crossing pair contributes 2^(j-i-2) except the immediately adjacent inversion, which has an extra half. Summing the geometric term factors as U(A)V(B)/2. The adjacency correction occurs precisely when both binary integers are odd. This is an exact low-rank table, not an asymptotic product.

## Monotone balanced rectangle

For canonical full length L=a+b, choose halves of lengths a=floor(L/2), b=ceil(L/2). The first half starts in 1, and the second ends in 0, so U(A) in [2^(a-1),2^a) and V(B) in [2^(b-1),2^b). For fixed B, r(AB) is nondecreasing as U(A) increases by one, whenever b>=a. For a>=2 it is strictly increasing except in the square a=b and the single plateau

    U=2^a-2 -> 2^a-1, V=2^(a-1),

where the two values tie. If a=1 there is only one U.

To prove this, when U is even, A=P0 and its successor is P1. The seam gives r(P1)-r(P0)=-ceil(U(P)/2), since r(0)=r(1)=0, V(0)=1 and V(1)=0. This loss is at most 2^(a-2) and equality requires P all ones. But the crossing seam with B increases by ceil(V(B)/2), at least 2^(a-2) for b>=a. Equality requires the stated exceptional corner. When U is odd and not the last value, its binary successor replaces a suffix 0 1^t by 1 0^t with t>=1. The former has r=0,V=1, the latter has r=2^(t-1)>0,V=2^(t+1)-2>1. By the concatenation seam the within-A count increases strictly, and the crossing contribution cannot decrease. This establishes the whole row monotonicity. In the square a=b, reverse-complement symmetry gives the same column monotonicity in V, with the transposed plateau.

## Complete target decision

Given R>=1, the original length bound is L<=3+floor(log2 R) (the sharper exact min from S2 can also discard lengths). At each L enumerate the possible longer B halves (at most 2^(b-1)), and binary-search the shorter A half for the target using the monotonicity. For square balanced cuts one can instead staircase-search the monotone table with O(2^(L/2)) queries. Each query is O(L) elementary bit/word operations using the archived recurrence or the seam. Precomputation of the two half-score banks is also O(2^(L/2)L) operations. Summing over all lengths gives O(sqrt(R) polylog(R)) bit work, rather than the source's O(R polylog(R)) canonical string scan. It decides un/achievability for ALL lengths and returns an actual canonical witness. No assumption about the limiting density of the gap sequence is needed.

This is a target-membership algorithm; it is not a claim to output the complete set of values in [1,R] sublinearly (that output itself can have linear size), nor a global Hamilton-count decision procedure.

## Exact checks and plateau

For a=2..7 and b=a,a+1, exhaust every U,V in the stated half ranges, compare the direct whole-word recurrence with the seam, and check monotonicity plus the exceptional plateau. All 16380 exact cases passed. The plateau gives a simple non-reversal-complement collision, e.g. 1010 and 1110 both have r=4. It survives every square balanced length; it is not by itself a positive-density collision law.

Archive lenses: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [rank-complete marked recovery](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c). The exact binary parity seam—not just an endpoint asymptotic—enables the monotone inverse search.
