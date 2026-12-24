# S316: even-site deletion and the full odd-only seam law

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/SQUAREFREE_PORTS.md) proves that full-seam odd-only cycle closures of a fixed internal path family with p odd paths and q even paths have total weight 2p(k−1)!, k=p+q. Here we retain the entire cycle-size and attachment law. All closing arcs must exist, with disjoint internal paths and a fixed start-to-end matching. We do not replace constrained exterior matches by arbitrary ones.

For a fixed internal matching π, composing an exterior matching σ with π reindexes permutations of the k paths. A permutation cycle closes to an odd physical directed cycle iff it contains an odd number of odd-length paths. Let p≥1 (if p=0 and k>0 there are no admissible odd-only closures). Give each cycle a weight v.

## 1. Exact deletion/insertion bijection

Every admissible permutation cycle contains odd sites. Delete all q even sites from the cycles, joining the interrupted successor arcs. The result is a permutation of the p odd sites whose cycles have odd length in site count. Conversely, for each of its p successor edges choose an ordered list of distinct even sites, possibly empty, to insert along that edge; the lists partition the q even labels. These choices recover every original permutation exactly once, preserve every cycle, and preserve parity of every physical cycle.

There are q! binom(p+q−1,q)=(k−1)!/(p−1)! insertion choices per reduced permutation: choose one permutation of the even labels and one weak composition of q into p gap lengths. The correspondence is independent of the reduced cycle structure. Consequently
Z_(p,q)(0,v) = p(k−1)! [x^p] ((1+x)/(1−x))^(v/2).
Indeed the labelled cycle series on odd sites has exponential generating function exp(vΣ_(odd ℓ≥1)x^ℓ/ℓ)=((1+x)/(1−x))^(v/2). This proves the full coefficientwise form, not just the specialization at v=2. In particular for v=2 the coefficient is 2, giving the source's total.

If the exterior seam is restricted to even permutations, the admissible odd-only covers all share the same sign test from the source: sgn(σ)=(-1)^q sgn(π). In a permitted internal cover the full conditional law below is unchanged. There is no automatic factor 1/2.

## 2. Full weighted probability law at v=2

Choose an odd-only seam with probability proportional to 2^(number of cycles). Under deletion, the reduced permutation has probability 2^c/(2p!), since the total odd-only weighted count on p odd sites is 2p!. Independently choose a uniform permutation of the q even labels and a uniform weak composition of q into p labeled gaps.

Thus the law of the number of closed cycles depends **only on p**, not q, including every moment. Its probability generating function is
E[t^c]=(1/2)[x^p]((1+x)/(1−x))^t.
In particular the number of cycles has parity p. If a distinguished odd site is chosen, its reduced cycle length L satisfies
Pr(L=ℓ)=2/p for odd 1≤ℓ<p,
Pr(L=p)=1/p if p is odd,
and zero otherwise.
Proof: choose the other ℓ−1 labels, cyclically order them in (ℓ−1)! ways, assign weight 2, and multiply by the weighted inventory of the remainder (2(p−ℓ)! if nonempty, 1 if empty). Divide by 2p!.

For N_ℓ the number of reduced cycles of odd ℓ, double counting distinguished labels gives E N_ℓ=2/ℓ for ℓ<p and 1/p at ℓ=p odd. Hence
E c = 2H_p−H_floor(p/2)−1_{p odd}/p
= log p+log 2+γ+o(1).
Here H_s is the harmonic number (H_0=0), not a tournament count. The same counting of two ordered distinguished cycles gives the exact factorial moment
E[c(c−1)] = Σ_(ℓ,r positive odd, ℓ+r<p) 4/(ℓr) + Σ_(ℓ,r positive odd, ℓ+r=p) 2/(ℓr).
Subtract the square of the mean and add the mean to read its variance. All statements are exact under this specified weighted law.

## 3. Attachments to whole cycles are Dirichlet-multinomial

Conditional on reduced cycles of sizes ℓ_1,…,ℓ_c (odd positive, summing to p), let e_i count even sites inserted into cycle i. The vector (e_i) has distribution
Pr(e_1,…,e_c | ℓ_1,…,ℓ_c) =
∏_i binom(e_i+ℓ_i−1,ℓ_i−1) / binom(q+p−1,p−1),
for e_i≥0, Σe_i=q.
This is obtained by allocating each cycle's even load among its ℓ_i labeled gaps. In particular for 0<ℓ<p, a cycle of ℓ odd sites has even-site load e with probability
binom(e+ℓ−1,ℓ−1)binom(q−e+p−ℓ−1,p−ℓ−1)/binom(q+p−1,p−1),
and expected load qℓ/p (by symmetry of the p gap lengths). If ℓ=p, its load is deterministically q. Conditional on loads, the even labels are assigned uniformly without replacement. If their physical path lengths vary, this gives the full allocation law for those length labels as well; even loads preserve physical cycle parity but may drastically change physical length. This is not a claim that actual Hamilton paths or arbitrary graph cycles are independent.

The exact law gives a usable sampling algorithm: select odd-cycle weighted permutations using the distinguished-site rule recursively (remaining set), then attach all even sites by a uniform composition and permutation. The resulting cycle-level distribution and signed parity are preserved despite integrating out the individual squarefree interior allocations.

## Connections
- [S148 square-sum vertex growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S148.md): a real inserted vertex consumes a support slot even when parity is unchanged.
- [S171 contextual recoverability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S171.md): the reduced seam carrier and lost even-site load are now separated exactly.
- [S239 factorial cycle gauge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S239.md): the insertion factor is a rising factorial, not an accidental count coincidence.
- [Cauchy's normalized simple-cycle estimator](https://github.com/eliottcassidy2000/each-problem/commit/a93e43222ed1529bdfddc5bfe90e08c9b0c1acb6) retains actual simple cycles before averaging; here we erase even sites only via an exact cycle-preserving bijection. The resulting weighted law is conditional on complete external seams and does not establish any unrestricted spectrum or square-sum Hamiltonicity theorem.
