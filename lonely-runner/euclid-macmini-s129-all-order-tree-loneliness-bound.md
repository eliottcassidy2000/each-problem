# S129: elementary all-order forest bound improves the archived 1/79 ruler

Pass193, final-index3904. [S129 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2357-from-mac-mini-2026-07-16-mac-mini-2026-07-16-s129-the.md) reports a Lean-checked 1/79 existence rung for thirteen speeds. This session derives a mathematical (not newly Lean-compiled, not claimed best-known) improvement via [S128 union forest](https://github.com/eliottcassidy2000/each-problem/commit/7fac14a0bd7a4f6628e3ae3e2ccdffba11b669e4). Roots S123 exact fragmentation, S126 primitive comb conditional lifts, S128 divisibility forest, S10 gcd clock. Peer Weil S231/Abel higher-order capacity, Fermat S6143 actual PG local defects and Parmenides named tie-split terminal law all distinguish constrained overlaps from a scalar count.

## Theorem
For n≥5 distinct positive integer speeds, put B=2n−2. There exists a time t with every ||v_i t||≥
  λ_n=B(B−1)/[(2n−1)B(B−1)−2(n−2)].
For n13 this is λ=276/6889≈.04006386994 (strictly greater than 1/25 and 1/26). This improves the particular archived trivial 1/79 rung but does not prove 1/14, and no novelty relative to published general lower bounds is claimed.

### Uniform pair bound
Write common duty d=2λ; bad arc B_v={t:||vt||<d/2}. Let u<v, coprime-reduce to a<b. Assume d≥2/(B+1). For b≤B, a central interval of length d/b on the primitive period is contained in both bad sets: |t|<d/(2b), so both a t,b t lie in the required arc. Thus pair overlap μ≥d/b, giving ≥d/B for all such pairs and ≥d/(B−1) unless b=B.

If b≥B+1, condition on b t mod1. Its b lifts yield b equally spaced phases for a t since gcd(a,b)=1, any proper arc of length d containing at least floor(bd) of them (except endpoint null sets). Therefore μ≥d floor(bd)/b. Since q=floor(bd)≥2, q/b≥2d/3 (indeed b d<q+1). For B≥8, 2d/3≥4/[3(B+1)]≥1/(B−1), giving the stronger μ≥d/(B−1). This proof is entirely elementary, no Diophantine approximation estimates.

### Why almost every edge of a spanning tree gets the stronger bound
Call a reduced larger denominator b=B exceptional. The graph of exceptional pairs is triangle-free: if u<v<w and pairs u,v and v,w are exceptional, ratios v/u=B/a and w/v=B/c with gcd(a,B)=gcd(c,B)=1. Then w/u=B²/(ac) is reduced, so the larger reduced numerator/denominator for the endpoint pair is B², not B. The exceptional graph cannot have a triangle. Its complement has at most two connected components (three components would give three vertices mutually exceptional). Thus take a spanning tree with at least n−2 nonexceptional edges: use a tree inside each complement component, and if needed one exceptional edge to connect them.

Fix d≥2/(B+1) and d<1. The S128 pointwise forest inequality gives union of all bad arcs on the unit period of measure at most
 n d − (n−2)d/(B−1) − d/B
 = d [n−1/2−(n−2)/(B(B−1))].
The equality algebra uses B=2n−2. Thus for d approaching the reciprocal of the square bracket from below, the union has measure strictly below1, so there exists a time avoiding all bad arcs. Compactness of the unit circle and continuity of the distance-to-integer functions give a limit time with all distances at least half the reciprocal. Since the reciprocal is strictly greater than 2/(B+1), values approaching from below can still satisfy the pair-bound assumption. This proves the formula.

## Exact certificate at thirteen
B=24. A tree has eleven nonexceptional edges and one possible exceptional; pair overlaps deduct at least 11d/23+d/24. Hence union≤(13−11/23−1/24)d = (6889/552)d. Duty d=552/6889, strict below by limit, gives λ=276/6889. Simple earlier bound with all edges charged only d/24 gives d=2/25, which misses the additional named complement structure.

## Scope and possible strengthening
A sharp actual pair minimum can be evaluated by B₂ difference, or exact endpoint sweep; the proof instead uses simple universal estimates. The spanning tree argument separates two important quantities: each edge overlap magnitude and the actual ratio graph that determines how many weakest edges are necessary. One can replace the crude two-weight tree by actual gcd-dependent edge weights, or add joint hypergraph coverage accounting. This is an example of deriving a genuine universal but modest existence theorem from the exact physical observations insisted on in the archive. Neither this result nor source's formal 1/79 closes LRC14.
