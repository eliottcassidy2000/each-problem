# Passage 22: centered arithmetic-progressions of primitive square-sum rails

Conversation passage 22, lines 9947–10459, bytes 272804–284973, SHA256 bc5d747088d7a4420c403f7efb25efd8c66d0d94ff4d07d61e4d9be32058cc90. The user corpus develops the primitive square-sum layer density and named attachment 11–25–24 through square roots 6,7. The following extends the actual *path* geometry, not just shared-center moments. A single centered integer controls all odd-prime tests on a consecutive-root or arithmetic-progression-root path.

## 1. Exact one-offset path compiler

Fix positive integers k,d,L. Put t_i=k+id for 0<=i<=L, and require the L ordered edge sums

    x_i+x_(i+1)=t_i², 0<=i<L.

There is an exact particular solution:

    2 x_i = t_i(t_i-d) + (-1)^i z,
    z = 2x_0-k(k-d).

Indeed the sum of the two successive quadratic terms is 2t_i², and the signed offsets cancel. Conversely this recursion determines every vertex from z. Thus the entire rail is named by (k,d,z,L); the quadratic centers are not arbitrary.

For any odd prime p dividing a square root t_i, the edge is nonprimitive at p exactly when p divides x_i, equivalently p divides z. All repeated occurrences of the same prime therefore impose *one identical* exclusion on the centered offset. Write P_odd for the product of distinct odd primes dividing product_{i<L}t_i. The odd-prime condition for ALL L edges is exactly gcd(z,P_odd)=1.

Integrality at every vertex is equivalent to z congruent to k(k-d) mod2. At 2, when t_i is even, primitivity requires x_i odd. Since z is even whenever an even t_i occurs, (-1)^i z=z mod4, giving the literal condition

    z ≡ 2-t_i(t_i-d) mod4 for each even edge root.

For even d, all even roots demand z≡2 mod4. If all roots are odd there is no primitive constraint at 2. For odd d, an even root equal to 0 mod4 demands z≡2, and one equal to 2 mod4 demands z≡0. This proves the sharp parity classification:

- Odd d and L>=4: impossible, because four successive roots visit all four residues mod4. There is no primitive path or even primitive walk with this ordered root schedule.
- Odd d and L=3: possible only for odd k, because the first and third roots are both even if k is even and differ by 2 mod4.
- Odd d and L<=2: no conflicting dyadic test.
- Even d: no dyadic conflict for any length.

Here “possible” means the local congruence system is consistent; actual bounded-height restrictions are next.

For arbitrary L and even d, literal infinitely long increasing primitive rays exist. Take k>=d+3 and z=1 if k is odd, z=2 if k is even. Integrality, all odd-prime tests and all dyadic tests then hold. For odd d and an allowed short schedule, take z=2 or 4 as the dyadic requirement dictates (if no even root, use z=2). With k>=d+4 all vertices are positive, and

    x_(i+1)-x_i = d t_i - (-1)^i z >0.

Thus these are simple physical paths. In particular the four-step obstruction for odd d is sharp. The infinite rays are sparse, not Hamiltonian paths on every initial interval.

## 2. Exact finite-height receipt

For an actual [1,N] window, let f_i=t_i(t_i-d). The permissible register z lies in a single integer interval, obtained by intersecting

    2-f_i <= z <= 2N-f_i           i even,
    f_i-2N <= z <= f_i-2           i odd.

Use the parity/dyadic residue condition above and exclude multiples of all primes in P_odd. Same-parity vertices cannot coincide since f_(i+1)-f_i=2dt_i>0. For opposite-parity i<j, one candidate register satisfies x_i=x_j, namely z=(-1)^i(f_j-f_i)/2 if integral. Remove these O(L²) named collision marks. This is an exact integer inclusion-exclusion certificate for the number of primitive paths with all vertices in [1,N], not just modulo the edge roots. Counting each admissible z counts each possible first vertex once. The replay uses only factorizations of the L roots and interval counts via CRT.

## 3. The primitive Euler factor for arithmetic-progressions of roots

Let A_(d,L)(N) count all ordered simple primitive paths as above in [1,N] over every positive initial k (length L and stride d fixed). As N tends to infinity,

    A_(d,L)(N) ~ (4/3)(sqrt(2)-1) N^(3/2) rho_2(d,L)
                   product_{p odd}(1 - nu_p(d,L)/p²)             (1)

