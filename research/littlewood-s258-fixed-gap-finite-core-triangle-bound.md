# S258: a triangle budget and complete finite core for every one-vertex gap

Pass 164/5413, 2026-12-24. Source [S258 exact endpoint capacity and +2 classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session258_endpoint_seed_20261111/endpoints/PROOF.md). The source proves H(T+v)=H(T)+2q(X), q the positive weighted directed cut, and classifies q=1. We extend this to a general finite decision theorem for the entire fixed-gap spectrum, with explicit q=2,3,4 classifications. This addresses actual one-vertex extensions; unrestricted Chan–Pak remains open.

## 1. Every positive cut pays for every triangle

Let T have a cut X,Y with q>0, capacity A_ab defined by directed simple paths on an even number of old vertices from a to b, weighted by H of their complement (empty count1). Denote by E the set of original arcs crossing X->Y and m=|E|>=1. Let I count directed triangles internal to either shore, and t_e count cross-shore directed triangles containing e. Each cross-shore triangle contains exactly one original X->Y arc, so T_cross=sum_e t_e.

We prove the stronger budget

    q >= m + m I + sum_(e in E) binom(t_e,2) >= I+T_cross.

Fix e=a->b. Its direct two-vertex path contributes H(T-{a,b}), at least 1+2D_e, where D_e is the number of directed triangles avoiding both endpoints, by the inherited positive odd-cycle expansion.

Every internal triangle containing a (respectively b) gives a different four-vertex crossing path: x->y->a->b (respectively a->b->x->y), ordering the triangle cyclically. Each such path uses precisely e as its sole X->Y arc. Write I_e for the number of these triangles. The remaining I-I_e internal triangles avoid a,b, and are included in D_e.

Finally take two distinct third vertices c,d of cross triangles on e (so b->c->a and b->d->a). If both are in X, use the uniquely oriented arc between them and then ->a->b. If both are in Y, use a->b and then the uniquely oriented arc between them. If they are on opposite shores, use c_X->a->b->d_Y. All are four-vertex paths with sole crossing e. These binom(t_e,2) paths are distinct, and distinct from internal triangle paths: for same-X third vertices both dominate a rather than making an internal triangle with a; same-Y analogous. Contributions from distinct e never overlap. Thus

    q >= sum_e (1+2D_e+I_e+binom(t_e,2))
      >= m + m I + sum_e binom(t_e,2).

Since 1+binom(t,2)>=t for every nonnegative integer t, the claimed bound follows. In particular the entire parent contains at most q directed triangles, even though the cut sees only paths crossing in one direction. This is a nontrivial restriction for every positive gap.

Every vertex in a nontrivial strong component lies in a triangle: the vertex's in- and out-neighborhoods both occur inside that component, and if there were no arc from out to in it could not reach any in-neighbor. Consequently at most 3q vertices belong to nontrivial strong components.

## 2. An exact, all-order finite fixed-gap core

Every path contributing to q has even length in vertices, say 2l, from X to Y. For each disjoint internal pair of positions (1,2),(3,4),...,(2l−3,2l−2), indexed starting at0, build one additional crossing path:
- if its odd-position vertex belongs to Y, use the even-vertex prefix from position0;
- otherwise if the even-position vertex belongs to X, use the even-vertex suffix to position2l−1;
- otherwise the adjacent pair itself crosses X->Y.

These l−1 paths are different from one another and from the full path (prefixes have distinct ends, suffixes have distinct starts, adjacent pairs are disjoint internal pairs; neither prefix nor suffix is an internal pair). Every such path contributes a positive integer. Hence l<=q, and every crossing path has at most 2q vertices. There are at most q contributing paths total.

Retain every vertex in a nontrivial SCC of T, and every vertex belonging to any contributing path. The resulting induced tournament T' has at most

    3q+2q² vertices.

Its inherited cut has EXACTLY q and the same H as T: every omitted vertex lies in a singleton SCC and hence cannot participate in an odd cycle of T or of any complement of a retained path; removal preserves all those Hamilton counts by the positive cycle formula. All original contributing paths were retained, and taking an induced subtournament creates no new paths. Thus both H and the full cut sum survive exactly.

**Theorem.** For every fixed q>=1, the complete set of integer pairs (H(T),H(T)+2q) realizable by a one-vertex extension is finite, and is decidable by enumerating labelled tournaments of order at most 2q²+3q with their cuts. Every accepted pair comes with a literal witness. This is not an efficient bound or an algorithm for unrestricted Chan–Pak: q is fixed, and the theorem does not guarantee any particular large target.

The exact compression is important: simply deleting all transitive padding could lower q, or erase the only crossing arc.

## 3. Much smaller test for the upper end of small gap spectra

Write the SCCs in their transitive order, nontrivial factors S_i with H_i, overall H=product H_i (including singleton factors1). If a cut splits S_i, paths entirely inside S_i contribute at least (H/H_i) lambda_i, where lambda_i is its minimum positive directed cut capacity. This contribution is exact when the cut outside S_i is the earlier-SCCs-in-Y, later-SCCs-in-X pattern: paths cannot travel backwards through the total SCC order. Distinct SCC internal paths give disjoint contributions.

If no SCC is split, take any original crossing e between a complete component A in X and later component B in Y. Summing the two-vertex contributions over all |A||B| arcs gives

    (H/(H(A)H(B))) (sum_a H(A-a))(sum_b H(B-b)) >= H.

The last inequality uses deletion of the first vertex of each Hamilton path (injection to the named deletion-path list). Thus any positive gap with H>q requires a split strong factor, and

    H <= q * H_i/lambda_i.

