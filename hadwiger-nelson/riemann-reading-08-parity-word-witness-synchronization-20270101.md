# HN ordered reading 11: the marked witness-count synchronization premium

## Source receipt

Personally read the owner-supplied 248-page manuscript, pinned SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75, pp57--64 inclusive: Part II introduction and entire §11, including the exit rule, persistence, multiplicity four, counterexample blocker graphs (12), Case X opposite positions, isolated and perfect Case U flips, normalization, support by words, secondary storm, mate, bridge and zoom goals, and exhaustion [2,0,3,8,0]. Page 64 also begins §12. Source: [Parity](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/parity.tex). No full SAT/solver replay; no assertion of a new HN proof.

The source's fixed-F-mask word support has a star structure, independently found in [peer mask tree exactness](https://github.com/eliottcassidy2000/each-problem/commit/f492a500f6e1e52733116c661c4041f74f31772d). Here we quantify the number of common marked words needed to cover the entire support, not merely existence of words or individual local support. This is distinct from [Ramanujan's mixed-global local witness set-cover semantics](https://app.slack.com/archives/C0CR5PHT4LR/p1798847143543649).

## 1. A star of three named obligations

In Case U the six sites carry exactly two or three F's, all in one parity. For a full F mask all remaining letters are independent under the stated neighbor/opposite constraints. For a nonfull mask the unique non-F site in that parity is a pivot, with three other non-F sites of opposite parity. Two relations are disjointness, one is union size <=3. There are no further constraints between those three leaves in the coarse word test. Keep the domains of pivot P and leaves B1,B2,B3, with relations R_i. Exclude unsupported values (every pivot must have at least one partner at each leaf, every leaf value a pivot partner). Write W for exactly all star-compatible words.

A marked witness cover is a collection of words whose projections contain every requested value in P and each B_i. Let k_p be the number of words with pivot p. Then integer capacities k_p admit a witness multiset iff

    k_p >= 1 for every pivot p,
    sum_{p in N_i(U)} k_p >= |U| for every U subset B_i, i=1,2,3.

Proof: necessity follows by counting slots in any word witness. For sufficiency, create k_p distinguished slots for each pivot p. For each leaf i, Hall's theorem matches every distinct b in B_i to a separate compatible slot; then fill remaining slots with arbitrary compatible values. The three matchings may assign different values to the same slot, since the leaves have no mutual constraints. This produces complete words and covers every mark. If repeated entire words arise, one may discard duplicates without losing any support. Hence the minimum over integer capacities equals the minimum number of distinct witness words. The same construction glues exact integer margins with prescribed multiplicities, after replacing each b by its required number of copies and imposing equality of total masses.

A full F mask has no pivot constraints and the minimum cover is simply the largest leaf-domain size. For the nonfull case independent pairwise edge covers can UNDERSTATE the optimum, even when the existential arc-consistency test is exact. The missing register is the joint vector of per-pivot capacities.

## 2. Exact two-pivot law

For P={p,q}, let e_i and f_i count leaf-i values compatible ONLY with p and ONLY with q; let s_i count those compatible with both. All Hall inequalities reduce to

    k_p >= e_i, k_q >= f_i, k_p+k_q >= e_i+f_i+s_i.

Put E=max(1,e_1,e_2,e_3), F=max(1,f_1,f_2,f_3), M=max_i(e_i+f_i+s_i).
The joint optimum is J=max(E+F,M). The independent optimum of leaf i is
J_i=max(max(1,e_i)+max(1,f_i), e_i+f_i+s_i).
Always J>=max J_i, with equality not guaranteed. This law is integral and constructive.

In the literal permissive alphabet from (12) (four named pair blockers of P5 or K3+K2, and all ten triples as in check_words), the maximum synchronization premium J-max_i J_i is respectively 2 and 3. If we restrict to pair blockers only, the maxima are 1 and 2. Allowing only inclusion-minimal triples (none containing a listed pair blocker) does not increase these maxima. These are finite abstract word banks, not asserted physical accumulating families.

Use binary color masks A=1,B=2,C=4,D=8,E=16; sum the included color bits.

* P5 all-triple witness: pivot (3,12); neighbor domains [19,28] and [12,24,19,28]; opposite domain [19,13,14,28]. Exclusive count triples (1,1,0),(3,1,0),(1,3,0). The separate maximum is 4, joint 6.
* Triangle+edge all-triple witness: pivot (3,24); neighbor domains [7,28] and [3,6,5,7,28]; opposite domain [5,7,11,19,28]. Exclusive count triples (1,1,0),(1,4,0),(4,1,0). The separate maximum is 5, joint 8.
* P5 pair-only witness: pivot (AB,CD), neighbor domains {AB,DE}, {AB,CD,DE}, opposite {AB,CD,DE}. Each pivot needs two slots jointly though each pairwise cover needs at most three in total; joint 4.
* Triangle+edge pair-only witness: pivot (AB,DE), neighbor domains {AC,DE}, all four pairs, opposite all four pairs. Neighbor forces k_DE>=3,k_AB>=1; opposite forces k_AB>=3,k_DE>=1. Joint 6, separate maximum 4.

The witnesses show the precise extra capacity cost, not failure of reconstructing an individual word.

## 3. Exact bank replay and verification

For each of the two graphs, all pairs of pivots and all compatible leaf subsets were enumerated, collapsing only subsets with the same (e,f,s) signature for that particular named relation. Keep a subset if both pivots have some partner and each leaf member has some partner (necessary and sufficient support). Take ordered products of the two allowed disjointness signatures and one opposite signature. This exhausts the banks because the three leaf domains can be chosen independently. Computed by integer loops:

|graph|alphabet|signature banks|max premium|
|---|---|---:|---:|
|P5|all triples|13262|2|
|P5|minimal triples|169|1|
|P5|pairs|169|1|
|K3+K2|all triples|8767|3|
|K3+K2|minimal triples|90|2|
|K3+K2|pairs|90|2|

Independently tested each formula against minimal feasible integer slot capacities by enumerating total L=2,...,2M and k_p=1,...,L-1. 276,954 such assignments tested, all agree. Also independently compared each single-leaf optimum with literal capacity enumeration. Reproducible core:

    TR=[sum(1<<i for i in t) for t in combinations(range(5),3)]
    def signatures(A,p,q,rel):
        U=[a for a in A if rel(p,a) or rel(q,a)]
        S=set()
        for nonempty_subset D of U:
            B={a in D: rel(p,a)}; C={a in D: rel(q,a)}
            if B and C: S.add((len(B-C),len(C-B),len(B&C)))
        return S
    for edges in [[3,6,12,24],[3,6,5,24]]:
        for A in [edges+TR, edges+[t for t in TR if all(t&e!=e for e in edges)],edges]:
            for p,q in combinations(A,2):
                D=signatures(A,p,q,lambda p,a:not p&a)
                O=signatures(A,p,q,lambda p,a:(p|a).bit_count()<=3)
                for s1,s2,s3 in product(D,D,O):
                    compute J and J_i by the displayed formula
                    record maximum J-max(J_i)

## 4. Links and scope

The three factors are individually tree-like, yet common capacity must be retained across them. [Exact Walsh selector fractional Hall coupling](https://github.com/eliottcassidy2000/math/commit/ea023c5287023c57f307f9239608340a125c7161) retains named transport rather than mere existence; [noisy three-contact witness-cover automata](https://github.com/eliottcassidy2000/math/commit/ed298aedf3330717bc2d2f2437a5ee391ccd7021) prices simultaneous obligations; [small-sheet star cochain](https://github.com/eliottcassidy2000/math/commit/232524bee8a4c43f43e5e3626e727b1f12df2e04) distinguishes gluing from one-edge consistency. The distinction also mirrors the owner's linked [eventual-truth/Collection paper](https://arxiv.org/html/2612.49117v1) in a finite model: collecting actual witnesses costs more than verifying every separate existential obligation. It does not derive the paper's infinite axiom thresholds.

Next: arbitrary pivot-domain witness count, multi-mask exact marginal counts, and whether actual physical support forces a further reduction. The source uses support validity, not a bound on witness count; this theorem does not alter its original implication or replace the negative SAT queries.
