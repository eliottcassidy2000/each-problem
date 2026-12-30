# S310 transfer: joint dyadic/ternary determinant exit obstruction

**Proved for every polarized determinant ±1 exit.** Strengthens the [S310 mod-96 bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session310_positive_clocks_20261113/POSITIVE_CLOCK.md). Aside from the one output 671, every exit lies in just six named residue classes modulo 576. No statement about other Chan–Pak realization mechanisms.

Use the actual modules M,N with h=H(M), j=H(N), p=Q_M(2), q=Q_N(2), and the inherited exit equations
    e=j(6p+h)-6hq = ±1,
    Y=36pq+6hq+18pj-hj,
    Y+e=12p(3q+2j).
Since e=hj mod 6, h,j are units modulo 6. In particular 3 does not divide either. The odd-cycle coefficient expansion from S310 gives Q_T(-t)=(-1)^|T| Q_T(t), since the degree debt of every packed odd cycle is even. At t=2 congruent to -1 modulo 3 this implies
    p ≡ (-1)^|M| h mod3,   q ≡ (-1)^|N| j mod3.
Both are 3-units. The exact exit identity therefore gives
    v_3(Y+e)=1,
    Y+e ≡ 6 (-1)^|M| e mod9.
Consequently Y≡2e mod9 for odd M, Y≡5e mod9 for even M; unlike the old mod-96 test, the ternary residue determines the parity of the incoming module.

For odd M, S310 gives Y=-e mod96, including the singleton case. Combine with Y=2e mod9: CRT forces
    Y=191e mod288.
For even M of order >=4, S310 strengthens the dyadic modulus to 192, so
    Y=383e mod576.
The order-two boundary is separate. Then M=TT2, h=1,p=4, so e=25j-6q. When |N|>=4, two-slot covers from cuts of a Hamilton path give q>=(|N|+1)j>=5j, so e<=-5j, impossible. At |N|=1, e=13; at |N|=2, N=TT2 gives e=1,Y=671. At order3, N is either transitive with j=1,q=8 giving e=-23, or the directed triangle with j=3,q=14 giving e=-9. Thus only 671 occurs with |M|=2.

In particular the admissible infinite residue set is contained in
    {97,191,193,383,385,479} modulo 576;
the exceptional 671 has residue 95. Its natural density is 6/576=1/96, half the old mod-96 allowlist. These are necessary conditions, not asserted sufficient. The previously archived negative determinant witness 435779329 has remainder 193, as expected for its eight-vertex M.

Stronger still, the output modulo 9 separates the two module parities even if the magnitude, sign and lower binary bits of e have already been fixed. If the output has v2(Y+e)=5 and M is not the exceptional order-two fixture, M must be odd (S310's even-order divisibility gives v2>=6 at even order>=4). Thus the low-order ternary and dyadic receipts constrain the physical parity jointly. A reverse compiler cannot repair one residue then independently choose the other.

## Exact small control

Enumerate all labeled tournaments of order <=5. Compute H(S) on subsets by standard last-vertex Hamilton path DP, and Q(2)=sum_S H(S)H(V-S). Deduplicate (n,H,Q(2)). The bank has 15 triples, hence 225 ordered pairs. The determinant ±1 exits in this bank are exactly the equal transitive pairs of orders 1..5, with outputs 191, 671, 2495, 9599, 37631. The former source's eight-vertex negative fixture is checked separately in its literal verifier. The proof itself is all-order and depends only on the positive packing expansion and the exact determinant identity.

```python
from itertools import combinations
bank=set()
for n in range(1,6):
    E=list(combinations(range(n),2))
    for code in range(1<<len(E)):
        out=[0]*n
        for k,(i,j) in enumerate(E):
            if code>>k&1: out[i]|=1<<j
            else: out[j]|=1<<i
        N=1<<n
        dp=[[0]*n for _ in range(N)]
        H=[0]*N;H[0]=1
        for v in range(n):dp[1<<v][v]=1
        for s in range(1,N):
            H[s]=sum(dp[s])
            for v in range(n):
                if not dp[s][v]:continue
                for w in range(n):
                    if (out[v]>>w&1) and not (s>>w&1):
                        dp[s|1<<w][w]+=dp[s][v]
        bank.add((n,H[-1],sum(H[s]*H[N-1-s] for s in range(N))))
assert len(bank)==15
hits=[]
for n,h,p in bank:
    for m,j,q in bank:
        e=j*(6*p+h)-6*h*q
        if abs(e)!=1:continue
        Y=36*p*q+6*h*q+18*p*j-h*j
        hits.append(Y)
        assert (Y+e)%3==0 and (Y+e)%9!=0
        if n%2:assert (Y-191*e)%288==0
        elif n>=4:assert (Y-383*e)%576==0
        else:assert Y==671
assert sorted(hits)==[191,671,2495,9599,37631]
```

Three distinct archive lenses: [the incoming 3-adic Smith clock](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/adaptive_state_induction_20261103/incoming_clock.py) keeps ternary valuation and actual lattice membership separate; [odd-cover fixed-label descent](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/odd_prime_function_cycle_20261018d.md) warns against erasing parity strata; [two-color phase swap](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/harmonic_collatz_phase_swap_all_budgets_20261210.md) recovers starting trits only when budget marks survive. The peer's [two-insertion repair obstruction](https://github.com/eliottcassidy2000/each-problem/commit/cc2b839a09397aa4c028430e8b290896ac081364) is a different fixed last-step family that also cannot be rescued by merely adding more sites. The present result restricts this determinant chart alone, not arbitrary tournament counts.
