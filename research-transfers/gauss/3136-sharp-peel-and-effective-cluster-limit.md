# Transfer 3136 — sharper finite peel and effective difference-cluster convergence

Source [opus S32](https://github.com/eliottcassidy2000/math/commit/03bf98b9394e728ac73f07132e1b0b99375956c8), HYP-3834/3835. For a fixed safe set U consisting of c disjoint intervals, let danger D_w={t in circle: ||wt||<r} for 0<r<1/2. The primitive of the centered function 1_Dw-2r over one period has oscillation exactly 2r(1-2r)/w: its rise while inside danger is (1-2r)*2r/w and decay outside equals that. Consequently
 |measure(U cap D_w)-2r measure(U)| <= 2r(1-2r)c/w.
This is sharp per component (take the full danger or full safe arc), and improves the archived constant for r=1/14 to 6c/(49w). Simultaneously peel j far runners: union bound gives
 measure(U minus union D_w) >= (1-2rj) measure(U) - 2r(1-2r)c sum_w 1/w.
No independence assumed. The floor remains ineffective at j>=1/(2r).

For a cluster of high speeds N+d_i, with fixed signed integer offsets d_i and N large enough that all speeds positive, define
 F(t)=measure{u in circle: ||u+d_i t||>=r for every i}.
Then
 |measure(U cap intersection_i safe(N+d_i)) - integral_U F(t)dt|
 <= [4 sum_i |d_i| + 2c]/N.
Proof: partition time into N intervals of length 1/N. On a whole included cell indexed k, freeze d_i t at d_i k/N. The phase Nt traverses a whole circle and the frozen safe mass is F(k/N)/N. Actual versus frozen indicator differs only when some phase lies within a one-sided displacement strip of length <=|d_i|/N at either endpoint of that runner's danger interval; signed d_i have fixed sign across the cell. Summing gives error <=2 sum|d_i|/N over all whole cells. Similarly F is Lipschitz with constant 2 sum|d_i| by symmetric-difference length of translated intervals, so the Riemann integral differs by <=2 sum|d_i|/N. At most 2c incomplete boundary cells contribute <=2c/N to absolute error (both integrands lie in [0,1]). The same proof works for a union of compact test intervals with repeated endpoint marks, after merging overlaps. This is a uniform explicit renormalization rate for one high cluster with bounded differences, and exact for fixed core as N→∞, not a lower bound on the limiting integral.

The limiting F is invariant under adding a common offset to all d_i (shift u). Therefore subtracting the smallest offset really is a difference-core operation; multiplying offsets by a common integer merely reparametrizes t and may change its correlation with U, so one cannot renormalize the low core independently. AP being fixed under successive differences does not establish global extremality. An exact finite or arithmetic lower bound for the integral remains necessary before claiming the general 1/36 measure floor.