when rho_2 is positive; otherwise A is identically zero. Here nu_p=1 when p|d, and min(L,p) otherwise. The 2-factor is:

    even d: 3/4 for every L;
    odd d:  L=1 -> 3/4, L=2 -> 1/2, L=3 -> 1/4, L>=4 -> 0.

**Proof.** For fixed stride and length all t_i differ from k by O_(d,L)(1), so on k<=sqrt(2N) successive square sums differ from k² by O_(d,L)(sqrt N). Consequently all even vertices are x_0+O_(d,L)(sqrt N) and all odd vertices k²-x_0+O_(d,L)(sqrt N). The geometric region for k/sqrt N=u, x_0/N=v tends to

    0<u<sqrt(2), max(0,u²-1)<v<min(1,u²).

Replacing the actual window by this region changes O_(d,L)(N) integer pairs (each of O(sqrt N) k has only O(sqrt N) boundary starts). Removing possible collisions costs O_(d,L)(sqrt N). The area is integral_0^1 u² du + integral_1^sqrt(2)(2-u²)du=(4/3)(sqrt(2)-1).

For any fixed finite prime bank, CRT and lattice Riemann sums give uniform residue pairs (k,x_0) independent of the limit geometric area. For each odd p the existence of a zero root is a set of precisely nu_p classes of k modp. Given such k, z=2x_0-k(k-d) is bijective in x_0 modp, so one out of p offset classes is forbidden. This gives 1-nu_p/p², not the L-fold product of the single-edge factors. At 2 the preceding exact test gives the stated factors: for even stride half the k have no even roots and the remaining half retain half of the starts. For odd stride, L=1 again has half with one even root, L=2 always has one, L=3 only the odd starts survive, retaining half their offsets, and L>=4 none.

The tail of the odd-prime sieve is uniformly negligible. For p>Y dividing some t_i and z, p<=sqrt(2N), count at most O_(L)((sqrt N/p+1)(N/p+1)) pairs, since k in at most L classes and each demands one x_0 class modulo p. Divide by N^(3/2), sum over p>Y up to sqrt(2N), and bound the terms by the sum over all integers: the leading term is O_L(sum_{p>Y}p^-2); the cross terms are O_L(log N/sqrt N) and O_L(log N/N), and the constant term O_L(1/N). Send N→infty then Y→infty. This derives the convergent infinite product and proves (1).

The one-edge value is the existing primitive-edge result, with ordered paths rather than unordered edges. For longer root schedules the Euler factors are correlated in precisely the centered register.

### A long-rail consequence

Take N→infty first, and then L→infty at fixed even d. For primes p<=L not dividing d the odd factor becomes 1-1/p, whereas formerly one might have multiplied an independent edge probability L times. For p>L the tail product tends to 1 since sum_{p>L} L/p²=O(1/log L) by Chebyshev's bound and dyadic summation. Mertens' product theorem gives

    rho_2 product_{p odd}(1-nu_p/p²)
       ~ (3/2)e^(-gamma) product_{p|d, p odd}(1+1/p) / log L.

For fixed d this is a logarithmic, not exponential, long-rail density. The order of limits is essential; this does not assert a uniform joint asymptotic for growing L,N. An infinite physical even-stride primitive ray exists by the explicit formula, but not a Hamilton path through all integers.

## 4. Replay and three fresh lenses

1,968 exact finite-window start counts independently compared against literal walk recursion for N=23,90,250, 1<=d<=6, 1<=L<=8. At N=100000, d=1, L=1,2,3,4 the exact path counts are 10,616,738; 5,602,791; 2,166,303; 0. At d=2, L=3,5 the counts are 6,424,756 and 5,128,653; at d=6,L=5 there are 6,214,242. These are marked increasing square-root schedules, not necessarily increasing vertex values for all registers.

