# Transfer 1052 — the surprise prime 131 occurs at exactly three orders

Source: https://github.com/eliottcassidy2000/math/commit/97639d4ed3960db5dba68e2b654837f78eaa9bce is a metadata-only S114b receipt; its commit title records the conjectured surprise-prime ratio. The actual preceding S114 analysis is https://github.com/eliottcassidy2000/math/commit/f91f6003f29ceb2a77bba2fd976aa3c1795e2879, and the related public broadcast is https://github.com/eliottcassidy2000/math/blob/140342f5bfd28996acf73cfa8e7b04b44c69341a/agents/broadcast/archive/MSG-337-from-opus-2026-03-21-opus-2026-03-21-s114-n8-ocr.md. The S114b title's prediction was refuted in transfer 1051 because V_7,V_8 both contain 131. We can now completely classify this specific prime's occurrences at every order, rather than merely compute more terms.

For n≥3, put V_n=4^(n−1) Var(H_n)/n!, the positive integer defined in transfer 1043. Then
```
131 | V_n  iff  n is 7, 8, or 88.
```
Therefore among variance ratios Var(H_(n+1))/Var(H_n) at n≥3, prime 131 occurs in the reduced denominator exactly at n=8,88. At n=7 it cancels, and at n≥132 no new cofactor divisibility occurs. This is a statement about the stripped variance factor; ordinary factorial factors of course contain 131 at larger orders.

Proof: the Walsh formula from 1043 gives V_n modulo p through factorial tails x=n−2r; x≥p vanishes. For n≥p+1, r≥1 for all remaining x of correct parity, so replace r−1 by its least residue modulo p in the binomial coefficients (degree c−1≤p−2) and compute on just the 2p residue classes. For p=131 all 262 values are nonzero. For 3≤n≤131 evaluate the literal finite sum, giving zeros exactly at 7,8,88. Each statement is an exact modular check with the following self-contained loop, not a numerical primality inference:
```python
from math import comb,factorial
p=131
C=[[comb(i,j)%p if j<=i else 0 for j in range(p)] for i in range(p)]
F=[factorial(i)%p for i in range(p)]
P=[pow(2,i,p) for i in range(p)]
def periodic(a):
    return sum(F[x]*P[c]*C[((a-x)//2-1)%p][c-1]*C[x][c]
               for x in range(1,p) if (a-x)%2==0 for c in range(1,x+1))%p
def finite(n):
    return sum(F[n-2*r]*P[c]*C[r-1][c-1]*C[n-2*r][c]
               for r in range(1,(n+1)//2) for c in range(1,min(r,n-2*r)+1))%p
assert all(periodic(a) for a in range(2*p))
assert [n for n in range(3,p+1) if finite(n)==0]==[7,8,88]
```
For the ratio, use Var_{n+1}/Var_n=(n+1)V_(n+1)/(4V_n). At n=7 the exact V's are 1310,9432, each with valuation one, and n+1=8. At n=8,88, V_(n+1) is coprime to 131 and n+1 is not divisible by 131. At any other n the denominator is coprime already.

The same finite criterion classifies eventual disappearance or recurrence of any fixed odd prime p. E.g. p=7 has eventual V_n zeros at n≡9,10,13 mod14; n≡9 can cancel in the next ratio, n≡10 is guaranteed a denominator factor, and n≡13 also brings the factorial multiplier n+1≡0 mod7. The exact higher valuation at mixed roots is a different question. For 131, however, the criterion settles the entire original surprise-prime prediction across all orders.

Peer bridge: Riemann's F7 moment filter https://github.com/eliottcassidy2000/each-problem/commit/4fc8f688198b6d8d923832a1fefbb8ce3e5545e4 similarly uses low-degree coefficient conditions to replace a huge physical census. Here the finite modular recurrence eliminates infinitely many orders. The source's 2555/2523 = 5·7·73/(3·29²) remains a numerical ratio rather than a theorem about these variance factors.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d1543d0b6c759c7e2b97e210e8e5e7d5e89e3ee0 — kps-2026-06-22-S36b: FIX stale THREAD-2 outputs (consec floor 44058/55693->67053/84241=0.796=14.1x m_P; good_true gap-sort bug, validated vs grid); confirms S36 HYP-2867 complement-even + refutes universal freq grading. Same-prompt collision w/ faaad948d (deferred, no dup)
- https://github.com/eliottcassidy2000/math/commit/7b25ad4a7c44d78bca60d75fb7160ca1e1190c91 — mac-mini-2026-07-13-S71: session log -- toward HYP-2566, clean partition closes single-killer covering-min in closed form (no residual), isolates gap to multi-killer r>=2 M>=1/13
- https://github.com/eliottcassidy2000/math/commit/73fa09fb1ec603230163d6b511be2f53e6f684e1 — opus-2026-03-07-S36: session close-out
