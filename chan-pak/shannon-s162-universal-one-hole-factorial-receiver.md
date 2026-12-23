# S162 — exact universal one-hole receiver lattice

2026-12-23. The historical [run-number barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/square_transfer/MODULE_BARRIER.md) showed a prime-modulus divisibility obstruction for ANY outer tournament replacing one vertex by an internal module. The earlier Shannon S150 observer theorem treats the central-factorial parity basis under specific triangle/ordinal contexts. Here we identify the exact coefficient lattice of *all* one-hole outer tournaments, on the full unordered path-cover coordinates, using a genuine combinatorial symmetry. The physical module assumption is essential.

## Named runs: an extra factorial

Let B be nonempty of order N. Write C_k(B) for ordered covers by k nonempty paths, p_k=C_k/k! for unordered covers. If the marked outer vertex v of A is replaced by B, uniformly seen from each outside vertex, then the inherited run decomposition gives

    H(A[v<-B]) = sum_{k=1}^N a_k(A,v) C_k(B).

The coefficients count outside words with k occupied B insertion gaps, every occupied gap separated from its neighbors by a nonempty outside block. In every such skeleton there are k−1 inside outside-blocks between the successive B-runs (and possibly empty outside prefixes and suffixes).

The inside blocks are freely permutable. Their interfaces to B depend only on their first/last outside vertices and the fixed contact signs; each had legal departure from and return to B. After permutation, no new adjacency between different outside blocks is required, since B-runs separate them. This defines a free S_(k−1) action on skeletons: all blocks are nonempty and carry distinct labels. Therefore for *every* outer tournament A,

    (k−1)! divides a_k(A,v).

Consequently on p_k coordinates every universal observer has coefficient a_k k! divisible by b_k=(k−1)!k!. This includes k=1 with b_1=1.

## Sharp integral lattice via nested triangles

Let G(X)=C3[X,1,1], actual repeated triangle substitution. For any B its slot profile satisfies F_G(B)(r)=r²F_B(r)+r(F_B(r+1)−F_B(r−1)), and F_B(r)=sum_k binom(r,k) C_k(B). These are inherited from S159 and S162.

Evaluate G^d at r=1, viewing it as a row on F_B(1),...,F_B(d+1). The coefficient of F_B(d+1) is d!: the only way to reach that argument in d steps is always the +1 shift, with successive coefficients 1,2,...,d. No F_B(r) with r>d+1 occurs. (The r=0 term is zero for nonempty B.) Hence on p_k, the row G^d has zero at k>d+1 and top coefficient d!(d+1)!=b_(d+1).

Each G^d is a literal one-hole outer tournament, so the lower coefficients also pay b_k by the free-action divisibility. The first N rows (d=0,...,N−1) thus form an integer unit lower triangular matrix times diag(b_1,...,b_N). Integer elimination recovers every single row b_k e_k. It follows that

    span_Z{all outer one-hole H observers} =
        direct sum_{k=1}^N b_k Z e_k.

This is an exact universal row lattice, not a statement that arbitrary lattice vectors are individually single tournament observers or that arbitrary p_k occur physically. The same lattice on C_k coordinates has factors (k−1)!.

## Exact modular invisibility, with a shorter prime-power bank

For any two actual modules B,B' (possibly different orders, pad their coordinate arrays with zeros), the following are equivalent for integer m>=2:

* every common marked outer tournament gives equal H modulo m;
* the first min(N,K−1) triangle-wrapper reads agree modulo m, where N=max orders and K=min{k>=1: m divides b_k};
* b_k(p_k(B)−p_k(B'))=0 mod m for all k.

The triangular unit row system proves equivalence for finite N. For the shorter bank note b_k divides b_(k+1), so all columns k>=K vanish modulo m for *every* outer context. Thus the exact linear observer quotient on abstract integral vectors is product C_(m/gcd(m,b_k)), k<=N. This gives optimal linear information dimension on abstract coordinates, not a lower bound on physical sample count when actual tournament carrier identities restrict the p_k.

The universal gcd of all H counts obtained by substituting a fixed nonempty B in arbitrary marked outer tournaments is gcd_k(b_k p_k(B)). In particular the inherited square-sum transfer barrier at 3 cannot be evaded by allowing more runs; and no composite-modulus test needs the old k!-only cutoff if the stronger factorial bank is retained.

From Legendre's digit-sum formula

    v_p(b_k)=(2k−1−s_p(k)−s_p(k−1))/(p−1),

so for a fixed prime p and increasing e, the cutoff for m=p^e is (p−1)e/2+O_p(log(e+2)), compared with (p−1)e+O_p(log(e+2)) for the old k! cutoff. Exact examples (new, old): 9:(4,6),27:(6,9),81:(7,9),243:(9,12),49:(8,14),121:(12,22),625:(11,20). At prime modulus p the cutoff remains p, consistent with the earlier theorem. Composite even moduli are meaningful for distinguishing two modules, despite H itself always odd.

## Connections and controls

* [S162 prime-lane obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/square_transfer/PRIME_OBSTRUCTION.md): a square-gap factor creates common 3-divisibility. The exact universal gcd identifies precisely what *all* uniform outer attachments can see.
* [S162 MRB defect transform](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/cycle_transform/NOTE.md): finite differences isolate p_k via factorials; the new (k−1)! is an actual outside-block permutation symmetry, not just a Newton coefficient.
* [S162 weighted MRB wrap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/mrb_weighted/RESULT.md): exceptional path plus ordered two-bin product is the first two rows of the same outer receiver.
* [S162 matched square-sum chains](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/matched_square/NOTE.md): square-sum marked contact is not necessarily a module; breaking the outside uniformity is the exact way to leave this lattice. Compare Kaczynski S203's physical nine-read Smith bank and Gödel's S6036 pointed deletion obstruction: the lattice is determined by what an outside chart actually preserves.

Enumerated every labeled outer tournament on 1..5 vertices with vertex0 marked (1,099 total), every outside permutation and each nonempty subset of gaps; directly tested all legal skeletons. All 5,405 a_k divisibility checks pass. The matrix argument proves exactness at all N, rather than extrapolating the finite enumeration. No universal prime-lane realization or absolute shtuka is claimed.
