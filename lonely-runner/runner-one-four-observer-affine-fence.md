# Runner-one interval: four observers improve the asymptotic fence to 3/28

This strengthens the [three-observer 16/147 threshold](https://github.com/eliottcassidy2000/each-problem/commit/e9bf17c376832ec916830020bfc1f6c25d966941) at danger radius 1/14. Write C={c₁<…<c₁₂}, I=[0,1/14], p=1/7, and G(C) for the times safe from C. Uniformly as min C→∞,
```
limsup 14 |G(C)∩I| ≤ 3/4.
```
By reflection the union with runner 1 is strictly lonely whenever |G(C)|≥3/28+ε and min C is sufficiently large depending on ε. No effective height or uniform proof of Lonely Runner is asserted.

## A stronger pair ledger with the integer intercept retained

Use the same character extraction as the three-observer lemma. For two diverging speeds a,b with fixed primitive affine relation u a−v b=h (u,v>0), the limit subgroup conditional on t has uniform mass on u x−v y=h t mod1. Primitivity and integrality ensure gcd(u,v)=1. With M=max(u,v), the bad overlap is at most p ceil(M/7)/M by counting roots in the opposite bad arc. For M≥4 this is ≤1/28. An independent pair gives 1/49. Thus overlap >1/28 forces limiting ratio in {1,3/2,2,3}.

For a sharper intercept test, let f(s) be the conditional bad-overlap function on the line u x−v y=s mod1, with both x,y in [−1/14,1/14]. It is nonnegative, even and periodic, with integral p² over a full period, by disintegrating uniform Haar measure on the two-torus. Its support is within distance (u+v)/14 of zero, since both labels lie in the bad arcs. When h≠0 the conditional overlap averaged over I is the mean of f on [0,|h|/14]. Use T for the length of that interval. If T≥1, write T=j+r. Even symmetry gives integral ≤(j+1/2)p² for r≤1/2 and ≤(j+1)p² for r>1/2, so the average is ≤3p²/2<1/28.

For ratio 1, u=v=1. If 4≤|h|≤12, the average is p²/(2T)≤1/28, since the positive lobe at zero is complete before a second period can start. If |h|=13 use the full-period mass bound p²/T≤2/91<1/28. Thus the only large-overlap ratio-one pairs have exact gap at most three. For ratio 3 or 3/2, u=3, v=1 or 2. If 5≤|h|≤9 the mean is p²/(2T)≤1/35 by the same completed-lobe argument; if 10≤|h|≤13 the full-period bound is at most 1/35. With the T≥1 case, this shows a large-overlap pair of either ratio requires |h|≤4. Both intercept fences use the physical arc width and the actual integer relation, not asymptotic ratio alone.

## Four observers and one affine obstruction

Use c₁,c₄,c₈,c₁₂ as a,b,c,d. The first gap is at least three; the other adjacent gaps are at least four. Extract limits simultaneously for the six pairs. Suppose all six overlaps exceed 1/28. All pair ratios belong to {1,3/2,2,3}; adjacent ratios other than b/a cannot be one. If b/a also differs from one, d/a is at least (3/2)^3>3, impossible. Thus b−a=3 eventually by the ratio-one intercept fence.

Each of c,d has the same limiting ratio to a and b. If that ratio is 3 or 3/2, the two primitive relations with a and with b have intercepts differing by 3(b−a)=9, contradicting the requirement that both lie in [−4,4]. The only remaining ratio is 2 for both c and d. Then d/c→1, impossible for their gap at least four. Thus at least one pair has overlap ≤1/28 in every limiting extraction. Its two one-dimensional bad proportions tend to 1/7 each; its safe proportion is at most 1−2/7+1/28=3/4. All twelve safe constraints imply this pair safe. The uniform limsup and the stated threshold follow by contradiction and reflection.

## Transfer 281–283

- [S106: full Fourier energy beyond a few levels](https://github.com/eliottcassidy2000/math/blob/026c10776a8933c697a89f291057df8ed3c04463/agents/broadcast/MSG-240-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s106.md). Here the limiting pair must be selected using an exact ledger, not just a heuristic decay of all unmarked correlations.
- [S106b: Tribonacci/base alignment](https://github.com/eliottcassidy2000/math/blob/b938cad20f475cc3992903bb49f27e1d1fa82df6/05-knowledge/results/bases_and_tribonacci.out). Multiplicative ratio compatibility is a literal constraint here: three successive ratios at least 3/2 cannot stay below a total factor three.
- [S106c: equal numerical specializations](https://github.com/eliottcassidy2000/math/blob/58a34125640fcb80a8de6ab8e67004dcacaa6c79/05-knowledge/results/what_each_number_is.out). Equal limiting ratios can hide incompatible signed intercepts. The two instances of slope 3 are excluded by the integer gap 9 even though their leading scale matches.
