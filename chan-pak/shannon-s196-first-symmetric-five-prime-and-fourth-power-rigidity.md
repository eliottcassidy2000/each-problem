# S196 continuation: the first symmetric 5p stratum and fourth-power rigidity

2026-12-24. **Proved all ambient orders from finite complete orbit charts and elementary counts.** Extends [S196 symmetry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/symmetry/PROOF.md) and [first symmetric 7p](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/orbit-spectrum/PROOF.md). The unrestricted spectrum is still open. We give an analogous exact classification for 5p (prime p>=5; H=15=5*3 is a separate symmetric case), and stronger prime-power rigidity.

## 1. A foreign-prime obstruction at every order-five module

A nontrivial order-five automorphism has five-cycles and fixed points. Each five-cycle induces the regular cyclic five-tournament C (all four skew connection sets isomorphic), H(C)=15. Let P_C(d) count spanning paths in d labelled bins with empty bins allowed. By the odd-cycle packing formula used in S193, C has five directed triangles and two Hamilton cycles (the latter follows from H=15), so

    P_C(d)=d^5+10d^3+4d.

Every integer evaluation is divisible by 15: mod5 use d^5=d; mod3 use d^5=d^3=d. Thus the gcd of ordered nonempty cover counts F_j is exactly15 by binomial inversion and P(1)=15. If C remains a module in any tournament, decompose every Hamilton word into maximal runs inside C. For each external skeleton with j such runs, permissible internal fillings are exactly the F_j ordered nonempty covers, because every external vertex sees C uniformly. Thus all such tournament counts are divisible by15.

Consequently any tournament with a five-order automorphism and 3 not dividing H must contain at least two five-orbits with **nonuniform inter-orbit seam**. Indeed fixed vertices have uniform adjacency to each orbit, and if every inter-orbit seam were uniform every five-orbit would be a module. This general foreign-prime argument is stronger than the earlier one-orbit size lower bound.

## 2. Exact two-orbit and fixed-point charts

Label both orbits Z/5, with the automorphism translating both by one. For each orbit choose two bits to fix the signs of step1 and step2; step4 and step3 have the opposite orientations. For the cross seam select an arbitrary subset of Z/5: A_i->B_j precisely when j-i is in it. This gives all 4^2*32=512 charts, 32 uniform and 480 nonuniform. Exact counts, with multiplicities of labelled charts:

| H | multiplicity |
|---:|---:|
|225 (uniform)|32|
|8175|80|
|8245|40|
|8265|40|
|15395|80|
|15465|120|
|15505|40|
|15565|40|
|15745|40|

Every nonuniform chart is strong, since both orbits are strong and the seam has arcs both ways. For a fixed vertex mixed on such a ten-vertex chart, its incidences are uniform to each orbit, so it beats exactly one of the orbits. The exact complete 960 eleven-vertex extensions have minimum H=30035. Independent forward and terminal-removal subset DP gave identical spectra/minimum. These finite values are used only through the all-order reduction below.

## 3. All-order complete 3-free strata below 24525

**Theorem.** If 3 does not divide H(T), H(T)<24525, and there is an order-five automorphism, then the sole nontrivial strong component is precisely one of the nonuniform two-orbit charts with counts

    8245, 15395, 15505, 15565, 15745.

Conversely all these charts and arbitrary singleton padding realize their stated counts with order-five symmetry.

Proof: the previous foreign-prime obstruction forces a nonuniform pair O, of H>=8175. It lies in a strong component S. A third five-orbit anywhere implies H(T)>=15*8175 by disjoint induced product monotonicity, beyond the bound. Thus every other vertex is fixed. If S properly contains O, either a mixed fixed vertex on O exists, giving H>=30035, or O is a module in S. The latter case gives a two-singleton cyclic ear (strongness) and H>=3H(O)>=24525. Both impossible. So S=O. Additional nontrivial SCCs multiply H by at least3, again impossible. Filter the exact table above by 3 not dividing H. QED.

This implies 5^j rigidity for every 1<=j<=6: any nontrivial automorphism has order divisible by5, but none of the five admissible chart values are powers of5, and 5^6=15625 is below24525.

**Exact first 5p atom, p prime >=5.** It is 15395=5*3079. For p=5, archive order-five and foreign-prime bounds exclude25. For p=7, any order-seven automorphism has an orbit with H>=175>35. For p>=11, S196's cubic threshold q(q²+11)/12 excludes order-p symmetry at H=5p. Therefore any nontrivial symmetry in such a stratum must contain order5. The complete table below15395 leaves only8245=5*17*97 among the 3-free counts. 3079 is prime by trial division through55; thus 15395 is the minimum, not just the lowest one found at order10.

## 4. Ordinary and converse-merged equality classes

In all five 3-free ten-vertex strata, |Aut|=5. Factorizations of the quotients H/5 are

    8245/5=17*97,
    15395/5=3079,
    15505/5=7*443,
    15565/5=11*283,
    15745/5=47*67.

Only the third allows another prime dividing 10!, namely7. In that case a group of order35 must be cyclic by Sylow (both Sylow subgroups normal); a permutation of order35 needs at least12 vertices, impossible. Thus all groups are exactly C5.

Any isomorphism between two charts normalizes this unique cyclic subgroup and hence maps each orbit by x->s x+t, with common s nonzero in F5, separate translations for the two orbits, and optional orbit-swap. This group of chart transformations has size 4*25*2=200; stabilizer size5 gives exactly40 charts per ordinary class. The five strata therefore have respectively 1,2,1,1,1 strong ordinary classes. The singleton classes are self-converse. At15395 the two classes are distinct converses: use witness outgoing rows

    [184,337,643,294,588,342,653,314,597,171].

