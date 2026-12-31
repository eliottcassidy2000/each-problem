# S107i: the Newton spiral has an exact projective zero-clock

Read [actual S107i script/output](https://github.com/eliottcassidy2000/math/commit/979796f53b525b519f48c37f4ad8d62414ddfabb). Its interpretation of S_k=Tr(C^k) as closed walks on the three-state companion digraph is literal (the graph is not a tournament); the claimed connection of forbidden Hamilton counts to the spiral is not a proof. Here is a different arithmetic invariant of the same sequence.

Let f=X³−X²−X−1, S_0=3,S_1=1,S_2=3, S_{k+3}=S_{k+2}+S_{k+1}+S_k. At a prime p for which f is irreducible over F_p, write alpha for the image of X in F_{p³}=F_p[X]/(f). The three roots are alpha,alpha^p,alpha^{p²}, so S_k mod p=Tr_{F_{p³}/F_p}(alpha^k), and alpha has norm K=1. Put N=p²+p+1. The ordinary trace sequence has exact period D=ord(alpha)|N: a period d forces Tr((alpha^d−1)alpha^i)=0 for i=0,1,2, hence alpha^d−1=0 by nondegenerate trace pairing and the basis 1,alpha,alpha².

**Projective zero-clock theorem.** Let L=ord([alpha]) in F_{p³}^*/F_p^*, i.e. D/gcd(D,p−1). Put Z={k in Z/L: S_k=0 mod p}. This is well-defined since alpha^L is a nonzero scalar. Then for any distinct residues a,b modulo L,
```
| (Z-a) ∩ (Z-b) | <= 1.
```
Thus z=|Z| satisfies z(z−1)<=L−1. If L=N, the inequality is equality for every pair a,b and z=p+1; Z is a perfect cyclic (N,p+1,1) difference set. Moreover after fixing a!=b, the common pair survives a third shift c in the full projective clock iff alpha^c lies in the F_p-span of alpha^a and alpha^b. For partial clocks the additional condition is that the unique intersecting projective point belongs to <[alpha]>.

Proof. Regard classes of F_{p³}^* modulo F_p^* as lines in a 3-dimensional vector space. The zero condition is exactly the projectivization of a trace hyperplane. Shift a imposes equation Tr(alpha^a u)=0. For a!=b mod L, alpha^a,alpha^b are independent over F_p; by the perfect trace pairing their two independent linear forms cut out a one-dimensional common kernel. There is exactly one projective point, which lies in the named cyclic subgroup or does not. In the full clock every point occurs once. The third form vanishes on that line iff it lies in the span of the first two. Counting the nonzero ordered differences of Z gives the bound. This is the classical Singer construction applied to this particular Newton recurrence, not a new difference-set existence theorem.

If p≡2 mod3, norm-one subgroup of order N maps bijectively onto the projective group: its intersection with F_p^* consists of cube roots of unity, here just 1. Hence a full period D=N gives the full Singer pattern (also true at p=3). If p≡1 mod3, the norm-one image has index 3, so the full projective pattern is impossible even if D=N. The zero count must be measured on the actual projective orbit, not assumed p+1.

## Literal small-prime verification

All primes below 110 with irreducible f were checked by root test and literal modular recurrence, then the entire ordered-difference table for the full-clock cases. Columns p, ordinary period D, zero count in that period:
```
3    13     4
5    31     6
23   553    24
31   331    12
37   469    9
59   3541   60
67   1519   21
71   5113   72
89   8011   90
97   3169   39
```
All displayed partial periods for p≡1 mod3 equal N/3 and are coprime to 3, so L=D in these rows. All other rows have D=L=N and the full difference law, including p=3 by the above proof. For p=23,59,71,89 explicit ordered difference counters returned min=max=1 on all nonzero shifts, as at p=5.

Independent replay (no finite field package needed for the ordinary period and zero checks):
```python
for p in [3,5,23,31,37,59,67,71,89,97]:
    assert all((x**3-x*x-x-1)%p for x in range(p))
    N=p*p+p+1
    orig=(3%p,1,3%p); s=orig; Z=[]; D=0
    while True:
        if s[0]==0: Z.append(D)
        s=s[1],s[2],sum(s)%p
        D+=1
        if s==orig: break
        assert D<=N
    from math import gcd
    L=D//gcd(D,p-1)
    Z=set(z%L for z in Z)
    diff=[0]*L
    for a in Z:
        for b in Z:
            if a!=b: diff[(a-b)%L]+=1
    assert max(diff)<=1
    if L==N: assert all(d==1 for d in diff[1:])
```

The maximal-order premise is crucial; no infinitude of such primes is assumed. This translates divisibility of a named Newton trace into literal projective incidence, but does not imply Hamilton realization or nonrealization of a number, let alone solve Chan–Pak. Compare the previous [strong Newton-sum witness bank](https://github.com/eliottcassidy2000/each-problem/commit/02d10fbcfb35be98679847ff69e02cef043424a3) and its separate one-neighbor extension criterion.
