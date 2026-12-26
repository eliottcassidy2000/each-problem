# Erdős #142: forward blocker trees have a dyadic live-tail bound

Continue the physical exchange program after the [one-candidate paths and squares](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b). This result is unconditional for an actual 3-AP-free set, but does not yet force a useful cheap population in extremizers or prove either signed mean.

Let \(A\subset[0,N)\) be 3-AP-free, and let \(s<t\) be two proposed insertions on the right, with \(s\ge N\) and \(d=t-s>0\). Direct a blocker edge \(a\to b\) if \(a,b\in A\) and \(2b-a\in\{s,t\}\). Fix a root \(a\in A\), let \(C=s-a\), and encode use of \(s\) or \(t\) by a bit \(\epsilon\). A word of length \(h\) with least-significant-first binary address \(j\) ends exactly at
\[
x_j=s+\frac{d j-C}{2^h},\qquad 0\le j<2^h.
\]
This is the literal identity obtained by iterating \(x\mapsto(x+s+\epsilon d)/2\).

Put \(e=v_2(d)\). At any depth \(h\), integral endpoints require \(dj\equiv C\bmod 2^h\). Either no endpoint is possible, or all viable addresses form a subset of one residue class mod \(2^{(h-e)_+}\). After dividing by that stride, the address set is 3-AP-free, because the endpoint formula is affine and injective on a fixed level. Thus the width is at most
\[
r_3(2^{\min(h,e)}).
\]
More strongly, all words that live to depth \(h\) share their first \((h-e)_+\) steps: the low binary bits are the earliest chronological decisions. So two branches that separate cannot both remain live more than \(e\) further levels. For \(d\equiv2\bmod4\), from a rooted branch point at most one child can itself have a child, giving a spine with terminal twigs. For odd \(d\) the whole forward walk is deterministic. These claims distinguish same-parity branching from the separate reverse-forest picture.

Endpoints at different depths up to \(H\) lie in disjoint ordered intervals whenever \(C>(2^H-2)d\): the maximum at depth \(h\) lies below the minimum at \(h+1\) exactly when \(C>2(2^h-1)d\). So the chart is an actual embedded rooted graph in that region, not just a walk unrolling.

## Converse for finite realizations

Fix an integer \(d>0\) and a finite prefix-closed binary tree of height \(H\). Suppose every level-address set is 3-AP-free and for some common \(C_0\) every prescribed address satisfies \(dj\equiv C_0\bmod2^h\) at its level \(h\). Choose \(C\equiv C_0\bmod2^H\) with \(C>8d2^H\), put \(s=C+1\), \(t=s+d\), \(N=s\), and take \(A\) to be exactly the embedded endpoints above, including the root 1. They are positive integers below \(s-d\).

There are no cross-level 3-APs: the coefficient of \(C\) in the progression equation is an integer multiple of \(2^{-H}\), nonzero unless all three levels coincide, because three powers of two cannot form a nonconstant 3-AP. The remaining \(d\)-part has magnitude at most \(4d\), smaller than the nonzero \(C\)-part. Within a level the stipulated address condition suffices. The separation inequality holds through depth \(H+1\), so no extra forward blocker edge appears: each potential target is at the next level and has a unique address there. No progression uses both proposed insertions and one old site, since that old site would have to be \(s-d\). Thus the congruence and within-level conditions fully realize this finite rooted model.

This shows why increasing the dyadic divisibility of the separation can allow a complex exchange tree, while small valuation constrains every live tail no matter how large the physical interval is. The missing extremal step is a lower bound on useful roots or on cheap covers in actual near-extremizers. The [two-shift return](https://github.com/eliottcassidy2000/each-problem/commit/84ec0cb54332474c66f8bf159bbca117c5084c01) requires finding a cheap return, not merely classifying its possible blocker geometry.

Three archive lenses: [independent bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) motivates retaining actual site witnesses, [tile diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) suggests separating the level from its within-level address, and [finite-tail glue](https://github.com/eliottcassidy2000/math/commit/1ada0fa95fd02ae8369dc8b8120324a1d819184b) is the related warning that simultaneous conditions need a literal common carrier.
