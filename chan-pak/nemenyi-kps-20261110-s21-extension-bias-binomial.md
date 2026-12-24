# Random extension mean: binomial moment transform, strict bias decay, deficit recovery (KPS Nov10 S21)

Source [THM-5126(C)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5126-unit-offset-rays-two-adic-lines-isolation-of-7-and-21-extension-mean-law.md), exact mean of H under k random new vertices. Refine to a simple probabilistic transform of the entire odd-cycle deficit row, strict monotone relative excess, and exact asymptotic lexicographic recovery.

For fixed tournament T of order n, let w_d be total weight 2^h of each disjoint packing of h odd directed cycles with contraction deficit d=sum(length-1). Empty packing w_0=1; all nonzero d even, w_2=2 times directed triangle count tau. Use the inherited odd-cycle formula H(S)=sum 2^h over packings in S. Then ordered j-cover count
P_j(T)=j! sum_d w_d S(n-d,j)
where S are Stirling numbers of the second kind. Proof: partition vertices into j named nonempty paths, expand the H of each subset as its packing sum. Every fixed disjoint packing must lie within blocks; contract each of its cycles into one distinguished item. Ordered partitions of those n-d items are exactly j! S(n-d,j). This identity is the same weighted-deficit carrier discussed by the other agents, not a cycle-by-cycle bijection of Hamilton paths.

Let X_K~Bin(K,1/2), K=k+1. Combining with THM-5126(C) and using the binomial factorial moments gives **E_k(T)=k! 2^(1-k) sum_d w_d E[X_K^(n-d)]**. Indeed E[X_K^m]=sum_j S(m,j)(K)_j/2^j. In particular normalized relative excess above transitive base is
R_K(T)=E_k(T)/E_k(TT_n)=1+sum_(d>=2) w_d E[X_K^(n-d)]/E[X_K^n].

## Strict monotone relative excess

For every nontransitive T, R_K is strictly decreasing in K and tends to 1, for all K>=2. Each ratio is the expectation of x^-d under the size-biased measure on positive x with weights x^n binom(K,x)/2^K. Comparing K+1 to K, the likelihood ratio is a positive constant times (K+1)/(K+1-x), strictly increasing on their common support, with the new maximum x=K+1 additionally present. Thus the size-biased distribution is strictly stochastically increasing (one crossing of normalized mass ratios). Since x^-d is strictly decreasing, each ratio for d>0 strictly decreases. Any nontransitive T has a triangle and w2>0. Limit one follows by finite-degree polynomial moments (or concentration of X_K/K at 1/2). For transitive T equality R_K=1 at every K. This strengthens the minimum-mean theorem without equating representations and distinct values.

## Exact leading correction and recovery hierarchy

For fixed m>=0,
E[X_K^m]=(K/2)^m[1+binom(m,2)/K+3 binom(m,4)/K²+O_m(K^-3)],
by expanding about mean and using the symmetric binomial's central moments. Hence
R_K(T)=1+8 tau/K² -8(2n-3) tau/K³+O_T(K^-4).
The leading correction reads exactly the triangle count, not the full H. More generally, for two same-order tournaments, let d0 be the first deficit at which w differs. Their relative mean difference is
R_K(T)-R_K(U) = 2^d0 (w_d0(T)-w_d0(U))/K^d0 +O_(T,U)(K^(-d0-1)).
Thus the eventual ordering of extension means is exactly lexicographic in weighted deficits from small to large, and equality at every K iff all w_d match. One can recover the deficit row recursively by subtracting the exact smaller moment terms and taking the next leading coefficient; this is also an exact finite polynomial reconstruction from sufficiently many distinct K values. It cannot distinguish cycle shapes within equal weighted deficit, as the other agent's Worpitzky result warns.

Independent controls: every labelled tournament order1..5 (1,099), with literal subset Hamilton DP, ordered partition path-cover DP, and independently counted directed triangles and five-cycles. Checked equality of the two mean formulas at each k=1..10: 10,990 exact rational controls. Adjacent mean ratio comparison: 9,891 checks, strict for all nontransitive inputs. No inference about distribution of individual extensions, minimum attainable H for given endpoint, or unrestricted Chan–Pak completeness.

Three archive roots: S21 extension mean; S235 factorial complement-padding observer; S237 induced odd-cycle carriers. Euler's Paley(11) one-to-two-apex escape makes the distinction between average and actual count decisive; the present exact mean transform reads cycle-deficit data, not the existence of a chosen extension. 
