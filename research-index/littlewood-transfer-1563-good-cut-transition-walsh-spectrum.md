# Transfer 1563 — good-cut transition gas and exact high-degree spectrum

Source: [Opus May29 S13](https://github.com/eliottcassidy2000/math/commit/f837bd1f8b736359872c8f09b3247bc28df10684),
actual 1299/raw 1300. S13 formalized good-cut bucket constraints
and proposed quotient purity. The later
[THM-354](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-354-good-cut-scc-count.md)
proves \(g=n-\#\mathrm{SCC}\), and
[THM-349](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-349-good-cut-interval-union-recurrence.md)
gives raw bucket counts. The [previous transfer 1556](https://github.com/eliottcassidy2000/each-problem/commit/ccd8619b1f3ddaa845dd49257dbf8ebfacbd4dfa)
reads pair support distances. The new results are explicit single-move
bucket transition generating functions, failure of scalar lumpability,
and the exact centered energy spectrum under physical tiling noise.
No new Lean build or ordinary-isomorphism weighting claim.

Fix the increasing Hamilton path 0->1->...->n−1. Its n−1 edges
are fixed and \(M=\binom{n-1}{2}\) nonconsecutive chords are bits.
An upward chord is a backward arc. A cut is good if at least one
upward chord crosses it. Then all bad cuts are exactly SCC boundaries.

## 1. Exact one-move transition gas

For the ordered strong component sizes \((s_1,\ldots,s_k)\) of a
particular tiling, flipping a downward chord between components i<j
makes precisely the consecutive components i..j one strong component.
Indeed all forward arcs between components already exist, and
the new return arc makes every one of these components reachable from
every other. Components earlier or later cannot join through this
single return. No internal flip can merge two preexisting SCCs.
Thus the number of individual upward flips increasing g by d>=1 is
\[
 N_d(s)=\sum_{i=1}^{k-d}(s_i s_{i+d}-[d=1]).
\]
Subtract the single fixed spine edge at each adjacent component
boundary. The formula counts physical choices, not quotient edges.

Write \(c_s\) for the number of strong spine charts at size s,
c_1=1,c_2=0, and \(C(z)=\sum_{s\ge1}c_s z^s\).
The condensation order decomposition is unique, with independent
within-SCC charts, so the complete composition weight is the
product of c_s. Mark its original number of SCCs by u; then the
ordinary generating function summing all physical g→g+d moves is
\[
 \boxed{\mathcal U_d(z,u)=
 \frac{u^{d+1}C(z)^{d-1}
       [(zC'(z))^2-[d=1]C(z)^2]}{(1-uC(z))^2}.}
\]
The differentiated factors mark the named endpoints, the d−1
intervening SCCs are independent, and the unmarked prefix and
suffix are arbitrary sequences. Extract \([z^nu^k]\) for
g=n−k and destination g+d. Every chord flip reverses itself, so
the descending aggregate is the transposed count; diagonals are
the source count times M minus all off-diagonals. This does not
assume the scalar coordinate is Markov-lumpable.

Indeed n=4 already refutes lumpability. In lex chord order
(02,03,13), masks 2 and 3 both have g=3. Their one-flip destination
histograms on g=0,1,2,3 are respectively (1,0,0,2) and (0,0,1,2).
They are two charts with the same strong component size, not
necessarily the same unlabeled tournament class. The
conditional upward counts are composition-determined, but
conditional downward counts depend on internal arcs.

## 2. Walsh spectrum for the missing-cut statistic

Put \(D=n-1-g=\sum_{k=1}^{n-1} I_k\), where \(I_k\) indicates
that all chords in the crossing set A_k are down.
Write a_k=|A_k|=k(n−k)−1 and
\[
 c_{kl}=|A_k\cap A_l|=
 \begin{cases}
 a_k,&k=l,\\
 \min(k,l)(n-\max(k,l)),&k\ne l.
 \end{cases}
\]
The off-diagonal count is the rectangle with no consecutive
edge if the cuts differ. With down spin +1, the Walsh coefficient
of the indicator of an all-down subcube is \(2^{-a_k}\) for
a subset S of A_k, and zero otherwise.
Hence the exact squared mass of the centered D at every degree
r>=1 is
\[
 \boxed{W_r=\sum_{k,l=1}^{n-1}2^{-a_k-a_l}\binom{c_{kl}}r.}
\]
It follows directly by summing over the named subset S. The
variance is \(\sum_{r\ge1}W_r\), the mean of D is \(\sum_k2^{-a_k}\),
and the same nonconstant spectrum applies to g.

## 3. The high-degree limit and exact physical clock

Let a=n−2. The two diagonal terms at endpoint cuts k=1,n−1
give \(2\,2^{-2a}\binom a r\). Every other pair has union size
at least \(2n-5\) (for an interior cut its own size is at
least 2n−5; the two endpoint cuts overlap in one chord).
The total mass over positive r of each such pair is at most
\(2^{-|A_k\cup A_l|}\). Thus the rest is nonnegative with
mass \(O(n^2 2^{-2n+5})\). For n→∞ this proves:
\[
 \operatorname{Var}D\sim 2^{1-a},
 \qquad
 d_{\rm TV}\left(\frac{W_r}{\sum W_r},
   \operatorname{Bin}(n-2,\tfrac12)\mid r>0\right)
       = O(n^2 2^{-n}).
\]
This is very different from the low-degree Hamilton-path
count spectrum: the typical degree for *this* rare boundary
observable is n/2. In particular no fixed finite Walsh cutoff
captures a positive fraction of its centered variance.

For a physical cube walk flipping a uniform chord per step
from stationarity, a degree-r Walsh character has eigenvalue
\(1-2r/M\). Since M~n²/2 and r/n→1/2 in the centered spectral
measure, at times \(t=\lfloor\tau n\rfloor\), \(\tau\ge0\),
\[
 \operatorname{Corr}(D(X_0),D(X_t))\longrightarrow e^{-2\tau}.
\]
The proof uses bounded eigenvalue powers and convergence in
probability; modes outside a concentrated band have o(1)
spectral weight, regardless of their sign. For independent chord
noise with flip probability \(\theta/n\) instead,
\((1-2\theta/n)^r\) gives \(e^{-\theta}\). More generally the
exact covariance is \(\sum W_r\rho^r\) for bit correlation rho.
This is a rare-boundary *second-moment* clock, not a Gaussian
functional limit, a simple quotient random walk, or a Hamilton
count theorem.

## 4. Exact replay and context

Enumerate all fixed-spine chord masks for n=3..7 (33,866 charts).
Compute the good-cut set by OR of each chosen chord interval.
The full integer Walsh transform of D, grouped by subset size,
agrees at every degree with the exact formula above after
multiplying both sides by \(2^{2M}\). For every n=3..7
the upward aggregate transition counts obtained by enumerating
masks and flips agree with the composition formula in all
55 ordered upward bins. The diagonal and downward entries
then follow from degree and reversibility. The finite witness
to nonlumpability was checked directly. Independent proof audit
verified the transition and spectral formulas.

Three older lenses:
[interval-union gas](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-349-good-cut-interval-union-recurrence.md),
[quotient transport budget](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/07-reflections/quotient-transport-and-good-cut-gas.md),
and [support-multiplicity residual Walsh](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/seven-cycle-support-error-walsh-and-length-decay-20261228.md)
separate named cut overlaps from low-degree summaries. The
peer's [Hamilton growing Walsh layer](https://github.com/eliottcassidy2000/each-problem/commit/5e1ba8dfc1f96a19f19fe542187a7cfcdd4538e5)
and [OU functional limit](https://github.com/eliottcassidy2000/each-problem/commit/2696d7088144b7324f72ad9b6a8a57b389da2d01)
supply the contrasting physical observable and longer \(n^2\)
clock. The new exact result addresses the S13 transition
question without confusing quotient counts with physical moves.
