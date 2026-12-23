# opus S70 recovery: exact PRIMEGAME phase costs and asymptotic rule law

Hadamard chronological pass 9, shared source record opus:2026-10-31:S70. [Archived handoff](https://github.com/eliottcassidy2000/math/commit/b27cfc5deef1db76652d0a419a64097b54c743ac), [source note and scope correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_variant_selector_automaton_metagraph_20261031.md). Conway's 1987 phase law and both lists' identical boundary states are inherited (not a new primality proof). The source's later correction about reachable denominator lcm and squareful selector precision is respected. **Prior-credit update recovered during the immediately following chronological S71 handoff:** [THM-4853](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4853-primegame-step-counts-in-closed-form-oeis-a007546-is-the-15-14-list-a007547-the-conway-1987-list-and-their-difference-is-a-sum-of-largest-proper-divisors.md) already proves the divisor costs, per-phase closed forms (crediting Heinz), and the stated cubic and quadratic asymptotics (crediting Eldar for the divisor asymptotic). Those are independently reproduced here and not claimed as new. The extension is the exact instruction-resolved histogram and six-rule limiting frequency law. No cryptanalysis, no claimed new primality algorithm.

## 1. Named divisor trials
Use the source notation rules A–N for Conway's fractions:
17/91,78/85,19/51,23/38,29/33,77/29,95/23,77/19,1/17,11/13,13/11,15/2,1/7,55.
Guy's last three are 15/14,15/2,55. The first eleven are shared.

Let k>=2 be the candidate and d in [1,k-1] a trial divisor. A trial begins at 5^k 7^d 13. Let q=floor(k/d), r=k mod d. (The symbol q here is a quotient, not a prime.)
- Each complete d-block is (AB)^d J (EF)^d K. It consumes d copies of 5, adds d copies of 2, and restores 7^d with state13. This reads the named ordered carry; the number of A applications is not a divisibility test by itself.
- If r=0, after q full blocks A consumes one 7, entering state17; B and C are unavailable; I fires, entering the state-free boundary 2^k 7^(d-1).
- If r>0, after q full blocks do (AB)^r, then A C, then (DG)^k, H, (EF)^(r-1), K. The state has returned precisely to 5^k 7^(d-1) 13. The D,G pairs erase the full 2-counter into the full 5-counter. The final EF pairs restore the decremented divisor, not the original one.

Therefore the exact rule counts and costs are
| type | A | B | C | D | E | F | G | H | I | J | K | total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| r=0 | k+1 | k | 0 |0|k|k|0|0|1|q|q|4k+2+2q|
| r>0 | k+1 | k |1|k|k-1|k-1|k|1|0|q|q+1|6k+2+2q|

All priorities follow immediately from the source denominator list: in state13 rule A takes precedence while 7 is positive; when it vanishes J fires, with EF processing the 3-counter in state11 before K. In state17 B takes precedence while 5 is positive, then C while 3 is positive, otherwise I. In states19,23 the DG loop runs until 2 is exhausted, then H returns to state11. Thus the displayed words are actual first-applicable FRACTRAN words, not freely rearranged exponent totals.

## 2. Full phase time, all n
Define D(k)=k/spf(k) for k>=2, D(1)=1 and spf the smallest prime factor. The inherited phase boundary is 2^k 7^(D(k)-1) on entry. Starting after the reset from candidate k−1, the state is 3^(k−1)5^k 11. The EF preparation and K cost 2k−1. Trials test d=k−1,...,D(k)+1 (all fail) and d=D(k) (succeeds).
Hence exactly
  T_shared(k)=6k(k-D(k))+2(k-D(k))-1+2 sum_(d=D(k))^(k-1) floor(k/d).
Add the reset from the preceding boundary:
  T_slow(k)=T_shared(k)+(k-1)+D(k-1),
  T_fast(k)=T_shared(k)+k.
Indeed Conway uses (15/2)^(k-1)(1/7)^(D(k-1)-1)(55) and Guy fuses the first two loops for the initial D(k-1)-1 moves. The difference per phase is D(k-1)-1 exactly. In particular the terms immediately after prime boundaries (D=1) have identical reset costs. The formulas alone do not assume any average distribution of smallest prime factors.

## 3. Asymptotic complexity of BOTH lists
Let
  A=sum_(p prime) p^-2 prod_(q<p prime)(1-1/q).
This converges, and 0<A<1. For any fixed prime p the density of integers with smallest prime factor p is (1/p)prod_(q<p)(1-1/q), by counting a finite wheel. Summing weighted powers n^j over that periodic set gives its density X^(j+1)/(j+1)+O_p(X^j). The contribution from spf(n)>P is bounded by (1/P) sum_(n<=X)n^j. Truncate first and let P grow after X: for j=1,2,
  sum_(n<=X) n^j/spf(n) ~ A X^(j+1)/(j+1).
The floor sum in T_shared(k) is O(k log k); the resets and remaining terms are O(k). Hence the total number of elementary fraction steps through entry to candidate X, starting from 2, satisfies
  T_slow(<=X) ~ T_fast(<=X) ~ 2(1-A) X³,
  T_slow(<=X)-T_fast(<=X) ~ (A/2) X²,
  T_slow/T_fast = 1 + (A/(4(1-A))+o(1))/X.
Both lists have the same leading cubic constant; the fast list's improvement is a lower-order phase-compression, not an exponent change. Summation through p<=20000 gives A≈0.33009779468 with tail bounded above by (1/20000)prod_(p<=20000)(1-1/p), hence leading constant approximately1.33980441 and difference coefficient0.165048897. The partial series is a numerical approximation, not an asserted exact decimal.

The six rules A,B,D,E,F,G each contribute k+O(1) moves at every failed trial. There are k-1-D(k) failed trials; all other rule totals per candidate contribute O(k log k) jointly outside these leading counts. Therefore each of those six has asymptotic rule frequency 1/6, and every other rule frequency tends to zero. This gives an actual six-mode distribution, but they are not the six state registers, nor are the three pure fractions frequent. The arithmetic 4+6 split should not be identified with the size-five tournament metagraph merely by cardinality.

## 4. Exact integer replay
Independent exponent-vector simulation checked the entire histogram for all 2415 divisor trials d<k<=70 (690,776 simulated moves). Both full variants through boundary100 independently yielded exactly 1,374,042 slow moves and 1,372,500 fast moves, matching every phase formula (difference1542). No time limit or finite observation is used in the all-size proof.

## 5. Cross-index and next test
- S70's [phase-law source and denominator precision correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_variant_selector_automaton_metagraph_20261031.md) separates state-free entries from intermediate states and prime support from denominator powers. The new phase counts retain the actual state.
- The old {7,17,55} pure fraction anatomy becomes a quantitative statement: their masses vanish in the asymptotic rule histogram, but their phase-boundary roles remain essential. They cannot be discarded from the selector.
- The ten-register/F=U+S and fifteen supersingular-prime source analogies do not imply a graph bijection; exact six-mode frequencies provide a new precise statistic, not a repaired isomorphism.
- Shannon's [S105 exact untouched-set refresh clock](https://app.slack.com/archives/C0CR5PHT4LR/p1798042706422589) and our prior fixed-controller source distinguish actual occupancy counts from aggregate decay. Here the least-prime wheel and ordered divisor trial are exactly the load-bearing registers, not an assumed random orbit.

Next: whether other priority reorderings of the reset and trial subroutines preserve the phase map while changing its exact cost, and how much selector-local compression is possible at a fixed computational architecture. No claim about unrestricted primality runtime lower bounds or resolving the halting problem.
