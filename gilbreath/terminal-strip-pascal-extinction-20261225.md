# Terminal absolute-difference strips: a Pascal extinction budget

The [two-spike separation census](https://app.slack.com/archives/C0CR5PHT4LR/p1798241831550949) has depths 3,15,12,20,16 at gaps 0 through 4 and shows that separation alone is not a monotone hazard. A new deterministic observer is the ordered binary boundary drive. This result concerns any bounded integer absolute-difference triangle, not prime occurrence or unrestricted Gilbreath.

Index each row by the **right** endpoint of its original support. Then the update at column \(j\) uses the previous values at columns \(j-1,j\). Start a width-\(w\) terminal strip with each height in \(\{0,\ldots,H\}\), \(H\ge2\), and drive it from the left by \(x_0(t)\in\{0,1\}\):
\[
x_j(t+1)=|x_j(t)-x_{j-1}(t)|,\qquad 1\le j\le w .
\]
The exact run-time state is the named \(w\)-tuple, not just the number or positions of the original spikes. For a finite triangle, use the strip while the boundary exists. If the whole strip becomes binary by then, subsequent triangles above it stay binary, since all remaining values in the rectangle and its binary prefix are binary.

**Extinction budget.** If the drive has supplied at least
\[
B(w,H)=(H-1)\sum_{k=0}^{w-1}2^{\operatorname{popcount}(k)}+\binom w2
\]
ones by time \(T\) (at indices \(0,\ldots,T-1\)), the entire strip is binary at time \(T\). This holds regardless of the timing of those ones. When \(w=2^a\) the Pascal part is exactly \((H-1)3^a\). The bound is sufficient, not asserted optimal.

Proof: process columns in order, starting each phase once every earlier column is permanently binary. While column \(j\) is still above one, its height decreases exactly by the bit \(x_{j-1}(t)\). Its initial height is at most \(H\), because the maximum never increases. In any completed phase the sum of the driver bits is at most \(H-1\). In an unfinished phase with column \(j\) still nonbinary it is at most \(H-2\). Already-binary columns consume zero steps once the prefix is binary.

On any such phase, \(\Delta x_i=x_{i-1}\) over \(\mathbb F_2\) for \(1\le i<j\), where \(\Delta x_i(t)=x_i(t+1)+x_i(t)\). Consequently \(x_0(t)=\Delta^{j-1}x_{j-1}(t)\). A row of Pascal modulo two has \(2^{\operatorname{popcount}(j-1)}\) nonzero coefficients: expand \((1+z)^{j-1}\) as a product of \(1+z^{2^a}\) over the set bits. Ignore the last \(j-1\) times of the phase so that all source times remain inside it. Every boundary one outside this ignored set is covered by a translated driver one, and hence the boundary-one count on the phase is at most \(2^{\operatorname{popcount}(j-1)}\) times the driver-one count, plus \(j-1\). Add these estimates across completed phases and a possible unfinished phase. If any column is still nonbinary, the unfinished phase saves at least one from \(B(w,H)\), a contradiction.

At \(w=1\) the criterion is sharp: terminal spike height \(h\) remains orange after exactly \(z\) drive ones iff \(z\le h-2\), and the apex is then exactly \(h-z\). The result above is a higher-width replacement for that one-counter law. In the two depth-20 witnesses, the first-difference strip is \((2,1,1,1,5)\) and the drive through the available prefix is the same in both: \(100100010001000\). Thus their agreement uses more than the two spike heights and separation. The drive budget by itself does not exclude those witnesses. An elementary randomized replay tested 4,000 height/width/drive charts as a check on indexing; the proof does not rely on probability.

Archive lenses: [confined windows without equivariance](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4) keeps the temporal window, [common-sign Pascal matroid bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) retains literal support, and [the all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a) suggests testing how constraints overlap rather than just counting their positions. The new open task is to establish enough boundary ones uniformly among actual wheel paths, or to identify the low-drive periodic mechanisms.
