# S20bc: ternary sorted-score fibres and the exact binary-completion gap

Chronological pass 19, reconciled index 820. [Pinned source S20bc](https://github.com/eliottcassidy2000/math/commit/df5ae1208c752eded9348b39ec24dc8c25bf20b1), [actual complete computation output](https://github.com/eliottcassidy2000/math/blob/df5ae1208c752eded9348b39ec24dc8c25bf20b1/05-knowledge/results/ternary_tournaments_s20bc.out). The source observes 30/162=5/27 sorted win-score-preserving ternary flips at n=3, in disagreement with the conjectured Gamma(1/3) law. Its table also contains two counterexamples to its prose: tying an adjacent transitive arc destroys the only strict path, and reversing an adjacent arc leaves exactly one path, not two. This note explains all-size laws and separates the actual observer choice from the alphabet size.

## 1. Three observers, two decay dimensions

There are independent uniform outcomes W,D,L on unordered vertex pairs, with converse swapping W/L. Pick a pair uniformly, then one of its two other outcomes uniformly (equivalent to one circular ±1 flip). Let m=n−2 and let C_m be the collision probability of two independent Bin(m,1/3) variables. Let D_m(j) be the probability that two independent sums of m uniform {-1,0,1} values differ by j. Let K_(b,m) be the collision probability of two independent Multinomial(m;1/b,...,1/b) histograms. Then:
```
P(sorted win multiset unchanged) = C_m/3
P(sorted signed-score multiset unchanged) = [D_m(0)+2D_m(1)]/3
P(sorted full (W,D,L) histogram multiset unchanged) = K_(3,m)/3
```

Proof. Only the two endpoints' records change. Their old and new two-element multisets must agree after canceling the unchanged vertices. For wins alone and full histograms, total wins changes under every win↔tie flip, so the only permitted move is W↔L (probability 1/3). In that move, the two updated endpoint records must exactly swap. The outside win counts or full histograms must therefore be equal. Their outside arcs are distinct independent random variables. For signed score, the endpoint contributions on the selected edge are c,−c before and d,−d after. Outside signed scores X,Y swap their completed records iff X−Y=−c−d. Across the six ordered pairs c≠d in {-1,0,1}, the sums c+d take each of -1,0,1 twice. This proves all three laws.

Explicit sums:
```
C_m=3^(-2m) ∑_(k=0)^m binom(m,k)^2 4^(m−k),
K_(b,m)=b^(-2m) ∑_(a_1+...+a_b=m) multinomial(m;a)^2.
```
D_m(j) is the coefficient of z^j in ((z^(-1)+1+z)/3)^(2m), by symmetry.

For b>=2 outcomes exchanged by an involution with at most one fixed outcome, with a uniform change to one of the other b−1 outcomes, the full histogram formula becomes c_b K_(b,m), with c_b=1/(b−1) for even b and 1/b for odd b. Indeed the global category histogram is preserved only if the new outcome is the converse of the old one. Then equality iff the outside endpoint histograms agree. The factor c_b counts eligible old/new outcomes, not an assumption about an independent central return.

As m→∞, a fixed b multinomial difference is a lattice random walk in b−1 dimensions. Its single-histogram covariance on the first b−1 coordinates is Σ=(1/b)I−(1/b²)11^T, determinant b^(-b); the difference of two has covariance 2Σ. The characteristic function is the squared modulus of (1+sum exp(it_j))/b; it equals 1 only at 0 on the torus. Outside any neighborhood of 0 its m-th power decays exponentially, and near zero it is exp(−t^TΣt+O(|t|^4)) after taking logs. Rescaling t by sqrt(m) and Gaussian integration gives K_(b,m)~b^(b/2)/(4πm)^((b−1)/2). The same one-dimensional argument for a binomial difference and signed-score difference uses variances 4/9 and 4/3, respectively, so
```
wins fibre       ~ 1/sqrt(8πm)
signed fibre     ~ sqrt(3)/sqrt(8πm)
full ternary     ~ sqrt(3)/(4πm)
full b-ary       ~ c_b b^(b/2)/(4πm)^((b−1)/2).
```
Consequently the real thinning exponent is half the dimension of the retained histogram, not 1−1/b. Keeping only signed or win scores thins as m^(-1/2), while the full ternary records thin as m^(-1). This explains exact source value 5/27 without fitting a Gamma hierarchy. The distinct Beta-mixture model in [S20bb's correction](https://github.com/eliottcassidy2000/each-problem/commit/bfb73944baf3bf70565372128ef27460a6383dc7) is unaffected.

## 2. A sharp gap for completion-weighted path counts

For an arbitrary ternary tournament B with t tied edges, let P_B(z)=∑ z^k over all weak Hamilton paths, with k the number of tied steps actually traversed. Then P_B(0) is the strict path count, P_B(1) the weak count, and P_B(1/2)=E H(T) for fair independent binary resolutions of each tie. The latter follows because a weak path requiring k specified tie signs survives with probability 2^(-k).

**Theorem**: P_B(1/2) is either 1 or at least 3/2. The first case holds precisely when B is an ordinal sequence of singleton and tied doubleton blocks, all between-block arcs directed forward. At n>=3 both values 1 and 3/2 occur. If B has r disjoint vertex triples each capable of forming a directed triangle in some resolution, then P_B(1/2)>=(3/2)^r.

Proof. Every binary tournament has a Hamilton path, obtained by inserting one vertex at a time in a path at a place where both neighboring comparisons have the required directions. Furthermore, any cyclic tournament has at least three: a directed triangle has three distinct paths, and insertion of additional vertices preserves each triangle path's order. Thus H=1 exactly for transitive tournaments.

If a triangle is possible under some resolution, its probability of cycling is at least 1/4. Zero ties gives probability 1 if possible; one tie gives 1/2; two ties gives 1/4; all three ties gives 2/8=1/4. E H>=1+2/4=3/2. If no triangle is possible, every binary resolution is transitive. Fix one such total order. Every tied pair must be adjacent in that order: reversing a nonadjacent pair alone creates a cyclic triangle via an intervening vertex. Two adjacent pairs sharing a vertex cannot both be tied, since reversing the two adjacent pairs while retaining the third yields a cycle. Hence ties are a matching of adjacent order pairs. Conversely any such tied doubletons may be oriented independently in either order without forming a cycle. The equality class consists of precisely these ordered blocks; its labelled count is n!∑_(j=0)^floor(n/2) 2^(-j) binom(n−j,j). Exactly 3/2 is attained by the ordinal sum of a 3-vertex component with two ties and one fixed win, and any additional transitive singleton vertices.

For disjoint triples, binary path counts multiply as a lower bound. For any two disjoint directed paths, merge them by repeatedly comparing the two current heads and appending the winner; it beats the other current head and its own next vertex, so induction gives a directed path preserving both input orders. When a head is exhausted, append the remainder. Each pair of input paths gives a distinct merged path by restricting to each vertex set. Repeated merging proves H(T)>=∏ H(T|V_i) for disjoint sets, with extra vertices inserted or merged as singletons. The internal resolutions of vertex-disjoint triples are independent, giving the stronger product bound. QED.

For the single tied arc in the transitive order at gap d=j−i−1: if d=0, P_B(z)=2z, strict0 weak2; if d>=1, P_B(z)=1+2^d z, strict1 weak1+2^d, since the only forward-only path is the order, and each reversed-step path uses that marked tied arc exactly once (choose which middle vertices go before its high endpoint). Actual binary reversal at d=0 is transitive and H=1, for d>=1 H=1+2^d. This resolves the source's apparent contradiction between table and prose.

## 3. Independent literal census

Enumerated all 59,808 ternary boards on n=2..5 (3+27+729+59049). For each permutation, count weight 2^(n−1−k) if all steps weak; compare 2^(n−1)H expectation to triangle existence. No mismatch. Flip each pair to its two other outcomes, literally sort all three endpoint-record observers:
```
n    boards  equality boards    next scaled H    flips     wins     full    signed
2         3       3             none                 6        2        2         2
3        27      12                6               162       30       18        42
4       729      66               12              8748     1188      540      1836
5     59049     450               24           1180980   132300    50220    212220
```
Scaled H means 2^(n−1)P_B(1/2). All equality counts match the closed form, all flip counts match the laws. The test is finite corroboration, not the proof.

Crosswalks: [S20aw score flip variance](https://github.com/eliottcassidy2000/each-problem/commit/06503ac67166f16fe550fa878255f061a1319a2f) is the binary observer; [S20bb correction to universal Gamma law](https://github.com/eliottcassidy2000/each-problem/commit/bfb73944baf3bf70565372128ef27460a6383dc7) distinguishes concentration from Beta mixing; [Plasma three-view versus four-view](https://github.com/eliottcassidy2000/each-problem/commit/10b23e160d82c4348cb3e8f885c8a20b47f3f2cf) also changes its observability when a record retains more coordinates. Euler's [S174 physical prime-avoidance mirrors](https://github.com/eliottcassidy2000/each-problem/commit/89d6d61c48eff2765511c4e82b655c84da8ac757) concern actual binary Hamilton counts, not the weighted expectation here. No Chan–Pak or unrestricted prime coverage proof is asserted.