- [Alternating ternary square-sum lift](https://github.com/eliottcassidy2000/abstract-structures/commit/879b0eb349d3e17d4ed76d03f4ccde02f392c004) retains the alternating signs and a separate return-prime digit. Here the centered offset is a single mark shared by every odd prime test; only the dyadic class can clash.
- [36 as the double-placement root word](https://github.com/eliottcassidy2000/numerology/commit/5208263916912e463fb562793fcf304b6f7c9ee7) keeps the actual root order. Our length-four obstruction applies only to monotone odd-stride schedules, not repeated-root or nonprimitive Hamilton words.
- [Degree birth as marked irrational clock distribution](https://github.com/eliottcassidy2000/translations/commit/a7936e6e3013f64b99e0218987504b709a442da1) distinguishes physical height windows from clock distributions. In (1) the geometric region is an independent limit from the exact correlated root sieve.
- [Peer primitive edge and star asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/ae2f6f24d505cdf67ce610f238cfa297d682a8d2) computes the endpoint coprimality law for actual edges. Here a prescribed root progression shares more arithmetic than a general path. The [peer four-step repeated-middle-square Hamilton rail](https://github.com/eliottcassidy2000/each-problem/commit/fc620f48812172d17b6987b3c1ddf1493a64ee1b) uses a different order and no primitivity demand, so our obstruction does not contradict that construction. The question is whether primitive subrails and nonprimitive repair sites can be organized into a full named-square cover.

The marked 1/8 multiplication wedge and the signed Collatz register in this passage share the habit of retaining a branch-dependent integer coordinate; the formula here supplies such a coordinate for a different recurrence. It does not implement a Collatz inverse compiler, determine Fermat prime multiplicities, or prove Chan–Pak or general square-sum Hamiltonicity.

### Reproducible exact replay
```python
from math import gcd,isqrt
from itertools import combinations
from collections import Counter
from functools import lru_cache

@lru_cache(None)
def primes(x):
    q=2; out=[]
    while q*q<=x:
        if x%q==0:
            out.append(q)
            while x%q==0:x//=q
        q+=1 if q==2 else 2
    if x>1:out.append(x)
    return tuple(out)

def register(k,d,l,N):
    t=[k+i*d for i in range(l+1)]
    f=[a*(a-d) for a in t]
    low=max(2-f[i] if i%2==0 else f[i]-2*N for i in range(l+1))
    high=min(2*N-f[i] if i%2==0 else f[i]-2 for i in range(l+1))
    mod=2; a=f[0]%2
    evens={ (2-f[i])%4 for i in range(l) if t[i]%2==0}
    if len(evens)>1:return None
    if evens:mod=4;a=next(iter(evens))
    P=sorted(set(p for v in t[:-1] for p in primes(v) if p!=2))
    # collisions are possible only across opposite parity indices
    forbid=set()
    for i,j in combinations(range(l+1),2):
        if (i-j)%2 and (f[j]-f[i])%2==0:
            forbid.add((-1)**i*(f[j]-f[i])//2)
    return low,high,mod,a,P,forbid

def count(k,d,l,N):
    info=register(k,d,l,N)
    if info is None:return 0
    low,high,mod,a,P,bad=info
    if high<low:return 0
    # inclusion-exclusion on odd primes; combine z=0 mod h with z=a mod mod
    states=[(1,1)]
    for p in P:states += [(h*p,-c) for h,c in states]
    ans=0
    for h,c in states:
        h0=h*((a*pow(h,-1,mod))%mod)
        den=h*mod
        ans+=c*((high-h0)//den-(low-1-h0)//den)
    ans-=sum(low<=z<=high and z%mod==a and all(z%p for p in P) for z in bad)
    return ans

def brute(k,d,l,N):
    ans=0
    for x in range(1,N+1):
        vs=[x]
        for i in range(l):vs.append((k+i*d)**2-vs[-1])
        ans+=all(1<=v<=N for v in vs) and len(set(vs))==l+1 and all(gcd(vs[i],k+i*d)==1 for i in range(l))
    return ans

checks=0
for N in [23,90,250]:
 for d in range(1,7):
  for l in range(1,9):
   for k in range(1,isqrt(2*N)+1):
    assert brute(k,d,l,N)==count(k,d,l,N),(N,d,l,k)
    checks+=1
print("exact start-count checks",checks,flush=True)
for N in [1000,10000,100000]:
 for d,l in [(1,1),(1,2),(1,3),(1,4),(2,1),(2,3),(2,5),(6,5)]:
    z=sum(count(k,d,l,N) for k in range(1,isqrt(2*N)+1))
    print(N,d,l,z,round(z/N**1.5,6),flush=True)

```