Its converse is [838,684,376,721,419,649,306,581,170,340]. Checking the 200 affine/swap transforms yields40 distinct images, none the converse. This completes the equality class proof.

For every n>=10, a stratum with c strong types therefore has c(n-9) ordinary classes with order-five symmetry, and none at n<10. For each of the four one-core strata, exactly one class is self-converse at even n, zero at odd n (the singleton padding must split equally). The 15395 stratum has no self-converse class at any n, and n-9 converse-merged classes. These are counts only in the specified symmetry sector, not the total H strata.

## 5. All prime fourth powers p>=5 are automorphism-free

The p=5 case is stronger (through exponent6) above. For p=7 and H=2401 any order-seven automorphism has exactly one seven-orbit (two force at least175²); this orbit is a module. If its strong component is just that orbit H is175 or189, neither can divide2401. If its quotient has order3 the exact count is2163 or2205, neither can divide2401. At quotient order>=4, S196's marked strong-four lemma and table force H>=4151. This proves rigidity at 7^4, and the same reasoning covers seventh-prime cubes. For p=11 and13 the complete cyclic orbit enumerations give minima92411 and3669497, exceeding p^4; independent exact subset tables reproduced both. For p=17,19 we use a small **lower-bound** certificate, not a full exact H census: enumerate skew connection sets modulo multiplicative scaling, respectively16 and30 canonical sets; count p^3+1 distinct directed Hamilton words starting at0 by DFS. All reach that threshold (78,624 and205,800 literal rooted words), whose cyclic translates imply H(O)>p^4.

For every q>=23 prime, no enumeration is needed. In a regular q-tournament put c=q(q²-1)/24 and t=(q²-1)/8. The triangle count is c and each vertex lies on t triangles (count arcs from its out-shore to its in-shore; regular degrees give exactly t). The number of unordered disjoint triangle pairs is at least binom(c,2)-q binom(t,2), by a union bound on shared vertices, allowing multiple subtractions. Thus the odd-cycle packing formula gives

    H(O) >=1+2c+4[binom(c,2)-q binom(t,2)]
          =1+q(q²-1)²(q-9)/288+q(q²-1)/4.

Divide the leading displayed term by q^4 to get q(q-9)(1-1/q²)²/288, increasing for q>=23 and already greater than1 at23. Thus an order-q automorphism forces H>q^4. Since the automorphism order divides H and Cauchy's theorem supplies an order-p element for any nontrivial symmetry of H=p^4, all prime fourth powers p>=5 are rigid. The same proof covers powers p^j for j=1,2,3 using the smaller target and the elementary small-p cases. This is a witness restriction, not a proof that all such scalar H occur.

## 6. Archive routes and reproducibility

* [March S76 tiling-code weight distribution](https://github.com/eliottcassidy2000/math/commit/5268de1cd863b2bbbe74994a8dda2fb834b13db3): a weight class needs a physical checksum. The extra foreign 3-adic content is what forbids a whole symmetry sector here.
* [June 4 monad S7 unlock table](https://github.com/eliottcassidy2000/math/commit/7265ce85662aa4a764da83f1d92fd964c872e193): distinguish first unlock at finite order from all-order exclusions. The present finite orbit tables become all-order by monotonicity and the fixed-point/ear thresholds.
* [July 20 S175 monodromy-fiber motif](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2630-from-boxeph-2026-07-20-boxeph-s175-thm-1605--the-to.md): a preserved orbit product can hide a nonuniform seam. The present automorphism chart has actual affine common-multiplier transport and a rigorously determined orbit fiber; no claimed nullcone proof is needed.
* Peer [Cauchy's all-induced-support zeta](https://github.com/eliottcassidy2000/each-problem/commit/ccc120f6c7c4d025a95debfafb1064cb3d5dd8eb) suggests retaining the cycle supports so the foreign-prime obstruction is not lost when summing H alone; [Klein's chirality family](https://github.com/eliottcassidy2000/each-problem/commit/04cccfe1779da56d0de5976e78a20e4bf1cfb4da) suggests requiring actual affine transport rather than scalar or spectrum equality.

Replay: enumerate the 512 physical charts as described, then each of the 480 nonuniform charts with both possible mixed extra fixed vertices. For every graph use DP[mask,last]=sum of DP[mask minus last,prev] over legal incoming prev, singleton initialization1, final sum over last. Independently forward-insert last vertex along outgoing arcs. For the p17/19 lower bound, enumerate all 2^((p-1)/2) skew connection sets, normalize by taking the smallest bitmask over all multiplicative translates, retain one representative; DFS from zero over unused out-neighbors, stop after p^3+1 complete words. For 15395 class distinguishability, explicitly transform the ten rows by all maps (block,x)->(block XOR swap,s*x+t_block). All stated finite values follow from these elementary reproducible checks; no random sampling is used for any equality or exclusion theorem.

Next: test the 5^7 symmetry boundary beyond this complete range, especially the eleven-vertex chart and primitive five-contact context; alternatively extend the foreign-prime module-profile criterion to other cyclic prime orbit inventories.


**Archive attribution update (S197 rotation):** [S197 PRIME_CUBES](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/orbit-wildcard/PRIME_CUBES.md) already established prime-cube rigidity through a Busch bound and the same small orbit census. The j<=3 conclusion here therefore reproduces prior work, while the j=4 extension, order-five foreign-content argument and complete low 5p classification are the new contributions of this packet.
