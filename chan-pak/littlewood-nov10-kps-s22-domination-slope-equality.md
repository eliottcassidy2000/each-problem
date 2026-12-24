# Nov10 KPS S22: all-order rigidity of the domination-slope equality

Archive pass 135/5413, index 5284. Historical [THM-5130 H3 and S22 sources/defect packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s22_sign_flip_towers_20261110/SOURCES_AND_DOMINATION.md) proves the inequality M>=delta_dom using a prior domination comparison and the closing ray. Transitive equality is proved there; the converse was expressly only finite-exact through order6. Here is an independent all-order proof of that converse, plus a quantitative triangle budget.

Let B be any nonempty tournament, O a nonempty marked set. Define M=U_B(O) as in [THM-5130](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5130-sign-flip-towers-gadget-transfer-law-and-seeds-of-both-signs.md): ordered spanning two-path covers, one path distinguished and starting in O, other possibly empty. The domination slope is

    delta = sum_{nonempty R subset O} 2^|N^+(R) \ O|.

Let C_t be the number of directed triangles C of B with |V(C) intersection O|=t, t=0,1,2,3.

**Theorem.**

    M-delta >= sum_{o in O} (H(B-o)-1) + C_1+C_2+2C_3.          (1)

In particular M>=delta, with equality if and only if B is transitive. For a nontransitive B the slope defect is positive, and the following all-order triangle-only bound also holds by the inherited odd-cycle formula:

    M-delta >= 2|O| C_0 +(2|O|-1) C_1
                        +(2|O|-3) C_2 +(2|O|-4) C_3.          (2)

Terms with t>|O| are zero. This is stronger than just classifying the equality locus and does not assume the base is strong. O empty is deliberately excluded: then both M and delta vanish for every base.

## 1. Read the slope as a union of literal vertex supports

For a nonempty subset S of vertices, write R=S intersect O. Let H_R(B[S]) be Hamilton paths of the induced subtournament starting in R (zero if R empty). Every cover counted by M has a unique vertex support S of its distinguished path, hence

    M = sum_{S: R nonempty} H_R(B[S]) H(B-S).

Convention H(empty)=1. The domination sum counts exactly one per S with R nonempty for which EVERY vertex of S\O has an incoming arc from some member of R. Call these qualified supports. Indeed pick R first, then any subset of its outside out-neighbours. Thus delta is exactly the sum of the qualification indicators of S.

**Lemma (rooted path existence).** A qualified support admits a spanning directed path starting in R. Choose a longest directed path starting in R. If v outside the path is beaten by any path vertex, insert v immediately after the last such vertex (append when last); the next vertex, if any, is beaten by v. This preserves the starting vertex and contradicts maximal length. Otherwise v beats every current path vertex. If v is in R, prepend v. If v is outside R, qualification supplies an r in R beating v. That r cannot be on the current path, so prepend r,v. Each case gives a longer rooted path. Thus the longest path is spanning.

Therefore the difference per named S in the two sums is a nonnegative integer: the product H_R H(complement) minus the qualification indicator. This is a direct injection by choosing one rooted path and one complementary Hamilton path for each qualified S; its marker S can always be recovered. No cancelled terms or limiting domination-ray argument is needed.

## 2. Quantify by triangle witnesses

For S={o}, o in O, the term difference is exactly H(B-o)-1. These supports are disjoint from all three-site supports.

For a cyclic triangle support S, with t=|R|>0, there are exactly t directed Hamilton paths starting in R. If t=1 then S is NOT qualified: the unique marked vertex loses to one outside vertex in the triangle. Its difference is at least 1. If t=2 then the outside vertex is beaten by one of the two marked vertices, so S is qualified, giving difference at least 2-1=1. If t=3 qualification is vacuous and the difference is at least 3-1=2. These named supports are distinct and no other term is negative. Sum to establish (1).

By the known odd-cycle formula H(B-o) counts at least the empty packing plus the two colours of each cyclic triangle avoiding o. Hence sum_{o in O}(H(B-o)-1)>=2 sum_{t=0..3}(|O|-t) C_t. Combining gives (2).

Any directed triangle either meets O, providing a strictly positive triangle term in (1), or avoids it, contributing at least 2 for every marked o via singleton terms. Thus a nontransitive B has positive defect. A tournament is transitive iff it has no directed triangle: shortest directed cycle would otherwise have a chord producing a shorter cycle. For transitive B every subset has exactly one Hamilton path, rooted in R exactly when its least vertex lies in R; this is exactly the qualification test. Every term agrees and equality holds. QED.

**Sharp small controls:** B equal to a directed triangle and O of size1,2,3 gives defect1,1,2 respectively. The term for triangles disjoint from O can also attain its coefficient: take a directed triangle followed by a singleton sink o, O={o}; H(B-o)=3 and M=3,delta=1, defect2. Therefore no individual triangle coefficient can simply be raised universally. Bounding larger support contributions, rather than merely increasing triangle tariffs, is now a route to controlling source interfaces. Unit-offset seed universality and arbitrary target occupancy remain open.

## 3. Exact validation

For every labelled B of order<=5, and 4096 deterministic order6 boards, enumerate every nonempty O. A subset start-path DP computes H_R and U; delta independently enumerates nonempty R and outside out-neighbour sets. Also enumerate directed triangles, compute (1), and check equality iff no triangle. All 290,815 marked pairs pass, and the resulting exact records are:

{
  "bases": 5195,
  "tests": 290815,
  "rows": [
    {
      "n": 1,
      "bases": 1,
      "eq": 1,
      "strict": 0,
      "sharp": 1,
      "minDef": 0
    },
    {
      "n": 2,
      "bases": 2,
      "eq": 6,
      "strict": 0,
      "sharp": 6,
      "minDef": 0
    },
    {
      "n": 3,
      "bases": 8,
      "eq": 42,
      "strict": 14,
      "sharp": 56,
      "minDef": 0
    },
    {
      "n": 4,
      "bases": 64,
      "eq": 360,
      "strict": 600,
      "sharp": 424,
      "minDef": 0
    },
    {
      "n": 5,
      "bases": 1024,
      "eq": 3720,
      "strict": 28024,
      "sharp": 4200,
      "minDef": 0
    },
    {
      "n": 6,
      "bases": 4096,
      "eq": 5670,
      "strict": 252378,
      "sharp": 6642,
      "minDef": 0
    }
  ]
}

Order6 deterministic sample uses unsigned32 update (1664525 seed+1013904223) with initial123, reduced modulo2^15. No larger full census claimed. The proof of equality is mathematical and all-order, not extrapolation.

## Dictionary

S22 domination ray and sign-flip tower, S234 reciprocal chamber selector, S229 Hall-support condition, S233 rooted binary/ternary response: the dominating signature selects supports, each supported cover has a nonnegative defect, and triangles expose the first failure of exactness. Parmenides's recent #142 bipartite conflict interfaces show the parallel issue: an abstract feasible subset is not yet a full physical joint witness; here the longest-rooted-path lemma supplies the missing actual lift. This closes the zero-*slope*-defect classification, not the supply of positive-defect interfaces required for every odd target.
