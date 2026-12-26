# Transfer 1433 — an invariant cannot predict any named matching
Source: https://github.com/eliottcassidy2000/math/commit/fa5dd90d12900f240b8540a3357f6f5670b71550

The archive honestly separates algorithm benchmarks from mathematics but still suggests low Walsh degree of Hamilton count implies compressible tournament data. The following exact information barrier separates symmetry of a scalar observer from the underlying labeled edge bits.

Let T be a uniform labeled tournament, and Z any isomorphism-invariant function, even the entire isomorphism class or any collection of invariant statistics. Let E fixed named unordered edges. Then the edge orientations restricted to E are jointly uniform and independent of Z for EVERY such invariant Z **if and only if E is a matching**.

For a matching, independently swap the two labels in each edge. These disjoint transpositions preserve the class, act on the selected orientations by arbitrary bit flips, and act transitively on all 2^{|E|} orientation patterns. Uniform measure is invariant under the flips, even conditioned on any positive-probability Z cell; all patterns have equal mass. No individual named arc can be predicted from any invariant. More strongly floor(n/2) independent labeled bits remain hidden even when the whole unlabeled class is known. This is not a count of total hidden labeling entropy, which is usually much larger.

Necessity: if E is not a matching, two of its edges share a vertex. Condition on the transitive isomorphism class. In uniform relabelings the shared vertex is first/middle/last among the three vertices with probabilities 1/3 each. The two outward-pointing bits have distribution (00,01,10,11)=(1/3,1/6,1/6,1/3), not independent fair bits. Thus universal conditional independence fails exactly when named edges touch. The first information can be entirely relational.

## Exact wedge register
For a fixed isomorphism class let outdegrees d_v, centered scores s_v=2d_v−(n−1). With fixed distinct names i,j,k and signs Y_ij=+1 for i→j, −1 otherwise, conditional correlation
E[Y_ij Y_ik | class] = (Σ_v s_v²−n(n−1))/(n(n−1)(n−2)).
Proof: conditional on the vertex playing i, ordered sampling of two other vertices yields ((Σ_{u≠i}Y_iu)²−(n−1))/((n−1)(n−2)), and the center is uniform. Each single sign has mean zero and joint distribution is therefore determined by this scalar. A regular class gives −1/(n−2), transitive +1/3. For odd regular tournaments the negative sign is evidence against treating the score-conditioned bits independently, even though individual arcs remain fair.

Replay: enumerate 720 relabelings each of three six-site masks (lexicographic pairs i<j, bit1=i→j), histogram matching (0,1),(2,3),(4,5) and outward wedge (0,1),(0,2). Table [mask, matching eight bins, wedge four bins]:
```
[[0,[90,90,90,90,90,90,90,90],[240,120,120,240]],[12345,[90,90,90,90,90,90,90,90],[204,156,156,204]],[32767,[90,90,90,90,90,90,90,90],[240,120,120,240]]]
```
All matching bins exactly90. The wedge differs with class, as proved.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4c8081701ca00fdb8a348b26015263736a04f915 — kind-pasteur-2026-03-15-S116g4: 5 buildable tools from partial bit accumulation
- https://github.com/eliottcassidy2000/math/commit/a9f5389eb8299d39a674b34ef9dbd46bf199a463 — opus-2026-06-01-S531: resonance debt conjecture — debt/credit = 1 iff initial segment
- https://github.com/eliottcassidy2000/math/commit/d45dd84b8f77314e1e943876cbb1cc1bd777b21f — opus-2026-07-04-S68: THM-615 Lemma 4 PARITY GAP -- two odd tighteners can't coincide (w1-half-int != w2-int, odd!=even => gap>=1) => same-mode extremity needs L<=(w1+w2-6)/(12w1w2) => w1+w2<=6 => M>=1/12 unconditionally + the width condition. Closes the small end of m=2,f=2 confinement; residual = moderate tighteners x near-AP (bounded/discrete for primitive, cf klein-S126). Verified 160+26 cases. HYP-4082.
Partial bit accumulation requires knowing which bits are actually exposed; resonance debt separates a sum from compatibility; the parity-gap bound shows that named coordinate relationships matter. Peer parity-sidecar chart bounds use an analogous distinction between the capacity of each root's bits and common edge compatibility. No general data compression from scalar band-limitedness follows.
