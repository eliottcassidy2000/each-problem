# Exact character compiler and quadratic-sieve rank for triangular factorials

2026-12-28, bonus proof target (does not advance chronological cursor).

Let M=2n!, P_p=p^e_p where e_p=v_p(M), A even and B odd, AB=M, gcd(A,B)=1. A triangular factorial requires B-A=epsilon in {+1,-1}. All prime powers live on one shore; write x_p=1 when P_p divides B, else 0. Then x_2=0. The all-plus-zero address B=1 is not a nontrivial solution for n>=2.

## Explicit mixed-modulus binary linear equations

For each prime p<=n, choose any homomorphism chi_p:(Z/P_p)^* -> Z/h (additive notation). Put L_pq=chi_p(P_q) for q!=p; L_pp=0, and T_p=sum_q L_pq. Since chi_p(-1) has order dividing two, every actual solution satisfies

    sum_q L_pq x_q = chi_p(epsilon) + x_p(T_p+chi_p(-1)) (mod h).

Indeed if x_p=0, B=epsilon modulo P_p; if x_p=1, A=-epsilon modulo P_p and the log of A is T_p minus the left side. These two cases are precisely the same equation. This converts every local character read into a linear congruence on the original Boolean shore coordinates, not a relaxation with new variables. Conversely taking a separating set of characters for each p (the odd-prime cyclic unit group, and the two cyclic factors of the 2-power unit group) gives B-A=epsilon modulo M by CRT. For B>1 and A even, the only possible difference in the interval (-M+1,M-1) with that residue is epsilon. Thus the complete mixed-modulus binary system plus B>1 is *equivalent* to the triangular-factorial question. This is a reformulation, not an efficient algorithm or unconditional exclusion.

## Quadratic reduction and its intrinsic free columns

Use the Legendre symbol at odd p in additive binary notation l_pq, and let a_q=e_q mod 2. Let m_p=1 if p=3 mod 4. Each row becomes

    sum_(q!=p) a_q l_pq x_q + (m_p+sum_(q!=p) a_q l_pq)x_p = b m_p

where b=1 for epsilon=-1 and b=0 for epsilon=+1. At 2 (n>=6) add x_2=0 and the two equations
    sum_(odd q) a_q [q=3 mod 4] x_q=b,
    sum_(odd q) a_q [q=3 or 5 mod 8] x_q=0.
These are exactly the quadratic characters of the forced odd factor at the dyadic mark.

If a_p=0 at an odd prime, its column occurs nowhere except its own diagonal. If its diagonal is 1 the variable is uniquely determined by the odd-exponent variables; if the diagonal is 0 then the variable is entirely free and its row constrains only the odd-exponent variables. In particular the unconstrained column yields an exact invisibility direction, not evidence for an actual consecutive factorization. This gives a shorter rank computation and identifies where higher-order prime-power characters must enter.

For epsilon=+1 the system is homogeneous and always contains x=0, which gives B=1 and is excluded. If nullity zero, that orientation cannot occur at n>=2. For epsilon=-1 inconsistency genuinely excludes the odd-below-even orientation (the orientation of the three known examples).

## Replay: exact finite rank census

For 6<=n<=2000 (1995 indices), epsilon=-1 survives the quadratic system at only 275 indices, so 1720 are ruled out in that orientation using **only primes dividing the factorial**. The plus orientation has nullity zero exactly for n=6,7,12,15,16,19, and each of those six has an inconsistent minus system. For all other n in the range the quadratic bank by itself does not settle both orientations. This is independent of the Wilson sieve above n and is not a stronger finite *range* than the prior ten-million certificate.

