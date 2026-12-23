# S129 — Complete one-hot PRIMEGAME basin and exact candidate clock

Source: [S129 partition and circulation classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session129_primegame_tournament_partition_20261031/partition/README.md). The archived all-state period 2/6 theorem and inherited seed-2 divisor-loop route are credited. Here we classify **every** zero/one-control-token initial state by eventual behavior, with explicit normalization and exact instruction timing. Multi-control basins are not claimed.

## 1. Complete basin test

Ignore inert spectator primes. Data (a,b,c,d)=(ν2,ν3,ν5,ν7), and control q∈{0,11,13,17,19,23,29}, where 0 means no token and every other value means exactly one token at that prime. This is invariant because only N creates a control token (and is disabled when a token is present), while I deletes one. Retain the original first-eligible instruction order:

A=17/91, B=78/85, C=19/51, D=23/38, E=29/33, F=77/29, G=95/23, H=77/19, I=1/17, J=11/13, K=13/11, L=15/2, M=1/7, N=55.

The eventual JK two-cycle basin is exactly:

| q | condition |
|---|---|
| 0 | a+b=0 |
| 11 or 13 | (a+c)(b+d)=0 |
| 17,19,29 | a+c=0 |
| 23 | never |

Every other state reaches the actual canonical divisor scanner (0,0,n,n−1;13) for some n>=2, and then scans every successive n forever; hence it is unbounded and nonperiodic, and eventually outputs every prime power 2^p with p prime (multiplied by its inert spectator). The theorem distinguishes two infinite behaviors on the complete one-hot domain, not arbitrary FRACTRAN halting.

## 2. Proof by exact macro normalization

At control11, E,F drain b to d and K reaches13, with data (a,0,c,b+d). At control13 with d=0, J reaches11. At control13 with d>0, execute AB min(c,d) times, moving that many c to a and b and removing the same number from d.

- If d is exhausted, J,E/F,K normalize to13 with d_new=b_old+d_old>0. T=a+c is unchanged.
- If c is exhausted before d, execute A. If the present b is zero, I follows, leaving (a=T,0,0,d_remaining;0). Otherwise C follows, consuming one b, then D/G transfer all a=T to c, H adds one d, and E/F,K normalize. This yields (0,0,T,d_old+b_old−1;13). That last d is positive: its only zero possibility requires d_old=1,b_old=0 and c_old<1, in which case I, not C, applies.

Thus any control13 state normalizes to b=0,d>0, or exits via I, or enters JK through d+b=0. For normalized control13 with b=0,d>0 the division rule below proves that I eventually occurs. If T=0, that exit is immediately followed (after M) by N creating control11 with b=d=0, yielding JK. If T>0, the exit has a=T and b=c=0, so L^T M^(remaining d) N (EF)^T K yields the canonical scanner n=T+1. These statements prove the 11/13 row.

For q=0, L^a M^d N gives (0,b+a,c+a+1,0;11), with positive T; hence JK iff a+b=0. For q=17: if c>0 then B produces positive a,b at13; if c=0,b>0 then C enters19; otherwise I enters0 with b=c=0, so the condition is exactly a+c=0. At19, (DG)^a H transfers all a to c and adds one d, then the 11 test applies. At23 the first G contributes one c and enters19, making the effective T positive. At29 the first F adds d and enters11. This proves every row.

## 3. Exact division and timing, without searching individual instructions

At normalized control13 (a,0,c,d;13), d>0, T=a+c. Write c=qd+r, 0≤r<d (q here is quotient, not control).

A full chunk AB repeated d times, then J(EF)^d K, costs 4d+2 instructions and moves d units from c to a, leaving b=0 and divisor d unchanged. After q chunks:

- r=0: AI costs 2; exits with (T,0,0,d−1;0).
- r>0: (AB)^r AC (DG)^T H (EF)^(r−1) K costs 4r+2T+2; it resets (0,0,T,d−1;13).

All words are forced by priority; d never goes below1 before exact divisibility because the r>0 branch implies d>=2. This is a well-founded Euclidean threshold certificate, with two distinct kinds of time: repeated quotient consumption and one-step divisor decrement. Starting canonical n≥2, the first I occurs at the largest proper divisor K of n (K=1 for a prime). Its true state is 2^n 7^(K−1). Hence exactly the prime candidates give a pure power of two. The subsequent forced word L^n M^(K−1) N (EF)^n K_letter costs 3n+K+1 and reaches the scanner for n+1.

