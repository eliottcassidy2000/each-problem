# S11: real-rootedness fails at the first possible order, even for full odd-cycle conflict graphs

Transfer799, manifest31, opus:2026-03-05:S11, pinned [b14bb211](https://github.com/eliottcassidy2000/math/commit/b14bb211a7696fb529c6e023beeee8f94b8ce539). Actual source draft zero-free-subdivided-claw-research.md, section 8 and session diff read. The archived tests sampled up to 15 sites and found no nonreal roots in the triangle-only polynomial; universal real-rootedness was left as a conjecture. Both triangle-only AND full odd-cycle versions are false, starting at exactly nine physical sites. The following infinite strong family provides a proof by a single marked return arc, with no numerical root evaluation.

## 1. Construction

Let T_r (r>=3) be the ordered join of r disjoint directed triangles A_1,...,A_r: all cross-shore arcs point from lower index to higher. Choose a in A_1 and c in A_r, and reverse just the arc a->c to c->a. The resulting tournament is strongly connected: travel forward in shore index via the original cross arcs and return from c to a, using a cyclic shore to reach or leave the special site where necessary. Each shore is still a directed triangle.

Every directed cycle of T_r is either one of the r old triangles or uses the single return arc c->a. In the latter case traversing the remaining cycle from a to c uses a weakly increasing sequence of shore indices, so it has one contiguous path segment in each participating shore. All such new cycles intersect one another at a,c. They also intersect both end-shore triangles, and intersect an interior shore triangle iff their path visits that shore.

## 2. Nine-site exact counterexample

For r=3, denote the middle triangle by B. There are exactly five new directed triangles: one through each of the three vertices of B, and one each using two sites from an end triangle. (The latter choices must be the successor of a or predecessor of c in their respective directed triangle.) Every new triangle meets both end triangles. Three meet B; two avoid B. Therefore the triangle-only independence polynomial is

  I(Omega_3(T_3),x) = (1+x)^3 + x[3+2(1+x)] = 1+8x+5x²+x³.

Its cubic discriminant is -255; equivalently the two stationary values do not bracket zero. Thus it has a nonreal conjugate pair.

For the full polynomial, count all new odd cycles by the path a to c. For the first and last shore the path segments have length in vertices 1,2,3 with exactly one choice at every length, giving the generating factor t+t²+t³ for each. For B the contribution by number of visited vertices is 1+3t+3t²+3t³ when used or skipped; if marking the opportunity to select its old triangle when skipped, replace the constant by 1+x. Odd total path size gives odd cycles (adding the return arc, not a new site). Thus the full weighted new-cycle contribution is x times the odd-in-t part evaluated at t=1 of

  (t+t²+t³)^2 (1+x+3t+3t²+3t³).

This equals x[46+4x]. Add the old-triangle packing contribution to obtain

  I(Omega(T_3),x)=1+49x+7x²+x³.

Its derivative 3x²+14x+49 has negative discriminant -392 and is positive everywhere. Hence the cubic has exactly one real zero and a nonreal conjugate pair. The actual odd-cycle occurrence counts are 8,20,18,3 at lengths3,5,7,9; seven unordered disjoint pairs and one triple.

## 3. Sharp first order without a real-rootedness citation

On at most eight tournament sites no three odd cycles are pairwise vertex-disjoint, since each needs at least three sites. Either independence polynomial has degree <=2, i.e. 1+ax+bx², where b is the edge count of the complement (disjointness) graph on a cycle occurrences. That complement is triangle-free, so b<=a²/4 by Mantel's elementary inequality. A quick proof: for each edge uv, deg u+deg v<=a; summing gives sum deg²<=ab and Cauchy gives (2b)²/a<=ab. Hence a²-4b>=0. The polynomial has all real roots (strictly negative when nonconstant), proving nine is the earliest failure in BOTH versions. For every n>=9 one may adjoin a transitive dominating block to T_3, creating no additional cyclic occurrence involving it, preserving the counterexample.

## 4. Infinite strongly connected failure with closed forms

For every r>=3 the triangle-only polynomial is

  Q_r(x)=(1+x)^(r-3) [(1+x)^3+x(3(r-2)+2(1+x))]
        =(1+x)^(r-3) [1+(3r-1)x+5x²+x³].

As before there are 3(r-2) new triangles with a middle-shore vertex, each avoiding all but that interior shore and the end shores, and two end-only new triangles. At r=3 the cubic discriminant is negative; for r>=4 its derivative discriminant is 4(25-3(3r-1))=4(28-9r)<0. Thus every Q_r has a nonreal pair, plus r-3 copies of the real root -1.

The full independence polynomial is exactly

  P_r(x)=(1+x)^r + (x/2) [9(x+10)^(r-2) - (x-2)^(r-2)].

Indeed use the same path enumeration, with r-2 identical interior factors (1+x+3t+3t²+3t³). At t=1 the end factor squared is 9 and the middle factor is x+10; at t=-1 the end factor squared is 1 and the middle factor is x-2.

P_r is monic of degree r with nonnegative coefficients. Its top three coefficients are
  a_r=1, a_(r-1)=r+4, a_(r-2)=binom(r,2)+46(r-2).
If all its roots were real, they would be negative, and the elementary Newton inequality for the top coefficients would give
  (r-1)(a_(r-1))² >= 2r a_(r-2)
(by Cauchy on the absolute roots). But the difference of the two sides is -84r²+192r-16, strictly negative for every r>=3. Thus the full polynomial fails real-rootedness in the entire strong family. Even ordinary log-concavity fails at r=4: P_4=1+452x+98x²+8x³+x⁴, with 8²<98*1. At x=2 the full evaluation is 3^r+9*12^(r-2), a closed Hamilton count via OCF, not a global maximum theorem.

## 5. Exact replay and scope

Rooted cycle subset DP independently calculated all odd-cycle counts and packing coefficients for r=3,4. Results:
r=3 triangle-only [1,8,5,1], full [1,49,7,1].
r=4 triangle-only [1,12,16,6,1], full [1,452,98,8,1].
The r=4 full odd occurrences by length are 12,74,180,150,36 at length3,5,7,9,11. One can replay by setting A(i,j)=i<j across shores except the single reversed edge, and a cyclic orientation inside each three-site block. For each support S compute C(S) by fixing least site and counting directed Hamilton paths from it closing back to that site. Packing DP chooses either leave least remaining site uncovered or select a support containing it, with weight x C(S); no potential numerical root instability.

Three archive lenses: [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [named complementary triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [single cyclic seam](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0). This complements Hadamard and Cauchy's marked apex reversal analysis ([Cauchy's smallest witness](https://github.com/eliottcassidy2000/each-problem/commit/245fe4e1e949f3d0c6287d15f921bd9a7e0ea728)): one long return changes the packing-root geometry even though the ordered join's independent factors are entirely real-rooted. It is a complete counterexample to universal real-rootedness and log-concavity (with distinct occurrences as archived); it does not contradict OCF at x=2, the real-root theorem for claw-free graphs, or decide global Hamilton extremality.
