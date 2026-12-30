# Principia boundary failures: a summable 3:4 orbit saturation of the 7/4 exception bank

30 December 2026, Cauchy. **Proved orbit-saturation theorem and conditional reduction; not a Collatz proof.** Read-only source audit of [Principia v2](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d). The retrieved verified.parquet SHA-256 is cf6500b71bff0646db211db6762dde6a16bb4d7e9d08095e7f5c3696fda029f3, matching manifest.json. The card explicitly leaves rows 3 and 4 open and says this export is not a new kernel rebuild. The relevant verified declarations include PowerBoundarySummable.open_steps_iff (u-e2f5de8c516eb7d2f7b8c874), PowerBoundaryInject.open_steps_iff and single (u-3d0520fb7fe9a2240e24f19e), and Discharge.summable_error / DischargeArrival.quadratic, where the opposing upper remains open. This note uses the boundary criterion, *not* the separate conditional child-excursion or score-debt estimate.

Let C(n)=n/2 for even n and (3n+1)/2 for odd n. Let P be C-invariant. Write F(u) for a fixed orientation of the directed loss between 1+729u and 2+729u (for the Collatz criterion use the reachability label or its complement as in the source). Positive u only. The archived [7/4 minimal-credit work](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md) uses debt 7m−4K in accelerated notation. At a shortcut time L use D=7O_L−4L, where O_L counts odd steps. This is the same clock at completed accelerated blocks.

## 1. Exact price of a whole named boundary orbit

For every v>0, direct substitution gives

    C²(1+729·4v)=1+729·3v,
    C²(2+729·4v)=2+729·3v.

Hence F(4v)=F(3v), in either orientation. Write each u uniquely as w·3^a·4^b, 3∤w and 4∤w, and h=a+b. The entire swap orbit consists of h+1 indices w·3^(h−i)·4^i, 0≤i≤h. The loss is constant throughout it. Its exact reciprocal price is

    M(w,h)=4/(w·3^h)·(1−(3/4)^(h+1)).

In particular M(w,h)≤4(4/3)^h/u for *any* chosen representative u. This is sharper structurally than charging each loss separately, and extends the source's 4∤u reduction to permit any representative.

## 2. Any power-sparse exception bank stays harmonically summable after swap saturation

Let E be a set of positive u, with |E∩[2^L,2^(L+1))|≤C0·2^L·r^L for fixed C0 and 0<r<1. Define Sat(E) as the union of all full swap orbits touched by E. Then

    Σ_{v∈Sat(E)} 1/v ≤ Σ_{u∈E} 4(4/3)^h(u)/u < ∞.

Here is the quantitative proof, even without disjoint chosen representatives. For X≥1,

    Σ_{u≤X} (4/3)^(3h(u))
      ≤ XΣ_{a,b≥0}(64/27)^(a+b)/(3^a4^b)
      = (2187/187)X.

Indeed each exact pair of valuations belongs to multiples of 3^a4^b. Hölder with exponents 3 and 3/2 gives the shell cost

    Σ_{u∈E∩[2^L,2^(L+1))} 4(4/3)^h(u)/u
      ≤ 4(4374/187)^(1/3) C0^(2/3) r^(2L/3).

The sum over witness shells L≥J is bounded by this prefactor times r^(2J/3)/(1−r^(2/3)). For a *physical* tail of Sat(E) above X, every witness from E in an orbit touching v≥X has u≥X^(log_4 3), because max orbit member w4^h≤(w3^h)^(log_3 4)≤u^(log_3 4). Thus this same bound applies with J=floor(log_4 3·log_2 X).

## 3. Apply the 7/4 bank, now one witness per orbit suffices

For u in shell [2^L,2^(L+1)), let E contain u if either endpoint 1+729u or 2+729u has D_L≥0. Each endpoint map is odd-slope affine, so the L-bit shortcut parity words occur exactly once over the shell: parity-cylinder bijectivity follows inductively from the invertibility of the slope 3^O modulo powers of 2. Thus under the finite uniform word count O_L is Bin(L,1/2). Tilt by 4/3:

    P(7O_L≥4L)≤[(7/6)(3/4)^(4/7)]^L.

