# Positive-offset tail seeds: complete SCC divisor compiler

Archive S258 [unit-offset strong-core classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session258_endpoint_seed_20261111/seed_decision/CORE_CLASSIFICATION.md) and [endpoint cut theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session258_endpoint_seed_20261111/endpoints/PROOF.md). Extend offset 1 to every positive offset d. Not unrestricted Chan–Pak.

Use source notation H(B), W_B(O) (ordered two nonempty covering paths, first ending and second starting in O), U_B(O) (ordered covering paths with second starting in O, first may be empty). Q2(B) counts ordered two-path covers allowing either path empty. All orders are labelled and path directions literal. Let d=H(B)-W_B(O)>0 and q=U_B(O)>0.

**Theorem.** Necessarily the selected set is contained in a unique SCC S. Write B=L→S→R, where L,R are the full exterior ordinal prefixes/suffixes. Then, exactly,
```
d=H(L)H(R)(H(S)-W_S(O)),
q=H(L) Q2(R) U_S(O).
```
Conversely every such triple with positive d,q realizes the corresponding positive-offset tail ray d+q2^t for t>=1. Empty exterior is allowed, with H=Q2=1. Positive offset is essential.

Proof: In S258, any cross-SCC pair of selected marks contributes K_ab+K_ba>H(B), by splitting Hamilton paths on the first and last SCC and using positivity of endpoints of strong components. This strict inequality is independent of the specific offset 1. Thus two marked SCCs imply d<0. With O inside S, a covering pair counted by W must assign all earlier vertices to the first path and all later vertices to the second; hence W=H(L)H(R)W_S. For U all earlier vertices still go in the first, but each later vertex belongs to either path subject to the two induced path restrictions. This is exactly Q2(R), and every independent choice concatenates uniquely. Factorization of H across the ordinal join proves the asserted formulas. The source tail identity gives the ray.

**Q2 has its own exact odd-cycle inventory**:
```
Q2(T)=sum_C 2^(n-|supp C|+2|C|),
```
over collections C of vertex-disjoint directed odd cycles of length >=3, including empty. Indeed sum H(T[A])H(T[V\A]) over subsets A; each chosen cycle lies wholly on one side, gains the original weight 2, and independently has two choices of side. Unused vertices have two choices each. In particular Q2(T)>=2^n, equality iff T transitive. Also Q2 multiplicative over ordinal joins. This retains the odd-cycle count AND vertex support, rather than only H.

**Fixed (d,q) all-order classifier.** Pick a marked strong core S with local d0>0; pick exterior ordinal words with H(L)H(R)d0=d and H(L)Q2(R)U_S=q. Remove leading singleton SCCs: they contribute H=1 and no other factor. In the suffix no singleton can be silently discarded since each contributes 2. In a candidate q, H(S)<=U_S<=q by the source split injection, |R|<=floor(log2 q), and H(L)|gcd(d,q). Every remaining SCC in L has H>=3; each such component has order O(log H) by the same inherited strong-order floor as in S258. Hence total order after removing leading singleton SCCs is O(log q+log d), with explicit finite enumeration using the source floor R(h) for each SCC factor. Since d<=H(B)<=q by the split injection, O(log q) suffices. This is a decision of fixed multipliers, not the unbounded odd-slope question.

In particular if d is prime, either the exterior is transitive and local d0=d, or d0=1 and precisely one exterior SCC has H=d. In the latter case any nontrivial leading SCC forces d|q; a nontrivial trailing SCC instead charges its Q2, not its Hamilton count. When d=1 this specializes to the archived unit-core theorem with suffix factor 2^b. If gcd(d,q)=1 no leading nontrivial SCC is permitted, but a trailing one can survive.

**Literal finite controls.** Enumerate all labelled tournaments on 1,...,5 vertices and nonempty selected sets (32,767). Compute H,W,U,Q2 independently from permutations and split positions, and SCCs from reachability. Positive offsets: 12,099, of which 9,214 are >1. No positively marked set meets multiple SCCs. Both product laws checked for every positive offset. Reproduction pseudocode: for each subset of edges orient tournament; for each vertex permutation and 0<=t<=n, count if both restrictions are directed paths; increment Q2, U if second nonempty and starts in O, W additionally if first nonempty ending in O; H counts valid whole permutations. Repeat on actual prefix/core/suffix.

Cross-links: S258's two separate endpoint budgets, S249's tilted odd-cycle inventory (here the support weight changes exactly), and the S253 ramified Hasse second band (local factor cannot be interchanged with its aggregate). The rectangular zero-product divisor board similarly keeps named complementary factors instead of a scalar gcd. No arithmetic correspondence between SCCs and primes asserted.
