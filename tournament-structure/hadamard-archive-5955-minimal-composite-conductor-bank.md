# S5955 — Exact minimum Fourier conductor bank for arithmetic transport tournaments

[Archive source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arithmetic_transport_tournaments_20261209/README.md) classifies minimum-size unit families of odd cyclic Cayley tournaments by their invariance under the odd part H of the unit group. It proves that one Fourier eigenvalue per nontrivial additive conductor suffices, and that all prime-power depths are necessary. The [companion radix theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arithmetic_transport_tournaments_20261209/RADIX.md) asks for the least state preserving the actual finite continuation, rather than all unrestricted real vectors. Here this distinction cuts the Fourier bank at composite moduli **exactly**.

## Theorem

Write N=∏p^a odd, N>1. Call a prime binary if p≡3 mod4, i.e. the Sylow-2 unit group has size 2. A marked Fourier read at conductor q|N means the algebraic number ∑_x s(x) ζ_q^x, where the sign kernel s(0)=0, s(−x)=−s(x), s(x)∈{−1,+1} for x≠0, and s is invariant under H. A single read includes its exact Galois conjugates, not just its absolute value.

The unique inclusion-minimal bank for recovering every such named kernel consists of:

* every conductor q containing at least one nonbinary prime; and
* every conductor q whose prime support consists of an odd number of binary primes.

All nontrivial conductors having only binary primes and even support can be omitted SIMULTANEOUSLY. Therefore the exact number of reads is

    τ(N) − [ ∏_(p binary)(1+a_p) + ∏_(p binary)(1−a_p) ]/2.

An empty product is 1. For N=p^a q^b with two distinct binary primes the answer is a+b, not (a+1)(b+1)−1; for three distinct binary primes it is 4 rather than 7. At N=21 only conductors 3,7 are required; at 63 only 3,9,7; at 231 only 3,7,11,231. This is exact reconstruction of minimum-phase-family labeled orientations, not a count of arbitrary tournament isomorphism classes.

## Necessity — an actual binary counterpair for each kept conductor

For a local factor p^b of q, form a function on Z/p^b supported on x=p^(b−1)u, u∈F_p^×. The H-orbits on u are its 2^v2(p−1) unit-phase cosets, all same size. Pick one pair of opposite phase cosets and give them values +1,−1, all else zero. This is an odd, H-invariant function with zero sum. If p is nonbinary, there are at least two distinct opposite pairs; give both cosets of one pair +1 and both cosets of a second pair −1, all else zero. This is the even counterpart. Each local function has Fourier support only at conductor p^b, because every lower conductor is constant on its support and its sum vanishes.

All binary factors may use odd functions, and if q contains any nonbinary factor, choose the parity at one such factor so the total parity is odd (even choices at remaining nonbinary factors). If q has an odd number of binary factors only, all odd works. Tensor the local functions and pull back from Z/q to Z/N. The result f is odd, invariant under H, nonzero, {0,±1}-valued, and its Fourier support is confined exactly to the one conductor q. Its support is disjoint from its negation as far as the sign choice is concerned. Create two actual tournament sign kernels: on nonzero f put s=f and s'=−f; off its support choose the same arbitrary odd H-invariant orientation (possible by the archive). Their difference is 2f; hence all other conductor samples are equal. Every kept conductor is indispensable, even with knowledge of all remaining samples.

## Sufficiency — an integral reflection argument, not dimension counting

