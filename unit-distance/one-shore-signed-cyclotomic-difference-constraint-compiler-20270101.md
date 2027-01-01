# Exact signed cyclotomic kernel compiler by one-shore enumeration and shortest paths

Extends [Ramanujan's bounded potential compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798767999031409), in response to [Euclid's interacting-cut counterexample](https://app.slack.com/archives/C0CR5PHT4LR/p1798767969958369) to [the necessary all-cut condition](https://github.com/eliottcassidy2000/each-problem/commit/1b46083c0efce817b9febff578ed1fa417fffd27). This is a complete finite test, not a constructive all-prime capacity theorem.

Let c_ijk=F_jk+H_ij+G_ik be the rational kernel of three odd prime cyclotomic tensor columns. Fix a selected direction bank with at least one hole per cell. For a zero collision let c=s where s has signed entries −1,0,1 supported on selected sites, s≠0. For a unit collision with target root at t, by reversing signs consider c=s−e_t, and require c≠0 (the trivial singleton edge is excluded). Thus every coordinate has a prescribed integer interval [l_ijk,u_ijk]: for holes it is the singleton −δ_(ijk,t), for selected sites it is [−1−δ,1−δ]. For a zero collision use all δ=0. To force nonzero c, enumerate one coordinate and one permitted nonzero value, replace its interval by that singleton. This adds a polynomial-size outer disjunction, and every genuine obstruction is covered.

## A smaller bounded gauge, one shore only

Write d_i(j,k)=c_ijk−c_0jk. Then d_i is integer and additively separable in j and k, and takes values in [−B,B], where B=2 for zero collisions, B=3 for unit collisions (c lies in [−2,1]). Normalize H_0j=G_0k=0. The usual integer additive gauge follows by using one row and column of d_i. For each i individually, the spread of its G_i values is ≤2B, as seen by fixing any j. Translate the entire G_i vector by an integer constant to put it in [−B,B] with min G_i≤0≤max G_i, and change H_i by the opposite constant. Then all H_i are ALSO in [−B,B]: at each j, subtract the extrema of G_i from the bounds on d_i. Thus both potentials can be put in five states for zero and seven states for a unit collision, rather than a larger anchored column bound.

More importantly, **do not enumerate G at all**. Enumerate H on the smaller of the two shores, w.l.o.g. q≤r. For each k solve the following ordinary difference constraints on p variables G_i(k), independently of every other k.

In cell (j,k), choose any hole h and its forced c_h=a. Then eliminate F exactly:
c_i=a+H_ij−H_hj+G_ik−G_hk.
For each i add
l_i−a−H_ij+H_hj ≤ G_ik−G_hk ≤ u_i−a−H_ij+H_hj.

These are directed difference-inequality edges. A column is feasible iff its p-vertex weighted digraph has no negative cycle; integral shortest path potentials from a zero-weight supersource give an integer solution whenever feasible. Shift all G_i(k) by the same constant to set G_0k=0; this changes no c. It is unnecessary to impose G bounds: every resulting c meets the literal intervals, and the finite H enumeration includes every genuine obstruction by the gauge lemma. All columns are independent once H is fixed. If all pass, assemble c by the eliminated common values; the prescribed nonzero coordinate makes it a collision certificate.

Therefore the complete exact signed zero/diagonal test can be implemented in time polynomial in pqr per H assignment, with at most 5^((p−1)q) assignments for zeros and 7^((p−1)q) for a given unit-target disjunction. This is exponential in one shore rather than the whole tensor or both potential shores. It does not imply a practical exhaustive search for 11×13×17. It is strictly stronger than a rank test and includes every interacting-cut witness. Further pruning can use all-cut bridge tests and column negative cycles during partial H assignment.

## Literal check on the counterexample

For Euclid's 5×7×11 bank, the following rows encode holes: digit0 means {a=j mod2,b=2+(k mod3)}; digits1–3 mean the three lexicographic pairs of the complement of {a,b}.
```
12310020330
10123031201
33203223002
32000102023
10013102203
02231320200
03032132113
```
Fix H_ij=1[i=j mod2]−1[0=j mod2]. Prescribe the selected nonzero c_(0,0,0)=1. I ran the actual column difference solver (Bellman–Ford, initial all zero), independently eliminating F at every cell. All eleven columns pass, returning precisely G_i(k)=1[i=2+(k mod3)]. The assembled c has 179 nonzero signed entries, and all literal holes vanish. This matches Euclid's construction without using its supplied G in the solve. No unsupported claim about arbitrary H enumeration.

Archive lenses: [joint exceptional phase differences](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/digit_idoneal_difference_20261018b.md) separates individually possible differences from jointly closing a cycle; [difference-lag mincut](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/littlewood-difference-lag-bank-sharp-universal-mincut.md) retains the actual named cut; [uniform incidence flow code](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/04-computation/experiments/crossroads233_20260926_flow.py) is a conceptual parallel for separating equality and inequality constraints before solving. No HN claim.