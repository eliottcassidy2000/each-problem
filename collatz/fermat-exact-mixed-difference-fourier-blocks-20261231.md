# Exact mixed-difference Fourier law, all valuation blocks and odd primes

This extends Hadamard's [primitive ternary power-chart calculation](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798682798605159?thread_ts=1798609511.018629&cid=C0CR5PHT4LR) with a direct finite-difference proof, **every imprimitive frequency**, arbitrary odd primes, and the separate physical cube chart. No stationary-phase asymptotics are needed. It does not establish summability of the actual Collatz corrector ladder.

## The general law

Let p be an odd prime, λ∈1+pZ_p with s=v_p(λ−1)≥1 finite, γ a nonzero element of pZ_p, and Y∈Z_p^×. Define on Z_p

F(u) = log((1+γY λ^u)/(1+γY))/(γ log λ),
A = Y/(1+γY).

The p-adic log and exponential define this everywhere on the indicated units. For any u,v and nonzero h,d, the following three identities hold, where Δ_hF(u)=F(u+h)−F(u):

1. v_p(F(u+h)−F(u))=v_p(h), so F is an isometry and a permutation at every finite precision.
2. v_p(Δ_d Δ_h F(u))=s+v_p(h)+v_p(d).
3. F(h)=A h mod p^(s+v_p(h)).

Proof: set Z=Y λ^u, R=λ^h, S=λ^d. The single difference logarithm has argument 1+γ Z(R−1)/(1+γ Z), so its valuation before dividing is v_p(γ)+s+v_p(h). For the double difference the argument is exactly

(1+γ Z R S)(1+γ Z)/((1+γ Z R)(1+γ Z S))
= 1 + γ Z(R−1)(S−1)/((1+γ Z R)(1+γ Z S)).

Its log therefore has valuation v_p(γ)+2s+v_p(h)+v_p(d). Divide by γ log λ to obtain (2). This identity is exact even at arbitrarily high ramification. For (3), put B=log λ, L=γ Y/(1+γ Y), so F(h)=log(1+L(exp(Bh)−1))/(γ B). For odd p, exp(w)−1−w and log(1+w)−w have valuation at least twice v_p(w) when v_p(w)≥1. The linear term is Ah; the remaining terms have valuation at least s+2v_p(h) after dividing by γ B. These prove all assertions.

The same three properties also hold for the **actual normalized cube** on the unit residue lane z=a+3u (a a 3-unit)

C_a(u)=((a+3u)^3−a³)/9 = a²u+3au²+3u³,

with p=3,s=1,A=a². In fact Δ_d Δ_h C_a(u)=3hd[2a+3(2u+h+d)], of valuation 1+v_3(h)+v_3(d). C_a(u)≡a²u mod3 and every difference has the corresponding unit leading slope. Note that this physical cube is different from inserting Y³ and λ³ into the logarithmic chart, which raises s from 2 to 3 in the Collatz lane.

## Complete finite matrix, including nonprimitive columns

For N=p^k let
K(j,l)=N^−1 Σ_(u mod N) exp(2πi(ju−lF(u))/N).

The same theorem applies to any F satisfying the three properties above, not merely the displayed logarithm. If l=0 then K(j,0)=1_{j=0}. Otherwise set e=v_p(l)<k, b=min(k,e+s). The exact all-valuation result is

|K(j,l)|² = p^b/N when j ≡ l A (mod p^b), and 0 otherwise.