Set r=(7/6)(3/4)^(4/7)<1 (raise to the seventh power to verify), C0=2. So Sat(E) has finite harmonic price with explicit decay from section 2. The same proof works for any other power-sparse physical exception bank, including the sharper prefix-return bank if its physical count has a power saving.

**New sufficient condition:** if every actual directed boundary loss orbit has *some* representative in E, allowing finitely many exceptional orbits, then apply PowerBoundarySummable.open_steps_iff to prove both open steps. It is enough to show that every orbit either has a certified join between its two endpoints at some representative or has a 7/4 exception at some possibly different representative. No need to establish failure-to-exception pointwise for every u. The source invariant moves label comparisons exactly, and the harmonic price of this orbit saturation stays finite. The hard part is still the join/exception dichotomy; the count itself does not establish it.

## 4. Exact finite sanity check and unresolved chart

Checked 32,767 positive v for both literal two-step identities and exact Fraction prices. For every u<2^15 test both affine endpoint lifts u+2^L t through L steps, allowing any pair of dates. An affine collision is exact for all nonnegative t. Record E by debt at date L. Among 21,845 complete swap orbits, 4,400 have neither an affine collision nor an E witness in this chart (not actual failures). Broken down by h=0..7: complete counts 16384,4096,1024,256,64,16,4,1; unresolved 3471,723,168,32,4,2,0,0. Thus one must add genuinely new joins or other certified transports. Replay:

```python
from collections import defaultdict
from fractions import Fraction
N=2**15
def core(n):
    a=b=0
    while n%3==0: n//=3; a+=1
    while n%4==0: n//=4; b+=1
    return n,a+b
def test(u):
    L=u.bit_length()-1
    sets=[]; debts=[]
    for c in (1,2):
        A=729<<L; B=729*u+c; seen={(A,B)}; o=0
        for i in range(L):
            if B%2: A*=3; B=3*B+1; o+=1
            assert A%2==B%2==0
            A//=2; B//=2; seen.add((A,B))
        sets.append(seen); debts.append(7*o-4*L)
    return bool(sets[0]&sets[1]),max(debts)>=0
bank=defaultdict(lambda:[0,0,0])
C=lambda n:n//2 if n%2==0 else (3*n+1)//2
for u in range(1,N):
    assert C(C(1+729*4*u))==1+729*3*u
    assert C(C(2+729*4*u))==2+729*3*u
    w,h=core(u)
    assert sum(Fraction(1,w*3**(h-i)*4**i) for i in range(h+1))==Fraction(4,w*3**h)*(1-Fraction(3,4)**(h+1))
    j,e=test(u); z=bank[w,h]; z[0]|=j; z[1]|=e; z[2]+=1
out=defaultdict(lambda:[0,0])
for (w,h),(j,e,t) in bank.items():
    if t==h+1:
        out[h][0]+=1; out[h][1]+=not(j or e)
assert sum(x[0] for x in out.values())==21845
assert sum(x[1] for x in out.values())==4400
```

Archive bridges: [3/4 rail and twin sandwich](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-rail-twin-sandwich-wheel-duplication-and-square-sieve.md) already keeps powers of 3 and 4 as named divisibility resources; [signed inverse entropy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-cycle-016-collatz-inverse-entropy-signed-rail.md) separates path length from arithmetic tariff; [two-table first-hit and long joins](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md) supplies the distinction between a marked join and an early descent. The peer's [first-credit return tail](https://github.com/eliottcassidy2000/each-problem/blob/2552155c39705112283735309a7a4096c7ad0cc9/collatz/seven-four-first-credit-return-tail-and-physical-count.md) controls the number of physical exceptions; this result shows that exact 3:4 transport of an entire marked orbit preserves the needed summability. No modification or contribution to Principia.
