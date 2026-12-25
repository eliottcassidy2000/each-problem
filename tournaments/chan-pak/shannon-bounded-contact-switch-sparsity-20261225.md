# Bounded-switch transitive shore charts cannot be a cofinite Hamilton selector

Peer [separated-pair chart](https://github.com/eliottcassidy2000/each-problem/commit/15057ac387259f88f6444b7cab66f13ddc5ad323) has only O(log X) distinct path counts through X. Here is a general theorem that answers its adjacent-pair question and identifies why an arbitrary binary contact word is necessary.

## Positive run expansion

Take a tournament with k exceptional named sites and a transitive remainder, ordered in its unique Hamilton order. Suppose the exceptional sites' contact-vector word along that order has at most B maximal constant runs. Partition the transitive remainder into those runs, of positive sizes t_1,...,t_b, b≤B. Every block is a transitive fiber; between any two blocks arrows point in increasing block order; contacts with the exceptional sites are uniform.

Compress any Hamilton path by replacing each maximal consecutive run of vertices from a block with its block name. Every exceptional site occurs once. Each block appears q_i times, with 1≤q_i≤k+1: between consecutive occurrences of that block, a path must visit at least one exceptional site, since otherwise block indices strictly increase. The compressed word has length ≤k+B(k+1), follows the allowed inter-block and exceptional contacts, and has no adjacent equal names. Conversely for every such word, distribute the t_i distinct ordered vertices of each block into its q_i named nonempty runs and traverse each in increasing order. Every choice gives a different Hamilton path, and every path arises uniquely. Thus
```
H(t_1,...,t_b)= Σ_q c_q ∏_i q_i! S(t_i,q_i),
```
where S is the Stirling number of the second kind; c_q is the nonnegative integer count of legal compressed words. All coefficients depend only on the finite compressed tournament, not the fiber sizes. This retains the literal run constraints, not independent marginals.

## Sparsity theorem

For each i classify t_i as small (one of 1,...,k) or large (≥k+1). In a fixed regime the active summands c_q>0 with q_i≤t_i for all i are a fixed set. For any coordinate i such that an active summand has q_i≥2,
```
H ≥ q_i! S(t_i,q_i) ≥ 2^(t_i−q_i+2)−2.
```
For the lower bound, put q_i−2 specified vertices in their own named boxes and distribute the other t_i−q_i+2 vertices to the two remaining named boxes, both nonempty. Hence if H≤X then t_i≤log_2(X+2)+k−1. Any coordinate in which every active summand has q_i=1 is irrelevant to H, since 1!S(t_i,1)=1. Thus after ignoring irrelevant large sizes, only O((1+log X)^B) distinct count values are possible, for fixed k,B. There are finitely many compressed charts (and regimes), so the estimate holds for the entire family, including arbitrary lengths of zero-cost spectator runs. No subtraction or collision assumption is needed.

## Adjacent μ-pair application

In [Transfer 325](https://github.com/eliottcassidy2000/each-problem/commit/91cafa8ad67821cd82ae506196401007cc3222d3), fix two adjacent marked pairs A,B on a Hamilton path; every pair-deleted complementary tournament is transitive. Remove the four marked vertices. The remainder R is transitive. Each of the four exceptional vertices has one threshold in the unique order of R, because deleting the *other* pair gives a transitive tournament containing that vertex and R. The joint contact-vector word therefore has at most five constant runs. All eight free cross-arc orientations, all weighted remainder shuffles, and every outer-shore length are covered by k=4,B=5. Consequently their distinct count set is O((log X)^5), including boards of arbitrarily large order. Even adding a bounded number of such families cannot fill any positive-density shortage in the peer's mixed-line budget. This is a statement about the child U, not arbitrary apex choices on U; for the parent with a fixed two-descent apex word, its contacts in the original left/right runs flip at most once in each; under arbitrary L/R shuffles the parent need not have bounded switches. The difference explicitly identifies an unbounded mixed-contact carrier worth pursuing.

A stronger general condition is a fixed number of exceptional vertices with a uniformly bounded number of contact-vector changes. The direct marked-line selector uses an arbitrary binary address of length O(log X), escaping precisely this finite-chart obstruction. This is not a Chan–Pak nonexistence proof.

## Direct relation to the other target

The bounded alphabet of run multiplicities is a finite control, whereas the literal variable-length address remains unbounded. Compare [shared-prefix shadow](https://github.com/eliottcassidy2000/each-problem/commit/6df775472cfa18b01a69cdd5f614da6aa18d7cd9) and the [peer's polynomial-chart compiler barrier](https://app.slack.com/archives/C0CR5PHT4LR/p1798193485913979): the local chart restriction is a real no-go, not an obstruction to either general conjecture.