Suppose two kernels agree on every kept conductor. Set f=(s−s')/2, an integer function taking only −1,0,1, odd under total negation. Exact Galois conjugacy implies that f has Fourier support only on the omitted conductors. In particular f is constant in every nonbinary prime coordinate. We may discard those coordinates. All remaining local sizes n_i=p_i^a_i have binary p_i.

On the i-th coordinate let P_i be averaging over the whole local cyclic group; J_i=n_i P_i is summation repeated in every position. Put R_i=2P_i−I and S_i the local negation. The Fourier multiplier R_i is +1 on trivial local frequency and −1 on every other. Since f's remaining conductors have even prime support,

    (⊗R_i)f=f.

Global oddness separately says (⊗S_i)f=−f. The missing argument is that these two equations cannot hold on a nonzero ternary-valued H-invariant f.

**Integral line rigidity.** Put B_i=n_i R_i=2J_i−n_i I. Then B_i²=n_i² I and (⊗B_i)f=(∏n_i)f. Reduce this integer equality modulo n_i. Each B_j, j≠i, is invertible since n_j is coprime to n_i; B_i becomes 2J_i. Since n_i is odd, J_i f=0 mod n_i. Thus every actual local line sum is divisible by n_i. Its terms lie in {−1,0,1}; consequently the line either has sum zero, or is identically +1 or −1.

For p_i>3 binary let h=(p_i−1)/2≥3. H-invariance writes a line as f_0 at zero and values f_{j,+},f_{j,−} on two equal-weight phase cosets of size h p_i^j at each valuation layer (j=0,…,a_i−1 in reverse order). A zero-sum line obeys

    f_0 + h Σ_j p_i^j (f_{j,+}+f_{j,−}) =0.

Reduction mod h gives f_0=0. The coefficients of the remaining polynomial are in [−2,2]; the largest nonzero digit outweighs all smaller digits, because 2 Σ_(j<k) p_i^j < p_i^k. Hence f_{j,+}=−f_{j,−}. Zero-sum lines are odd under S_i, whereas constant lines are even. In both cases R_i f=S_i f.

If 3 is absent, commuting the coordinate operators gives (⊗R_i)f=(⊗S_i)f=−f, contradiction unless f=0. There can be at most one 3-primary coordinate. If present, apply the equalities on all others to the two total-reflection identities: R_3 f=−S_3 f. A constant line must then vanish; a zero-sum line must be even. For that even line its sum is f_0+2Σ_j 3^j f_j=0. Parity gives f_0=0 and the same largest-digit argument forces all f_j=0. Thus f=0 in this exceptional case as well. (If there are no binary factors, all conductors were measured.) This proves simultaneous omission and uniqueness of the minimal bank.

Counting the omitted conductors uses the even part of ∏_(p binary)(1+a_p z), including the trivial conductor. The formula follows.

## Exact small controls

An independent integer-polynomial remainder enumeration of the H-orbit sign kernels under evaluation at primitive roots (reduce by Φ_q, not floating-point eigenvalues) gave:

|N|free bits|kept conductors|distinct recovered kernels|
|---:|---:|---|---:|
|21|4|3,7|16|
|63|7|3,7,9|128|
|231|13|3,7,11,231|8192|
|399|13|3,7,19,399|8192|
|1463|13|7,11,19,1463|8192|

Total 24,720 actual kernels, each also checked with the complete bank and with each individually omitted conductor. Reproducible reference (Sage), for these small moduli:

```python
from sage.all import *
for n in (21,63,231,399,1463):
    U=[u for u in range(1,n) if gcd(u,n)==1]
    odd=ZZ(len(U)).odd_part()
    H=[u for u in U if power_mod(u,odd,n)==1]
    seen={0}; O=[]
    for x in range(1,n):
        if x in seen:continue
        orb={x*u%n for u in H}
        O.append(orb);seen.update(orb);seen.update((-v)%n for v in orb)
    R=PolynomialRing(ZZ,'X'); X=R.gen()
    qs=[q for q in divisors(n) if q>1 and
        (any(p%4==1 for p,e in factor(q)) or len(factor(q))%2==1)]
    vectors=[]
    for orb in O:
        coords=[]
        for q in qs:
            phi=R(cyclotomic_polynomial(q)); d=phi.degree()
            a=sum(X**(v%q)-X**((-v)%q) for v in orb)%phi
            coords.extend(a[i] for i in range(d))
        vectors.append(vector(ZZ,coords))
    signatures=set()
    for mask in range(2**len(O)):
        a=sum(((1 if mask>>i&1 else -1)*v for i,v in enumerate(vectors)),vector(ZZ,len(vectors[0])))
        signatures.add(tuple(a))
    assert len(signatures)==2**len(O)
    print(n,len(O),qs,len(signatures))
```

## Broader structural dictionary

The earlier [primitive signed rails](https://github.com/eliottcassidy2000/each-problem/commit/46cfd190fecdefac7dcce3f5d53c0405e48ab081) make octal sign visible after removing lower conductors. Here the sign is recovered from an integral reflection obstruction rather than a scalar trace. The archive's radix continuation theorem explains why the unrestricted linear dimension is not the proper budget for a finite binary carrier. The [two-digit ordered carry bank](https://github.com/eliottcassidy2000/each-problem/commit/8bd178e25aae375ed432f764f908383fe9ac0ff4) likewise keeps actual signed positions within the admissible alphabet. This answers a composite version of the [peer's hidden skew-plane sign](https://app.slack.com/archives/C0CR5PHT4LR/p1798069535722899): algebraic blindness can remain in a linearized model even when the physical alphabet forces uniqueness. It does not settle the general n=8 hidden-plane repair, Chan–Pak, or absolute shtuka.
