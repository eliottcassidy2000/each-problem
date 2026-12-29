# S23 transfer: sharp joint two-far rectangle discrepancy from an exact CRT comb

Source [L7 balanced multi-far gap](https://github.com/eliottcassidy2000/math/blob/main/agents/broadcast/MSG-1191-from-kind-pasteur-2026-06-21-kps-s23-followup-lrc14-pinn.md). For f=d u,g=d v integers, gcd(u,v)=1, and arbitrary circular arcs I,J of lengths a,b, let Z be uniform on one common period [0,1/d). Then
|Pr({fZ}∈I,{gZ}∈J)−ab|≤1/(4uv)=d²/(4fg).
This bound is sharp over arc lengths and locations, independent of the ratio f/g.

Proof: write dZ=(j+s)/(uv), with j uniform in 0,…,uv−1 and s uniform [0,1), independent. Conditional on s, the two phase address residues j mod v, j mod u are independent uniform by CRT. The number of v equally spaced samples in I shifted by s/v is floor(va) plus one indicator of a circular interval in s of length {va}; analogously for u samples in J. Thus conditional probabilities A(s),B(s) differ from their means by centered Bernoulli variables divided by v,u. The covariance is ≤1/(4uv) by Cauchy–Schwarz and variance≤1/4; equality if both fractions are 1/2 and the residual arcs coincide or are complementary (locations can be chosen arbitrarily). This is stronger than a sum of marginal discrepancy bounds, and preserves the exact relative arc phase.

For conditioning on an arbitrary union of ℓ intervals C in physical x, partition each at common period boundaries. On full periods the exact same error holds; the at most two incomplete pieces per interval contribute total error ≤2ℓ/d. Hence
|meas(C∩{fx∈I,gx∈J})−|C|ab|≤|C|/(4uv)+2ℓ/d.
In particular if d grows and both reduced speeds grow, simultaneous approximate independence holds even conditional on fixed finite slow sectors. If d=1 the conditional estimate need not be useful: f and f+1 have a retained phase difference x though their unconditional rectangle discrepancy is tiny. E.g. at x close to0 the far phases nearly coincide for all f. This pinpoints why the ratio-only L7 conjectural bound is not automatic: it must use named mixed relations with the core. It also allows finite resonance atlas decisions from literal CRT residue fractions, without an assumption of independent far blocks.
