# Dyadic memory, neighboring Mersenne quantizers and the first lost moment
2026-12-25. Independent deductions from Eliott's attached compressed rotary-attention formula (the image alone does not identify an implementation or benchmark). The results below concern the displayed scalar rounding map and moment records. They do not claim a theorem about neural-network accuracy or any of the open number-theory conjectures.

## 1. Exact two-resolution staircase
On a fixed common coordinate range normalized to [0,1], let q_a(x)=floor(ax+1/2), with a an odd positive integer, and let the reconstruction be q_a(x)/a. The image uses a=7 and b=15 through Q3 and Q4. The statements are for the same bounds and scalar input, not for otherwise unrelated quantizer invocations in the formula.

For arbitrary odd 1 <= a <= b, write g=gcd(a,b). The two grids have g common interior thresholds: (2i+1)/(2a)=(2j+1)/(2b) iff both reduce to an odd numerator over 2g. Hence exactly a+b-g distinct cuts and a+b-g+1 nonempty joint label cells. Make a bipartite graph on a+1 and b+1 level labels with an edge for each joint cell. The graph is a forest with g+1 components. Reading left to right, an ordinary cut advances one coordinate and introduces one new graph vertex connected to the existing other vertex; a simultaneous cut advances both and starts a new component. Every label occurs. Thus the edge incidence columns are independent over every field (leaf elimination), and the signed/unsigned row and column marginals uniquely recover any joint weights supported on this staircase. This is exactly the condition that fails if a 2x2 cycle of permissible label pairs appears: its alternating checkerboard is invisible to both marginals.

There is also an exact double-rounding law. Let X be uniform on [0,1]. The disagreement probability between q_a(X) and q_a(q_b(X)/b) is
    (a^2-g^2)/(4ab).
Each coarse threshold t_i=(i+1/2)/a is displaced to (ceil(bt_i)-1/2)/b. The error intervals are disjoint (displacement <=1/(2b), coarse separation 1/a; boundaries have measure zero). Write a=gA,b=gB. Since A,B odd and coprime, fractional parts of bt_i run through (2r+1)/(2A), r=0,...,A-1, each g times. Total displacement is g/(Ab) times sum_r |r-(A-1)/2| = g(A²-1)/(4Ab) = (a²-g²)/(4ab). This vanishes iff a divides b. For Mersenne denominators a=2^u-1,b=2^v-1, gcd(a,b)=2^gcd(u,v)-1 by Euclidean reduction of exponents, so exact coarse reconstruction from fine rounding holds iff u divides v. For adjacent bit depths b=2a+1 the disagreement is strictly below 1/8 and approaches 1/8:
    1/8 - P(disagree) = (a+2)/(8a(2a+1)).
This is a literal one-eighth cutoff in the quantizer, not a proof of the Collatz one-eighth wedge.

For Q3,Q4: 8+16=24 labels, 7+15-1=21 cuts, 22 joint cells, two components (each 12 vertices, 11 edges). On denominator 210 the cuts are
7,15,21,35,45,49,63,75,77,91,105,119,133,135,147,161,165,175,189,195,203.
Shortest chamber width 2/210=1/105; longest 14/210=1/15. Disagreement occupies 24/210=4/35, rather than 1/8.

## 2. Binary carry bills versus Rule 90
The displayed equal-rank merge has associative additive record, with dyadic forest after M insertions. Number of living records is popcount(M); exactly M-popcount(M) binary merges have occurred (each merge decreases number of components by one). Appending one atom triggers nu_2(M+1) merges. A row of infinite Rule 90 from a singleton at time M has exactly 2^popcount(M) live sites: its Laurent polynomial is (z+z^-1)^M over F2, factoring along precisely the occupied binary digits. Thus log_2(row weight) is the exact number of surviving dyadic records; this is a count identity, not an identification of the underlying state. Times 3,7,15,31,63 simultaneously give full Pascal rows and the maximal carry to the next power of two. For M=2^r-1: live records r, Rule90 live cells 2^r, next merge cascade r, total merges 2^r-1-r. The same dyadic carrier, different observables (stored moments are not Rule90 values).

## 3. An exact collision of the image's memory record
Take coordinate dimension 2, theta=0, query q=(sqrt(2)*lambda,0), all old values 0, and scalar keys in coordinate one. Two length-4 blocks use respectively
    A={0,3,5,6}, B={1,2,4,7}.
Both have count 4, sum 14 and sum of squares 70, identical position sum for the same four positions and identical value sum. Thus every displayed mu_b coordinate, as well as diagonal correction Delta_b at any gate g_b, is identical. But their exact softmax denominator contributions differ by
    sum_A exp(lambda k)-sum_B exp(lambda k)
    =(1-exp(lambda))(1-exp(2lambda))(1-exp(4lambda)).
For nonzero real lambda this is nonzero. Add an identical named exact token of key zero, value e1; the exact attention outputs are e1/(1+Z_A) and e1/(1+Z_B). The compressed outputs are identical if only the block records are retained and none of the four old tokens is individually retrieved. This is a lower bound for the record, not for a separately available raw archive. First omitted moment: cube sums 368 vs 416, difference -48, leading denominator gap -8 lambda^3. No query-independent function of that record alone can be exact for all possible inputs.

