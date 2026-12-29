# S338: global clamp, Paeth and MED are three genuinely different predictors

Historical [S338 critique](https://github.com/eliottcassidy2000/math/commit/fa5dd90d12900f240b8540a3357f6f5670b71550) correctly warns against claiming compression novelty from synthetic tests, but says Paeth equals the gradient when the latter is inside the byte interval and conflates the globally clamped predictor with JPEG-LS's displayed median-edge rule. We can settle the literal mathematical comparisons exactly without benchmark assumptions.

## Uniform context equality census
Let q>=2, alphabet 0..Q with Q=q-1, left a, above b, corner c. Put g=a+b-c, G=clip_[0,Q](g), and M=clip_[min(a,b),max(a,b)](g) (the piecewise median-edge predictor as written in the archive). P selects the closest of a,b,c to g, with any fixed tie convention. Then the count of named context triples on which P=G is
4q²-6q+2+ceil(q/2)²+floor(q/2)².
The count on which M=G is
q²+q(q²-1)/3+2(q-1)².
These are counts of literal function equality over all triples, not performance on a natural image distribution.

Proof: order a<=b for notation only; count ordered pairs with both orientations. If c<=a, the nearest Paeth value is b and MED is b, and global clamp equals b iff c=a or b=Q. The c>=b side is reflected, with common value a iff c=b or a=0. If a<c<b, g strictly between a,b, so MED equals g, while Paeth equals g iff g=c (the integral midpoint). This characterization is unaffected by tie priority. For P=G there are 2q²-q endpoint cases c=a or b, plus the unequal same-parity ordered midpoint pairs ceil(q/2)²+floor(q/2)²-q. Strict lower-tail c<min(a,b) with max=Q contributes 2 sum_(i=0)^(Q-1) i + Q = Q², and the upper-tail contributes the same. Adding gives the first formula. For M=G all central inclusive c contribute sum_(a,b)(|a-b|+1)=q²+q(q²-1)/3; add the same two tails.

For byte alphabet q=256, Paeth agrees with globally clamped gradient on precisely 293378 of 16777216 contexts (~1.75%), while MED agrees on 5787906 (~34.50%). In the binary case all three coincide, so the binary clamped Ferrers theorem from S336 also applies to these two other predictors on that alphabet. Neither agreement percentage claims an empirical natural-image accuracy ordering.

As q grows, equality fraction for P and G tends to zero like (9/2)/q, whereas M and G tends to 1/3. This is a literal discrete-to-continuous contrast, because equation g=c specifies a codimension-one plane while c between a,b is a positive volume chamber. Clamping to the fixed alphabet and the local neighbor interval are different geometric operations.

For even q, the first formula simplifies to 9q²/2-6q+2; for odd q it is (9q²+1)/2-6q+2. The effect of lattice parity at the midpoint is the only half-unit correction. If a+b-c is in range but c is not a,b or their midpoint, Paeth can still differ. Example a=5,b=7,c=4 yields g=8 in range, P=7, M=7.

## Replay
Exhaustively enumerated q in {2,3,4,5,8,16,32,64,128,256}. For each triple compute g, globally clamped g, closest-of-three with a,b,c tie priority, and locally clamped g. All counts agree. At q=2,3,4,5 the P counts are 8,25,50,85; MED counts 8,25,54,97. At q=128 they are 72962 and 747650.

This addresses mathematical functions displayed by the source, not standard-document version comparisons or an industry benchmark. The archive's random noise and synthetic image table cannot justify a universal win; all three causal functions can be used with exact residual arithmetic, and which is useful depends on the source model.

## Three historical roots and peer contrast
- [S71q formal H constraint language](https://github.com/eliottcassidy2000/math/commit/483a25d3d5d27a0c1bf7a8f12e4d5f59f3f15ff5) suggests separating proven equality of operations from a loose symbolic identification. Here equality is a literal set of triples.
- [S3 grid reversal/complement](https://github.com/eliottcassidy2000/math/commit/a19f6516b2f33a208188852fb944cf9029504968): reflect bit complement across the whole alphabet, preserving the exact pair of tail counts. The calculation uses that real involution rather than assuming arbitrary predictor symmetry.
- [S250 change-of-base clearance](https://github.com/eliottcassidy2000/math/commit/7e2cb1d6094751e03ee110757126b7e19c680bbe) retains the actual interval chamber versus the base coordinate; the central predictor interval similarly has nonzero volume, whereas its midpoint coincidence is a discrete plane.
- Hadamard's [constant-tariff endpoint decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798582470955149) is a parallel exact equality census: named congruence classes have a determined finite count, but it does not imply all branches of an unrelated physical process agree. The same caution applies to these context counts.
