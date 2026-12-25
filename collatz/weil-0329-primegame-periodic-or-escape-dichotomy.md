# Transfer 329 (S129): the whole PRIMEGAME has periodic-or-escape dichotomy

Source [S129 partition and complete cycle classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session129_primegame_tournament_partition_20261031/partition/README.md). All fourteen fractions and priority are as there. This extends the classification of periodic points to a global dynamical alternative, not a decision procedure for which initial states escape.

Let e_p be prime exponents. In addition to the source's monotone grade T=e₂+e₅+e₂₃ and total control count K=e₁₁+e₁₃+e₁₇+e₁₉+e₂₃+e₂₉, define
[
 W=e_3+e_7+e_{17}+e_{19}+e_{23}+e_{29}.
]
The exact increments of (T,K,W), in original instruction order A–N, are
```
A B   (0,0,0)
C     (0,0,−1)
D E F G H (0,0,0)
I     (0,−1,−1)
J K   (0,0,0)
L     (0,0,+1)
M     (0,0,−1)
N     (+1,+1,0)
```
In particular L is enabled by priority only when the control count is zero: each nonzero control coordinate enables a preceding instruction (including the unconditional single-prime denominators I,J,K,F,G,H). At fixed T, once K reaches zero, it remains zero until N. Only L,M,N can then execute; L strictly decreases e₂, so there are at most T L steps in the whole N-free epoch. W never increases elsewhere in that epoch.

**Theorem.** Every orbit either eventually enters a cycle of least period 2 or 6, or tends to infinity. More precisely eventual periodicity is equivalent to bounded T, and escape is equivalent to infinitely many N instructions.

Proof: at the start of an N-free epoch take grades (t,k,w). Throughout the epoch T=t, K≤k, W≤w+t. The spectator factor is constant, and the three T coordinates, six control coordinates, and the two other data coordinates e₃,e₇ cover every active prime. The number of possible states is at most
[
 M(t,k,w)=\binom{t+2}{2}\binom{k+6}{6}\binom{w+t+2}{2}.
]
Overcounting the coordinate e₂₃ in both grades is harmless. If the next M transitions contain no N, the M+1 states contain a repeat, hence the deterministic orbit is already eventually periodic. The archived complete classification identifies its eventual period as 2 or 6. Conversely cycles cannot contain N because T is monotone and strictly rises there. If T is unbounded it tends to infinity, and the actual integer state is at least 2^T. This proves escape, not mere unbounded limsup. No other recurrent or unbounded-but-returning behavior is possible.

**Quantitative corollary.** Whenever an orbit escapes, let t be its current grade. Its current epoch has initial K≤K₀+t−T₀ and W≤W₀+∑_{j=T₀}^{t−1}j, since an N-free epoch at j contains at most j L instructions and N itself leaves W unchanged. Thus the epoch length is O((t+1)^12) with a constant depending on the initial state only. Summation through grade t gives O((t+1)^13) time. Consequently each escaping orbit satisfies N_s≥exp(c s^{1/13}) for all sufficiently large step counts s, with c>0 depending on its start. This crude exponent is not claimed optimal. It is a lower bound only on the escaping branch.

The finite certificate for periodicity at a *named grade* is bounded by M, even though no bound is claimed on the last grade at which an orbit may become periodic. This is the distinction between checking a fixed finite carrier and deciding eventual escape. The program is a fixed fraction program; general FRACTRAN universality does not imply it is universal, and no implication for ordinary Collatz is established.

## Replay and connections
The fourteen increment rows and L-priority guard were checked independently over all 3^10=59049 capped exponent states. The proof of the guard does not depend on the cap. Exact transfer from the S128 feedback image/conductor theorem: a monotone ambient grade and a second missing-coordinate register are different information; a finite grade alone need not bound states. A finite residue hull can give a necessary window but not future-state equality; here the bound closes a genuine full-state epoch. The [rare reflected-return bank](https://github.com/eliottcassidy2000/each-problem/commit/9b2364008523e6c65ec5c7103772db2bf69b6f9c) retains the named residual rather than declaring a finite quotient.
