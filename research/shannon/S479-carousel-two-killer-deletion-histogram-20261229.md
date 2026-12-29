# S479: sharp two-killer profile on all strong induced carousel cards

Source: [S51m, HYP-385b](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8). Its small H1-positive examples have at least n−2 positive one-deletion cards. Here is the exact all-card analogue for the transitive-triangle (TT) complex, not GLMY.

Let n=2m+1, R_n the cyclic interval tournament. By [S478](https://github.com/eliottcassidy2000/each-problem/commit/165fd599d9a68ac0db4d008f339e839783ad02e5), an induced card of size k with circular gap list g_i is strong iff all g_i≤m. It then has TT H1=Z and primitive inclusion into the original circle.

Deleting a vertex merges its two incident gaps. Thus a killer of H1 is exactly a cyclic adjacent pair of gaps with sum≥m+1. Any two killing pairs must share a gap: otherwise their four distinct gaps have sum≥2m+2>n. For k≥4 the adjacent-pair cycle has no triangle, so at most two killers, and if two they correspond to adjacent vertices. For k=3 all three kill. Every other one-deletion map is a primitive isomorphism, by composition with the parent circle.

## Exact histogram at every retained size k≥4
Write B=n binom(m+1,k−1), zero if the lower argument exceeds the upper. The number of strong cards having respectively 2, 1, 0 killing vertices is
 N2=B, N1=(k−4)B, N0=binom(n,k)−n binom(m,k−1)−(k−3)B.

Proof of total marked killers: prescribe the starting site of the two merged gaps (n choices). Their sum L>m, L≤2m. Put r=n−L. There are n−L=r ordered splits into positive gaps at most m; the remaining k−2 positive gaps sum to r≤m. This gives n Σ_{r=k−2}^m r binom(r−1,k−3)=n(k−2)binom(m+1,k−1). Each killer is counted once.

For two killers prescribe the start of the three consecutive gaps a,b,c sharing b. Let b=m−x, x≥0, a,c≥x+1. Write a=x+1+A,c=x+1+C; the other k−3 gaps are 1+u_i. The nonnegative extras sum to m−x−k+2, so x ranges 0…m−k+2. All gap upper bounds follow automatically for k≥4. Stars-and-bars gives binom(m−x,k−2), summing to binom(m+1,k−1). Each two-killer card has a unique shared gap and one starting site; multiply by n. Subtract twice this from the total marks for N1, then subtract N1+N2 from the S478 strong card count for N0.

Exact replay: enumerated all strong subsets at n=5,7,9,11,13,15,17 (167,069), comparing physical deletion to merged-gap criterion; 166,530 size≥4 cards also checked against the three histogram formulas. Hence every large strong carousel card has at least k−2 positive deletion maps, and the killer counts can be nonzero through k=m+2; for k>m+2 every deletion survives. This sharpens the small archived profile across an unbounded structured family without extending it to arbitrary tournaments.

Archive lenses: [HYP-385b](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8), [relative inclusion vs Betti](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The [exterior fusion angle law](https://github.com/eliottcassidy2000/each-problem/commit/8a86b25e165eb78a43220c406cfa1faee0361a33) is a complementary metric statement; the present result instead counts exactly which named cards retain the primitive class. Neither implies the other.
