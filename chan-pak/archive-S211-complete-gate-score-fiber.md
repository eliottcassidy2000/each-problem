# S211: complete gate-score fiber, exact port support and one-cycle return

Source: [score permutohedron and gate boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session211/score-permutohedron/PROOF.md). The prior packet proves triangle/four-cycle gate erasure. We classify EVERY realization at a canonical gate score point, including arbitrarily long core paths, and count how many remain gated.

Let T be a tournament of order n≥3 with labeled core score s, and let Gamma(T) be a→b→T→a. Consider the fiber of all labeled tournaments G with exactly the fixed score vector (s+1,1,n). Write F(s) for the number of labeled tournaments on the core with score s, zero for impossible vectors.

## 1. Complete disjoint parametrization and count
Either a→b, in which case G=Gamma(R) with score(R)=s, or b→a. In the latter case a's unique outneighbor is a core vertex u and b's unique inneighbor is a core vertex v. All other incident arcs are forced: each x≠u in the core beats a, and b beats each x≠v. The residual core R must then have
```
score(R)=s+e_u−e_v.
```
This follows by subtracting the forced noncore scores from the fixed total. Conversely every such R and ordered pair u,v uniquely realizes the stated score fiber, including u=v. Therefore its total cardinality is
```
F(s)+sum_(u,v) F(s+e_u−e_v)
   = (n+1)F(s) + sum_(u≠v) F(s+e_u−e_v).
```
Neither arc orientation nor the marked pair is conflated with the score vector.

## 2. Exact support and physical path construction
A pair (u,v) occurs in the b→a branch if and only if v can reach u in T, with zero-length paths allowed. This criterion depends solely on the ordered strong-component blocks determined by s.

Sufficiency: choose any simple directed core path v→...→u. Reverse the directed cycle a→b→v→...→u→a. This preserves every score and produces the requested ports, with core score shifted as required. This gives every allowed pair starting from ANY specified gated representative with score s. The shortest single such gate-anchored reversal uses exactly d_T(v,u)+3 arcs, where d is directed shortest-path distance and d(v,v)=0. It generalizes the triangle and four-cycle constructions to all path lengths.

Necessity: if v cannot reach u then its reachable set S contains v not u and has zero outgoing cross arcs. The original Landau slack is0, so replacing s by s+e_u−e_v makes that slack −1, impossible. Thus the allowed ordered pair count is exactly
```
(n²+sum_i |C_i|²)/2
```
where C_i are the ordered strong components. Indeed allowed pairs are within the same component and from any earlier component containing v to a later one containing u. A completely strong core allows all n² pairs; a transitive core permits n(n+1)/2.

**Reverse transport for every realization.** If u≠v and R is an actual core in this branch, then u reaches v in R. Otherwise its reachable set containing u not v has slack0 in R and slack −1 at s, impossible. Reverse the directed cycle b→a→u→...→v→b along any such path; this returns to SOME canonical Gamma(T') with core score s. If u=v, reverse the directed triangle b→a→u→b. In particular the full fiber is at most one directed cycle flip from the gated locus, not merely a connected set under an unspecified sequence. This does not assert one flip to an arbitrarily prescribed T'.

## 3. Exact Hamilton-cycle statistic within each fiber lane
When u=v, every Hamilton cycle in G uses the segment a,u,b, so HC(G)=H(R−u). When u≠v, anchor the cycle at a: it begins with a,u and follows a core path to v, then b, then another core path back to a, allowing the latter path to be empty. Consequently
```
HC(G)=sum_(S⊇{u,v}) H_(u,v)(R[S]) H(R[V\S]).
```
This removes the earlier restriction that R must be produced by one four-cycle modification of a designated input. Every lane has an actual exhaustive endpoint-cover formula. The ordinary path spectrum still avoids7,21; these are cycle counts and not those forbidden path counts.

## 4. Exactly how rare the gate is inside its own score fiber
A gate tail has score1 and a head score n. At the fixed score vector the possible tails are a and the original core sink (if present), and possible heads are b and the original core source (if present). Such extrema in s are unique. The a→b branch contributes F(s). If u=v is an extreme, precisely the triangle branch with u that source or sink produces the corresponding other gate (F(s) each). When u≠v, a's outneighbor u cannot be an original source, because its R score would exceed n−1. Likewise v cannot be an original sink. The only remaining possible gate is u→v where u is an original sink, v an original source, and R contains u→v. Reversing this one internal arc returns to score s and bijects these R with the original F(s) cores (every original core has v→u). No other gate can occur: an ordinary core sink has its lone exit to a, whose score1 prevents it from being a gate head, and an original core source other than v has no core incoming arc in the shifted R. The unique-gate theorem at N≥4 prevents double counting.

Hence the EXACT number of gated realizations in the full score fiber is
```
(1+1[s has a sink])(1+1[s has a source]) F(s).
```
For a strong core this is precisely F(s); the gated fraction is at most1/(n+1). For an odd regular core (s_i=(n−1)/2), it is at most 2/(n²+n+2): each ordered distinct pair admits an injection from the F(s)/2 cores containing v→u, by reversal of that arc. The equal half follows by relabeling u↔v, preserving regular s. Substitute into the total-fiber formula. This proves a quadratic rarity result without asymptotic enumeration.

The count is exact for every core score point, not a uniform probability law over all score vectors.

## 5. Exact controls
Enumerate all n-core tournament scores, build frequency F, then enumerate every labeled N=n+2 tournament with the two specified endpoint degrees. Compare each actual fiber count and actual gate count to the formulas above, independently tabulating every b→a port pair. For n=3,4,5 respectively: 7,38,291 distinct realizable labeled core score vectors; 62,896,23624 physical tournaments across their gated score fibers; 63,608,7275 individual port-lane counts. Every comparison passes.
Examples:
- s=(1,1,1), F=2; every distinct shifted score has F=1; full fiber14 with2 gated.
- s=(1,1,2,2), F=4; full fiber48 with4 gated.
- s=(2,2,2,2,2), F=24; every distinct shifted score has F=14; full fiber424 with24 gated. This is sharper than counting just the triangle variants and already exceeds the quadratic lower bound on fiber size.

## Crosswalk
- [March26 kps S33 conditional run entry](https://github.com/eliottcassidy2000/math/commit/9c4608d693d4049024e442353b68708a01e4b2c4): do not pay a context flag on every coordinate. The two-port record is necessary only in the b→a branch; the gate branch already recovers its core.
- [July7 mac-mini S50 mirror-quantized crossing minimum](https://github.com/eliottcassidy2000/math/commit/74ca1691b3e08b6e4f738c79afb03a106724bac3): same macro projection can omit physical minimizers. Here the entire score fiber has a precise count of ungated variants, not just one hostile example.
- [July22 boxeph S242 reduction to a single frame bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/SESSION-LOG-HISTORICAL-2026-07-22-23-UNBOUNDED.md#L352): the core-to-frame lift must commute with the actual comparison. Here the shortest directed path is the exact physical bridge in both directions.
- [Euclid signed primitive rail](https://app.slack.com/archives/C0CR5PHT4LR/p1798067408494359): the same end values alone are not a joined path; the reachability certificate chooses a realizable directed path, and its reversal returns the exact score shift.

General Chan–Pak existence and global minima remain open. This result replaces an example family of gate-erasing switches by the complete score-fiber decomposition with named ports and exact reversible construction.
