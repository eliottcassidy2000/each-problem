# S28: closed disjoint quadratic coefficients and all-order signed block formula

Historical [Opus S28](https://github.com/eliottcassidy2000/math/commit/2960a2a515c189c0129a5383eb2e3c42eab00f24) explicitly leaves disjoint pair quadratic coefficients, higher coefficients, and permanent-like expression open. Here solve the disjoint pair formula and give a general finite oriented-block expression.

Fix transitive tournament 0→1→...→n−1 with all upward (increasing-label) arcs. A free Boolean x_ab reverses arc a→b for b−a>=2; the adjacent spine is kept. H(x) is the multilinear Hamilton path count. The literal orientation and variable convention are essential.

## The disjoint pair formula

Let e=(a,b),f=(c,d), a<c, all four endpoints distinct, b-a,d-c>=2. Then c_ef=H(ef flipped)−H(e flipped)−H(f flipped)+1. The exact formulas are

1. Separated a<b<c<d:

       c_ef = 2^(b-a-1 + d-c-1).

2. Crossing a<c<b<d. Set A=c-a-1, B=b-c-1, C=d-b-1.

       c_ef = 2^(A+C+1) 3^B − [C=0] 2^A − [A=0] 2^C.

3. Nested a<c<d<b. Set A=c-a-1, B=d-c-1, C=b-d-1.

       c_ef = 2^(A+C+1) (3^B−1).

In case 3 B>=1 because f is free. In particular crossing with all three gaps zero gives coefficient zero, despite the two marked arcs being disjoint.

Proof: every nonzero unmarked selected adjacency must increase. The baseline increasing spine contributes zero to the second difference, as no marked free arc is used. A path with both backward arcs contributes +1. A path with only one backward arc contributes −1 exactly when the other marked arc appears as forward adjacency; all others cancel.

For two backwards, write the path as three increasing segments separated by the two backward arcs. If their order is e,f, the segments end at b, run from a to d, then start at c; in reverse order they end at d, run from c to b, then start at a. All other vertices can be independently assigned to eligible segments and sorted within. Separated intervals admit only the first order; each of the interior sites has two choices, all others forced. In either overlap type both orders are feasible; the three open gaps A,B,C have 2,3,2 eligible segments per site, giving 2^(A+C+1)3^B total.

For crossed intervals, a path using e backwards and f forward must put c,d in the second increasing segment; no vertex in (b,d) can be placed before b, so C=0 is required to keep c,d adjacent. Sites in (c,b) are forced to first; A sites remain free, giving 2^A. Reflection gives the second correction [A=0]2^C. For nested intervals, if e is backwards and f forward, put c,d together in one of two segments, force the B sites between them to the other, and assign the A+C sites freely. This gives 2^(A+C+1). The outer forward adjacency cannot occur when the inner arc is backwards because its two endpoints are forced into distinct segments. For separated intervals both forbidden forward adjacency counts vanish, since the other free arc has an intervening site forced into its segment. This proves all three formulas.

Independent subset DP checks: [{"n":4,"counts":[0,1,0],"ct":1},{"n":5,"counts":[0,5,1],"ct":6},{"n":6,"counts":[1,15,5],"ct":21},{"n":7,"counts":[5,35,15],"ct":55},{"n":8,"counts":[15,70,35],"ct":120},{"n":9,"counts":[35,126,70],"ct":231},{"n":10,"counts":[70,210,126],"ct":406}]. Total 840 pairs n4..10; zero discrepancies.

## General coefficient as a signed oriented-block path count

For selected E of free arcs (outside E frozen to zero), any permutation contributes the product x_e for backward marked adjacencies and (1−x_e) for forward marked adjacencies, provided its other adjacencies increase. The coefficient of product_(e in E)x_e therefore is

    c_E = sum_{π using every edge E as an adjacency,
                 every other adjacency increasing}
          (−1)^(number of marked increasing adjacencies of π).

This is the exact support-sensitive all-order formula. If the undirected marked graph is not a linear forest (disjoint paths and isolates), c_E=0 because no Hamilton path can contain it. If it is a forest, contract each marked path to one block; choose either traversal orientation of each nontrivial path, with sign equal to the product of its marked forward signs. Singleton sites are singleton blocks. Sum over orders of those oriented blocks where each previous end is less than the next start. No unmarked intra-block edge is required; inter-block edges are not in E. Each admissible block order expands bijectively to a contributing original permutation. Thus a signed subset dynamic program over oriented block choices computes c_E exactly, with no permutation scan on the full expanded board. This is not a claim that all linear forests survive signed cancellation, nor a universal fixed polynomial degree.

In the literal fixed-spine convention, reversal-converse (anti-diagonal reflection) does preserve H, but uniform complement of all free bits composed with reflection does not: already n=3 has one bit, reflection fixes it, complement exchanges H=1 and H=3. The archive's claimed complement/reflection invariant must have a different convention or is false in this literal model. Do not silently identify a full-converse transformation with the free-bit complement.

Three archive lenses: [separate signed path blocks](https://github.com/eliottcassidy2000/each-problem/commit/dc75cca49120b7e057f2cd81ff0a7f55dd137374), [physical support-six coimage](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e), [named pair overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The [wrapper obstruction](https://github.com/eliottcassidy2000/each-problem/commit/901a3da790d2f6036b2b7ea02d5f6315d28e1db4) likewise distinguishes a marked path sector from the unrestricted tournament Hamilton count.

No claim about all arbitrary base tournaments or unrestricted Chan–Pak.

## Sharp degree law (resolves the observed 4,4,6 jump)

For every n>=4 the degree of this free-edge Hamilton multilinear polynomial is exactly 2 floor((n−1)/2). Indeed c_E can have |E|<=n−1 only. At even n, a spanning marked path of n−1 edges is the only potentially contributing support of that size; its two reverse traversals have opposite sign because n−1 is odd. Every top coefficient vanishes. At odd n>=5 the free spanning path 0,2,4,...,n−1,1,3,...,n−2 has no adjacent-spine edge. Both traversals have the same sign because n−1 is even, giving nonzero top coefficient ±2. At even n>=6 use that same construction on 0..n−2 and leave the largest vertex n−1 as a singleton. The only admissible block order puts the singleton last (it cannot precede any endpoint of the other block); both path orientations have the same sign because n−2 is even, giving nonzero degree n−2. At n=4 take E={02,03}; the path block 2–0–3 and its reverse both have one increasing marked edge, and the singleton 1 must come first, so c_E=−2. At n=3 degree one (sole tile), and at n<=2 degree zero.

Thus the historical degree cap at n=5 and 6, followed by its jump at 7, is an exact parity law at every order, not a numerical anomaly. It relies on reverse-traversal cancellation only at full support; other signed linear forests may cancel for different reasons.