All-order construction: partition 0,...,2^r-1 by parity of popcount. Signed generating polynomial is product_{h=0}^{r-1}(1-z^{2^h}). Consequently raw scalar moments through degree r-1 agree, and the first difference is (-1)^r r! 2^{r(r-1)/2}. Replacing z by exp(lambda) gives the nonzero exponential difference. Even adding all scalar moments through any fixed degree does not make a block universally exact. Modulo 2 the same polynomial becomes (1+z)^{2^r-1}, the full Rule90 row in a rescaled spatial coordinate. This links binary XOR, additive dyadic merges, and actual information loss, using one common polynomial. It is not a Rule30 or Gilbreath proof.

Independent two-token obstruction: in 2D, keys {(1,1),(-1,-1)} and {(1,-1),(-1,1)} have equal coordinate means and diagonal second moments, but for q=sqrt(2)(lambda,lambda) exact masses 2 cosh(2lambda) vs 2. The missing second-order register is off-diagonal covariance. Even full covariance cannot solve the preceding degree-three Prouhet obstruction. At nonzero rotary frequency one additionally needs the joint key-position distribution, not the position mean alone.

## 4. Numerological ledger (exact occurrences versus mechanisms)
- 2,3,4: rotary plane, thirds in the quantizer-depth progression, binary merge scale. The q3,q4 interval counts 7,15 are Mersenne numbers; 15=3*5 is a product of the first two Fermat primes. 255=3*5*17=2^8-1 is the next Fermat-product seam, and generally product_{j=0}^{r-1} F_j=2^{2^r}-1 from F_r=2^{2^r}+1. The identities hold whether or not later F_j are prime.
- 7,15,3: these are exactly the odd table sizes in the prior Collatz signed cycle, but the graph here is a labeled bipartite forest, not that orbit. The exact 1/8 limit gives a sharper numerical parallel.
- 8,16,24,128: level counts and sum/product. The XY joint table has 128 possible pairs, only 22 realized. 8 is also the three-bit Prouhet carrier, and 16 the next four-bit carrier; 8+16=24 equals |S4| and is a separate count, not an action of S4.
- 21,22: 21 actual cut walls, 22 open phase cells. 21=3*7, echo of the CRT signed wall where incompatible local orientations can fail. Here the coincident midpoint is the only simultaneous cut.
- 105=7*15=3*5*7=T_14, 210=2*105=T_20=2*3*5*7, delta grid of the two half-offset quantizers. The respective divisor counts are 8 and 16; phi(210)=48 and the sign quotient of its unit group has 24 elements. These are valid number-theoretic equalities, not a proved isomorphism with the 24 labels.
- 24 appears again as numerator in disagreement 24/210; 48 is the magnitude of the first omitted cubic moment in A/B. Both count different objects. The Prouhet moment sum 70 and difference of cubes 48 follow from the explicit polynomial.
- 1/2, pi/2, 1/sqrt(d), 1/(2d): midpoint rounding, rotary gate, normalized dot product, second-cumulant normalization respectively. These constants have distinct reasons. The diagonal term equals one half of the modeled score variance; it is not an exact log-sum-exp replacement without further hypotheses. The finite-cumulant counterexample fixes this logical boundary.

## 5. Prior archive and related peer work
- [Prouhet apex cancellation with optimal common padding](https://github.com/eliottcassidy2000/math/commit/9a36d7cca90601dc586dfc1713cd0d851d63423c): finite power-moment matching need not preserve a nonlinear apex; here the exponential functional separates every nonzero query scale explicitly.
- [Three-state scale/apex popcount transfer](https://github.com/eliottcassidy2000/math/commit/617a2f6b37f8ce31759b27766cb77292a68004a1): do not conflate number of dyadic records and actual workload. The exact Rule90 weight gives a second observable of the same bits.
- [Fermat/Mersenne centered reflection paired-width module](https://github.com/eliottcassidy2000/math/commit/f2273538dfa330510ca3f4be094dce6f1db5d741): adjacent odd widths have exact arithmetic relations, yet an invariant count is not a state correspondence.
- [Ordered interval Ferrers capacity](https://github.com/eliottcassidy2000/math/commit/05f9e577449c6edfe82773d490541bf46b55c931): the two-grid intersection graph is an ordered interval support graph with no cycle, hence has the exact leaf recovery rule.
- [Peer signed checkerboard obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da) is the converse contrast: both endpoint marginals can hide a primitive class once 2x2 cycles are present; the scalar quantizer chart has no such cycle. Add a second independent coordinate and a checkerboard becomes possible.

## Exact finite replay
The threshold law was independently evaluated using integers on the common 2ab grid for all 1056 odd pairs 1<=a<=65, a<=b<=95. Every cell was checked by its exact midpoint; number of cells a+b-g+1 and twice the disagreement-tick count a²-g² held in all cases. Reproduction (Python):
```python
from math import gcd
for a in range(1,66,2):
    for b in range(a,96,2):
        g=gcd(a,b)
        z=sorted({0,2*a*b}|{(2*i+1)*b for i in range(a)}|{(2*j+1)*a for j in range(b)})
        assert len(z)-1==a+b-g+1
        bad=0
        for l,r in zip(z,z[1:]):
            s=l+r
            i=(s+2*b)//(4*b); j=(s+2*a)//(4*a)
            if i!=(2*a*j+b)//(2*b): bad+=r-l
        assert 2*bad==a*a-g*g
```
Next: a named joint projection of key, position, and value; determine which extra mixed moments minimize the worst-case error under a physically bounded score range (and which remain invisible after retrieval). The universal record impossibility is exact; practical error depends on scale and retrieval.