For completeness, every strong n-vertex tournament has at least n-2 directed triangles. To see this, a strong tournament with n>=4 has a strong n-1 subtournament: choose a largest proper strong subset S of size>=3. If a vertex outside has mixed arcs to S, adding it remains strong. Otherwise all outside vertices are in one of the two uniform shores, and strong connectivity forces a backwards arc from a dominated vertex b to a dominating vertex a. Adding both gives a strong subset; maximality forces exactly two outside vertices. In that case replace any one vertex of S by both a,b: the cycle a->(every remaining vertex of S)->b->a makes that n-1 set strong. Induct, using at least one triangle through the removed vertex. Thus a split factor with lambda_i<=q has n_i<=q+2 by Section1. Only small strong components, not the full core bound, are needed to exclude high H values.

## 4. Complete gaps 2,4,6,8 in ordinary H

Literal exhaustive catalog of labelled strong tournaments with at most four directed triangles, orders3..6, gives the following minimum lambda over every source with that H and triangle cap:

    H        3  5  9  11 13 15 17
    min λ    1  2  3   4  5  5  5

No other H occurs in that catalog. The all-order bound of the previous section proves this finite census covers every split factor relevant when q<=4. For H>q an outside component product H/H_i is a positive odd integer <=q/lambda_i. Only lambda_i=1 allows a nontrivial outside factor when q<=4; it gives H=9 with outside factor3. Thus the only candidate parents at q=1,2,3,4 are respectively {1,3}, {1,3,5}, {1,3,5,9}, {1,3,5,9,11}. The inherited forbidden H7 removes H3 at q2 and H1 at q3.

There is one more exact exclusion: H3,q4. A tournament with H=3 has a single cyclic-triangle SCC (no other nontrivial SCC), hence is TT_a -> C3 -> TT_b. If the cut does not split C3, it remains a module in the child. The S253 mod3 substitution theorem makes its child H divisible by3, whereas 3+8=11 is not. If the cut splits the triangle, the internal contribution is exactly1. A prefix singleton in X is wrong, a suffix singleton in Y is wrong. Every wrong prefix vertex yields at least 2|Y intersect C3| different crossing paths ending in the triangle, namely a length-two arc and a length-four path going through the three triangle vertices and ending at the chosen port. Each wrong suffix vertex similarly yields 2|X intersect C3| distinct paths starting in the triangle. Thus two or more wrong vertices already give q>=5. One wrong prefix can occur with q<5 only when the triangle has a single Y vertex; a wrong suffix is dual. If such a wrong prefix is not last in the prefix, there is a later (correct) prefix vertex in Y. Their direct crossing capacity is H(C3)=3, giving q>=6. If it is last, all crossing paths are exactly the one internal and its two paths to the unique triangle Y port, giving q=3. The suffix case is dual. No wrong vertex gives q=1. Therefore q4 is impossible at H3, at any order.

The COMPLETE parent-count sets for the first four positive increments are

    Delta H=2: {1,3}
    Delta H=4: {1,5}
    Delta H=6: {3,5,9}
    Delta H=8: {1,5,9,11}.

Literal witnesses (n, forward-arc mask in lexicographic pair order, selected X bitmask) for each accepted pair:

    q1 H1 (2,0,2); H3 (3,2,1).
    q2 H1 (3,0,4); H5 (4,4,1).
    q3 H3 (4,2,11); H5 (4,4,6); H9 (5,8,2).
    q4 H1 (4,0,8); H5 (4,4,4); H9 (5,8,1); H11 (5,12,2).

In particular no parent of count above11 can grow by 8 in one birth, even if it has many unselected vertices or lacks symmetry. The +2 archive bound is correctly recovered. These finite lists are not extrapolated to larger q.

## 5. Reproducible exhaustive small catalog

The following Python pseudocode uses integer subset endpoint counts, then enumeration of even-vertex paths. It is included to make the finite step independently checkable; the all-q core theorem is purely combinatorial.

    for n in range(1,7):
      for mask in range(1 << (n*(n-1)//2)):
        A = orientation_matrix_lexicographic_forward_bits(n,mask)
        H = subset_endpoint_DP(A)  # H[0]=1, end[{i},i]=1, end[M,i]=sum_j end[M-i,j]*A[j,i]
        T = sum(H[(1<<i)|(1<<j)|(1<<k)]==3 for i<j<k)
        cap = zero_matrix(n,n)
        def extend(start,last,M,length):
          if length%2==0: cap[start,last]+=H[full_mask^M]
          for j not in M with A[last,j]: extend(start,j,M|(1<<j),length+1)
        for i in range(n): extend(i,i,1<<i,1)
        cuts = [sum(cap[i,j] for i in X for j not in X) for proper_nonempty_X]
        if n>=3 and all(cuts) and T<=4: record H[full_mask],min(cuts)
        for X,q in named_cuts: if q>0: verify T<=q

The literal JS implementation enumerated 33,867 labelled profiles, 2,063,284 proper nonempty cuts and 2,044,814 positive-cut triangle-budget checks, plus retained the listed minimum and witness masks. All passed. No unbounded exact-gap search was required to certify q<=4 because of the stronger split factor bound and the H3 exclusion.

Three archive mechanisms: THM-5071 positive odd-cycle packs, S258 weighted endpoint cut, S253 mod3 universally absorbing substitution residue. Gauss's S246 global rank-one ideal result also illustrates why common-divisor loss is not enough: here every positive gap preserves an actual triangle budget and forces finite cores, independently of scalar H. No one-birth universality or global conjecture is claimed.
