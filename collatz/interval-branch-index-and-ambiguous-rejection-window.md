# Two precision thresholds: interval visitors and the first ambiguous rejection window

These are separate facts about [the Stokes pairing test](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/PrimeTransferNotes/Prime-transfer-frontier.md#3-precision-and-failure-cutoffs) and [the two-valued rejection count](https://github.com/eliottcassidy2000/each-problem/commit/52cf30b6476ae3e803a20d49c92f2f17936c7d2e). They do not establish the required disagreement bound or the limiting density one.

## Replace the floor only

Use Banthia's [interval statement](https://github.com/anotb/collatz-density-local/blob/78408337962d97892a766d654872536fb8c7c976/D37Statement.lean#L15-L26) and [fast_count](https://github.com/anotb/collatz-density-local/blob/78408337962d97892a766d654872536fb8c7c976/IntervalSolution.lean#L10-L16) as inputs, not a new Lean run. The density floor $a=3\cdot2^{-54604}$ already appears in [Density-bound §1](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/DensityOptimization/Density-bound.md#1-what-follows-immediately). Here it applies even to a lower limit with both of the stated deadlines retained.

Indeed take finitely many shells at upper endpoints $\lfloor X/3^j\rfloor$. The open upper two thirds do not overlap, so the lower limit on **odd** fast starts, divided by X, is at least $(3/2)2^{-54604}$ after the number of shells tends to infinity. Repeat at $X/2^k$ and lift the odd starts by $2^k$. Valuations make these lifts disjoint. The first arrival time increases by k, at most $10.42818\, k\ln 2$, and the number of odd departures does not change. Hence both individual floors remain valid. Summing over fixed k then increasing the number of layers gives a further factor two. The ordinary deadline is also within $8\lceil\log_2 x\rceil$, since $10.42818\ln 2<8$.

In Stokes (6) assume the required identification $J=b(1-b)$ where $b=1-\delta_1$. For $0<e<a$, $J\le e(1-e)$ forces $b\le e$: otherwise $b\ge1-e>1-a$. For $e_j=(445/10^{17})^{j+1}$ the **first** such j is 1145 by the two adjacent integer comparisons below. This does not replace the separate bound on the density of a failing component or establish that a chosen list of prime pairs has the requisite J.

## When the row process is forced by the slope

For arbitrary $p_n\in[0,1]$ tending to δ, set $S_n=\lfloor C+\sum_{i=1}^n p_i\rfloor$ and $b_n=S_n-S_{n-1}$. Each 1 is one emitting row of the linked −2000 construction. This paragraph no longer uses b for the failure rate.

**Theorem.** For irrational δ every fixed-length word has exactly its mechanical rotation frequency, regardless of convergence rate or C. For $0<\delta=a/q<1$ reduced, the same holds through length $q-1$. Length q is the first at which the limiting slope alone can fail to determine the frequencies. At the endpoints 0 and 1 the constant word has frequency one at each fixed length.

**Elementary proof without a mixing estimate.** Fix L with $0,\delta,\ldots,L\delta$ distinct mod 1. For each $j=1,\ldots,L$ write $j\delta=k_j+f_j$, $0<f_j<1$. At a sufficiently late starting position n, $S_{n+j}-S_n$ equals $k_j$ or $k_j+1$. The extra unit occurs exactly when the common phase $\{C+\sum_{i\le n}p_i\}$ is at least $1-f_j+o(1)$. All thresholds retain their strict order because the finitely many gaps are positive. Thus the j-events are nested in order of increasing $f_j$. Their frequencies exist and equal $f_j$: average $S_{n+j}-S_n$ over n, telescope, and use $S_n/n\to\delta$. Every complete pattern of the extra units now has its probability determined by differences of these nested frequencies. This is exactly the distribution from a uniform starting phase and constant slope δ. Consecutive differences of the prefix counts give the requested word. The endpoint assertion follows by counting windows containing a minority symbol.

**Sharpness and the rational boundary.** For reduced a/q choose an aggregate phase lift $C+\sum_{i\le n}p_i=n a/q+\epsilon_n$ after a finite prefix, with $\epsilon_n\to0$ smaller in absolute value than $1/(4q)$. Such a prefix exists for $0<a<q$, and all later increments are in (0,1). Use alternating signs at the positive multiples of q and zero elsewhere. Only multiples of q change their floor with the sign. Length-q blocks starting just after these multiples have totals alternating between a−1 and a+1, rather than always a. One can keep rational inputs even with irrational C by approximating each prescribed aggregate minus C by a rational within a vanishing tolerance, preserving the signs at multiples of q and the other floors.

In particular write $d=1-\delta$ and let L≥2. If $Ld<1$, late length-L windows have at most one silent row, hence the frequency of full-emission windows is exactly $1-Ld$. If $Ld>1$ none occur eventually. At $Ld=1$, late windows of length L−1 contain at most one silence and those of length L+1 at least one. Consecutive silence spacings lie in $\{L-1,L,L+1\}$ with mean L. Thus the long and short gaps have counts differing by $o(N)$ through N rows. Each long gap gives exactly one full-emission L-window, so upper frequency is at most $1/(2L)$. This is attained by the alternating example with a=L−1 and q=L: half the boundary starts have total a+1 and all nonboundary starts total a. This sharpness concerns **abstract inputs**, not the actual inverse-cut weights. Merely seeing full runs need not prove a strict density inequality.

```python
from fractions import Fraction as F
assert 445**1145 * 2**54604 >= 3*10**(17*1145)
assert 445**1146 * 2**54604 <  3*10**(17*1146)
for q in range(2,101):
    # Floors for the alternating example with a=q-1, sampled after its prefix.
    def s(n):
        return n*(q-1)//q-int(n%q==0 and n//q%2==1)
    for L in range(1,q+1):
        hits=sum(s(n+L)-s(n)==L for n in range(2*q,4*q))
        assert hits==(1 if L==q else 2*(q-L))
print("branch index 1145, 5049 run frequencies checked")
```