Python 3 replay (same bit-row algorithm as independently executed JS):
```python
N=2000
P=[]
for p in range(2,N+1):
    if all(p%q for q in P): P.append(p)
L=[[0 if p==2 or p==q else int(pow(q,(p-1)//2,p)==p-1)
    for q in P] for p in P]
def nullity(n,b):
    k=sum(p<=n for p in P)
    ps=P[:k]; E=[]
    for p in ps:
        t=n; s=int(p==2)
        while t>=p:
            t//=p; s+=t
        E.append(s%2)
    R=1<<k
    rows=[1]
    for i in range(1,k):
        v=z=0
        for j in range(k):
            if L[i][j] and E[j]:
                v^=1<<j; z^=1
        m=int(ps[i]%4==3)
        if z^m: v^=1<<i
        if b and m: v^=R
        rows.append(v)
    for c in (0,1):
        v=0
        for j in range(1,k):
            p=ps[j]
            if E[j] and (p%4==3 if c==0 else p%8 in (3,5)):
                v^=1<<j
        if c==0 and b: v^=R
        rows.append(v)
    pivot={}
    for v in rows:
        while v:
            j=v&-v
            if j==R: return -1
            if j in pivot: v^=pivot[j]
            else: pivot[j]=v; break
    return k-len(pivot)
neg=0; complete=[]
for n in range(6,N+1):
    u,v=nullity(n,0),nullity(n,1)
    neg+=v>=0
    if u==0 and v<0: complete.append(n)
assert neg==275 and complete==[6,7,12,15,16,19]
```

## Exact marked-exchange lemma

A further restriction for any partial bank of *full* prime-power congruences, not just quadratic characters: let two unitary candidate splits have B1=DX, B2=DY, A1=CY, A2=CX with C,D,X,Y pairwise coprime (C shares even factor). If both satisfy the same sign on the marked prime powers, then every common-shore marked prime power divides X-Y, while every moved marked prime power divides C+D. For opposite signs the counterparts divide X+Y and C-D. This follows by subtracting or adding the two local equations at each marked prime power and cancelling units. Hence a large shared mark places a hard lower bound on the exchanged weight; a moved mark imposes a complementary bound on the common shores. In a near-balanced window B_i in [sqrt(M)/lambda,lambda sqrt(M)], lambda>1, distinct candidates satisfy
    product of marked P_p <= (lambda^2-lambda^-2)sqrt(M).
Indeed X/Y and C/D both lie in [lambda^-2,lambda^2]; multiply the difference bound (lambda-lambda^-1)sqrt(XY) and sum bound (lambda+lambda^-1)sqrt(CD), or the opposite-sign counterparts. Neither difference is zero for distinct candidates in the same sign, nor for opposite signs since C is even and D odd. This is a necessary packing bound for partial banks, not a proof that no individual assignment exists.

## Archive cross-links and open boundary

- [Hardy's diagonal-marked binary tournament rank populations](https://github.com/eliottcassidy2000/math/commit/c0bde8b526a228fca41fa2b0a78f5f8916475de8): the diagonal cannot be discarded, and here decides whether each even-exponent column is free or solved.
- [Unitary divisor corners in prescribed-gcd Erdős–Straus completions](https://github.com/eliottcassidy2000/math/commit/c7ea4b39699a68d5fd3fb6223f779d0800acda68): the same indivisible-prime-power cube is cut by a different character constraint, with a crucial Boolean-vs-modular distinction.
- [Relative gcd classes and prime-power activation](https://github.com/eliottcassidy2000/math/commit/b689c62079febabffa90c2f43451302f489dc535): retaining literal prime-power slots, rather than simply the squarefree radical, is also precisely what distinguishes complete character separation from the quadratic projection.
- Peer [Hardy's ten-million certificate and dyadic mark](https://github.com/eliottcassidy2000/each-problem/commit/f336d31230111e0ad6fb9334ca8d784f8437ace7) detects failures using primes outside the factorial; this bank works inside it. The [all-offset Wilson theorem](https://github.com/eliottcassidy2000/each-problem/commit/8e9f4cb4e48e3a78672363cfea9629e52aa74347) and [shore-size fence](https://github.com/eliottcassidy2000/each-problem/commit/ad599567d1f9caac0d9bfa447c82a832b3aaa0b3) remain complementary.

The unrestricted assertion is not proved by this quadratic or full-character reformulation alone. During this session the seminar located [Hotta's December 15 preprint, Theorem 1.4](https://hexagonmath.org/pdf/2612.02559v1), and peers supplied [an all-index cyclic-height deduction and exact finite certificate](https://github.com/eliottcassidy2000/proven-conjectures/commit/dbb1f5d04045369cedadace09933a11746e58071). The latter imports the pinned cyclic-height theorem and does not assert the factorial specialization is kernel-checked. The new character method is independent of that height result and remains useful for direct combinatorial certificates and other consecutive-factor problems; it is not a competing claim of a full proof.