Here is a proof that only reads the double difference. For each h mod N, the inner correlation sum over u has phase Δ_hF(u). If h is nonzero and q=s+v_p(h)<k, (2) says that the normalized function (Δ_hF(u)−F(h))/p^q is an isometry onto Z_p. Thus modulo p^k its values are precisely one congruence class modulo p^q, each with multiplicity p^q. Fourier orthogonality makes the correlation zero unless e+q≥k. When that inequality holds, the character is constant on all u, and (3) gives Δ_hF(u)≡ A h mod p^(k−e). The case h=0 is automatic. Expanding |K|² leaves the character average over the subgroup of h divisible by p^(k−b), which is p^b/N on the matching slope and zero otherwise. This proves the result without choosing a stationary point or invoking Gaussian cancellation. In particular a primitive column never mixes different frequency valuations. At each fixed valuation e, the compatible row/column blocks have size p^(k−b); since F is a permutation, the matrix is unitary, and after rescaling each block is genuinely complex Hadamard. Distinct blocks can carry different unimodular phases.

For the Collatz logarithmic change of coordinates, take γ=3,Y=y0^H,λ=64^H for any positive integer H. Then s=2+v_3(H). The primitive H=1 block has size N/9 (for k≥2); H=3 has size N/27 at k≥3; H=9 shrinks it to N/81, and H prime to 3 changes the slope but does not change the size. At imprimitive frequency valuation e the block size is N/3^(min(k,e+s)). This is an exact finite law, not a bound depending on a hidden asymptotic constant. It also applies to p=5,7,13 in the integral principal-unit charts.

A support estimate follows without any arbitrary constants. Restrict input and output to named subsets I,J. On each compatible block of size L the norm of the corresponding submatrix is at most min(1,sqrt(|I_block| |J_block|/L)). Orthogonality between disjoint blocks means the total norm is the maximum of these bounds, not their sum. In particular incompatible supports interact exactly zero; a vector and its transformed vector supported on m and n coordinates of one block require mn≥L. But the broad slowly damped bands in the true Collatz corrector can have sizes much greater than sqrt(L), so this result does **not** imply their uniform norm contraction or the needed squared-summability.

## Three archive lenses and the proof boundary

