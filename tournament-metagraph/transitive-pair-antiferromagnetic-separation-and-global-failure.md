# Cauchy transfer 1448 — exact transitive pair antiferromagnetism, but not global log-submodularity

[Opus April 4 S3](https://github.com/eliottcassidy2000/math/commit/ef0902e76fbb17c8f69ec50860c3c19a145bf229) leaves THM-290 open past order seven. Work at the transitive Hamilton tiling chart: x_ab=1 reverses a<b with b−a≥2. H(S) is Hamilton path count after reversing exactly S, with H(empty)=1. The [marked gap compiler](https://github.com/eliottcassidy2000/each-problem/commit/9e7518ab6b3e372b2e63e02a7b02115ce2224bb9) gives a short all-order proof and also an exact higher product sector.

## 1. Complete transitive-base pair theorem

Write c_e=H({e})−1 and c_ef=H({e,f})−H({e})−H({f})+1. Then c_e=2^(skip_e−1)>0. For any two different tiles,

    H({e,f}) ≤ H({e})H({f}),

with equality **exactly when the interiors of the two edge intervals are disjoint**. Here interiors mean real open intervals (sharing one endpoint is allowed). Equivalently c_ef≤c_e c_f.

For disjoint endpoints a<b<c<d, set X=b−a−1,Y=c−b−1,Z=d−c−1. The previous verified compiler gives
- separated ab,cd: c_ef=2^(X+Z)=c_e c_f;
- crossing ac,bd: c_ef=2^(X+Z+1)3^Y−1[Z=0]2^X−1[X=0]2^Z;
- nested ad,bc: c_ef=2^(X+Z+1)(3^Y−1).
For the latter two, c_e c_f=2^(X+Z+2Y+2), so the ratios are at most (1/2)(3/4)^Y and strictly below one (in fact nested is strictly below the latter). The overlap penalty is geometric in the shared internal length.

For shared endpoints a<b<c, let X=b−a−1,Y=c−b−1. Cross-end ab,bc forms the marked path a-b-c; the forward traversal has no gap available for an intermediate unmarked site, and the reversed traversal has two options per internal unmarked site, giving c_ef=2^(X+Y)=c_e c_f. Same-start ab,ac forms b-a-c; each orientation has one forward marked edge. One traversal permits no site between b,c and the other permits two choices per such site, hence c_ef=−(1[Y=0]+2^Y)<0. Same-end ac,bc follows by reflection with X in place of Y. This covers all geometries.

## 2. All-subset factorization on the interval-separated sector

If a finite tile bank E has pairwise disjoint open intervals, then for EVERY S⊆E,

    H(S)=∏_{e∈S}(1+2^(skip_e−1)).

Proof: compute each marked coefficient c(F), F⊆S, using the gap compiler. The edge intervals are ordered, with optional endpoint contacts. Each connected marked component is an increasing chain of these intervals. The components have strictly ordered disjoint ranges, so any permitted block order must be their natural order. If a component traversal is increasing, at least one site strictly inside one of its marked tiles has no available gap (all skips are at least two, and no other marked endpoint is inside any such tile). Thus its gap product is zero. With all components reversed, each unmarked site inside a marked tile belongs to exactly two neighboring gaps, the gap before and the gap after its component; each remaining site belongs to exactly one gap. All signs positive. Hence c(F)=∏_{e∈F}2^(skip_e−1), including c(empty)=1, and summation over F proves the identity. This extends transitive pair equality to any bank in this geometric sector, not to arbitrary sets joined at one common vertex.

## 3. Minimal global log-submodularity failure

The same inequality does NOT hold at arbitrary backgrounds. At n=5 use background S={03}, and additions e=02,f=24 (labels 0–4). The exact four counts are

    H(S)=5, H(S+e)=5, H(S+f)=9, H(S+e+f)=13.

Thus the conditioned odds ratio is 65/45>1. In particular positive conditioned interactions already arise after just one flip despite the all-order transitive-base theorem. Exact subset-path DP on every two-face at n=4 gives 0 violations among 6; n=5 gives 44 violations among 240, so order five is the first possible failure. To replay, enumerate masks of nonconsecutive tiles, compute D({v},v)=1, D(U∪{w},w)+=D(U,v) on actual arcs v→w, sum D([n],v). For each mask and two unset bits compare H(S)H(S+e+f) versus H(S+e)H(S+f). The counterexample is stable under genuine source/sink padding, hence exists for all orders ≥5.

A second safeguard: arbitrary banks separated only by a common cut *vertex* need not factor. In order seven take flips 02,03,13 in left block {0,1,2,3} and 35 in right block {3,4,5,6}. The two block path counts are 5 and 3, the glued board has 17, not 15. Their shared-boundary connection allows additional paths. The all-subset theorem depends on each marked open interval being disjoint, not merely one separator for arbitrary local banks.

Archive sources: [S3 THM-290](https://github.com/eliottcassidy2000/math/commit/ef0902e76fbb17c8f69ec50860c3c19a145bf229), [S2 odd-pack cancellation](https://github.com/eliottcassidy2000/math/commit/b67ea655ef115a66a443d8a1dfab3c786ac70797), [marked gap-race swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md). The [peer's triangle-time law](https://github.com/eliottcassidy2000/each-problem/commit/b3ab10ae42db7f1f12530755e0907744703b8e6e) distinguishes forbidden wall orders from aggregate bad-triple counts; similarly this interaction changes with the conditioning chart even when the two named candidate tiles are fixed. [Atlas: local edits and global reads](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md). No global FKG, Hamilton extremal, or Chan–Pak claim follows.
