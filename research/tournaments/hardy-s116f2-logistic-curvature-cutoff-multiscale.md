# Transfer S116f2: the exact KL curvature cutoff and arbitrarily many tournament-scale reversals

Pinned [ten-level rapidity source](https://github.com/eliottcassidy2000/math/commit/0df454bca845a24efb93d297eff83d3716d72016), level 9. The source correctly gives Bernoulli divergence in rapidity coordinates, but its large-rapidity linear asymptote belongs to the reverse divergence. There is no singular phase transition at finite rapidity. We can instead define an exact curvature boundary and establish what happens when several scales interact.

Let p(t)=(1+tanh t)/2; use natural logs. The forward and reverse divergences from fair are
```
F(t)=D(p(t)||1/2)=t tanh t−log cosh t,
R(t)=D(1/2||p(t))=log cosh t.
```
Both equal t²/2+O(t⁴) near zero, but F tends to log2, while R grows as |t|−log2. The fair Bernoulli forward divergence has precisely one positive inflection t_* given by 2t_* tanh t_*=1:
```
F' = t sech²t,
F'' = sech²t (1−2t tanh t).
```
The product 2t tanh t is strictly increasing on t>0 from zero to infinity. The root t_* is transcendental: if nonzero algebraic, e^(2t_*) would be transcendental by Hermite–Lindemann, but the defining equation forces e^(2t_*)=(2t_*+1)/(2t_*−1), algebraic, a contradiction. The corresponding odds and probability are likewise transcendental. Approximate values t_*=0.7717023192, p_*=0.8239591145, odds=4.6804985799. This is a naturally defined microscopic cutoff distinct from Cassidy's constant. The reverse divergence is strictly convex at all finite t. Moreover F/R is strictly decreasing on t>0 from 1 to 0: the derivative ratio F'/R'=2t/sinh(2t) strictly decreases, so F/R is the weighted average of this ratio with positive weight R' on [0,t]. For a baseline p(t₀), D(p(t₀+s)||p(t₀)) has second derivative sech²(t₀+s)[1−2s tanh(t₀+s)], exactly one positive and one negative inflection. For s>0 the product cannot reach 1 until t₀+s>0, then it grows strictly to infinity; negative side follows by reflection.

## Tournament information can have arbitrarily many curvature reversals

Take a Bradley–Terry independent-arc tournament on distinct real scores x_1,...,x_n, with larger-score arc probability p(β(x_i−x_j)) at inverse-temperature parameter β≥0. Its forward KL divergence from the uniform labeled tournament is K_x(β)=∑_{i<j} F(β(x_i−x_j)), because independent-product KL adds exactly.

**Theorem:** for every n≥2 there are increasing integer scores for which K_x has at least 2n−3 distinct positive curvature sign changes. In contrast its reverse KL is strictly convex for every nonconstant score vector.

Proof:
1. At n=2 choose 0,1. The single-edge result gives one crossing; fix finitely many positive sample points displaying the resulting alternating signs, starting with positive and ending negative.
2. Append one score M larger than all existing scores. For fixed β>0 the contribution of every newly added arc to the second derivative is (M−x_i)² F''(β(M−x_i)), which tends to zero (exponential decay beats the polynomial factor). Thus all old strict signs survive for sufficiently large integer M.
3. At β=0 the new second derivative is positive. At β=s/M with fixed s>t_* all new terms have F''(β(M−x_i)) tending to F''(s)<0 and their summed magnitude grows as M²; the old second derivative stays bounded. For sufficiently large M this is strictly negative, with s/M earlier than the first old positive sample point. Hence two additional sign crossings exist by continuity. Iterate.
4. Reverse divergence is a sum of strictly convex log cosh on nonzero gap coordinates, so remains convex.

The proof uses literal score differences, not an arbitrary list of independently chosen edge scales; this ensures Bradley–Terry compatibility. For example the scores 0,1,16 yield signs +,−,+,− at β=0,0.1,0.5,1.6 (approximate second derivatives 482,−143.8956,0.41743,−0.29343). The same numerical sign checks for scores formed by appending powers of 16 through 65536 showed the expected 1,3,5,7,9 sign changes on the sampled bank. These checks are illustrative, not the inductive proof; no upper bound on number of crossings is claimed.

## Boundary entropy deficit
At p=1−ε the missing forward information is exactly
```
log2−F = −ε log ε −(1−ε)log(1−ε)
        = ε log(1/ε)+ε+O(ε²).
```
Consequently replacing that term by ε alone loses a logarithmic factor. This is a concrete meaning of an epsilon-scale boundary from continuous to nearly deterministic finite orientations, with no leap to a height cutoff or normality theorem.

The [earlier Bradley–Terry path-pack factorization](https://github.com/eliottcassidy2000/each-problem/commit/1268d80e97f3b891de3b7591c3d3e23cb3fff087) keeps precisely the same independent arc model but measures expected Hamilton count, not KL. The [Cayley centralizer and dyadic seam](https://github.com/eliottcassidy2000/each-problem/commit/7df7890529cf1f088c7fd49a4bff2537a90786cc) distinguishes the particular one-parameter operation from the whole group. The [continuous chordal error threshold](https://github.com/eliottcassidy2000/each-problem/commit/39cfb89115d6b0d96b443da5536e7a53dfec90de) has a different explicit curvature cutoff. The old assertion that each appearance of rapidity forces a full SL₂ action is not required and does not follow from the coordinate change. None of these statements proves the Hardy circle conjecture or a universal biological scaling law.
