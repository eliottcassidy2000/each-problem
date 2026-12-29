# Transfer 549 — all-order cycle ceiling for cyclic three-block substitutions and strong score-fiber distortion

Source: chronological index 5196, opus 2026-11-04 S73 [audited archive](https://github.com/eliottcassidy2000/math/commit/4884563b3211a656f42c36d640ad65b29af31ccc), [single-cycle-floor report](https://github.com/eliottcassidy2000/math/blob/4884563b3211a656f42c36d640ad65b29af31ccc/05-knowledge/results/single_cycle_floor_crevasses_lorentzian_joins_20261104.md). The full cycle-ceiling conjecture H>=f(n)+2(hc-1) remains open beyond its finite tests. This transfer proves it for an unrestricted family of cyclic substitutions.

## 1. Exact sharp lower floor in the cyclic three-block family

Let J=C3[A,B,C], with each block nonempty and A->B->C->A. Interiors arbitrary. Write a,b,c for their sizes and n=a+b+c. Such J is strongly connected even when the individual blocks are not. Write h_X=H(X), P_r(X) for the ordered nonempty r-path covers, zero when r>|X|. Put U_r=P_r(A)P_r(B)P_r(C).

**Theorem.** H(J)-2hc(J)>=2^(n-2)-1, with equality exactly when two blocks are singletons and the third is transitive. Hence the archive's cycle ceiling H(J)>=f(n)+2(hc(J)-1) holds for this family at *every* order: the two-singleton transitive example has H=2^(n-2)+1, so the global strong minimum f(n) is no larger. No assertion for a higher prime quotient follows.

Proof: each spanning directed cycle visits the blocks in alternating circular runs along A,B,C. It has equally many r>=1 runs in each; selecting an A-run at which to start the record gives r ordered cover presentations. Therefore hc(J)=sum_r U_r/r. A Hamilton path can have equal run counts as well, with 3 choices of starting block; these contribute exactly 3 U_r. Unequal-run paths contribute extra nonnegative terms. Thus

    H(J)-2hc(J) >= sum_r (3-2/r) U_r.

For a,b,c>=2, P_2(X)=sum over nonempty proper S H(X[S])H(X[X-S]) >=2^|X|-2 >=2^(|X|-1) by Redei. Hence the r=1,2 terms alone yield >=1+2*2^(n-3)=1+2^(n-2), strictly stronger than the claimed floor.

If a singleton is present, rotate so C is a point. The only spanning run patterns are the three rotations of ABC, the ABC A and BCA B shapes, and ABC AB. Consequently hc=h_A h_B, and the EXACT identity is

    H-2hc=(h_A+P_2(A))(h_B+P_2(B))
         >= (2^a-1)(2^b-1)
         >= 2^(a+b-1)-1.

The last difference is (2^(a-1)-1)(2^b-2), so equality requires another singleton. For the remaining block equality forces H=1, hence transitivity (a directed triangle has three paths and each extends under repeated vertex insertion). Transitive blocks attain the lower bounds for every subset. The equality claim follows.

A further corollary: with all three block sizes >=2, regardless of interiors, the strict estimate H-2hc>=1+2^(n-2) rules out equality in the global cycle ceiling.

## 2. Strong score fibers: bounded return construction

Peer's [order-six polynomial-width score fiber](https://github.com/eliottcassidy2000/each-problem/commit/2aca00985d15d164b8418705367f8ab8a99978c4) has sorted score vector (1,1,3,3,3,4) and H=19,23,27 in labeled multiplicities 720,720,240. An exhaustive 32768-mask DP confirms the *joint* profile (H,F_2) is exactly (19,256),(23,272),(27,288) with those same multiplicities. Here F_2=2H+P_2 counts two colors allowing empty slots; masks 26,147,176 in pair convention 1=i->j for i<j witness the three values.

Form L as an ordinal sum of m independently chosen six-site founders. Attach two points x,y with L->x->y->L. This is a one-return-arc perturbation of y->L->x, so the number of extra vertices is exactly two. Every constructed board has the same sorted score vector of length N=6m+2: the old concatenated scores shifted by one, plus 1 and 6m. Crucially *every tournament realizing that entire score vector is strong*, not only the constructed subfamily. The extreme scores 1 and 6m are unique and are respectively smallest/largest. For any proper prefix of k smallest scores, the prefix contains x and k-1 old scores (k<=6m+1), with sum at least 1+binom(k-1,2)+(k-1)=binom(k,2)+1. Thus no proper vertex subset has zero outgoing edges; any nonstrong tournament would have a sink SCC and equality for its score sum.

The one-singleton run identity above, now with both x,y singletons, yields H(J)=3H(L)+P_2(L)=F_2(L)+H(L). The ordinal sum multiplies both H and F_2 exactly, since all induced subtournament paths concatenate through the blocks in their fixed order. Thus the subfamily has exact heights

    256^i 272^j 288^k + 19^i 23^j 27^k,   i+j+k=m.

This proves an exponential strong score-fiber distortion at every N=6m+2: ratio of maximal to minimal H in the full score fiber is at least (288^m+27^m)/(256^m+19^m)=(9/8)^m(1+o(1)). It does NOT classify the entire strong score-fiber spectrum (the edge x->y need not be present in every score realization). The subfamily's named arc forces it to be the literal wrapped ordinal chart. This answers the strong extension question without assuming score-constrained all-board reconstruction.

Replay for joint profiles: standard endpoint-subset recurrence with H(empty)=1; set F_2=sum_{S subset V} H(S)H(V-S). Enumerating all 6-site labeled tournaments gives exactly the three displayed joint cells. In the chosen pair bit convention the direct controls are mask26: (19,256); mask147:(23,272); mask176:(27,288).

Three archive lenses: [Landau score constraints](https://github.com/eliottcassidy2000/math/commit/a3dc8c8102b004776e1a8ed54d3b0b3aa187567a), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Related prior constructions: [five-site strong-angle wrapper](https://github.com/eliottcassidy2000/each-problem/commit/97dae49fddeb1195b61a7ea02407c28a0ff36167) and [strong profile-blind storage](https://github.com/eliottcassidy2000/each-problem/commit/b53e2298188727a463c7c05bc54052f503c086aa). Here strict Landau prefixes certify the whole score fiber, not merely the wrapper. The full Chan--Pak spectrum and unrestricted cycle ceiling remain open.
