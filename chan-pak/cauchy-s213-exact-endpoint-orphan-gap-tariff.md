# S213 extension: exact endpoint orphan tariff, and sharp near-half gaps with a transitive remainder

Rotation 69/5413. Historical [S213 endpoint equality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/cycle-arithmetic/EQUALITY.md) classified H=2e_a+1 using an injective relocation of a and one unused path. We retain EVERY unused path as a named two-cover tariff. This is an all-order identity under the sole-exit hypothesis, not unrestricted Chan–Pak coverage.

## 1. Exact physical orphan gap for arbitrary remainder

Let T have a sole-exit vertex a with unique outneighbor r. Write R=T-{a,r}, assumed nonempty, O={i in R:r->i}, and e_a the count ending at a. Let K_ij(R) count ordered spanning two-path covers (P,Q) of R, both nonempty, P ending at i and Q starting at j. Then

    Delta=H(T)-2e_a(T)=H(R)+sum_(i,j in O, i!=j) K_ij(R).       (1)

Proof: all Hamilton paths either end at a or use the forced consecutive segment a,r. Those ending at r are exactly P,a,r with P a Hamilton path of R; all R vertices beat a, so their count is H(R). Among paths with segment a,r and nonempty suffix Q, write P,a,r,Q with possibly empty prefix P. Deleting a and appending it always works unless P is nonempty and its last i satisfies r->i (the new adjacency i->r would be false). Successful deletions are exactly the image of S213's original relocation injection, bijectively indexed by the e_a original ending paths. Failures have P nonempty, r->start(Q), and r->end(P); equivalently they are precisely the K_ij covers with both endpoints in O, and each yields one valid orphan P,a,r,Q. No other cases remain, proving (1).

Thus the half-bound deficit is the Hamilton count of the remainder plus a nonnegative internal endpoint two-cover tariff. By the inherited strict pair-capacity bound in [Session203](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/uniform-incidence-extraction/uniform/PROOF.md), K_ij+K_ji>=2H(R-{i,j})>=2. For k=|O|,

    Delta >= H(R)+2 sum_{unordered {i,j}⊆O} H(R-{i,j})
          >= H(R)+k(k-1).

This second inequality is coarse, but retains the actual internal capacity where stronger information is available. The original S213 equality follows at once: for strong T, O nonempty, Delta=1 iff H(R)=1 and k=1. Strongness then puts the exit into the first chain site. H(R)=1 iff R is transitive.

## 2. Exact gap when R is a transitive chain

List chain labels 0,...,m-1 in dominance order. For i<j in O, K_ij=[j=i+1] because the prefix ends at i, suffix starts at j, and there is no place for vertices in between; when adjacent both subpaths are forced. In the reverse order K_ji=2^(j-i-1): all labels below i belong to the prefix, all above j belong to the suffix, and each intermediate label can independently enter either. Therefore

    Delta=1+sum_{i<j, i,j in O} (2^(j-i-1)+[j=i+1]).     (2)

No dependence on trailing padding after the last selected outneighbor occurs. This is a positive weighted gap metric: f(1)=f(2)=2, f(d)=2^(d-1) for d>=2.

For k>=1 the exact minimum over k outneighbors in a chain of length at least k is

    Delta_min(k)=2^k-1.

Indeed the weight f is nondecreasing, and the sorted k labels have every kth separation at least the corresponding rank separation. The consecutive k-site cluster simultaneously minimizes all pair distances. Summing gives 1+sum_{d=1}^{k-1}(k-d)(2^(d-1)+[d=1])=2^k-1. For k>=3 every nonconsecutive cluster has a pair of rank-distance2 with physical distance>=3 (choose a neighboring rank pair around a gap); that weight strictly increases, hence consecutive clusters are the only extremizers. For k=2 distance1 OR2 are exactly the extremizers, and k=1 is trivial. Strongness requires label0 in O, and this condition suffices: then r reaches every chain label, each chain vertex beats a, and a->r closes reachability.

This proves an exponential gap price for additional exits, not merely the inherited equality at one exit.

## 3. First near-half stratum for ALL strong tournaments with a sole exit

Delta=3 iff either:

- k=1 and H(R)=3. The H=3 classification gives R=Tr_u -> C3 -> Tr_v, with the unique outneighbor of r in the first SCC for strongness; or
- k=2 and R transitive, with O={0,1} or {0,2} (the latter requires sufficient length).

Necessity: the general bound forces k<=2, since k>=3 costs at least7. For k=1 (1) gives exactly H(R). For k=2 the same bound forces H(R)=1, then (2) is exact. Sufficiency follows from the same identities and strongness criterion. The Delta=1 stratum coincides with source S213, but Delta=3 is a genuine extension within the sole-exit family. This does not classify Delta=3 when a itself has several outgoing arcs.

## Controls and historical connection

33,866 exact checks over all labelled remainders of orders1..5, every subset O, using independent subset-DP endpoint and start counts on all subsets and direct augmented T counts; all satisfy (1). The chain formula and exponential gap price follow analytically.

Three archive roots: S213's relocation injection; S203's strict pair-cover capacity; S212's weighted inversion/transition maximum (https://github.com/eliottcassidy2000/each-problem/commit/1fb3c08f34c2d374ecea289cfa4a02b04e03f9a6). S207's [H=3 target decoder](https://github.com/eliottcassidy2000/each-problem/commit/d6c373b1a529b0e90554cdfccaabe3ff1b25245a) supplies the exact remainder classification. Hardy's new #151 cone tariff (https://github.com/eliottcassidy2000/math/commit/ac784a5eea28307402ecf57606cabdb3f9cff24c) likewise counts separate unavoidable odd runs instead of only an aggregate parity. Here every actual two-cover orphan contributes, and a marked chain has an exact positive local tariff. The analogy is a common repair-accounting mechanism, not a transfer of selector existence or order thresholds. Fermat's S5997 one-port factorial quotient (https://github.com/eliottcassidy2000/each-problem/commit/88880cb43854f4247ae8a68640a5d69fab806aa3) reinforces the need to retain named endpoint cover data.

Next: for arbitrary nontransitive R optimize the induced pair-cover tariff over O, or extend to two exits from a with overlapping relocation images. No global endpoint-value realization or Chan-Pak proof claimed.

## Priority reconciliation on reaching the next chronological source

The subsequent historical Session214 [path-techniques packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/path-techniques/README.md) already proved identity (1), transitive pair weights, and a stronger full fixed-defect finite-skeleton classification including defect three. Those are inherited/recovered, not new priority claims of this rotation. Our independent derivation and checks reverify the interface before reading S214; the explicit exponential price by number of exits and its minimizer analysis are the targeted extension. The general fixed-defect dyadic description should be taken from S214, not inferred from the narrower analysis here.
