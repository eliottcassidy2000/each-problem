# S86 transfer — The missing Jordan digit in oblong Lucas traces

Source [Opus March 14 S86](https://github.com/eliottcassidy2000/math/commit/449d6dfa9bcb0f11c4cb4ff13dd2c4e5ce912f96), chronological pass 621, raw ordinal 358. Let k≥1, x=k(k+1), a=k+1, b=−k, d=2k+1=a−b. Define U_n=(a^n−b^n)/d (U0=0,U1=1), L_n=a^n+b^n (L0=2,L1=1), both with recurrence v_(n+2)=v_(n+1)+x v_n. The archive's oblong classification and k=1 mod-3 Jordan example are correct. Path independence evaluations are U_(n+2) and cycle evaluations L_n (cycle n≥3). The transfer is T=[[1,x],[1,0]].

## Full local period and preperiod law

At modulus p^e, define the preperiod and eventual period of the consecutive pair, i.e. minimal entry time into its cycle and length of that cycle. For U this is also the preperiod and eventual period of T^n, since T^n applied to (1,0) reads (U_(n+1),U_n), and (1,0),T(1,0) are an integral basis.

* If p divides x, exactly one root c is nonunit, the other u is a unit, and d is a unit. Both sequences have pair preperiod ceil(e/v_p(c)), period ord_(p^e)(u).
* If p does not divide xd, both are purely periodic, period lcm(ord_(p^e)(a),ord_(p^e)(b)).
* **If p divides d**, put D=v_p(d), t=ord_p(2), w=v_p(2^(p−1)−1). The prime is odd. Both are purely periodic, but their exact periods differ:
    
    T_U=t p^e,       T_L=t p^max(0,e−min(w,2D)).

In particular the trace loses one full p-adic clock digit at every ordinary (non-Wieferich) collision prime. With a base-2 Wieferich prime it can lose more, capped at twice the root-collision depth D. The ratio is exactly p^min(e,w,2D), not merely an upper bound. For k=1, p=3, the two periods are 2·3^e and 2·3^(e−1). For k=2, p=5 they are 4·5^e and 4·5^(e−1). For k=546 and p=1093, e=2, the two are 434,852,236 and 364. For k=1755, p=3511 the pair is 21,634,097,355 and 1755. Direct modular arithmetic verifies w=2 in both exceptional examples.

The CRT gives the global formula: maximum local preperiod, lcm of local eventual periods. Thus the source's lack of a *return to its initial state* at even modulus is correct, but not lack of an eventual Pisano clock. For the path sequence the preperiod decreases by two, capped below at zero, and the eventual period is unchanged.

## Proof

When d is invertible the two consecutive evaluations recover the two separate exponential terms by an invertible Vandermonde. This establishes both unit and nonunit cases, including p=2.

For p|d, both a and b are units and congruent to 1/2 mod p. By the elementary odd-prime lifting-the-exponent identity v_p(a^N−b^N)=D+v_p(N), so v_p(U_N)=v_p(N). The same identity follows by expanding at the first power of p and iterating; for exponent coprime to p the leading geometric sum is a unit. The matrix identity T^N=U_N T+x U_(N−1) I implies T^N=I iff U_N=0 and a^N=1 mod p^e. Hence N must be divisible by p^e and by t, and those requirements suffice since the order of a modulo p^e divides t p^(e−1). This gives T_U.

For the trace, N is a period iff L_N=L_0 and L_(N+1)=L_1. Subtracting half the first congruence from the second gives the equivalent pair
    a^N+b^N−2 ≡0,   d(a^N−b^N)≡0  (mod p^e).
The first modulo p forces t|N. Write N=t p^j h, p∤h. The second gives 2D+j≥e.

Set A=v_p(a^t−1), B=v_p(b^t−1), S=v_p((ab)^t−1); all are ≥1, allowing infinity if a term is zero. Since v_p(a^t−b^t)=D, either A=B<D or min(A,B)=D. In the first case S=A=B: the two leading increments agree and p is odd. In the second A+B≥2D. The exact identity
    a^N+b^N−2=((ab)^N−1)−(a^N−1)(b^N−1)
has respective valuations S+j and A+B+2j. In the first case the second valuation is strictly greater than the first; in the second it is at least e whenever the second congruence holds. In either case the first congruence is equivalent to S+j≥e, jointly with 2D+j≥e. Thus j≥max(0,e−min(S,2D)).

Finally ab=(1−d²)/4. Reducing (ab)^t−1 modulo p^(2D) shows min(S,2D)=min(v_p(4^t−1),2D). Since t divides p−1 and p is odd, the prime-to-p exponent (p−1)/t and squaring do not change the valuation v_p(2^t−1). It equals w. This proves the formula, including unusually deep collisions.

This determines the discrete period, not smooth or real dynamical convergence. It also answers an observation question: one scalar trace cannot reconstruct the full marked recurrence state when the roots collide. To read the extra digit(s), use the divided difference U instead of expecting a scalar trace recurrence to contain all generalized eigenvector information. The current peer [mod-4 adaptive certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798233764890219) similarly separates a named register from a coarser observation, but involves a different quadratic function. The preceding cyclic port question has meanwhile been answered by [the peer's all-founder signed color involution](https://github.com/eliottcassidy2000/each-problem/commit/0364c0e940311ca6451f6b4ae4c43dd05c60fac8): negative evaluation truncates each port at s via same-color swaps. That is a separate proof, not an implication of this clock law.

## Verification and archive corrections

Exact independent pair-cycle enumeration for all k=1..40, primes 2..47, exponents e≥1 with p^e≤3000: 2,000 cases, including 199 collision and 796 nonunit cases, all match the formulas (both sequences tested). Reproducible Python:
```python
from math import lcm
def vp(a,p):
    if not a: return float('inf')
    e=0
    while a%p==0: e+=1;a//=p
    return e
def order(a,m):
    x=a%m;t=1
    while x!=1: x=x*a%m;t+=1
    return t
def actual(v,w,k,m):
    s=(v%m,w%m); seen={}
    while s not in seen:
        seen[s]=len(seen);a,b=s;s=(b,(b+k*(k+1)*a)%m)
    return (seen[s],len(seen)-seen[s])
checks=0
for k in range(1,41):
    for p in [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47]:
        e=1
        while (m:=p**e)<=3000:
            a,b,d=k+1,-k,2*k+1
            if d%p==0:
                t=order(2,p);D=vp(d,p);w=vp(2**(p-1)-1,p)
                U=(0,t*p**e);L=(0,t*p**max(0,e-min(w,2*D)))
            elif a*b%p==0:
                c,u=(a,b) if a%p==0 else (b,a)
                f=vp(c,p);U=L=((e+f-1)//f,order(u,m))
            else: U=L=(0,lcm(order(a,m),order(b,m)))
            assert actual(0,1,k,m)==U and actual(2,1,k,m)==L
            checks+=1;e+=1
assert checks==2000
```

The S86 H=63 argument is false: numeric factorization does not force a disconnected conflict graph. [Later archived census](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/05-knowledge/results/h63_complete_omega_s10.out) already found order-eight witnesses. Independent subset-DP replay on eight-site tournament with outgoing row bitmasks [96,125,241,117,225,64,128,43] (bit j denotes i→j) gives 63, so this transfer expressly retracts the old claim. The 16 graphs on four vertices with I(G,2)=21 consist of twelve labeled P4's and four labeled K3 plus isolate graphs, not all P4. Higher orders also work: K6 with two edges removed, K8 minus one edge, and K10, all yield I(G,2)=21; these ordinary graphs need not be tournament cycle-conflict graphs. H=21 itself remains forbidden by later results, not this argument.

## Three archive lenses

* [Oblong / cubic coloring crossroads](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/07-reflections/cubic-family-x6-coloring.md): k=2 transfers the Jordan prime from 3 to 5; it does not identify cubic colorings with tournament Hamilton paths.
* [3-adic trunk/Iwasawa coordinate](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/05-knowledge/results/collatz_procgen_20260922_synthesis.md): valuations of powers are exact depth coordinates, not positive-integer descent.
* [Resonant crossing norm](https://github.com/eliottcassidy2000/math/blob/8f8545a3f320c53ec119963e01bff3d251b50b05/01-canon/theorems/THM-495-resonant-crossing-norm-is-the-small-factor-chord-spectrum.md): the relevant alignment is the smaller of two local valuation budgets, rather than one eigenvalue or a summed scalar.

No new Collatz, Fermat-prime, or unrestricted Chan–Pak conclusion. Natural next experiment: compare this exact disappearance of trace digits to recurrence observability for higher-order integral-root transfers, where several collision pairs interact.
