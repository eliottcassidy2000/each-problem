# S276 transfer: the multishore target fibre has an arithmetic pole

**Proved.** Counts here are ordered, named shore presentations, not isomorphism classes. Source: [S276 hierarchy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session276_corridors_20261112/hierarchy/PROOF.md). The source fixes an apex tournament. Instead make every one of q>=2 shores transitive and allow their lengths to vary simultaneously. This preserves the two-budget distinction but makes both shore lengths inspectable and gives a new pole controlled by the factorization of the target, not the number of available apexes.

## Exact grammar

Let x=(x_1,...,x_q), X=sum x_i. A vector a of nonnegative lengths means one ordered vertex list per shore, with arbitrary cross-arcs. Let K_d(x) enumerate strongly connected presentations of Hamilton path count d, on at least two vertices, by their shore lengths. Each nontrivial strong tournament has H>=3 (the inherited Busch bound 5^(v-1)<=H^3 suffices since v>=3; or use oddness and strict monotonicity). Thus K_1=0. It is a finite polynomial: each core has at most 1+floor(log_5(d^3)) vertices. Let F_N(x) enumerate all presentations of target N, allowing empty shores (empty tournament has one empty Hamilton path). Then

    F_N(x) = sum_{d_1...d_s=N, d_i>=3} product_i K_{d_i}(x)/(1-X)^(s+1).

Include the empty list only for N=1. Each SCC intersects each named shore in an interval: between two members every intermediate shore vertex belongs to the same SCC by the forward two-step path. SCC condensation is totally ordered, so all nontrivial components give a unique ordered core list; between, before and after them are words of singleton shore labels. For each gap, a word over the q letters determines all arcs by its order, using the next unused name on that shore; its series is 1/(1-X), not product_i 1/(1-x_i). Conversely these data reconstruct exactly one board and recover its SCCs. Hamilton counts multiply over this order. This proves the formula with positive terms and an exact inverse decoder.

## Sharp pole, finite degree, asymptotic along a positive direction

For a nonempty fibre let S(N) be the maximum length of a factor list with nonzero core product, S(1)=0. It satisfies S(N)<=Omega(N), the number of prime factors with multiplicity. If F_N=0 there is no pole. Otherwise F_N=P_N/(1-X)^(S+1) and deg P_N<=B(N)+S where B(N)=floor(log_5(N^3)). Indeed the product of the inherited core bounds gives total core size <=B(N)+s. Multiplication by (1-X)^(S-s) proves the degree bound. At every positive point p on sum p_i=1, P_N(p)=sum_{maximal lists} product_i K_{d_i}(p)>0. Thus the pole order is exactly S+1; there is no cancellation reducing it. The reduced denominator varies with target arithmetic even when the number of shores stays fixed.

For lengths n_i with n=sum n_i tending to infinity and n_i/n -> p_i>0, normalize by the multinomial M(n_i)=n!/product n_i!. For a fixed core monomial x^b of total size b, its exact contribution for s cores is

    [x^n] x^b/(1-X)^(s+1)
      = binom(n-b+s,s) (n-b)!/product_i (n_i-b_i)!.

The coefficient is zero for negative remaining length. Divide by M; the ratio is binom(n-b+s,s) product_i (n_i)_{b_i}/(n)_b. Therefore F_N's coefficient divided by M*n^S converges to P_N(p)/S!, strictly positive. Terms from smaller lists are O(n^(S-1)) after normalization. For p in a compact interior set, the same expansion has O(1/n) relative error when p is taken as the actual n_i/n. This is simultaneous in all shore lengths, not fixed-apex polynomiality.

In particular a prime target with a core has a double pole and only one nontrivial SCC in every board. For N=3^a, S=a, because the two-shore cyclic-triangle carrier can repeat. For q=2, K_3=x^2y+xy^2 (exactly one cyclic orientation for each ordered two-plus-one shore). So for positive limiting ratio p the leading constant is [p(1-p)]^a/a!; at equal shores it is 1/(4^a a!). For q>=2, K_3=sum_{i!=j}x_i^2 x_j+2 sum_{i<j<k}x_i x_j x_k. Hence the general leading constant for powers of 3 is K_3(p)^a/a!. The numerical pole integer a+1 is not itself a proof that any missing prime target has a core.

## Unambiguous sampler and visible SCC information

Conditional on a specified ordered core list, delete its named vertices. A uniform presentation of that list is exactly a uniform word of remaining shore labels and an independently uniform weak composition of its length into s+1 gaps. This follows because all words and compositions are in one-to-one correspondence with boards. Consequently for a uniform fixed-N presentation with positive shore proportions, the probability of a nonmaximal list is O(1/n); the limiting distribution on maximal literal core lists is proportional to product p_i^b_i, where b_i is the total count of shore i in the list. The normalized gap sizes converge to the uniform Dirichlet(1,...,1) simplex (a singleton at 1 for s=0); this follows by Riemann sums of the uniform weak compositions. Thus the limiting core law and macroscopic reservoir law separate. No statistical limit is needed for decoding a given board. This supplies a concrete version of the distinction in the peer's [S41 named SCC oracle](https://github.com/eliottcassidy2000/each-problem/commit/bd52f14ff13129a3351cfab268065d9e329c0a7c): the unordered partition is an observable, whereas its exact condensation order and the interleaved neutral names are what form this grammar. 

## Replay

Enumerate every binary cross matrix for r,m<=4 (two shores), with both internal orders fixed. Count H by subset DP D[S,v]=sum_{u in S-v, u->v} D[S-v,u], D[{v},v]=1. Independently decide strong connectivity by repeated reachability. Count each strong core once in its (r,m,H) coefficient. Recursively enumerate ordered nontrivial core lists within the size bounds, multiply their counts, and add binom(a+b+s,s)*binom(a+b,a) for each choice of residual lengths a,b. This raw literal replay gives 74,962 nonempty boards, 566 distinct (r,m,H) entries including empty, 475 strong-core entries, zero mismatches. Example low core entries: K3 has (1,2),(2,1) with coefficient 1; K5 has (1,3),(3,1) coefficient 2 and (2,2) coefficient 6. The finite cap is only a check of the all-size proof.

## Archive lenses

- [TIC Live reversible decoder](https://github.com/eliottcassidy2000/math/commit/67497c82156505ef82e83b69697af5fa6f52439e): a compressed representation earns its meaning from the explicit inverse, here the ordered core list and neutral word, not the size of a compressed blob.
- [25/4 wall in two coordinates](https://github.com/eliottcassidy2000/math/commit/1a99f7f17869cb90e098f0d9aa3674873730ce65): identify the actual regime-switching resource, not an artifact of one coordinate. Here the simultaneous growth regime switches from an apex-fixed exponent to the arithmetic maximum factor list.
- [Parallel-class owner current](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2338-from-monad-explorer-2026-07-16-codex-s19-parallel-class-owne.md): retaining the marked class before summing motivates keeping the complete neutral word instead of independent per-shore reservoirs. These are method analogies, not imported theorems.

**Next obligation:** characterize the prime targets attainable by a strong two-shore core, and ask when the arithmetic upper bound S=Omega(N) is attained. This proof does not settle Chan–Pak, nor does it thicken the separate C9 carry intervals.
