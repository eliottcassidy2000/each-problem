# Quadratic primitive-entry bound for the fixed PRIMEGAME basin decider

Chronological sweep 25, [S135 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session135_fractran_tm_structure_20261101/primegame_machine/THEORY.md). The archive already proves a total three-basin decider, analytic divergence density >0.58105, and a ninth-degree polynomial bound from its finite positive-control box. We improve the latter to quadratic in the actual valuation budget, by analyzing first-eligible word structure rather than counting all possible box states. This is a theorem about the fixed 14-fraction program, not general FRACTRAN halting.

Use the source's variable notation
(a,b,c,d;e,f,g,h,i,j)=(v₂,v₃,v₅,v₇;v₁₁,v₁₃,v₁₇,v₁₉,v₂₃,v₂₉).
T=a+c+i, Q=b+d+g+h+i+j, k=e+f+g+h+i+j, w=h+i.
For positive k the original priority excludes L,M,N. T stays constant, Q decreases by1 on C or I and is otherwise unchanged, k decreases on I, and w increases only on C, decreases only on H.

**Theorem.** Any positive-control input reaches zero control or an actual periodic point in at most

(2Q+k+1)(5Q+9T+k+10)

primitive FRACTRAN updates, where T,Q,k are initial values. This is O(ℓ²) in binary input length ℓ, compared with the archive's O(ℓ⁹) upper bound. It also bounds the original trajectory, not just a decider's compressed execution.

## 1. Milestones and pre-G intervals

Call C,I,H milestones. Until the next milestone or an actual periodic point, Q,T,k,w do not change. There are ≤Q_initial C/I milestones over a positive-control phase. Since w increases only on C and decreases only on H, and starts ≤k_initial, the number of H milestones is at most k_initial+#C. Hence the total number of milestones is at most 2Q_initial+k_initial, splitting the run into at most that plus one ordinary segments.

Within one ordinary segment before its first G, the non-silent possible instructions are A,B,D,E,F. Let their occurrence numbers be denoted by their letters. In absence of G/H (and C,I,L,M,N), only B consumes c and nothing replenishes it, so B≤c_initial≤T. D consumes a and B replenishes it, so D≤a_initial+B≤a_initial+c_initial≤T. E consumes b, with B its only source, so E≤b_initial+B≤Q+T. F consumes j, replenished by E, so F≤j_initial+b_initial+B≤Q+T. A consumes d, replenished by F, so A≤d_initial+j_initial+b_initial+B≤Q+T. Total non-silent pre-G moves ≤3Q+5T.

Whenever J or K fires, all four high controls g,h,i,j are absent by priority. J requires f>0 and therefore d=0 (otherwise A preempts). If b>0 it also requires e=0 (otherwise E preempts); J creates e and is immediately followed by E. If b=0, J merely drains f until K creates one13, after which J and K alternate, giving a periodic point within at most k+1 additional moves. If K fires, f=0, b=0; after K either A immediately fires because d>0, or J returns to the original state. Thus every nonterminal J/K is followed immediately by A/E, and a terminal silent tail costs at most k+2. The pre-G interval is therefore at most 5Q+7T+k+2 moves (including any terminal silent tail). This uses first-eligible order, not just formal net increments.

## 2. First G forces a short decision or a draining run

Suppose the next instruction is G. Then j=0 because F is disabled. Also D,E,A,B,C are disabled.

If g=0, nothing in D/G can change the disabled status of A,B,C,E,F: g stays0, b,d,e,f,j are unchanged. The positive 19/23 supply prevents lower rules than H. Thus only D/G occur until H. D consumes one a; G consumes one i; D replenishes i by one, and neither replenishes a. There are at most a D moves and i+a G moves, total ≤2a+i≤2T, before the H milestone.

If g>0, the disabled B/C force c=b=0. G supplies c and h, and B fires next. After B:
* if original d>0, A fires, restoring g while leaving b=1,c=0, then C necessarily fires;
* if d=0 and original g≥2, C fires immediately;
* otherwise original g=1,d=0, and D fires (its a,h were both just supplied). This restores a,h,i, leaves b=1,c=0,g=0 and one additional f.
In that last case, if e>0 then E,F,A occur and return exactly to the initial G-state: G B D E F A is a genuine six-cycle. If e=0, E stays disabled, the original D guard is again false, and G leads into the previous g=0 draining case.

Thus from the first G the segment finishes at a milestone or cycle within at most 2T+7 primitive moves, including the final milestone. The pre-G bound plus this gives ≤5Q+9T+k+9, and the stated bound per segment adds one slack unit. All quantities used are nonincreasing throughout the positive-control phase (T constant). Multiplying by the number of segments proves the theorem.

## 3. Algorithmic consequences and actual scope

Use the archived decider without changing its outcome: on k≤1 use the exact onehot Boolean basin bit, on larger k detect F²/F⁶ periodic points, otherwise execute a primitive step. The new bound implies O(ℓ²) ordinary phase iterations, each performing at most seven actual rule updates on ten O(log ℓ)-bit exponents. Fixed-prime extraction costs O(ℓ²) bit operations by repeated constant division. Thus a conservative bit bound is O(ℓ² log(ℓ+1)), rather than the previous O(ℓ⁹ log ℓ). The source's explicit reset word from zero-control exit has O(T+Q) additional steps to the stated seed2 candidate or two-cycle and does not change the polynomial degree.

The source's uniform cap density approximation over (m+5)^10 profiles now takes O((m+1)^12 polylog(m+2)) elementary bit work, with standard polynomial-in-m exact weight arithmetic (a conservative ordinary multiplication charge remains within this order). This is an improvement to the certified precision complexity, not an exact rational evaluation of the basin densities.

## 4. Audit and source credit

Raw actual priority execution and detection of repeats were used to verify the displayed segment and global bound on all 58,968 positive-control profiles in {0,1,2}^10 and 2,000 deterministic higher-exponent cases (some k=0 excluded). Total 60,968 positive cases, largest raw step count 21,661, all passed. The bound is analytic, not inferred from these tests.

S135 already contains a stronger majority-divergence bound than our S129 reverse-cylinder certificate; prior credit is appended there. The genuinely new result here is the quadratic primitive-entry estimate. Three archive hooks: priority-aware word acceleration preserves actual primitive costs; the native square-cycle runtime retains an edge-root weight after removing its start correction; equality-aware LRC verification retains isolated safe endpoints. These are separate marked-time accounting mechanisms. The present proof shows how the apparent ninth-degree state-space uncertainty collapses once actual legal word order is retained.
