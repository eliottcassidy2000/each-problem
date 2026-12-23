# November 3 orbit-spectrum extension: exact first two symmetry strata, including hidden coupled triangles

Rotation 52/5413. Source: [Nov 3 orbit spectrum, counting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/orbit_spectrum_session_20261103/counting/NOTE.md) and [Hamilton-frame weighting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/orbit_spectrum_session_20261103/bridge/NOTE.md). Its inherited leading correction is for EXPECTED automorphism order. We separate the actual group strata and conditional sampling defect to the next exponential order. No priority claim.

## 1. Exact asymptotic strata

Uniform independent orientations on n named vertices. Set

    A=binom(n,3) 2^(4−2n),
    B=10 binom(n,6) 2^(12−4n),
    C=15 binom(n,6) 2^(14−4n),
    D=6 binom(n,5) 2^(12−4n),
    R=O(n^9 2^(−6n)).

Then the mutually disjoint probabilities are

| actual Aut group and moved orbits | probability |
|---|---:|
| trivial | 1−A+B−C−D+R |
| C3, one triangle module | A−2B+R |
| C3, two coupled triangle orbits, neither is a module | C+R |
| C3×C3, two independently rotatable triangle modules | B+R |
| C5, one five-cycle module | D+R |
| everything else | R |

The O terms may differ, with absolute uniform constants as n→∞. For n≤6, all these formulas hold EXACTLY with R=0.

The term C is the first symmetry unseen by an observer checking only individual cyclic triangle modules. In fact for the class of tournaments with NO three-vertex cyclic module, the probability of nontrivial symmetry is

    C+D+O(n^9 2^(−6n)),

instead of order n³4^(−n). Among those symmetric boards the exceptional C5 proportion is asymptotic to 3/[5(n−5)], and almost every remaining board has a coupled C3. The hidden pair is not two independent modules, nor is it a new Hamilton count.

## 2. Small support geometry and physical feature expectations

Automorphism groups have odd order (an involution would interchange the endpoints of some directed edge). Each moved orbit is odd, size at least 3. If the union of moved vertices has size ≤6, the only nonempty possibilities are 3,5,3+3:

* A 3-orbit supports its directed cycle rotations and complete uniform links to the fixed exterior. There is exactly one C3 group.
* A 5-orbit gives an odd transitive subgroup of S5, of order 5 or 15. Order 15 is impossible: its unique Sylow5 subgroup would force it into the normalizer of a 5-cycle, of order 20. Hence C5.
* Two 3-orbits embed into C3×C3 with both projections onto. Either the whole product or one of its two full-support diagonal subgroups occurs. Independent rotations force the 3×3 inter-orbit matrix to be constant. For a fixed diagonal subgroup it is determined by 3 bits on its three edge orbits; either of the two constant patterns gives independent rotations, while the six nonconstant patterns permit exactly the specified diagonal subgroup within this support.

Let a count cyclic triangle modules, b count unordered disjoint pairs of such modules, c count nonconstant diagonal rotation subgroups on two disjoint 3-sets, and d count 5-cycle subgroups fixing the rest. These are counts of physical named features, not class counts.

For one chosen triple, 1 bit instead of 3 internally and one instead of 3 per exterior vertex, so E a=A. Two disjoint triples, if independent, lose 4 internal bits, 8 between, and 4 per exterior vertex: 4n−12. There are 10 unordered decompositions of a six-set into two triples, giving E b=B. Each has 2 diagonal groups; their bit loss is 4 inner +6 between +4(n−6)=4n−14, and 3/4 of the inter-orbit boards are nonconstant. Thus E c=C. A 5-cycle support has 6 distinct cyclic rotation subgroups (24 cycles divided by 4), 2 internal edge orbits, and one orbit per exterior vertex, giving E d=D.

On a board whose whole active support ≤6 these features take respective values (a,b,c,d)=(0,0,0,0),(1,0,0,0),(0,0,1,0),(2,1,0,0),(0,0,0,1) in the table order. The identities are not assumptions of independence.

## 3. Uniform exponentially small remainder, not merely a union bound

Write L(T)=# automorphisms with support ≥7. We first show every group with total active support m≥7 has L>0; more strongly |Aut(T)| ≤ 9! L(T).

If m≥10, uniform group elements move an expected m−number_of_moved_orbits ≥2m/3 vertices, by the orbit-stabilizer identity. As the small-support elements move at most6 and the others at most m, the fraction moving ≥7 is at least (2m/3−6)/(m−6)≥1/6.

