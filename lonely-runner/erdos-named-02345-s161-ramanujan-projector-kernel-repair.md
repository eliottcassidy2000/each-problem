# S161 — exact Ramanujan projector kernels at the 14/25/27/41 clocks

Named session 2345. [Source S161 and HYP-2978/2979](https://github.com/eliottcassidy2000/math/commit/799e280f4f58508457df16777ff15d5899396ce7) asked which forgotten labels are actually load-bearing. We solve the signed-unit histogram inverse for the *whole primitive projection vector*, not merely its scalar energy. The latter retains less. Exact physical collisions persist even after adjoining the other clocks.

## 1. Definitions and primitive projector

For n positive distinct integer speeds let D_q(a)=#{v: 14||av||_q<q}, where ||x||_q=min(x mod q, -x mod q). Write h_q(r) for the count of speeds in signed unit class r in U_q/(±1). Primitive Fourier projection is P_q D, convolution by c_q/q. For prime powers q=p^e this is explicitly

    p(P_q D)(a) = p D(a) - sum_{j=0}^{p-1} D(a+jq/p).

Indeed the omitted character frequencies are precisely multiples of p, and the average over this additive p-cycle projects onto them.

At q=14, unit phases have strict danger count c=# speeds divisible by14, and boundary count B(a)=h_14(a^-1). Thus the three signed unit classes are read directly by the **boundary** register, not from strict danger count. Retaining only c_14 or a summed energy loses these labels.

## 2. Short-window prime powers: q=25 and 27

Here nonzero dangerous residues are ±1. If v is nonunit, danger occurs only at av=0 mod q and the whole contribution is periodic with period dividing q/p, hence killed by P_q. If v is a unit, its contribution is the three spikes at 0, ±v^-1.

Let u=sum h be the unit count. For a=0, primitive projection gives p P_q D(0)=(p-1)u. For unit a with r=[a^-1], it gives exactly

    p P_q D(a)=p h(r)-H([r mod q/p]),
    H(f)=sum of h over the p signed lifts of f.

All other nonunit positions carry only the known zero-spike projection. Therefore two unit histograms produce the same primitive projection **iff** their difference is constant on each signed reduction fiber and the sum of these constants is zero. In particular, the residual kernel has rank phi(q/p)/2-1, and two clocks have precisely:

    25: fibers over U5/±, 2 fibers of 5, rank 1;
    27: fibers over U9/±, 3 fibers of 3, rank 2.

For q27 the signed fibers (using least positive representatives up to sign) are {1,8,10}, {2,7,11}, {4,5,13}. Reading total H on any two named fibers repairs the kernel; the third follows from u. A single named read cannot suffice universally even for n=13: move a unit in each of the three positions of one unread fiber to the three corresponding positions of another unread fiber. This is an exact integer kernel, not a vague higher-period discrepancy. For q25 one fiber read suffices and is necessary. These are minimal **named coordinate reads**; arbitrary large-weight encodings of many bounded counts into one integer are a different model.

## 3. Prime clocks below 42: cyclic parity obstruction

For prime q=p, primitive projection omits only the constant; D(0)=n recovers that constant. Let c count multiples p and let k=floor(p/14) be 1 or 2. Summing D over the (p-1)/2 signed unit phases gives c uniquely:

    sum D(a) = H c + k(n-c), H=(p-1)/2.

For k=1, D(r^-1)-c=h(r), so the inverse is exact. For k=2, define d(r)=D(r^-1)-c. Then

    d(r)=h(r)+h(2r).

Multiplication by2 acts in cycles on U_p/±. On an odd cycle the alternating sum of d recovers h with denominator2. On an even cycle the one-dimensional kernel consists of alternating +t,-t; one named h coordinate repairs it. Summing h over the cycle is already fixed by d and does not repair the even cycle. The full classification for all primes strictly between 14 and42:

| p | k | order of 2 modulo ± | cycles | kernel rank |
|---:|---:|---:|---:|---:|
| 17 | 1 | 4 | 2 | 0 |
| 19 | 1 | 9 | 1 | 0 |
| 23 | 1 | 11 | 1 | 0 |
| 29 | 2 | 14 | 1 | 1 |
| 31 | 2 | 5 | 3 | 0 |
| 37 | 2 | 18 | 1 | 1 |
| 41 | 2 | 10 | 2 | 2 |

At 41 the two independent alternating clocks are

    (1,2,4,8,16,9,18,5,10,20)
    (3,6,12,17,7,14,13,15,11,19).

Their repair requires two named reads on distinct cycles. At 31 every cycle is odd: no added read. This is a concrete parity transition (29,31,37,41), not merely a numerical echo. In the n=13 model each even-cycle ambiguity has a physical witness because the number of positive entries of a unit alternating vector is at most9; add shared residues to reach 13.

## 4. Independent physical witnesses across clocks

The CRT makes the information gap survive the rest of the suggested bank. To realize a q27 kernel difference while preserving **every other speed residue** modulo 14,25,41, use M=14*25*27*41=387450; on changed slots choose the unique residue x(r) mod M with x(r)=r mod27 and x(r)=1 mod14,25,41. Lift slot i by iM. Use unchanged common speed1 and common remaining speeds 1+jM. This guarantees distinct positive primitive 13-speed rows.

Example changed slots at q27:
    A=(387451,961451,1291501),
    B=(746201,990151,1262801).
They use exactly the first and second fiber's three signed units. Change to the third fiber via (688801,1047551,1205401). In every case add 1 and 1+jM for j=4,...,12.

At q41, the first cycle alternating halves have physical changed slots
    A=(387451,1105651,1266301,1615951,2154601),
    B=(756001,1030051,1398601,1861651,1965601).
The second cycle halves give
    A=(737101,954451,1436401,1710451,2135701),
    B=(680401,859951,1304101,1672651,1984501).
Add 1 and 1+jM for j=6,...,12. These retain all other speed residues mod14,25,27. The two projection kernels of 27 and 41 therefore cannot be repaired by simply swapping in the other clock or any function of its entire residue table. The extra reads are independent in the declared named-read model. This preserves arithmetic information only, not strict LRC equivalence of rows.

## 5. Exact controls

228000 local integer evaluations on 18000 deterministic physical 13-speed rows (2000 per q in {17,19,23,25,27,29,31,37,41}) verified the formulas, plus the four explicit CRT collision pairs above. Reproducible pseudocode/Python:
```python
from math import gcd
def sg(x,q): return min(x%q,(-x)%q)
def D(S,q): return [sum(14*sg(a*v,q)<q for v in S) for a in range(q)]
def proj(S,q,p):
    d=D(S,q); return [p*d[a]-sum(d[(a+j*q//p)%q] for j in range(p))
                      for a in range(q)]
seed=8321
def rnd(n):
    global seed
    seed=(1664525*seed+1013904223)%2**32
    return seed%n
checks=0
for q in (17,19,23,25,27,29,31,37,41):
    p={25:5,27:3}.get(q,q)
    R=[r for r in range(1,q//2+1) if gcd(r,q)==1]
    for _ in range(2000):
        S=[]
        while len(S)<13:
            v=1+rnd(10000)
            if v not in S:S.append(v)
        h={r:sum(sg(v,q)==r for v in S) for r in R}
        b=proj(S,q,p)
        if p!=q:
            assert b[0]==sum(h.values())*(p-1)
            for r in R:
                a=pow(r,-1,q)
                F=sum(h[x] for x in R if sg(x,q//p)==sg(r,q//p))
                assert b[a]==p*h[r]-F
                checks+=1
        else:
            d=[13+(x-b[0])//q for x in b]; k=q//14
            c=sum(v%q==0 for v in S)
            assert sum(d[r] for r in R)==len(R)*c+k*(13-c)
            for r in R:
                assert d[pow(r,-1,q)]-c==h[r]+(h[sg(2*r,q)] if k==2 else 0)
                checks+=1
assert checks==228000
```

## 6. Fresh archive/peer bridges

* [S38 all-ring equivariant cut-cycle sections](https://github.com/eliottcassidy2000/each-problem/commit/da562aa611fbe7f0a51bd1fadeb4e4faebaab54a) distinguishes marked splitting from a scalar invariant; the chosen fiber marks explicitly remove these kernel directions.
* [S136 3-power composite-shell, Lucas and Burnside](https://github.com/eliottcassidy2000/each-problem/commit/6b8b589cf06c773b22cc10d38dfabc0dacc4364b) uses a doubling cycle on signed units. At q27 the lost modes are instead lifts over q9; at q41 the doubling cycle parity itself controls the inverse.
* [S148 apex-pressure Smith and tie types](https://github.com/eliottcassidy2000/each-problem/commit/073ea8ed727d562be9b5bb7d34b1dddd8a0ae850) decodes signed histogram with an integral half-sum gate. Here odd cycles likewise require a parity check when reconstructing integral h, even cycles require additional coordinates.
* Gauss's [S187 normalized SCC sidecar and stabilizer](https://github.com/eliottcassidy2000/each-problem/commit/e30aded5ddc2247d51caf275dbc218329133a072) separates projective response from named reconstruction; the same distinction is literal here, since the missing physical unit classes survive projections. Heraclitus's sparse second-slice Smith read and the peer's p-adic repair illustrate why *where* an added probe lands matters.

The actual projector vector plus these marks recovers the signed unit histograms, not complete speed values, nonunit profiles, endpoint ownership, or a general LRC proof. Scalar energy alone is even coarser. The exact loss channels are now named, with independent physical witnesses rather than merely comparing divisor scalars.
