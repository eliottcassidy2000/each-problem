# One-sided interlacing defect for packings of capacity two

Transfer 805/5415 (frozen index 37), kind-pasteur:2026-03-06:S18b, [actual correction](https://github.com/eliottcassidy2000/math/commit/a7869c322a5400953ddaea04514b95310f1c002f). The archive itself recognized failure at order 7 after testing larger conflict graphs (36/1113 full and 7/1113 triangle-only), including parent 1+20x+3x² and card 1+6x+x². Credit that historical observation. Transfer 803 supplied [sharp proof and spine-chart census](https://github.com/eliottcassidy2000/proven-conjectures/commit/cd93d593f9c9153b8c7dd92d9802e20d3dc62528). Here we prove a general mechanism at arbitrary physical size with packing capacity at most two, and recover the uniform labeled probabilities (not Hamilton-spine probabilities).

## Theorem (also weighted)
Let G be a triangle-free simple graph of pairwise *compatibility*. Partition vertices into an old graph and an independent new bank B (its members are pairwise incompatible). Give every vertex any positive real weight. Define its clique-packing polynomial P=1+ax+bx² where a is the sum of all weights and b the sum of products over compatible pairs. Define R=1+cx+dx² on the old vertices. Write u=a−c, z=b−d. If u=0 then P=R. If d=0 then P,R interlace. If d>0, u>0, put
    λ_−=(c−sqrt(c²−4d))/2,   λ_+=(c+sqrt(c²−4d))/2.
Then
    0 ≤ z/u ≤ λ_+, 
    P,R interlace iff z/u ≥ λ_−.
When interlacing fails both old roots are strictly between the parent roots. No failure in the opposite direction is possible. This holds for ANY triangle-free weighted compatibility graph, not just tournaments and not just unweighted cycles.

Proof. Weighted Mantel gives b≤a²/4 and d≤c²/4: for rational positive weights blow up each vertex to an independent set of proportional integer size and apply ordinary Mantel; pass to real weights by continuity. Thus both polynomials are real-rooted. When d=0, either c=0 (then no edges and both degrees≤1) or z≤cu because every new edge crosses to old. Evaluation P(−1/c)=1−a/c+b/c²≤0 when b>0, proving interlacing with the linear card. Otherwise degrees≤1 are trivial.

For d>0 let α be the maximum weight of an independent set in the old graph. Every neighborhood in the old graph is independent, including the old neighborhood of each new vertex. Thus z/u is the weighted mean of these neighborhood weights and is at most α. We claim α≤λ_+. If α≤c/2 this is immediate. Otherwise choose an independent old set I of weight α. Every edge has at least one endpoint outside I, and every old vertex has weighted degree ≤α. Hence
    d ≤ Σ_(v outside I) weight(v) * weighted_degree(v) ≤ α(c−α).
Solving the quadratic yields α≤λ_+. For z>0, at a root r of R, P(r)=r(u+zr). Interlacing iff −u/z lies in the closed interval between the two negative roots of R, equivalently z/u∈[λ_−,λ_+]. This equivalence includes repeated roots: at a common double root, interlacing requires P also vanish there. If z=0 and u>0, both P(r)<0, confirming the same threshold (λ_−>0). If z/u<λ_−, at both old roots P<0, so both old roots lie strictly in the open interval between the parent roots. QED.

In an odd-cycle or triangle packing polynomial, apply the theorem to the cycle disjointness graph whenever the maximum pack size is at most two. Deletion removes a pairwise incompatible bank, namely all occurrences containing the named vertex. Thus all order≤8 failures, and all higher-order capacity-two failures, are one-sided shortfalls of the average number (or weight) of surviving disjoint partners. At seven vertices, old banks are on six sites; disjoint pairs can only be complementary triangles, so d≤c/2 in the unweighted convention, implying λ_−≤1 (for c≥2). Hence if every new cycle has at least one surviving disjoint partner, interlacing is automatic. Not a converse: the weighted mean may pass even with some partnerless cycles.

## Uniform labeled exact census at 7 and 8
Orbit scan over fixed Hamilton-spine masks as in transfer804. For each class keep one representative, enumerate H paths and mark every resulting spine mask; let M be the number of distinct such masks. Since each chart mask fiber is an automorphism orbit on ordered paths, |Aut|=H/M. Weight every representative deletion by n!/|Aut|, recovering exactly the labeled count, not a biased chart count. Sum weights over all representatives and verify 2^binom(n,2). Calculate a,b,c,d by support occurrence counts, as in transfer803. Integers determine failure via z²−cuz+du²>0 only for d>0 and u>0; theorem rules out the high side. Each row below is an exact uniform labeled-board, uniform named vertex tally:
| n | cycle mode | failing representative vertex cards | failing classes | failing labeled cards | probability |
|---:|---|---:|---:|---:|---:|
| 7 | triangles | 14 | 14 | 45,920 | 205/65536 |
| 7 | all odd | 218 | 170 | 1,013,600 | 4525/65536 |
| 8 | triangles | 164 | 157 | 4,569,600 | 8925/4194304 |
| 8 | all odd | 1176 | 858 | 42,861,056 | 83713/4194304 |

Controls: 456 classes and 2097152 labeled seven-boards, 6880 classes and 268435456 labeled eight-boards; denominators are 14,680,064 and 2,147,483,648 respectively. At BOTH orders every triangle-only failure is also a full odd-cycle failure; intersection counts exactly 45,920 and 4,569,600. No claim beyond those finite orders. Full-only example at eight: outneighbor masks [158,244,248,242,224,193,129,0], delete 5. Triangle [a,b,c,d]=[9,2,5,1], full [30,2,11,1]. For triangle u=4,z=1, determinant 1−20+16=−3; full u=19,z=1 determinant 1−209+361=153>0.

Full seven-site failures classified by old coefficient pair:
| (c,d) | representative vertex cards | labeled failure cards |
|---|---:|---:|
| 10,2 | 35 | 166320 |
| 11,1 | 12 | 20160 |
| 12,1 | 8 | 40320 |
| 12,2 | 24 | 120960 |
| 13,1 | 4 | 20160 |
| 14,1 | 6 | 30240 |
| 14,2 | 39 | 196560 |
| 14,4 | 24 | 104160 |
| 16,1 | 4 | 20160 |
| 16,2 | 7 | 35280 |
| 2,1 | 9 | 27440 |
| 6,1 | 32 | 161280 |
| 9,1 | 14 | 70560 |
Triangle-only fails on old (c,d)=(2,1),(4,1),(5,1) alone (respectively 27440,5040,13440 labeled cards). The historical (20,3;6,1) appears in the exact full census.

Replay pseudocode:
```
for n in (7,8):
    seen = all-zero spine-mask array
    for m in all 2^binom(n-1,2) masks:
        if seen[m]: continue
        build A from fixed i->i+1 and remaining bit orientations
        H=0; M=0
        for Hamilton path p in A:
            H+=1
            relabel A by p; if its mask unseen: M+=1; mark it
        weight = n!*M/H
        for mode in (triangles, odd):
            count directed cycles starting at smallest used site
            form all disjoint pairs (unordered and distinct)
            for v in vertices:
                c,d = corresponding counts avoiding v
                u=a-c; z=b-d
                if d>0 and z*z-c*u*z+d*u*u>0: accumulate weight
        independently sum weights and intersection of failure labels
```
This corrects the statistical interpretation of the historical sample while preserving its actual first failure. Shannon's [annealed odd-length law](https://github.com/eliottcassidy2000/each-problem/commit/4a94aa06fbdcdf9080cd3421e5db9009144a5c52) concerns an entirely different packing-weighted board distribution. Archive lenses: [complementary triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [named cycle supports](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391), [class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe). The theorem does not imply real-rootedness above capacity two or resolve Chan–Pak.
