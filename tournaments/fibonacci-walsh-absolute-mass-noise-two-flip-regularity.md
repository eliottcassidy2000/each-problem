# S73 synthesis transfer: Fibonacci absolute Walsh mass and a quantitative two-flip noise regularization theorem

The [S73 grand synthesis](https://github.com/eliottcassidy2000/math/commit/d5f8d899ae21d0f4ee1fbfec9eb2925e386386c9) suggested that low-degree Fourier energy explains Hamilton landscape regularity. The constant 75%/25% energy and information fraction are finite-size observations, superseded by the exact [Walsh variance and CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) and [size-bias theory](https://github.com/eliottcassidy2000/each-problem/commit/2f9f764a1e2699908f4d147c0bc50eab8179c09f). Here is a direct deterministic bridge from the signed-support theorem to a genuinely uniform landscape guarantee under arc noise.

Let P(T)=H(T)/(n!/2^(n−1)). Let P_ρ(T) be its expectation after each independent arc is retained with probability (1+ρ)/2 or reversed with probability (1−ρ)/2. Thus P_ρ multiplies Walsh-degree m by ρ^m. Put s=S1 (centered signed score). We already have
    P_2(T)=1−||s||²/[n(n−1)]
for the quadratic component of P (the subscript 2 in this displayed notation denotes degree, not noise). To see this, each named two-edge path has normalized coefficient magnitude 2/[n(n−1)], and the sum of its characters over centers is (n(n−1)−||s||²)/2.

## Exact absolute Walsh mass is a Fibonacci polynomial

The [even-path support lemma](https://github.com/eliottcassidy2000/each-problem/commit/b7b8147c6bef49c8bc8d4684f07d70aef45c8082) shows every admissible selected adjacency support has even edge-length components. All contributing Hamilton orders have the same sign on such a support. In the normalized expansion P=(1/n!)Σ_π∏(1+s_edge), summing coefficient magnitudes at degree 2k therefore counts, per permutation, precisely the subsets of its n−1 consecutive bonds whose maximal occupied runs have even length. Such binary strings have exactly k dominoes (pairs of occupied bonds) and n−1−2k unoccupied bonds; tiling each even run by consecutive dominoes is unique. Hence exactly
    L_(2k):= Σ_{|F|=2k}|P̂(F)| = binom(n−1−k,k).
Odd levels have zero mass. In particular the entire weighted L1 mass is the Fibonacci polynomial
    Σ_k L_(2k)t^k = F_n(t),   F_1(t)=F_2(t)=1, F_n=F_(n−1)+t F_(n−2).
At t=1 it is the ordinary nth Fibonacci number. This is absolute coefficient mass, not L² energy or maximum pointwise value.

For a specified arc e, label symmetry distributes this L1 mass equally over the binom(n,2) edges after accounting for the 2k incidences per support. Thus flipping e changes the degree-2k component by at most
    2*(2k/binom(n,2)) L_(2k) = 8k L_(2k)/[n(n−1)].
For a move of at most two arc flips, the bound doubles, independent of intermediate boards. This marked gradient estimate is much smaller than comparing two whole pointwise sums.

## Uniform expected-H regularization by at most two flips

**Theorem.** For n>=3 and 0<ρ<=1/(sqrt(3)n), every tournament not having balanced scores (regular for odd n, nearly regular for even n) has a strictly improving move for P_ρ using at most two arc flips. In particular every global maximizer of the noise-smoothed Hamilton count has balanced scores. The exact finite sufficient radius is the inequality
    2 Σ_{k>=2} k binom(n−1−k,k) ρ^(2k−2) < 1.
When high degrees exist, its positive boundary is asymptotic to 1/(sqrt(2)n) (the first k=2 term is asymptotically 2n²ρ² and the rest is o(1) on that scale). This is a noise theorem, not an unsmoothed Hamilton maximizer statement.

Proof. If the board is not balanced, choose u,v of maximum/minimum outdegree, whose difference is at least two. If u→v, reverse it. If v→u, there exists w with u→w→v: indeed the difference of the two mediator counts is d_u−d_v+1>0, as in the exact [majority score formula](https://github.com/eliottcassidy2000/each-problem/commit/230ba678262f30ee247f1f6f46f19544805c5cd1). Reverse both arcs along this path. Either way one outdegree transfers from u to v and other scores are unchanged, reducing the sum of squared centered scores by 8(d_u−d_v−1)>=8. Thus the quadratic part of P_ρ increases by at least 8ρ²/[n(n−1)]. The absolute harm from higher components across at most two flips is bounded by
    16/[n(n−1)] Σ_{k>=2} k binom(n−1−k,k) ρ^(2k),
so the displayed radius inequality suffices. With t=ρ² and binom(n−1−k,k)<=n^k/k!, the latter sum is <=nt(e^(nt)−1)<=n²t² e^(nt). At t<=1/(3n²), 2n²t e^(nt)<1, proving the elementary uniform radius.

Consequently there is an explicit improvement scheme with at most two flips per strict score-square drop, taking at most O(n³) total flips until balanced. The two-step move may suffer an intermediate loss of order ρ⁴; it is not a strictly monotone one-flip path. Thus the structural claim is deliberately formulated on the two-flip landscape. The genuine seven-site H barriers in the earlier census concern the unsmoothed ρ=1 endpoint and are not contradicted.

This also answers why a small L² tail by itself cannot certify a pointwise landscape: the relevant bound is the marked gradient of the absolute coefficient mass. The Fibonacci identity and score transfer provide that missing deterministic control.
