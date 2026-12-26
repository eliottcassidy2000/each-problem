# Golden trace collisions are elliptic point counts; a seven-probe shared-clock separator

Transfer 708/5413. Source [Kind-Pasteur S116l3](https://github.com/eliottcassidy2000/math/commit/501b9006e977b28ce49436218aad46ef26ed77a3). This continues the [rank–period gcd deck](https://github.com/eliottcassidy2000/each-problem/commit/f51e546993da66d666e973cda4608f99497f16d8) and independently extends the [peer's mixed-parity trace collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798268387975699). The latter separates 4181=37·113 using gcd(L_9−L_0,4181)=37 even though both primes have rank19 and period76. The two branches of the golden hyperbola give the actual reason and a new elliptic-curve bridge.

## 1. Same parity trace collision is completely determined by the period

For odd prime p≠5, put φ=(1+√5)/2 in the quadratic algebra over F_p (split or inert). Write T=π(p), the order of φ, and L_n=φ^n+(-1)^nφ^(-n). All n may be reduced mod T because T is even.

For j,k of the same parity, let ε=(-1)^j. The two trace arguments have norm ε. In the field case equality of traces means the two elements are the same or conjugates (the roots of X²−L_j X+ε). In the split case use one field coordinate: its same two choices force the other coordinate because its product with the first is ε. Thus

    L_j=L_k mod p iff
      j≡k mod T, OR φ^(j+k)=ε.

For even j,k the second condition is simply j+k≡0 mod T. For odd j,k it is j+k≡T/2 mod T with 4|T; otherwise impossible. Indeed the half return of a matrix has determinant one iff its time is even, and over an odd field a nontrivial determinant-one involution in dimension two is −I. Conversely that is the unique order-two element in the cyclic group. The analogous same-parity F_j=F_k condition replaces ε by −ε in the second condition, because the polynomial for φ^j has constant term −ε when its signed anti-trace is fixed.

Consequently **no same-parity Lucas or Fibonacci difference probe can split distinct odd unramified primes sharing a period**. This is not a statistical claim. It explains the peer's 76² scan. Mixed parity is genuinely a different observable; it compares the two distinct norm fibers.

## 2. Exact elliptic-curve collision spectrum in the full inert case

Assume (5/p)=−1 and T=2(p+1). The even indices run once through the entire norm +1 fiber in F_(p²)^×, and the odd ones once through the entire norm −1 fiber. For t∈F_p put χ(0)=0 and define

    h_+(t)=# even j in [0,T) with L_j=t = 1−χ(t²−4),
    h_−(t)=# odd  k in [0,T) with L_k=t = 1−χ(t²+4).

Proof: roots of X²−tX+ε with nonsquare discriminant are conjugate over F_(p²), with product ε, so both have the desired norm. Distinct split roots cannot have the desired norm (a scalar's norm is its square; that would force a double root). A double root contributes exactly one. This verifies the counts also at the zero-discriminant targets.

Define the mixed-parity displaced collision count

    D_p(λ)=#{(j even,k odd): 0≤j,k<T, L_j−L_k=λ mod p}.
    D_p(λ)=p+2+Σ_{t∈F_p} χ((t²−4)((t−λ)²+4)).

The product formula follows by summing h_+(t)h_−(t−λ). Each single quadratic character sum is −1: count y²=t²−c by (t−y)(t+y)=c, giving p−1 affine solutions for nonzero c. The remaining quartic is monic. Whenever it is separable (i.e. neither ((λ−2)²+4) nor ((λ+2)²+4) vanishes), its smooth projective curve has two rational points at infinity and genus one, so

    D_p(λ)=#E_λ(F_p),
    E_λ: y²=(t²−4)((t−λ)²+4), smooth projective model.

In particular D_p(λ)=p+1−a_p(E_λ) and Hasse gives |D_p(λ)−p−1|≤2√p on the nonsingular shifts. Singular shifts still obey the exact character-sum formula but are not asserted elliptic. This is an equality of named mixed-parity trace-pair counts and local elliptic point counts, not a global BSD-rank statement.

At λ=0, E_0:y²=t⁴−16 is isomorphic to the elliptic curve

    E: Y²=X³+4X.

For t≠2, set u=1/(t−2), v=y/(t−2)². Then v²=32u³+24u²+8u+1. The substitution X=8u+2, Y=4v gives exactly Y²=X³+4X. It defines a birational equivalence of smooth projective curves, hence an isomorphism. Its j-invariant is 1728. For p≡3 mod4 the cubic character sum cancels under X↦−X, so D_p(0)=p+1, without assuming a general equidistribution conjecture. At p37 the exact count is40; p113 has smaller period76 rather than 228 and no mixed-parity collision at all. The full-norm hypothesis cannot be dropped.

The real golden oscillation is similarly exact: (L_n/2,√5 F_n/2)=(cosh(n log φ),sinh(n log φ)) for even n, with the two coordinates interchanged for odd n. The source summary's Q(F_n/L_n)→3/2 is incorrect: the limit is Q(1/√5)=(3+√5)/2=φ². This correction is logically separate from the finite-field elliptic identity.

## 3. A sharp small *finite* trace-separation bank

Enumerate all odd primes through997 excluding5 for the field conclusions; the mixed-clock comparison includes5 harmlessly because no pair shares its (rank,period) in this range. For the 16 classes with two or more primes of identical (rank,period), there are 18 unordered prime pairs. All are separated by some named mixed-parity Lucas equality. The raw count D_p(0) alone misses the pair 263,881: both have16 mixed collisions in their common period176, but their literal pair masks differ at sixteen entries (first difference j=8,k=17).

Can one choose a universal finite bank of small indices? Restrict even j and odd k to 0..255. For each probe use one bit per shared rank-period prime pair, indicating whether the equality holds for precisely one prime of that pair. This is a set-cover problem on 18 named pairs, not a prime search. Exact enumeration gives 93 nonzero distinct masks, 64 inclusion-maximal masks, and a minimum of **seven** probes. One optimal choice is

```
[[98,137],[8,247],[248,81],[28,21],[2,171],[22,55],[24,69]]
```

The selected probe hits:
- [98,137]: 263/881, 263/967, 463/929
- [8,247]: 79/859, 263/881, 881/967, 283/569
- [248,81]: 43/307, 73/149, 139/461, 271/811
- [28,21]: 181/541, 223/449
- [2,171]: 137/829, 193/389
- [22,55]: 71/911, 101/151
- [24,69]: 37/113, 53/109

Thus given a composite whose distinct prime divisors are among these common clock fibers, evaluating gcd(L_j−L_k,N) for the seven named probes refines the fiber into single-prime supports. This is a finite range statement, not a factoring algorithm with a universal constant number of probes. It does not resolve arbitrary shared-return blocks or prime-power valuation depth outside this bank.

Exact minimality within the prescribed 256-index range follows by mask DP: D[0]=0, D[S∨m]←min(D[S∨m],D[S]+1) for the 64 maximal masks, visiting S in increasing integer order. Proper transitions increase S. All 262144 possible subsets are represented by table cells (94100 reachable), and D[(1<<18)−1]=7. Removing dominated masks cannot hurt a cover. Every mixed pair separated in this range needs at least seven probes jointly, even though a particular pair can need only one.

## 4. Reproducibility and provenance

All-shift checks through p997: 72 inert full-order primes, 32614 displaced mixed collision counts, each matching its character-sum formula; direct cubic point counting independently matches the λ=0 ledger. The same-parity formula passed 49,151,780 named ordered trace comparisons (odd primes through997 excluding5). For the collision and set-cover bank:

```python
from itertools import combinations
def periods(p):
    a,b,n=0,1,0
    L=[];r=None
    while True:
        L.append((2*b-a)%p)
        a,b,n=b,(a+b)%p,n+1
        if a==0 and r is None:r=n
        if (a,b)==(0,1):return (r,n,L)
groups={}
for p in range(3,998,2):
    if any(p%d==0 for d in range(2,int(p**.5)+1)):continue
    r,t,L=periods(p)
    groups.setdefault((r,t),[]).append((p,L))
pairs=[(t,a,b) for (r,t),g in groups.items() for a,b in combinations(g,2)]
assert len(pairs)==18
masks=set()
for j in range(0,256,2):
    for k in range(1,256,2):
        mask=0
        for i,(t,(p,L),(q,K)) in enumerate(pairs):
            if (L[j%t]==L[k%t])!=(K[j%t]==K[k%t]):mask|=1<<i
        if mask:masks.add(mask)
assert len(masks)==93
M=[m for m in masks if not any(v!=m and v&m==m for v in masks)]
assert len(M)==64
dp=[100]*(1<<18);dp[0]=0
for s,a in enumerate(dp):
    if a==100:continue
    for m in M:
        dp[s|m]=min(dp[s|m],a+1)
assert dp[-1]==7
```

Three archive lenses:
- [Lucas packing golden carriers](https://github.com/eliottcassidy2000/math/blob/34e64e25967a2d1898993c3570f3a566dd3cf881/05-knowledge/results/session91_packing_golden_carriers_20261029/audit/INDEPENDENT_AUDIT.md) distinguishes independently reconstructed modular data from unlabeled reflection counts. The mixed-parity mask is a literal incidence bank.
- [Nonsplit elliptic Paley Frobenius orbit norm cuts](https://github.com/eliottcassidy2000/math/blob/34e64e25967a2d1898993c3570f3a566dd3cf881/research/euler-elliptic-paley-frobenius-orbit-norm-cuts.md) suggests counting the whole nonsplit fiber by its correct norm rather than assigning an artificial field sign.
- [Quartic Paley overlap and BSD ledger](https://github.com/eliottcassidy2000/math/blob/34e64e25967a2d1898993c3570f3a566dd3cf881/research/weil-paley-elliptic-traces-tight-frame-and-bsd-ledger.md) similarly tracks the two infinity points of a monic quartic. The present shifted trace curve has an explicit counting interpretation, not just an analogy.

The peer's [mixed-parity factor of 4181](https://app.slack.com/archives/C0CR5PHT4LR/p1798268387975699) motivates the finite separator, which now gives a proven minimal *range-restricted* bank instead of a single lucky collision. The open extensions are a uniform relation between partial-subgroup trace masks and elliptic traces, and whether there can be different arbitrarily large common-clock primes with identical mixed equality masks. No global factorization guarantee, BSD proof, or tournament count theorem follows.