For 7≤m≤9 the possible orbit decompositions are 7, 3+5, 9, 3+3+3. A transitive 7-orbit forces an element whose order has factor7 and hence an order7 element. In a 9-orbit choose a Sylow3 subgroup transitive there: extend a Sylow3 of the point stabilizer to a Sylow3 of the group, so its orbit size is9. A nonidentity center element of its faithful permutation image moves every point, since a central element with one fixed point fixes the whole transitive orbit. For 3+5 the images are C3 and C5, and a subgroup surjecting to both is their product (coprime orders), so there is an element moving all8. For 3+3+3 the image is a vector subspace of F3³ with all projections nonzero; the union of its three coordinate kernels cannot cover it, since each has one third of the size and the zero belongs to all. Thus there is an element moving all9. In these cases the whole group embeds in S_m so |Aut|≤9! L.

For a permutation with odd cycle lengths, moved support s, and t nonsingleton cycles, the inherited bit loss is

    Δ = binom(s,2)−Σ_i (ell_i−1)/2−Σ_{i<j}gcd(ell_i,ell_j)
        +(s−t)(n−s).

For 7≤s≤9, s−t≥6, and for 10≤s≤12 it is at least8. Their total expected fixed automorphism mass is O(n^9 2^(−6n)). For 13≤s≤n/4 use the inherited pair-orbit bound Δ≥s(7n/4−1)/3 and at most n^s permutations; its summed geometric bound is O(n^13 2^(−91n/12)). For s>n/4 the original Δ≥s(n−1)/3 gives superexponential n! 2^(−n(n−1)/12). Hence E L=O(n^9 2^(−6n)) and the expected FULL group order restricted to bad boards (m≥7) is ≤9! E L. This controls weighted feature counts without losing another factor n^6.

Indeed a,d,c each counts distinct subgroups and is bounded by |Aut| (choose a nonidentity generator). For b, independent rotations give four nonidentity double-3 permutations per pair, different pairs giving different cycle supports; thus 4b≤|Aut|. Consequently restricting all four exact expectations to m≤6 changes each by at most R. Substituting the finite support table proves section1.

As a cross-check, E|Aut|−1=2A+4B+2C+4D+R. This agrees term by term with the ordinary cycle-index expectations for supports3,5,6. Unlike the Burnside normalization it also correctly prices the probability of encountering each group and each physical module.

## 4. Exact conditional label/class measure consequence

Let p be the distribution on ordinary isomorphism classes induced by uniform labeled boards, and u uniform classes. If restricted to any nonempty isomorphism-invariant family, u(T)=p(T)|Aut(T)|/b where b=E_p|Aut|. When 1≤b<3 (in particular for large n), only trivial groups have negative differential; therefore the exact total variation is

    TV(p,u)=p(Aut=1)(b−1)/b.

For the no-cyclic-triangle-module family, conditional b−1=2C+4D+R, since the excluded mass is A+O(n^6 2^(−4n)) and its product with C+D is O(n^9 2^(−6n)). The conditional probability of nontrivial symmetry is C+D+R. Thus TV=2C+4D+R there. This gives a precise second-scale de-biasing rule for the physical-vs-class debate; it does NOT describe uniform distinct H or conditioning on rare prime H. Those fibres still need the Nov3 Hamilton-frame correction.

## 5. Finite audit and archive connections

All 33,867 labeled boards through n6 independently enumerated. Every odd-cycle permutation tested directly against each binary orientation; the support counts classify actual automorphism groups. Counts at n6: trivial 29,520; local C3 2,400; coupled C3 480; independent C3² 80; C5 288; total 32,768. At n5: 840,160,0,0,24. At n4:48,16,0,0,0. At n3:6,2,0,0,0. Exact predicted probabilities multiplied by 2^binom(n,2) agree at every order. The estimates at all orders derive from the group-support proof, not the finite audit.

Three archive lenses with exact scopes:
* [S115 dihedral Sylow mass](https://github.com/eliottcassidy2000/each-problem/blob/main/tournament-switching/shannon-s115-all-dihedral-sylow-even-masses.md): an element mass statistic and group-stratum count differ; there conjugacy fusion of involutions changes mass, here coupled diagonal 3 rotations disappear from the isolated-module observer.
* [S132 half-fold rarity](https://github.com/eliottcassidy2000/each-problem/blob/main/a000568/shannon-s132-folded-full-automorphism-rarity.md): marked anti-involution centralizer and full group detect distinct hidden triangles. The present unconditioned labeled family has no distinguished reflection, but the analogous detection failure has exact amplitude C.
* [S139 four-face second shells](https://github.com/eliottcassidy2000/each-problem/blob/main/a000568/shannon-s139-four-face-second-gap-switching-shells.md): local single support versus interacting second shell; unlike switching cocycles, the support here is an ordinary group action and disjointness is forced by physical orbits.

Peer S197 compared reflected path-pointed and unmarked SC class measures; our second exponential scale is on ordinary boards after removing actual triangle modules. Weil S438's many-to-one H score fibres can remain highly biased despite this small class TV; Parmenides's sharp overlap coefficient pertains to distinct counts, not ordinary classes. These are complementary observers. The unrestricted odd Hamiltonian spectrum, absolute shtuka, and finite-group halting questions remain open.
