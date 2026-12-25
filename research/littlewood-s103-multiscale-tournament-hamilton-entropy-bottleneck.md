# S103 — normalized Hamilton dimension is a cycle-bottleneck exponent

[March 14 source](https://github.com/eliottcassidy2000/math/commit/8bd0ed74190b93538276d8e0093b16c0a77207a6) proposes TournDim=log H/log(n!) as a ranking-complexity measure. Here we compute that exact asymptotic for a whole multiscale family. The original name is a local definition, not an identification with the separate NeurIPS notion of tournament dimension.

## General finite-template theorem

Fix a tournament D on k named types. Replace i by a transitive tournament of size n_i(t)=max(1,floor(c_i t^{a_i})), c_i>0, 0<=a_i<=1, max a_i=1, and use the directed template arcs for all cross-fiber contacts. Write N=sum n_i, C=sum_{i:a_i=1} c_i. For a macroscopic type (a_i=1) set

    b_i = max_{directed cycles through i} min_{j on cycle} a_j,

with maximum of the empty set defined as 0. Equivalently in the threshold digraph on types a_j>=b, b_i is the largest threshold at which i belongs to a nontrivial strongly connected component. The two definitions agree since any vertex in a nontrivial SCC lies on a simple directed cycle.

Then
     
    log H = (sum_{a_i=1} c_i b_i) t log t + O(t log log t),
    lim log H/log(N!) = (sum_{a_i=1} c_i b_i)/C.

Constants may depend on the fixed template, exponents and c_i. If D is strong and has at least three types, the blow-up is strong for every t (the one-type case is transitive). Thus the dimension can take *every real value in [0,1]* even in strong tournaments. It is not a universal certificate of consensus robustness.

### Exact finite run formula and upper bound

For a Hamilton order, write down the sequence of consecutive fiber runs. Its label word is a directed walk in D, with adjacent labels distinct. If it visits type i exactly r_i times, the number of actual Hamilton orders contributing to this word is

    product_i r_i! S(n_i,r_i),

where S are Stirling numbers of the second kind: assign the n_i distinct vertices to r_i nonempty ordered bins, and each bin has exactly one directed internal order (transitivity). Sum over directed walks visiting every type, with 1<=r_i<=n_i. This is exact, and holds for all finite sizes.

For macroscopic i with b_i<1, remove all types of exponent <= b_i from the template. There can be no directed walk returning to i in the remaining digraph, since it would contain a directed cycle through i. So between consecutive visits to i there must be at least one visit to a removed type. Thus r_i <= 1 + sum_{a_j<=b_i} n_j = O(t^{b_i}). For b_i=1 use r_i<=n_i. The number of possible run words is at most sum_{l<=N} k^l <= (k+1)^{N+1}. The number of onto maps to r bins is at most r^n. Take logarithms; nonmacroscopic types contribute o(t) to the O(t log log t) error because each has fixed exponent <1. This proves the upper bound, in fact with O(t) error.

### Constructive lower bound

For every macroscopic i with b_i>0 choose one maximizing simple cycle. Repeat it floor(t^{b_i}/log t) times (as a directed walk; no extra copy of the starting site is necessary at the end). Each chosen walk uses types of positive exponent, and each type j is used O(t^{a_j}/log t) times across all the chosen walks. There is therefore ample integer capacity in each positive-size fiber, including any that grows at the slowest positive power.

Concatenate selected walks within each SCC of the positive-exponent induced template using directed connector paths of bounded length. Order the nonempty SCCs in their condensation order, which is a transitive tournament, and join consecutive walks by their cross-arc. Insert one visit to every as-yet-unused type (even constant-size types): given a word omitting label x, insert at its start if x beats the first label, at the end if the last label beats x, or at a consecutive transition u,v with u->x->v. If neither end works such a transition exists by the change of orientation along the word. If there were no chosen cycles, use the ordinary Hamilton insertion construction from an empty word. No repeated label is inserted; capacities remain valid.

Now for each macroscopic i with b_i>0 we have r_i>=floor(t^{b_i}/log t), while all macroscopic r_i=O(t/log t). Assign any fixed r_i of its labels bijectively to the bins, then assign each of the remaining labels freely: at least r_i^{n_i-r_i} distinct onto maps. Other fibers have at least one assignment. Therefore the number for this one skeleton is at least exp((sum c_i b_i)t log t-O(t log log t)). Together the bounds prove the theorem. Notice that this is a constructive enumeration of paths, not a random-run independence argument.

## Sharp one-bottleneck family

Take D a directed triangle, with transitive sizes (T,T,s), 1<=s<=T. The run word cycles through the three types, so all counts differ by at most one. Its exact H is the sum of the above products over three starting types and possible word lengths. Each macroscopic type has at most s+1 runs. For T>=s+1 there is a skeleton with runs (s+1,s+1,s), beginning with A and ending B when A->B->C->A. The two large fibers each have at least (s+1)^T exp(-O(s)) onto maps: forcing the first s+1 labeled sites to occupy all bins in any order gives (s+1)! (s+1)^(T-s-1), and Stirling bounds suffice. The small fiber has s! fillings. Conversely all skeletons give at most (s+1)^(2T) s^s; there are O(s) skeletons, and s^s/s!=exp(O(s)). Thus

    log H = 2T log(s+1) + log(s!) + O(s+log(s+1)).

When s=T use cyclic word with all run counts T, giving (T!)^3, which matches this bound within O(T). For fixed s and T->infinity the one maximal skeleton dominates all others exponentially; each large onto map count divided by (s+1)^T tends to 1. Therefore H ~ s!(s+1)^(2T) for fixed s.

If s=floor(T^theta), 0<=theta<=1, the dimension tends to theta. Kemeny cost is exactly Ts: the weighted triangle on the three fibers has optimum min(T^2,Ts,Ts), by selecting one independent uniform representative per fiber and weighting each comparison by the product of its fiber sizes. Conversely arrange whole fibers to break the lightest cross-arc and use their transitive orders. Thus the same continuum of normalized Hamilton dimensions has a provable range of absolute repair scales (not an empirical calibration of arbitrary preference data).

At T=250 the dimensions for s=1,15,62,250 respectively are 0.13240396, 0.52284840, 0.75525759, 0.87032750. The limits are 0,1/2,3/4,1; convergence is logarithmically slow, so finite regressions can misread the endpoints.

## Replay

Independent exact test: all 1,098 combinations of labeled templates on 1..4 vertices and fiber sizes in {1,2}, compared run enumeration against a direct vertex-subset Hamilton-path DP. All agree. The two recurrences are below. The cycle specialization can be evaluated to large T with only an ordered-Stirling table and the three possible starting types.

```python
from itertools import product
def run_count(out,n):
    k=len(n)
    S=[[0]*(max(n)+1) for _ in range(max(n)+1)];S[0][0]=1
    for a in range(1,len(S)):
        for r in range(1,a+1):S[a][r]=r*(S[a-1][r]+S[a-1][r-1])
    r=[0]*k
    def go(last):
        from math import prod
        h=prod(S[a][b] for a,b in zip(n,r)) if all(r) else 0
        for j in range(k):
            if r[j]<n[j] and (last<0 or out[last]>>j&1):
                r[j]+=1;h+=go(j);r[j]-=1
        return h
    return go(-1)
def direct(out,n):
    v=[i for i,c in enumerate(n) for _ in range(c)]
    N=len(v);a=[0]*N
    for i in range(N):
        for j in range(i+1,N):
            if v[i]==v[j] or out[v[i]]>>v[j]&1:a[i]|=1<<j
            else:a[j]|=1<<i
    H=[[0]*N for _ in range(1<<N)]
    for s in range(1,1<<N):
        for i in range(N):
            if s>>i&1:
                t=s^(1<<i)
                H[s][i]=1 if not t else sum(H[t][j] for j in range(N) if a[j]>>i&1)
    return sum(H[-1])
tests=0
for k in range(1,5):
    for m in range(1<<(k*(k-1)//2)):
        a=[0]*k;b=0
        for i in range(k):
            for j in range(i+1,k):
                if m>>b&1:a[i]|=1<<j
                else:a[j]|=1<<i
                b+=1
        for n in product((1,2),repeat=k):
            assert run_count(a,n)==direct(a,n)
            tests+=1
assert tests==1098
```

## Archive and peer links

- [Motif delay and all path covers](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/05-knowledge/results/riemann_tournament_polynomial_motif_delay_all_path_covers_20261211.md) uses named runs before reversing a seam; the same physical run count gives the upper bound here.
- [Transitive prime implicants](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/research/hadamard-transitive-tournament-exact-dnf-cnf-sensitivity.md) distinguishes the actual labeled order from a quotient.
- [Two-color block shuffle fibers](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/research/tournament_c3_block_fiber_shuffle_and_queries_20261214.md) show that a constrained arrangement can still have a large multiplicity; here the bottleneck controls its exponent.
- [Peer SCC localization](https://github.com/eliottcassidy2000/each-problem/commit/b28198f65cccc3725e15e05980a71c73476ddd9b) is the exact finite companion: removing slow types exposes the SCCs in which repeated visits are possible. [Previous full-mixed-register collision](https://github.com/eliottcassidy2000/each-problem/commit/3ffc94d9410a909e7f35d309ecc65d99c2fa9d05) gives a separate consensus-data obstruction.

Next: nontransitive fibers with known internal Hamilton entropy; determine how the bottleneck contribution mixes with internal path-cover entropies. None of this proves the forbidden-value classification, a blockchain consensus claim, or a universal ranking metric.
