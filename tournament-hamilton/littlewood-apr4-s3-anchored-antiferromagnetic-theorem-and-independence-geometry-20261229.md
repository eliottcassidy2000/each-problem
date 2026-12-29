# April4 S3: anchored antiferromagnetic inequality completed, global log-submodularity refuted

Source [Opus April 4 S3](https://github.com/eliottcassidy2000/math/commit/ef0902e76fbb17c8f69ec50860c3c19a145bf229) leaves THM-290 all-order inequality open, asserts equality iff cross-end, and asks about global hard-core/FKG behavior. Resolve the anchored question, correct its equality scope, characterize all exact independent families, and exhibit a global counterexample.

Fix the increasing transitive tournament, adjacent spine unflipped. Each free tile e=(a,b), b−a≥2 has H(e)=1+c_e with c_e=2^(b−a−1): one reversed descent b→a with each site strictly between a,b independently placed before or after. The forward-only path is the unchanged spine. For two free tiles the Boolean mixed coefficient is c_ef=H(e,f)−H(e)−H(f)+1, by [S28 signed adjacency proof](https://github.com/eliottcassidy2000/each-problem/commit/6713c2391d00200424227aef61bcf207f33ef6fb).

## Anchored theorem and equality

For every n and pair e,f,

    c_ef <= c_e c_f, equivalently H(e,f)<=H(e)H(f).

Equality holds exactly when the two closed label intervals have disjoint interiors (either strictly separated or sharing just a cross-end endpoint).

Proof for shared endpoint:
- Shared lower endpoint a<b<d, e=(a,b),f=(a,d): the two backwards arcs cannot both occur in a path. A path with e backward and f forward must have a→d immediately after b→a, which is possible only d=b+1, one way. A path with f backward and e forward must have a→b immediately after d→a; the sites (a,b) forced before, and d−b−1 sites free, giving 2^(d−b−1). Thus c_ef=−2^max(1,d−b−1)<0. Shared upper endpoint follows by reflection.
- Cross-end e=(a,b),f=(b,d), the two backwards arcs force d→b→a, remaining internal sites independently assigned before or after, giving 2^(d−a−2). A singly backward path cannot contain the other forward adjacency (would demand two equal heads or tails). This equals c_e c_f.

For disjoint endpoints use the closed S28 formula. Strictly separated gives c_e c_f exactly. In crossing/nested cases its leading positive term is at most 2^(A+C+1)3^B, while c_ec_f=2^(A+2B+C+2). Their ratio <=(1/2)(3/4)^B<1; the subtractions only strengthen strictness. This proves the theorem. In particular the archive's cross-end-only equality is false: two separated length-two tiles on six labels also factor.

The exact number of equality pairs is binom(n−2,3)+binom(n−2,4)=binom(n−1,4): compress each compulsory skipped site, counting cross-end triples and separated quartets. Among all unordered tile pairs the asymptotic proportion is 1/3. Direct independent literal coefficient DP replay:
[{"n":4,"ct":3,"eq":0,"counts":{"same":2,"crossing":1}},{"n":5,"ct":15,"eq":1,"counts":{"same":8,"crossing":5,"crossend":1,"nested":1}},{"n":6,"ct":45,"eq":5,"counts":{"same":20,"crossing":15,"crossend":4,"separated":1,"nested":5}},{"n":7,"ct":105,"eq":15,"counts":{"same":40,"crossing":35,"crossend":10,"separated":5,"nested":15}},{"n":8,"ct":210,"eq":35,"counts":{"same":70,"crossing":70,"crossend":20,"separated":15,"nested":35}},{"n":9,"ct":378,"eq":70,"counts":{"same":112,"crossing":126,"crossend":35,"separated":35,"nested":70}},{"n":10,"ct":630,"eq":126,"counts":{"same":168,"crossing":210,"crossend":56,"separated":70,"nested":126}}].

## All exact independent families

Call a tile family F product-independent if H(S)=product_{e∈S}H({e}) for **every** subset S⊆F, with H(empty)=1. Necessity is the pair equality characterization just proved. Conversely, pairwise disjoint interval interiors means the tiles form chains of intervals touching only at endpoints, and different chains are strictly separated. This remains true after dropping any subset of tiles.

For each subset E, split its touching chains into components and include singleton gap sites. Different chain intervals form an ordered join with all cross arcs forward; the signed coefficient factors across these intervals. Within a connected marked chain a_0<...<a_k, the contributing path must traverse all marked edges contiguously, all forward or all backward. All-forward with every other edge increasing would be the original spine and cannot contain the nonadjacent marked jumps. The backward block a_k→...→a_0 permits freely placing each of the a_k−a_0−k remaining internal vertices before or after, giving coefficient 2^(a_k−a_0−k)=product c_e. Consequently every coefficient of the restricted Boolean polynomial equals product c_e, and H factors as product(1+c_e x_e).

The largest exact independent family has floor((n−1)/2) tiles, since disjoint interval interiors have total length ≤n−1 and each length≥2. Consecutive length-two tiles 0→2,2→4,... attain the bound. This is a geometric criterion for exact partition factorization, not the linear H approximation.

## Global interaction is not antiferromagnetic

At n=5 take base flip 03 (zero-based labels) and add e=02, f=24. Exact path counts are

    H(base)=5, H(base+e)=5, H(base+f)=9, H(base+both)=13.

Then H(base)H(base+both)=65>45=H(base+e)H(base+f). Global log-submodularity on the Boolean cube fails. Exhaustive literal subset DP gives zero violations at orders3 and4, and 44 strict violations among 240 indexed elementary squares at order5. This distinguishes the all-order anchored pair theorem from the global FKG-style negative-coupling conjecture; no general ground-state extremizer conclusion follows.

Three archive lenses: [signed overlap pyramid](https://github.com/eliottcassidy2000/each-problem/commit/650377723e863095bf39df10da092f070f675cf1), [primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md), [exact independence locus](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md). These are precise statements for the fixed-spine transitive baseline; no proof of the unrestricted Chan–Pak conjecture.
