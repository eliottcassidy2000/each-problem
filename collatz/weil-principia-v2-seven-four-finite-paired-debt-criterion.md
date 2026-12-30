# Principia v2 and 7/4: a finite-horizon paired-debt criterion with no Haar interchange

2026-12-30. Read-only source: [Principia Collatz campaign v2, pinned 3cb98a97](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d). Downloaded the actual verified.parquet, SHA256 cf6500b71bff0646db211db6762dde6a16bb4d7e9d08095e7f5c3696fda029f3, matching manifest. 4161 ledger entries. Read Lean statements and proof text in the export, not a new kernel replay. Rows 3 and 4 remain open, with sorryAx. No upstream contribution.

## The precise vanishing cost
The closest literal match to the announcement is `ATGExcursionTail.children_tail` (collatz-ledger-u-8569f6a45e9c8d0d7256193d), which bounds the extra finite sum of children from H through H+n by `remainder k (29*β/30) H`, provided B≥1, β≥0 and 29β/30<1. Its companion `ATGExcursionAt23.residual` (collatz-ledger-u-90a29eb8ae49e56fd620591d) gives a residual bound `x i 0 ≤ total paid (H+1) i 0 + 24100 β⁻ᴴ`, requiring all `FiniteBound` certificates, the one-step payment inequality, and exhaustion `H<s → x i s=0`. I read the actual exported declarations for both. The new peer calculation [first-crossing tilted cost reduction](https://github.com/eliottcassidy2000/each-problem/commit/cc5264198b003bb1f7999734f938464707c33317) improves the conditional overflow coefficient; even that does not supply the payment and exhaustion hypotheses. The paired physical criterion below bypasses the stochastic tail estimate only if its own uniform bound can be proved.

The exported theorem CollatzConjecture.Discharge.summable_error (ledger id collatz-ledger-u-30478b5426d13a0d21ea2511, DischargeClass.lean) states the existence of a nonnegative summable sequence e(n) such that for all n>=100 and every odd v, row(n,smooth,v) <= row(n+1,smooth,v)+e(n). The positive row mass survives later levels by telescoping the error tail. Together with good_class, move_target and the inverse-arrivals compiler, the recorded theorem Discharge.quadratic (collatz-ledger-u-91057be4296909b54d90a57a, DischargeArrival.lean) proves an eventually quadratic lower bound in N on the sum of price(x) over an escaping component below 2^(18N+5). Its opposing upper remains unproved. This is not a proof that the physical mass of every remaining counterexample vanishes.

Another exact entry is DelayedCriterion.open_steps_iff (collatz-ledger-u-8ae13e73863a2052db419a6b, DelayedCriterion.lean, line 86). For every schedule D:N→N it equates the two official open steps to summability of reciprocal(Fail ReachesOne D). Its theorem same identifies Fail with failure of equivalence of P(arm x) and P(5 arm x) for invariant P; DelayedCall.both and bridge identify arm x=9x+7 with the literal paired comparison. Thus for D constant zero, the harmonic sum of reachability XORs on those pairs is finite iff Collatz. This is an actual pointwise criterion with harmonic weighting, not an almost-everywhere theorem.

## Uniform deterministic stopping clock at every credit level
Use the [archived 7/4 minimal credit and Haar tail](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md). For odd u>0, let T(u)=(3u+1)/2^k; K_m=sum of k, D_m=7m−4K_m, M_h(u)=max_{0<=j<=h} D_j, M(u)=sup_h M_h(u). That archive proves M finite iff u reaches 1. The new useful strengthening is a finite deterministic clock, independent of any conjectural convergence time.

Write b(u) for binary bitlength of u. For integer A>=1 set
```
h(A,u)=20(A+4 b(u)).
B_A(u)=1[M_h(A,u)(u)>=A].
```
Then for **every positive odd u** the limit of B_A(u) as A→∞ is exactly the indicator that u never reaches 1. More strongly every nonterminating u has B_A(u)=1 at every A. Indeed if u_j≠1 through h then u_j>=3, and the accelerated ratios give
```
u_h <= u(10/3)^h/2^K_h;
D_h >= [7−4 log₂(10/3)] h − 4 log₂(u/3).
```
Here 7−4 log₂(10/3)>1/20, by the exact integer check 10^80 < 3^80·2^139. Substituting h makes D_h>A. Therefore B_A(u)=0 even certifies that u reaches 1 **within h**. If u reaches 1, its debt thereafter decreases by one each step, so B_A(u)=0 once A exceeds its finite maximum. This avoids a nested limit in the horizon, and uses no stochastic independence for a physical seed.

Define u_x=oddpart(9x+7), v_x=5u_x and
```
C(A,X)=sum_{0<=x<X} |B_A(u_x)−B_A(v_x)|/(x+1).
```
For any sequences A_i→∞ and X_i→∞, an infinite subsequence on which C(A_i,X_i) is bounded by a fixed constant suffices to prove Collatz via DelayedCriterion.open_steps_iff. Proof: for each finite x bound the summands eventually equal the true reachability XORs, so finite partial sums of these XORs are bounded by that constant. Taking the supremum of finite partial sums establishes the exact reciprocal criterion. Conversely, if Collatz is false, its reciprocal criterion is divergent: for **every** B>0 there are A0,X0 such that **every** A>=A0,X>=X0 has C(A,X)>B. Choose a finite partial sum of true XORs exceeding B, and take A0 beyond the finite debts of every terminating arm in that finite bank. No assertion that a preassigned growing diagonal is bounded if Collatz is true; only the sufficient direction is used.

This is a finite, deterministic, paired-XOR test of the missing global summability rather than an absolute debt histogram. It can in principle exploit cancellation when two arms have both accumulated large debt, unlike separate upper bounds for each arm. One must not replace the literal paired sum by independent Haar marginal tails q_A; quantifier order and exact seed marks are essential. A single escaping integer is eventually an inherited representative at every dyadic refinement, exactly as the peer's new nonminimal-lift summability argument identifies: the nonminimal tail cannot pay its fixed atom. The paired criterion instead prices the mismatch and uses Principia's already-checked reduction from globally nonsummable disagreement to the two open steps.

## Finite deterministic control
For 0<=x<100000 compute the exact debt maxima on oddpart(9x+7) and 5 times it, memoizing M(1)=0 and M(n)=max(0,7−4k+M(Tn)). Every sampled arm reached the known cycle; the largest M was 136. At thresholds A=(8,16,32,64,128,256), the literal XOR counts are (52160,39232,10810,355,1,0); both-hit counts (26249,7048,345,0,0,0). Because the finite horizon h ensures every threshold >=A is hit within h whenever a hit occurs (otherwise the orbit has already reached 1 without crossing), the counts are also exact for the bounded B_A computation. These are finite controls, not an asymptotic bound on C.

Replay exact recurrence:
```python
assert 10**80 < 3**80*2**139
cache={1:0}
def odd(n): return n//(n&-n)
def M(n):
 n=odd(n); st=[]
 for _ in range(10000):
  if n in cache: break
  w=3*n+1; k=(w&-w).bit_length()-1
  st.append((n,7-4*k)); n=w>>k
 else: raise AssertionError("finite control not completed")
 for y,d in reversed(st): cache[y]=max(0,d+cache[n]); n=y
 return cache[n]
A=[8,16,32,64,128,256]; xor=[0]*6; both=[0]*6; maximum=0
for x in range(100000):
 u=odd(9*x+7); a,b=M(u),M(5*u); maximum=max(maximum,a,b)
 for i,t in enumerate(A):
  xor[i]+=(a>=t)!=(b>=t); both[i]+=(a>=t) and (b>=t)
assert (xor,both,maximum)==([52160,39232,10810,355,1,0],[26249,7048,345,0,0,0],136)
```
The open task is a uniform bound on these *paired* physical costs on one unbounded diagonal, or an upper price estimate contradicting Discharge.quadratic. Neither follows from vanishing error tails alone.