Let τ_n count all instructions from the canonical scanner to its first I. For each failed d=n−1,...,K+1, the exact cost simplifies to (4d+2)floor(n/d)+4(n mod d)+2n+2 = 6n+2+2floor(n/d). At successful K the cost is 4n+2n/K+2. Therefore

    τ_n=(n−1−K)(6n+2)+2 Σ_{j=K+1}^{n−1} floor(n/j)+4n+2n/K+2.

Prime n: τ_n=(n−1)(6n+2)+2Σ_{j=2}^{n−1}floor(n/j). The scan from one canonical n to the next costs τ_n+3n+K+1 exactly. In particular the inequivalence of different counter lengths now has a sharp numerical price, not just an infinite-state obstruction.

## 4. Cubic time constant from least prime factors

Write p_min(n) for the least prime divisor of n, so K=n/p_min(n). Uniformly τ_n=6n²(1−1/p_min(n))+O(n log n) by the harmonic bound on the floor sum. The extra transition cost is O(n). The set with least prime p has natural density δ_p=(1/p)∏_{prime ℓ<p}(1−1/ℓ), by CRT. Partial summation gives a quadratic-weight density δ_p/3, after dividing sum n² by X³. Truncating at P contributes at most 1/P to the average of 1/p_min(n); this justifies the following limit without using any prime gap hypothesis:

    total instructions scanning 2,...,X / X³
         → 2(1−Σ_p [∏_{ℓ<p}(1−1/ℓ)]/p²).

Prime cutoff 9973 gives upper 1.3398050245, lower 1.3397928145 (rounded outwards). Tail bound: Σ_{p>P} δ_p/p ≤ (1/P)∏_{ℓ≤P}(1−1/ℓ). Thus the machine's cubic running time knows the least-prime-factor distribution, not just the large successful-prime expense.

## 5. Natural density of the cycle basin restricted to one-hot domain

Let W=∏_{q=11,13,17,19,23,29}(1−1/q). The domain density is W(1+Σ_q1/q). Independent CRT/geometric exponent laws give: no-token row a=b=0 weight 1/3, 11/13 row union weight 26/35, 17/19/29 row a=c=0 weight 2/5, 23 zero. Therefore one-hot eventual-JK basin density among all positive integers is

    W[1/3+(26/35)(1/11+1/13)+(2/5)(1/17+1/19+1/29)]
    =102973999104/288579126121.

Among one-hot states its conditional density is 1670422403/4390490055 ≈0.380464. This includes entrance paths, not only periodic points; the excluded multi-token states may have other basins.

## 6. Replay and links

28,672 actual states (all seven control locations, data each 0..7), 510 enter JK, 28,162 enter the canonical scanner; maximal first-entry length 1,037. Direct instruction interpreter checks 298 exact clock/transition statements for n=2..150, maximal τ=133,844. Pseudocode: use exponent increments of the listed fractions, choose the least index whose denominator exponent vector is ≤ current state; iterate to either JK (control11/13, b=d=0) or canonical scanner. For candidate clock run to letter I, verify its output and τ formula, then run to next canonical and verify 3n+K+1. The universal statements follow from the macro proof above, not the box.

Three archive joins:
- S129's formal height Φ and S100's positive larger-rail cycle exclusion: global budget alone cannot say which first crossing; the division and reset state retain the physical order.
- S106 mechanical carry envelope: the quotient and remainder replace a long priority string while preserving the exact time; no fractional smoothing.
- S95 minimum named multiplier alphabet / aliquot S114 one-step full language: the largest divisor K is read as a physical exit, and the census distinguishes actual basin from periodic points.

Peer [Heraclitus guard-token extremal theorem](https://github.com/eliottcassidy2000/math/commit/4c0760e4ba5e161250faec56db7b75cabb3e4a9c) also exposes an exact cost from an actual ordered control path. Here the cost is not route optimization; priority itself forces it. More broadly the scanner gives a model of the desired Collatz descent certificate (decreasing divisor plus conservation law), but no such divisor register has yet been realized for arbitrary Collatz seeds. No claim about the general six-cycle basin or a new prime distribution theorem.
