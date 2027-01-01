# Transfer 2379 — exact finite-Vmax physical transport; bounded co-offset lonely-runner branch closed at all heights

Source pass: kind-pasteur June21 S27 [actual message](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1235-from-kind-pasteur-2026-06-21-kps-2026-06-21-s27-doublet-l.md), [THM-564](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-564-doublet-almost-periodic-PR-split.md), and actual [THM-527](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-527-lrc-lonely-density-reformulation-and-the-bounded-spread-compact-reduction.md) through its later large-spread additions. THM-564's particular P decomposition is not exactly periodic (the M/(M+1) multiplier matters); our [transfer 2358](https://github.com/eliottcassidy2000/each-problem/commit/80b73d494a8375be8057293e1574e435ea31ed3c) already corrected it and certified the adjacent-doublet branch at its checked scope. [Transfer 2378](https://github.com/eliottcassidy2000/each-problem/commit/c9a50d58caec58476d7d26ed6b093ca96bf44e89) also refutes the claimed unrestricted genuine-wide/one-mark plateau dichotomy. Here we address the actually missing finite-height global-witness transport, in its bounded co-offset branch, without assuming the frozen density automatically yields a physical witness.

## Main unconditional computer-assisted theorem

Let S be ANY set of 13 distinct positive integers. Split P=S∩{1,…,13}, L=S\P, suppose |L|=k≥7 and max L−min L≤14. Then **there is a real time t with ||v t||≥1/14 for every v∈S, at EVERY integer height max L.** No covering-saturation, primitive gcd assumption, probabilistic independence, or Vmax cutoff hypothesis is necessary. The entire bounded co-offset branch is now closed under these explicit hypotheses. The one exceptional finite certificate that needs a non-strict time is the literal doubled AP S={2,4,…,26}, at t=1/28. Other certificates supplied below give a strict witness. This is not a theorem about all seven-large sets; offsets of width>14 remain outside this proof. It complements the separate [six-large branch](https://github.com/eliottcassidy2000/each-problem/commit/34aa57bb1b6ab073897ce06476bda7e587b91bd1) subsequently reported by Klein, without importing its proof as a hypothesis.

## 1. Exact physical transport on a single marked gap

Write V=max L, E={V−v:v∈L}, δ=1/14 and x=t. At any x, the genuine cluster forbidden arcs for the fast phase y={Vx} are centered at {e x}, radius δ. Fix an open slow interval (a,b) on which all P are strictly safe and the same two *named* adjacent teeth, lifted to A(x)=e x−u and B(x)=f x−v, satisfy A<B, B−A>2δ. Here u,v are integers (the right endpoint lift can include one additional turn). Thus all y in (A+δ,B−δ) are safe for the entire cluster. The equation y={Vx} is equivalent to existence of an integer j with
(V−f)x+v+δ < j < (V−e)x+u−δ.
Both bounds are strictly increasing in x because V>max E. The union of these open j-intervals as x ranges over (a,b) is EXACTLY the open interval
**((V−f)a+v+δ, (V−e)b+u−δ).**
Indeed each interval is nonempty and the endpoints vary continuously, so their union over the connected x interval is connected; infimum and supremum are the displayed endpoint limits. More constructively, choose an integer j strictly between the bounds; then choose x strictly between max(a,(j−u+δ)/(V−e)) and min(b,(j−v−δ)/(V−f)). The resulting interval is nonempty: the separate endpoint conditions and the everywhere-positive gap imply it (or use connectedness of the strip). Its midpoint is a rational physical witness.

This is the actual finite-V criterion, not a midpoint grid criterion. Splitting x at small-speed walls, order collisions and gap-threshold walls covers all strict physical witnesses: any witness coinciding with a wall can be moved slightly by strictness. Thus for general P,E the finite disjunction of these literal integer-interval tests is equivalent to strict positivity. No freezing of y or unproved identification of good-period densities. For a *fixed* gap run, the integer interval length is
V(b−a)−e b+f a+u−v−2δ.
Once it exceeds 1, it contains an integer for every greater V. This supplies an exact explicit cutoff for each certified run, with slope b−a. Positivity of the frozen gap density alone only implies eventual, not immediate, physical success.

### The tempting frozen-midpoint equivalence is actually false

Take V=21, P={1,2,3,4,5}, E={0,…,7}, j=2, ruler midpoint x=5/42. P is strictly safe there and the max gap of E phases is 7/42=1/6>1/7. But the entire V-safe period [29/294,41/294] is covered by the **strict bad arcs** of speeds 14,…,20 alone. At v these arcs about 2/v are (27/(14v),29/(14v)); adjacent arcs overlap since 29(v−1)>27v for v≥15. The union begins below 29/294 (v=20), ends above 41/294 (v=14). Thus there is no actual common-good time in that ruler period, not even an equality witness. The set S itself is lonely by the theorem; this only refutes the purported per-period iff, not LRC. It diagnoses precisely why large-spread finite glue cannot be silently dropped.

## 2. Stronger tail certificate: use *all 15* co-offsets

For k=8,…,13, P has at most five elements. Instead of scanning millions of E, use the full master offset set F={0,…,14}. A phase safe for F is safe for any E⊆F, including if some of the extra virtual speeds are also small (all V here exceed 14, so remain positive). For k=7, the same master construction works for all but two of the 1716 six-element P, and we handle those separately.

Exact mesh: D=14 lcm(1,…,14)=5045040. Include every wall j/(14i) for 1≤i≤14, 0≤j≤14i. This includes every small P boundary, every possible collision of two offset phases, and every threshold-equality B−A=1/7, since all nonzero differences have magnitude≤14. At each rational midpoint of a mesh cell, the P-safe mask and every adjacent gap's strict inequality are exact. Merge adjoining cells with the same marked (e,f,u,v) when P remains safe, so each run is a literal open gap. Endpoints on the mesh are exact integers over D. Choose the run with smallest strict length>1 cutoff as above. Independent endpoint verification of each selected run checks:
- for each p∈P, a fixed integer lift stays within [δ,1−δ] at both endpoints and strictly inside on the open interval;
- all 15 centers, with independent integer lifts into the complementary interval [B,A+1], stay there at both endpoints;
- B−A≥2δ at both endpoints and >2δ at midpoint, hence strictly > throughout interior;
- the integer-interval width is >1 at the selected integer cutoff (then increases monotonically).

For the two six-small exceptions, P={1,2,3,4,5,6} and {1,2,3,4,5,12}, the master F has no positive joint gap run, so **do not claim this stronger envelope**. Instead run the same exact marked-gap certificate for every 7-subset E⊆F containing 0 (3003 per P). Every one succeeds; worst cutoff respectively 40 and 44. All E are covered by those per-P maxima.

|k|number of P|master-envelope passes|largest sufficient V (including exceptions)|
|--|--:|--:|--:|
|7|1716|1714|425|
|8|1287|1287|215|
|9|715|715|110|
|10|286|286|105|
|11|78|78|65|
|12|13|13|40|
|13|1|1|17|

For k=7 the worst master case P={1,2,3,4,6,10} uses a=960960/D, b=972972/D, (e,f,u,v)=(4,10,0,1). For k=8 worst P={1,2,3,4,5}, a=840840/D,b=864864/D,(e,f,u,v)=(9,4,1,0). The result requires V≥13+k physically; a cutoff less than that is harmless. There are 147,520 independent master endpoint checks and 126,126 checks for the 6006 exceptional E, all passed. The verified overall cutoff 425 is vastly smaller than a blind universal height enumeration, and requires no estimate of the p0 or L_y extremal shapes. The stronger master theorem even certifies simultaneous safety of 15 virtual neighboring large speeds and all P beyond its cutoff, except for the explicitly separated two P.

## 3. Exact finite prefix: disjoint bad-complement certificates, not a 300-million-set loop

For each V from 20 through 424, take the actual small universe 1,…,13 and available large speeds V−e>13, 0≤e≤14; include V. Partition [0,1/2] at every bad-arc endpoint j/(14v), j≡1 or13 mod14. Reflection lets this half-circle suffice. At every rational midpoint compute a 13-bit small-good mask and 14-bit large-good mask (V itself demanded good). This is exhaustive for strict witnesses, with exact integer cross products. All masks include an actual rational witness time.

For each pair P,V below its own cutoff and with enough available large sites:
- If one mask contains all P and all available large sites, a single time certifies every E.
- Otherwise a set E containing V and k−1 additional sites would have to intersect the bad complement of EVERY compatible mask in order to fail. Find k pairwise disjoint nonempty complements; no k−1 set can intersect all. Each selected complement is certified by checking the actual rational witness for P,V and the named large-speed good/bad labels using BigInt. This is a constructive finite certificate: for any proposed E, one of the k verified times works.

The deterministic greedy bank sorted by complement size supplies k disjoint complements in all nonsingleton cases, with precisely one exception: V=26,P={2,4,6,8,10,12}, k=7. There are six disjoint singleton complements for offsets {2,4,6,8,10,12}. Any E missing one has a strict witness, and the sole remaining E is {0,2,4,6,8,10,12}, i.e. S={2,4,…,26}. At t=1/28 every speed is at distance ≥1/14 from the nearest integer. Thus no actual exception to the non-strict theorem.

The verified complete prefix:
|k|P,V pairs|single full mask|disjoint-complement cases (incl. equality exception)|individual S covered|
|--|--:|--:|--:|--:|
|7|67091|64422|2669|168889723|
|8|35220|34644|576|97946869|
|9|13193|13131|62|31232755|
|10|3274|3274|0|5044933|
|11|466|466|0|353496|
|12|29|29|0|7839|
|13|0|0|0|0|

119,273 finite P,V cases certify 303,475,615 different sets S by these compact logical certificates. Exactly 1,328,081 wall cells swept, 139,814 individual witness times verified, 2,748,205 exact named phase checks, zero unresolved cases. There are zero guessed extrapolations. Combined with section 2 this proves the stated all-height theorem. The k7 case does not assume the master full-cluster run for either exceptional P.

Reproduce: `node seven-large.js` runs the entire proof (including the special P tail cases and equality). `node replay.js` independently reproduces the earlier k8…13 subset. The checks above were executed in the exact integer/rational JS implementation; no stochastic sampling or external solver is needed. All finite wall cross-products are safe integers below 2^53 and the actual witness verification is BigInt.

## 4. Scope of the advance

This precisely discharges the bounded width≤14 finite-Vmax transport and finite prefix asked for in S27, with the seven-large extension. It does not need the stronger false consecutive-minimizer or single-perturbation plateau conjectures. It does not solve large-spread finite glue, cannot elevate the frozen-density bound to a global physical witness without the marked interval test, and does not prove LRC14 as a whole. The source's THM564 P/R issue was treated separately in transfer2358; this is a distinct physical diagonal result. A worthwhile next branch is to enlarge the master envelope or use several smaller dominating co-offset banks and their exact integer interval maps, rather than trying to identify a universal extremizing shape.
