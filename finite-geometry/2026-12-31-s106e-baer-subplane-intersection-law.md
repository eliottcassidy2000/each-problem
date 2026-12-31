# Transfer 574 (S106e): the full intersection law hidden in 360 Baer subplanes

Read actual [S106e source](https://github.com/eliottcassidy2000/math/commit/2f00a40de4ca00cd5fd56fa906716ceb722fb497), tau_and_360.py. The 360 Baer-subplane count has a stronger finite-geometric interpretation, independent of numerical comparisons with tribonacci or forbidden Hamilton heights. In particular 360/7 is rational; nondivisibility of an integer angular unit is not irrationality.

Let q be a prime power and B0=PG(2,q) in PG(2,q^2), k=q^2+q+1. There are N=q^3(q^3+1)(q^2+1) Baer subplanes by PGL3(q^2)/PGL3(q) orbit and stabilizer. Every Baer subplane has a projective frame, which may be taken to the standard one by a projectivity. A subplane containing that frame is coordinatized by a subfield of F_(q^2) of size q, uniquely F_q (joins and intersections realize field operations). Thus a frame generates the unique Baer subplane containing it. Stabilization is precisely PGL3(q), since any frame mapping inside the subplane is realized by a projectivity over F_q. Distinct Baer subplanes cannot share four points forming a projective frame.

**Intersection classification and counts relative to B0, excluding B0 itself**
| common type | count |
|---|---:|
| empty | q^4(q-1)^2(q^2-1)/3 |
| one point | k[q^4(q-1)^2/2 - q(q-1)] |
| exactly two points | k q^3(q^2-1) |
| noncollinear triangle | k q^4(q^2-1)/6 |
| full subline (q+1 points) only | k(q^2-1) |
| full subline + one outside point | k q^3 |

Classification: three distinct collinear points determine the unique F_q-subline in the ambient projective line by the sharp triple transitivity of PGL2 and its F_q counterpart. If an intersection contains a noncollinear triple and another point, that point lies on one of its sides or the four form a frame. Thus a shared subline is present. Two points outside that subline would allow two points on the subline chosen away from their joining line, giving a frame. This exhausts all types, distinguishing triangle and line even for q=2.

The number of subplanes through fixed marked configurations is:
point q^3(q^2+1)(q+1);
pair q^2(q+1)^2;
noncollinear triple (q+1)^2;
collinear triple q^2(q+1);
collinear triple and marked exterior point q+1.
First, second and fourth follow by incidence double-counting with projective transitivity. Third is the diagonal pointwise stabilizer ratio (q^2-1)^2/(q-1)^2; any triple in a subplane is equivalent to the standard triple in its subplane projectivity group. Fifth follows similarly: normalize the line to z=0, marked points e1,e2,e1+e2 and exterior e3. Pointwise stabilizer is diag(a,a,b) modulo scalars, giving ratio (q^2-1)/(q-1)=q+1.

For every common subline of B0 and its q^2 exterior points, there are q other subplanes containing that mark, necessarily with exactly line+point intersection. Hence k q^3. For a noncollinear triple, subtract B0 and the 3q line+point possibilities (one for each choice of side and q per bank). The remaining q(q-1) have triangle-only intersection. Multiply by k q^3(q+1)/6 unordered noncollinear triples in B0. Line-only leaves q^2(q+1)-1-q^3=q^2-1 per subline. Pair-only leaves 2q^2(q-1) per pair: subtract B0, line-only q^2-1, line+point with both on common line q^3, line+point with one exterior 2q^2, and triangle-only q^2*q(q-1), from q^2(q+1)^2. Multiply by binom(k,2). One point follows by subtracting the larger types' contributions from k*(q^3(q^2+1)(q+1)-1); empty is the complement in N-1. Simplification gives the table.

At q=2 the original 360 universe becomes the chosen plane plus (16,42,168,56,21,56) others of the six named types. The intersection-size-three bin 77 consists of 56 triangles and 21 lines, so scalar overlap loses the incidence mark.

**Exact replay q=2:** model F4 using x^2+x+1, points by nonzero normalized length-three columns. Enumerate all ordered independent projective triples (A,B,C) and nonzero s,t in F4. Form seven normalized columns X,Y,C,X+Y,X+C,Y+C,X+Y+C with X=sA,Y=tB. Deduplicate 21-bit point masks. Exactly 360 distinct planes result; fixing the standard mask (F2 coordinates) yields intersection census 16,42,168,56,21,56 as above, with common size three distinguished by ambient line span.

The table turns the factored 360 count into an actual incidence-poset geometry: projective frame generation forces a unique common refinement, but bare overlap histograms erase marked triangle/line structure. No forbidden Hamilton count follows by numerical divisibility.

Three archive lenses: [marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [labeled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md), [single-core signature gaps](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md).
