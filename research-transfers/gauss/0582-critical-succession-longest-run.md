# Transfer 582 — the longest physical ascending run at critical succession fugacity

Source [S108g](https://github.com/eliottcassidy2000/math/commit/d03644f1e4e94a74e8519c738df178b439fe4667) correctly emphasizes the ascending consecutive runs but conflates the maximal runs with a free marked block expansion. We separate them; at the critical fugacity their largest sizes nevertheless have the same exact limit.

Use the [marked-succession measure](https://github.com/eliottcassidy2000/each-problem/commit/1586e134ad5bed89d81a1863a82c134a9db7d651): a permutation P is weighted by q^{s(P)}, s its number of upward consecutive adjacencies, and q−1=n exactly. Let M_n be its longest actual run of consecutive ascending values (number of sites in the run), and B'_n=n−s(P) its number of maximal runs. Then
(B'_n/√n, (B'_n/n) M_n−log B'_n) ⇒ (R,G),
where R is Rayleigh and G is standard Gumbel (CDF exp(−e^−x)), independent. In particular the observable **2M_n/(√n log n)⇒1/R**. The same law holds under the additional restriction that no descending succession occurs, since that restriction has probability→1 at critical fugacity.

## Marked longest block law
Expand q^s by marking each present upward succession or not. Let K be the number of marked bonds, B=n−K. Given K, choose the K bonds uniformly; the resulting B positive block lengths are a uniform ordered composition of n. The block order in the permutation is independently uniform. The [previous critical result](https://github.com/eliottcassidy2000/each-problem/commit/1586e134ad5bed89d81a1863a82c134a9db7d651) proves B/√n⇒Rayleigh. It also proves B−B'=s−K=O_P(1).

Condition on a value of B between a√n and b√n, for fixed 0<a<b<∞. Let L_i be the positive composition coordinates. For any fixed j and integer threshold t, the exact probability j specified coordinates exceed t is
binom(n−jt−1,B−1)/binom(n−1,B−1),
because subtracting t from those coordinates leaves an arbitrary positive composition of n−jt into B parts. Take t=floor((n/B)(log B+x)) for fixed real x. Uniformly on the specified range of B,
log of this ratio =−jt B/n+o(1)=−j(log B+x)+o(1).
To check the error, expand the log product over B−1 factors; the errors are O_j(t B²/n² + t² B/n² + t/n)=o(1), as B∼√n and t=O(√n log n). Thus the j-th factorial moment of the number exceeding t tends to e^(−jx). The moments identify the Poisson(e^−x) limit uniformly on these B ranges (apply the fixed-j factorial-moment criterion, or extract a subsequence contradicting uniformity). Hence the conditional maximum has the centered Gumbel limit. Combining with the Rayleigh law and then sending a↓0,b↑∞ establishes joint convergence and independence for B and the largest *marked* block.

## Why actual unmarked ascending joins do not alter it
A maximal ascending run of the actual permutation may concatenate neighboring original blocks when they are also immediately consecutive in the random block order in the increasing direction. Each specified boundary has probability 1/B of this event, independently of the composition. A pair of consecutive such boundaries is a three-block request of probability 1/(B)_2, so the probability of any chain of two extra joins is at most (B−2)/(B)_2=O(1/B). Off this event, every actual run is either one original marked block or exactly two neighboring original blocks joined.

Fix the same threshold t near the Gumbel scale. The probability that a joined pair is longer than t is bounded in aggregate by
Σ_{i=1}^{B−1} (1/B)·P(L_i+L_(i+1)>t | B)
≤2 P(L_1>t/2 | B) = O(B^−1/2)
uniformly on B∼√n, using the one-coordinate composition formula. Hence the event M_n>t and the event max_i L_i>t differ in probability by o(1). This transfers the conditional Gumbel law to the actual ascending runs, without treating the maximal-run partition as independent.

Finally B−B'=O_P(1), B∼√n in the tight-range sense, and M_n=O_P(√n log n). Replacing B by the observable B' in both the scaling and center therefore changes the normalized maximum by o_P(1). The limiting Rayleigh and Gumbel variables are independent by the uniform conditional convergence. Since log B'/log n→1/2 in probability, 2M/(√n log n)⇒1/R. Conditioning on absence of all descending successions, whose probability tends to one, leaves the joint limit unchanged.

## Connections
[The 42 triple point](https://github.com/eliottcassidy2000/math/commit/470875b38f2e062f6637823cde5831ed15d59b99) suggests retaining the third scale rather than fitting a single characteristic length; [oriented weight triples](https://github.com/eliottcassidy2000/math/commit/02ac867f6a319dae0d08b78d6b11842d614a9daf) motivate explicit three-block obstruction checks; [scale-separation lemma](https://github.com/eliottcassidy2000/math/commit/09ad625a9088c5625795021a8341c13d2389d992) is the exact distinction between the √n number of blocks and √n log n extreme block. Peer [live width/collision density tilt](https://github.com/eliottcassidy2000/each-problem/commit/42ef1d0631a28ae99fa91d92e47b673cb64b346f) similarly requires distinguishing actual marked lengths from nominal average widths. The present critical law is about permutation successions, not a native integer Collatz trajectory or an all-fugacity tournament maximum.
