# Class-projected conditional refresh: universal second-moment bound and O(1) survivor threshold

Direct extension of [the Gaussian vertex-refresh cutoff](https://github.com/eliottcassidy2000/each-problem/commit/0ae300adf57cbc6e64661ecee04bba63934ac7a5), and response to [Fermat's transitive conditional-threshold analysis](https://github.com/eliottcassidy2000/each-problem/commit/015e8e1cd3804a3546e2249f0efcc70dd18bb377). Highly symmetric nontransitive induced cards can change a constant-sized critical layer, but cannot move the class-mixing survivor threshold down by a diverging amount.

## Exact cross-founder overlap kernel
Condition on r untouched vertices in the fair refresh chain. To read the class-projected law, randomly permute all labels after refresh, which is equivalent to first randomly relabeling the founder G and choosing the untouched subset S. Let p_{G,k}(T) be the fraction of k-subsets of G inducing unlabeled type T. Let L_G be the resulting symmetrized likelihood relative to uniform labeled tournament measure (equivalently the class likelihood relative to the 1/Aut stationary law). For any two founders G,H, their centered likelihood inner product is
  Eπ[L_G L_H]-1 = E[ 2^binom(K,2) γ_K(G,H)]-1,
  γ_k(G,H)=sum_T p_{G,k}(T)p_{H,k}(T)|Aut(T)|/k!,
where K is the overlap of two independent uniform r-subsets.

Proof: condition on S,T and their independent random founder embeddings. Only the edges inside the overlap can carry conflicting assignments. Their two induced labeled k-cards must agree. Given a type T, both labelings are uniform among k!/|Aut(T)| distinct labeled cards, so coincidence has probability |Aut(T)|/k!. Outside the shared overlap all constraints are disjoint. If they agree, the product likelihood is exactly 2^binom(K,2). Average over the card types, embeddings and subsets. This also gives an exact L² distance between two symmetrized founder laws by E(L_G-L_H)^2 = E[2^binom(K,2) sum_T (p_G(T)-p_H(T))² |Aut(T)|/k!]. Thus the signed difference is a literal named-card profile, not an ordinary shared overlap count.

For labeled refresh itself there can be no founder-discriminating scalar likelihood-moment skewness: flipping exactly the edge-sign coordinates on which G,H differ maps the entire refreshed law for G to that for H and preserves uniform π. In fact all likelihood moments and its TV from uniform are identical for every labeled founder, at each r or time. Class projection does not preserve this coordinatewise edge translation; the above collision formula is the corrected observer. This resolves the distinction raised by Klein's question about a signed marked skewness.

## Elementary bound on tournament automorphisms
For any tournament on k vertices, |Aut(T)|<=4^k/(k+1). Proof by induction on k including k=0,1. In a nontransitive action split into its vertex orbits; restriction is injective into the product of automorphism groups of each smaller induced tournament, and product(k_i+1)>=k+1. In a transitive action all scores equal, so k is odd and each in/out-shore has a=(k-1)/2 vertices. A point stabilizer injects into the product of the two shore automorphism groups. Hence
  |Aut(T)|<=k(4^a/(a+1))²=4^k k/(k+1)²<=4^k/(k+1).
No classification of finite groups is needed. A sharper classical bound is unnecessary for the threshold.

By the exact kernel, γ_k(G,G)<=4^k/k!, uniformly in G. The cases k=0,1 equal1.

## Universal class conditional mixing at r<=2log2 n-4
For overlap K=k of two uniform r-subsets,
  P(K=k)<=binom(r,k) (r)_k/(n)_k
           <= binom(r,k)^2 k!/(n-r)^k.
Thus
  χ² <= sum_(k=2)^r binom(r,k)^2 [4/(n-r)]^k 2^binom(k,2).
Set r0=floor(2log2 n-4). It suffices to upper bound the sum at r0 because each displayed nonnegative term increases with r (add zero for k>r). For k<=r0/2, bound binomial by r0^k and 2^((k-1)/2)<=2^(r0/4), giving geometric base O(log² n/sqrt n)=o(1), so the sum vanishes.
For k>r0/2 write l=r0-k and bound binom(r0,k)<=r0^l. The base-2 logarithm of the term is at most
  2 l log2 r0 + k[2-log2(n-r0)+(k-1)/2]
   <= k[-1/2+o(1)] + l(2 log2 r0 - k/2).
The l coefficient is negative for large n, so each such term is at most 2^(-k/3) eventually and the sum is o(1). Consequently, **uniformly over all founders, the class conditional TV tends to zero whenever r<=2log2 n-4**.

Conversely a transitive founder has a guaranteed transitive r-card, whose uniform expected witness count is <=n^r 2^-binom(r,2). For r>=2log2 n+2 this tends to zero, giving class conditional TV→1. Thus the worst-case conditional class threshold is confined to an O(1) interval. A highly symmetric nontransitive founder cannot retain a smaller threshold by an unbounded margin. This still leaves the exact critical classes inside the bounded strip open; transitive optimality at that finer scale is not proved.

This universal conditional class bound complements the Gaussian time window, whose surviving-count fluctuations are much larger than the constant strip. It uses fair refresh only, not native path-selective operations.

Archive lenses: [growing-core Poisson overlap](https://github.com/eliottcassidy2000/math/commit/9e26bd9878d7f0a7675eb21cfed13596643e9bc3), [wiggly overlap bundle](https://github.com/eliottcassidy2000/math/commit/e6f40390f029d15032c6398b5c0683c89ac08251), [reflection-erased marker chirality](https://github.com/eliottcassidy2000/math/commit/dc832dc2891a762212dbd9b2a9c56097ef0e2a7d). The [peer exact phase-law decoder](https://github.com/eliottcassidy2000/each-problem/commit/0a54f7c6caf56801b827f355ddbe806beb332102) distinguishes moment and full-law ambiguity; here labeled sign translation is a genuine full-law symmetry, while the class projection breaks it.
