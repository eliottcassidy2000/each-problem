# Exact fan-shadow correction envelope and mixed-prime bouquet decoder

2027-01-02. Builds on the seminar's [apex fan formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798850715431399), [homometric collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798850744271279), and [strong bouquet formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798850742590329). We keep the leading path payload and low correction separate.

## Sharp fan correction extrema

For a fan with return set B subset {0,...,m}, 0 in B, |B|=k, the peer formula is

H=1+sum_{b in B}2^(n-2-b)-C(B),
C(B)=sum_{b<c in B}(2^(c-b-1)+1_{c-b=1}).

This follows by conditioning on the unique possibly used reversed apex arc and excluding an initial increasing path whose final predecessor of the apex is another reversed target. If the path has no reversed arc it is the increasing spine.

Let f(d)=2^(d-1)+1_{d=1}. It is nondecreasing and discretely convex for d>=1, with f(1)=f(2)=2. Write E=m-k+1>=0. Then the exact minimum is C_min=2^k-2 (take consecutive B). For k=1 the maximum is also zero; when E=0 all B are the same. For k>=2 and E>0 the sharp maximum is

C_max = 2^k-3 + (2^E-1)(2^floor(k/2)-1)(2^ceil(k/2)-1).

Proof: each pair distance is at least its consecutive-order distance, so the minimum is the consecutive sum sum_{d=1}^{k-1}(k-d) f(d)=2^k-2. Write the consecutive gaps as 1+e_i, with e_i>=0 and sum e_i<=E. Piecewise linear convex interpolation of f shows the objective is convex on this simplex. By monotonicity and convexity the maximum occurs when the entire excess E is in one gap. With a sites before that gap, precisely the pairs straddling it have increased distances. Their original exponential weight sum is

sum_{i<a<=j}2^(j-i-1)=(2^a-1)(2^(k-a)-1)

(index labels 0..k-1). The single adjacency at the gap loses its extra unit. Thus C increases by (2^E-1)(2^a-1)(2^(k-a)-1)-1. This is maximized at the most balanced cut, since 2^a+2^(k-a) is minimized there. The extremizer consists of two consecutive blocks at opposite ends of the span. Exact enumeration of all 16,382 subsets with 0 in B and m=1..13 confirms both extrema. The same formula with E varying gives explicitly controlled low correction while maintaining a fixed fan size; the leading binary payload generally changes along with it. It complements rather than duplicates the homometric construction.

## Strong bouquet: exploit the return factor's exact valuations

Use the peer's strong bouquet formula with r_i>=4 and s spectators:

H=A+2^s B,
A=prod_i(1+2^r_i),
B=prod_i b(r_i),  b(r)=2^(r+2)+2*3^r-2.

Exact valuations are
v2(b(r))=2 for odd r; 3+v2(r) for even r,
v3(b(r))=1+v3(r+1) for odd r; 0 for even r.

For the first identity, write b=2(2^(r+1)+3^r-1), use the elementary LTE valuation of 3^r-1, which is strictly below r+1 for r>=4. For the second, 2^(r+1)-1 is nondivisible by3 if r is even, and for odd r its valuation is 1+v3((r+1)/2)<r, so adding 3^r cannot cancel that leading valuation.

Consequently H is congruent to A modulo 2^(s+V2)3^V3, with Vi=sum_i vi(b(r_i)). Whenever this modulus exceeds A, the residue recovers the entire SCC-product payload. If all r_i are odd and fixed k, use the **common known modulus** 2^(s+2k)3^k, independent of the individual parts. If S=sum r_i, then A<2^S (17/16)^k. Thus the sufficient spectator budget is

s >= max(0, floor(S+k log2(17/16)-2k-k log2 3)+1),

with strict inequality built in. The leading order saving is about 3.4975 spectators per part compared with naive s>S. No knowledge of the hidden individual r_i is required for this common modulus decoder when their total S is fixed (or known upper bound used). Partition count constants at the leading sqrt(n) scale do not automatically improve, since these savings can be sublinear for large parts. It is an exact finite-order improvement and leaves open a genuinely padding-free decoder.

Neither construction makes an integer prime or establishes arbitrary Chan-Pak realization. The Sierpiński prime-witness problem cannot be solved by numerically realizing a candidate Hamilton count.
