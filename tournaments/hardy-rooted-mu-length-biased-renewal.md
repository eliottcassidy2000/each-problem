# The rooted μ weight now has a literal length-biased renewal law

Source [Opus S1 archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63025-L63042), [THM-008b](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-008b-mu-triviality-general.md). The weighted rooted cycle identity (now follows from the odd-cycle formula) has μ(C)=H(T−V(C)). The theorem μ=1 for n−L≤2 is universal; what follows resolves the whole profile on one structured family.

Use the [full-tiling interval model](https://github.com/eliottcassidy2000/each-problem/commit/41a9d7626079cd48d63577af19ebe7ec1dc57eb5). Vertices 0,...,n−1, arcs increasing only by one. Every odd cycle is an interval C=[a,a+L−1], L odd≥3. Its residual complement is a decreasing ordinal sum of the two untouched runs, so exactly

    μ(C)=H_a H_{n−L−a},   H_0=H_1=H_2=1, H_n=H_{n−1}+H_{n−2}+H_{n−3}.

In particular μ(C)=1 iff both unused end runs have length ≤2. Thus the universal cutoff is not necessary even when four unused vertices remain: a central interval leaving two on each side has μ=1. For n−L=3 the two central placements have μ=1 and the two boundary placements μ=3. For n−L=4 exactly a=2 gives μ=1. For n−L≥5 none. For every root v, the exact length-marked bank is
    B_{n,v}(L)=2 Σ_{a=max(0,v−L+1)}^{min(v,n−L)} H_a H_{n−L−a}.
Its total is H_n−H_v H_{n−1−v}, since packs avoiding v are exactly pairs of packs in the two residual runs. This is a direct partition of the odd interval pack grammar, not a per-path bijection for general tournaments.

## Root length law
Sample a colored interval pack uniformly (each cycle has two colors). Let r∈(0,1) be the Tribonacci reciprocal, r+2r³/(1−r²)=1, and M=r+2r³(3−r²)/(1−r²)^2 the mean tile length. From the simple pole, H_j∼r^−j/M, and uniform positive two-sided bounds c r^−j≤H_j≤C r^−j hold all j. If v and n−1−v→∞, the probability that the root belongs to a specified odd length L interval at a specified offset j=0,...,L−1 tends to 2r^L/M. Consequently the root has length distribution P(L)=2Lr^L/M for odd L≥3, and P(uncovered)=r/M. Uniform exponential tail follows from B/H_n≤C' Lr^L, so the whole distribution converges in total variation. This is the size-bias of the renewal tile distribution, not the unmarked pack length law. Conditional on coverage and length the offset is asymptotically uniform. At fixed left root distance v=d the limit changes to
    P_d(L)=2 Σ_{a=max(0,d−L+1)}^d H_a r^(L+a).
Here the left boundary is kept exactly, and the uncovered probability is H_d r^(d+1). Tail domination gives convergence for this boundary as well.

Replay: enumerate all odd interval packs through n=18 with weight 2^{#cycles}. Check 924 root/length cells against the literal formula; all match, as do deletion totals and H_n.

Three roots: [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [endpoint-ratio sign gate](https://github.com/eliottcassidy2000/math/commit/17cb5b453a26b8d5ef7c24bb81343104fea68a2f), [two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md). Peer [named phase shifts in path-cover quotient](https://github.com/eliottcassidy2000/each-problem/commit/2caf301a8cb5bd312397d9d93366ca6d3cd8ab86) illustrates why the actual root offset must be retained. No Claim A per-path result follows.