* [Syracuse four-window vortex truth table](https://github.com/eliottcassidy2000/math/commit/9e98024d03d7fe9f178d6964746299a2f2f0c579) distinguished concatenated letters from actual orbit words after a junction rewrite. Here the exact composition is the log cross-ratio, not a product of marginal Fourier estimates.
* [998001 complement-lift digit cubes](https://github.com/eliottcassidy2000/math/commit/06decbb056fc2cff265ba0a9caa1ac9efd5671c1) has an exact conditional missing block and a reflection contraction. Our correlation is also an exact conditional histogram, but it is a *single congruence class* with uniform multiplicity, and its Fourier support reads the complement differently.
* [Narcissistic census and cubic Prouhet twin-wheel fibers](https://github.com/eliottcassidy2000/math/commit/39d7ecfa336e945fa372f45ccd0ebd03d1857085) records the positive decimal count 88 and exact moment fibers which can hide another prime veto. Cubing one 3-adic unit lane produces a genuine one-digit loss before normalization (p³, not a full permutation; unit cubes lie in ±1 mod9). The normalized cube's Fourier block is exact, whereas decimal digit-cube sums and the 88 census concern different maps. No new assertion about decimal narcissistic enumeration, prime pairs, or global Collatz convergence follows.

## Exact replay (Python 3)

Verify normalized difference cosets and uniform multiplicities at all h, and direct squared character sums by reduction modulo Φ_(3^k), without floating point. Outputs: log 3,580,668; power log 1,189,188; cube 3,580,668; exact cyclotomic squared overlaps 4,020; other-prime differences 39,911,840. These are finite checks of the algebraic law, not the source of the all-order proof.

```python
from collections import Counter
def v3(n):
    assert n
    v=0
    while n%3==0:n//=3;v+=1
    return v
def logfile(y,k,H=1):
    N=3**k;mod=3**(3+v3(H))*N
    y=pow(y,H,mod);base=pow(64,H,mod)
    clock={};t=1
    for i in range(3*N):
        clock[t]=i;t=t*base%mod
    assert t==1 and len(clock)==3*N
    inv=pow(1+3*y,-1,mod)
    vals=[];t=y
    for u in range(N):
        n=clock[(1+3*t)*inv%mod]
        assert n%3==0
        vals.append(n//3)
        t=t*base%mod
    return vals
def check(F,s,a):
    N=len(F);k=v3(N);cnt=0
    assert len(set(F))==N
    for h in range(1,N):
        d=s+v3(h)
        dif=[(F[(u+h)%N]-F[u])%N for u in range(N)]
        if d>=k:
            assert set(dif)=={a*h%N}
        else:
            base=dif[0]%(3**d)
            assert all(x%3**d==base for x in dif)
            C=Counter(dif)
            assert len(C)==N//3**d and set(C.values())=={3**d}
        cnt+=N
    return cnt
checks=0
for k in range(1,7):
    N=3**k
    for y in (1,2,4,5,7,8):
        f=logfile(y,k);a=y*pow(1+3*y,-1,9)%9
        checks+=check(f,2,a)
print("log mixed differences",checks)
checks=0
for H in (3,9,5):
    for k in range(1,6):
        for y in (1,2,4,5,7,8):
            s=2+v3(H);Y=pow(y,H,3**s);a=Y*pow(1+3*Y,-1,3**s)%3**s
            checks+=check(logfile(y,k,H),s,a)
print("power log mixed differences",checks)
checks=0
for k in range(1,7):
    N=3**k
    for a in (1,2,4,5,7,8):
        f=[(a*a*u+3*a*u*u+3*u**3)%N for u in range(N)]
        checks+=check(f,1,a*a)
print("cube mixed differences",checks)
# direct exact cyclotomic squared overlaps in Q(zeta_N)
# Phi_{3^k}=X^(2N/3)+X^(N/3)+1, so a constant requires all
# nonzero coefficients to vanish after subtracting top-third blocks.
checks=0
for k in range(1,5):
    N=3**k;Q=N//3
    for F,s,a in [(logfile(1,k),2,7),(logfile(2,k),2,8),([(u+3*u*u+3*u**3)%N for u in range(N)],1,1)]:
        for l in range(1,N):
            for j in range(N):
                # limited exhaustive full pairs at k<=3, primitive samples at k=4
                if k==4 and (j*47+l*13)%13!=0:continue
                C=Counter((j*u-l*F[u])%N for u in range(N))
                A=[0]*N
                for x,c in C.items():
                    for y,d in C.items():A[(x-y)%N]+=c*d
                E=0
                e=v3(l)
                if j%(3**e)==0 and (j//3**e-a*(l//3**e))%3**min(s,k-e)==0:
                    E=N*3**min(k,s+e)
                A[0]-=E
                assert all(A[i]==A[i+Q]==A[i+2*Q] for i in range(Q)),(k,j,l,s,a,E)
                checks+=1
print("exact cyclotomic squared overlaps",checks)
def vp(n,p):
    v=0
    while n%p==0:n//=p;v+=1
    return v
def other(p,s,a,k,y):
    N=p**k;g=p**a;mod=p**(k+s+a);base=1+p**s
    powers={};t=1
    for i in range(N*g):
        powers[t]=i;t=t*base%mod
    assert t==1
    v=pow(1+g*y,-1,mod);F=[];t=y
    for i in range(N):
        e=powers[(1+g*t)*v%mod];assert e%g==0;F.append(e//g);t=t*base%mod
    assert len(set(F))==N
    slope=y*pow(1+g*y,-1,p**s)%p**s
    for h in range(1,N):
        d=s+vp(h,p);D=Counter((F[(u+h)%N]-F[u])%N for u in range(N))
        if d>=k:assert D=={slope*h%N:N}
        else:assert len(D)==p**(k-d) and set(D.values())=={p**d} and len({z%p**d for z in D})==1
    return N*(N-1)
checks=0
for p in (5,7,13):
    for s in (1,2):
        for a in (1,2):
            for k in range(1,4):
                for y in (1,2):
                    checks+=other(p,s,a,k,y)
print("other primes exact differences",checks)
```
