# S35: a tree-corrected exact block fee, and a restricted seven-wall crossing

Source [THM-941 GLevel block split](https://github.com/eliottcassidy2000/math/blob/cd44c6a8857bad20e54cbd0e554260e42eba9a35/01-canon/theorems/THM-941-block-split-lift-deathstar-S35.md). Pass163 final-index3874. The archive's fat-block fee is sum of marginal inflated arc budgets; at seven runners raw density reaches 1. Here we retain pair overlap via a named spanning tree. This is a conditional geometry certificate, not unrestricted LRC14.

Let target rho=1/14, d=2rho=1/7, k block speeds w_i positive integers. To find a safe output interval of width eps inside input length L, search its center in length T=L−eps; enlarge each bad arc width to D_i=d+w_i eps (assume eps<L and D_i<=1). The exact source S30 marginal bound is
    b_i = [floor(w_i T) D_i + min({w_i T},D_i)]/w_i.
This strictly improves the coarse source fee unless the latter can already use its full slack.

## Pair overlap
For two speeds a,b, g=gcd(a,b), u=a/g,v=b/g, each pair-intersection repeats with common period 1/g. Its normalized full-period measure p is d_i d_j plus the sum of Fourier terms at (v h,-u h), h≠0. Arbitrary phase shifts only multiply those terms by unit complex numbers. Cauchy–Schwarz and Parseval on a single interval give absolute correction
    <= sqrt(theta_i(1−theta_i) theta_j(1−theta_j))/(uv),
    theta_i={v D_i}, theta_j={u D_j}.
Indeed the interval coefficient at v h is e(phase) sin(pi h v D_i)/(pi v h); sum_{h≠0} sin²(pi h theta)/(pi² h²)=theta(1−theta). Hence p>=p_ij=max(0,D_i D_j−sqrt(...)/(uv)), and the simpler p_ij=max(0,D_i D_j−1/(4uv)) always suffices. Over arbitrary center-window length T, let gT=q+r. The pair overlap is at least
    ell_ij=[q p_ij + max(0,p_ij+r−1)]/g.
The residual interval of normalized length r can miss at most 1−r of the whole-period intersection; no independence or stationarity of relative phases beyond the common period is assumed.

## Tree correction
For any spanning tree on the k named bad sets,
    1[union] <= sum_i 1[B_i] − sum_{ij in tree} 1[B_i∩B_j].
At a point with s occupied bad sets the induced tree fragment has at most s−1 edges; the claim also holds outside union. Thus if
    sum_i b_i − max_tree sum_ij ell_ij < T,
there is a safe center and an entire safe interval of requested width eps. The max-tree computation is a finite maximum spanning tree of actual overlap lower bounds. It is the exact best bound among these tree-based certificates, not necessarily the exact union measure. Higher intersections can improve it.

## Restricted seven-wall theorem
Suppose exactly seven block speeds share a common divisor G and input length L>=1/G. For any pair use its own reduced u,v and let
    p^0_ij=max(0,d²−1/(4uv)).
If at least one pair satisfies uv>49/4, then P=max_tree sum p^0_ij >0. Choose any positive eps with
    eps < P/[sum_i w_i + 7G],
and eps small enough that D_i<=1. On a subinterval of length1/G of the input, each enlarged grid has measure D_i/G over that full cell. In its center interval (delete eps total length) marginal upper still D_i/G; each pair overlap lower is p^0_ij/G−eps (the estimate holds even with their larger individual common gcd, since the full cell is an integer number of pair periods). Thus the tree-corrected union at most
    1/G + eps sum_i w_i/G − P/G + 6eps < 1/G−eps.
A safe positive-width interval exists for any phases. This nonempty subcase genuinely crosses the raw-density seven wall without a 7-runner subroutine. It is *not* an arbitrary seven-block lemma: the common-period length and positive pair lower bound are substantive hypotheses. For example reduced speeds 1,2,3,4,5,6,7 have pairs 3,5 and 5,7 with product>49/4; a full common period is enough. The exact elliptic/Frobenius analog is not claimed.

Roots: THM-941 GLevel density wall, THM-890 relation-lattice phase weights, S30 periodic residual, S34 pair-dodge width, Hunter tree union bound. Peer S6110's Boolean rank cut and S42 weighted merge Gram both require a named interaction graph rather than one scalar total; the tree here eliminates real overlaps without counting the same point twice improperly.
