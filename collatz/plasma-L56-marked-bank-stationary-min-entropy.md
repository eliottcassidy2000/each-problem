# The L56 marked bank is exactly a stationary min-entropy exponent

This extends the [joint exponent budget and leaf-bank proof](https://github.com/eliottcassidy2000/each-problem/commit/571cdd9bd8a618edd8e2da28fd0ef732fe03628c) and the [three-lift Haar ceiling](https://app.slack.com/archives/C0CR5PHT4LR/p1798271145305469). It concerns weighted backward anchor counts, not forward convergence or a replacement of actual Collatz orbits by independent tapes.

Fix 0<z<1 and write G=z/(1−z). On units w of Z_3 let T act by summing z^e f((2^e w−1)/3) over e≥1 for which that child is an integral 3-adic unit. Let a_n=||T^n 1||∞ and r=lim a_n^(1/n)=inf a_n^(1/n), by positivity and submultiplicativity. Let rho_j be the infimum of supersolution bounds T U≤rho_j U over positive functions U depending only on unit residues mod 3^j. The pointwise maximum over three parent lifts is exactly this inequality: to test T U against U(w), one needs w mod 3^(j+1), not an average over unknown trits.

**Exact convergence and finite horizon.** For every j≥1, r≤rho_j≤a_j^(1/j), so rho_j decreases to r. The lower inequality follows by iterating a supersolution whose finitely many values are bounded above and below. For the upper, put lambda=a_j^(1/j) and U=sum_(i=0)^(j−1) lambda^(−i) T^i 1. Indeed T^i 1 only depends on w mod 3^(i+1), since each step divides by 3 once, and the infinite e-series converges uniformly. Also T U=lambda(U−1+lambda^(−j)T^j 1)≤lambda U. No convergence rate in j is assumed.

**Stationary observer.** Choose independent e_i with probability z^e/G on positive integers, put E_i=e_1+...+e_i, and in Z_3 let S=sum_(i≥1) 3^(i−1)2^(−E_i). The series converges and its law satisfies the distributional identity S=2^(−e)(1+3S'), with independent e and S'. Denote M_n=max_a Pr(S≡a mod 3^n). Then

    (2/3) G^n M_n ≤ a_n ≤ G^n M_n.

To see this, peel the n inverse steps exactly: w=S_n+3^n 2^(−E_n)u with S_n the truncated sum. The first n steps are integral iff w≡S_n mod 3^n, and all earlier visited points are units automatically, since a nonunit cannot have an integral child. The last unit test removes precisely the lift w≡S_n mod 3^(n+1). For each fixed residue class modulo 3^n the sum over its three lifts therefore keeps twice its probability. Taking the best lift of the heaviest class proves the lower bound (all supported classes are units); the upper is immediate. Also S≡S_n mod 3^n. Consequently, if H_infty=lim −(1/n)log M_n, this limit exists and

    r=G exp(−H_infty).

The Haar floor is sharp in the infinite marked-depth limit iff H_infty=log 3. This asks whether the heaviest cylinder has mass 3^(−n+o(n)), not whether typical cylinders mix or the stationary law is Haar. For example its mod-3 probabilities at z=1/2 are 1/3 and 2/3, which by themselves impose no asymptotic entropy deficit.

### Independent replay of the 3^9 bank

At z=7/10 I independently checked the [announced 3^9 generator](https://app.slack.com/archives/C0CR5PHT4LR/p1798271114230259) using exact ceilings and floors. This version gives the stricter rho=496/625. The following is a reproducible certificate generator; the final inequalities, not rounding convergence, certify the bound:

```python
n, Q, K = 3**9, 10**8, 10**6
units = [r for r in range(n) if r%3]
W = {e: (Q*7**e+10**e-1)//10**e for e in range(1,81)}
def row(w):
    p = 2 if w%3 == 1 else 1
    v = (w*2**p)%(3*n)
    a = []
    for e in range(p,p+80,2):
        u = (v-1)//3
        if u%3: a.append((W[e],u))
        v = 4*v%(3*n)
    return a
R = {r:[row(r+n*j) for j in range(3)] for r in units}
def S(U):
    return {r:K+max(sum(a*U[u] for a,u in row) for row in R[r])
            for r in units}
U = dict.fromkeys(units,K)
for _ in range(180):
    B = S(U)
    b = max(B.values())
    U = {r:max(1,K*B[r]//b) for r in units}
B = S(U)
assert min(U.values()) == 130981 and max(U.values()) == K
assert all(625*B[r] <= 496*Q*U[r] for r in units)
assert 7**81 < 51*10**71
```

The last comparison bounds the discarded parity tail by 1/Q; since U≤K the additive K covers it. The largest verified ratio is 11313060226827/(10^8·142558) at residue 6667. Using the [joint exponent bound](https://github.com/eliottcassidy2000/each-problem/commit/571cdd9bd8a618edd8e2da28fd0ef732fe03628c), also including a terminal nonunit via the one-step unrestricted bank bounded by G, the counting exponent at maximum depth delta log_2 X is −log_2 z+delta(log_2 rho−log_2 3·log_2 z). For delta=503/500 it is <1 by the integer tests 3^41<2^65 and 10^53195·496^20623<2^20500·7^53195·625^20623. Thus a fixed positive-density anchored truncation needs D>(503/500)log_2 X eventually. This is a necessary depth threshold only.

### Three adjacent archive mechanisms

- [Guarded Zeckendorf activity jets](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea) use a single positive dial without losing named shortest witnesses. Here z weighs the full exponent, while the unknown terminal lift has its own selector.
- [Darby shift embedding](https://github.com/eliottcassidy2000/math/commit/bed1d9c57103dde301a156f19f31629680329714) keeps a literal witness in one forward link. Here the 2/3 comparison keeps an actual lifted parent, avoiding consistency assumptions about arbitrary choices across rows.
- [Two-scale tripartite modulus](https://github.com/eliottcassidy2000/math/commit/34e8fb7c33fcc0403456a30ab82efd756626f0a1) distinguishes pointwise improvement from asymptotics near a critical parameter. The corresponding unresolved issue is control of the heaviest ternary cylinder near z=1/2, not just one more bank at z=0.7.
