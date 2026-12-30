# Logarithmic ratio-crossing compiler and exact polynomial-time minimum-owner bank

**Proved elementary physical compiler, sparse-bank equivalence, deterministic carry and exact recognizer.** The probability estimate below is only a combinatorial word-counting upper bound; it assumes no randomness of a Collatz orbit. Convergence on the residual bank remains open.

This is a different choice of physical cut from the [bounded record-height compiler](https://github.com/eliottcassidy2000/each-problem/commit/1b2d83274c2eb13d6ea0300137ca30caa125dcfa), [minimum-root restart](https://github.com/eliottcassidy2000/each-problem/commit/ffc0c429928d6df3ebb16ca7555efe0f49b3c3ea), and [constant-barrier record bank](https://github.com/eliottcassidy2000/each-problem/commit/157c50a06e41e90fda13d696205744a6d4108e96). Instead of waiting for a height record we stop when the **actual ternary power** catches the current value. The suffix is now the whole minimum-root phase, though its terminal need not be the running maximum. The compiler completes in logarithmic time; physically realized landing membership and minimum-source selection require only polynomially many binary-digit operations.

## 1. Literal ratio crossing

Let T be shortcut Collatz, and start at x>1000. At time t, write v_t=T^t(x), k_t for the number of odd steps taken, and r_t=3^k_t/v_t. Stop at the first event:

* v_t<x (strict downward return; give it priority if both guards hold);
* r_t>=1 (give the actual terminal y=v_t, odd count n=k_t and time N=t).

There is no waiting for a divergent orbit to hit a prechosen height. In one step the ratio multiplies exactly by 2 on an even letter or 2/(1+1/(3v_t)) on an odd letter. It is strictly increasing until the drop; its initial value is 1/x.

Write k=ceil(log_2 x), so k+1<=x/64 for x>=1001. This elementary inequality holds on x=1001..1024; on each later dyadic shell, double the lower endpoint and increase k by one. Through t<=k+1 without a drop all visited v_i>=x. For j odd sites,

    P=product(1+1/(3v_i)) <= (1+1/(3x))^j
       <= 1/(1-j/(3x)) <= 192/191.

The middle inequality follows by bounding binomial coefficients by j^h and extending geometrically. Hence r_(k+1)>=2^(k+1)/(x*(192/191))>1 if no earlier drop. In particular N<=ceil(log_2 x)+1 for EVERY input phase.

On the crossing arm without descent, the preceding ratio was <1 and the last multiplier <=2, so

    y <= 3^n < 2y, y>=x, n=ceil(log_3 y);
    2^N y=3^n x+C, C>=0;
    191*2^N <= 192*3^n.                         (A)

The last assertion follows from y>=x and the product bound. It holds for **every forward prefix** with its own k_t,t, by the same no-drop guard. This is a constant forward barrier, not a backward record barrier.

The terminal height y<=3^N<=9 x^log_2(3). Total steps are O(log x). All x<=1000 were checked in the previous bank proof (max 113 shortcut steps to 1). No cycle splitting is needed; if there is a bad orbit, select its least visited value or use induction on x. Any repeat also obeys the product bound for the scanned phase. The main target becomes the exact set of crossing-arm sources.

## 2. Deterministic physical carry; a P recognizer

At a crossing with fixed y,n,N set q=2^N y/3^n. The multiplicative identity gives C/3^n=x(P-1). From the same geometric bound,

    0 <= q-x <= n/(3*(1-n/(3x))) <= 64n/191 < n/2.

Thus **all actual sources** at that clock lie in the interval [q-n/2,q], without a probability or carry-moment assumption. For a given positive integer y>1000, the complete inverse decoder is:

1. determine n=ceil(log_3 y) by integer powers;
2. enumerate n<=N<=2n with 191*2^N<=192*3^n;
3. enumerate the integers x>1000 in [q-n/2,q];
4. run the literal phase from each x and retain it iff it returns the crossing (y,n,N).

This lists exactly every crossing-arm source for y. It takes O(n^2) candidate starts and O(n) shortcut operations per start, all on O(n)-bit integers; rational interval endpoints use integer comparisons. In particular the actual physical output bank D(y) ("this list is nonempty") is decidable in deterministic polynomial time in the binary length of y, with no enumeration of all parity words. Every fixed clock contains at most floor(n/2)+1 sources (the numerical census below happens to be much smaller). Across all clocks the bound is O(n^2). This is an exact worst-case carry interval for minimum-root ratio crossings, not the normalized reverse-first-crossing packet ensemble, and it does not apply to arbitrary first paid returns.

Define A as the no-drop crossing sources x>1000, and A_min as the subset for which x is the *least* source returned by the complete decoder at its own terminal y. Both source predicates are in P: run the phase, then decode the endpoint, whose bit length is O(log x). A_min has one source per distinct physical landing. For any x>1000 outside A_min, in polynomial time we either produce a smaller actual iterate or exhibit a smaller start x' whose actual orbit meets x at y. This is an explicit two-history certificate, not a modular meeting. Thus

    Collatz <=> every x in A_min reaches 1
            <=> every actual landing y in D reaches 1.

Proof of the first reverse implication is ordinary strong induction: if x outside A_min the smaller x' is already good, and the meeting gives x good. If inside, use the assumed convergence. The second equivalence follows because every physical landing and its owner share the same tail. Canonical selection preserves the truth of convergence, not the harmonic mass of every discarded source or semantic birth. It must not be confused with a selector required to pay the whole original population.

Repeated downward/meeting restarts also yield a primitive-recursive bounded compiler that returns a smaller sequence of integer representatives until reaching <=1000 or A_min, in at most x strict restarts. This still is not a Boolean decision procedure, since A_min convergence is unknown.

## 3. Sharp entropy upper exponent with the forward guard

Let theta=log_2 3, p=1/theta, q0=1-p, and sigma=H_2(p)=0.949955527... . The first-crossing word on an input shell [2^k,2^(k+1)) has k<=N<=k+2: the lower bound follows from r_N<=2^N/x. By the standard parity-vector cylinder bijection (changing the initial value by 2^j changes its j-th iterate by an odd multiple of 1), each N-letter word specifies at most one start in that shell.

Every forward prefix obeys S_t=t-theta*k_t<=b=log_2(192/191), by (A). Count the words using an artificial iid Bernoulli tilt with odd chance p, under which S is centered. This is just a way of counting every possible labeled word, not a distributional assumption on actual starts.

For fixed N and n with endpoint delta=N-theta*n<=b, the probability of the prefix guard AND this exact endpoint under the tilt is
    O((1+b-delta) N^(-3/2)).

Here is the elementary three-block proof, analogous to the peer's constant-backward-barrier count but applied in **forward** order. In the first third the centered bounded-increment walk must stay below b. In the last third read increments backwards with reversed sign: the barrier is b-delta. For a centered bounded step walk, survival below a>=0 for t steps is O(min(1,(a+1)/sqrt(t))). Stop the shifted walk at exit from [0,sqrt(t)]: the first and squared martingales bound the upper-exit probability by O((a+1)/sqrt(t)) and expected exit time by O((a+1)sqrt(t)); Markov bounds survival without exiting, including a bounded overshoot. Exits have finite expectation because the stopped squared martingale first gives O(t) by bounded terminal values. The independent middle third must supply exactly one binomial count, with maximum point probability O(N^(-1/2)) by Stirling. Conditioning on the two outer blocks gives the product bound.

Each word with n odds has tilted probability p^n q0^(N-n). For fixed N, the reciprocal is 2^(sigma*N)(q0/p)^(n-pN). The geometric tail summing n>=pN-b/theta cancels the factor 1+b-delta, so the number of surviving words at length N is O(2^(sigma*N) N^(-3/2)). Summing the three lengths yields

    # (A intersect [1,X]) = O(X^sigma / (log X)^(3/2)),
    # (A_min intersect [1,X]) <= # (A intersect [1,X]).

For output shells n fixed use the reciprocal tilted probability 3^(sigma*n) q0^(-delta), and sum N<=theta*n+b. Again the geometric weight cancels the linear factor, giving the identical O(X^sigma/(log X)^(3/2)) upper bound for D. Each word yields one residue mod 3^n; by first crossing the actual y is in (3^(n-1),3^n], so at most one such integer belongs to each residue. The exponential shell sizes make smaller shells sum to the same bound.

In particular both actual source and output banks (and A_min) have finite harmonic mass. The convenient exponent .95 is strictly larger: 3^200<2^317 and 1000^317<631^200*369^117*3^190 give an elementary rational generating-function upper at z=369/1000. There is no matching lower bound on these physically selected banks. This source-shell count avoids multiplying terminal exponent sigma by a blanket output-height exponent, but still does not bound every source that descends to a member of A_min.

## 4. Exact physical controls

Replay from 1001 through 100000: 95,446 strict drops; 3,554 crossings; 2,896 distinct crossing outputs; maximum N=17. The complete decoder on all 2,896 outputs used 119,402 integer candidate checks, recovered every observed source exactly, had maximum fixed-clock multiplicity 1 and maximum all-clock multiplicity 4 (including sources above 100000). Thus 658 of the 3554 crossing sources in this finite range were replaced by strictly smaller actual sources, not just discarded. Direct simulation of all odd starts 1001..4,000,000 found 95,068 crossings and no same-(y,N) collision, but universality of that observation is OPEN.

Reference replay (unbounded integer arithmetic):
```python
def phase(x):
    assert x>1000
    y=x; n=N=0; P=1
    while True:
        if y%2:
            y=(3*y+1)//2; n+=1; P*=3
        else: y//=2
        N+=1
        if y<x: return ('drop',y,n,N)
        if P>=y:
            assert P<2*y and 191*2**N<=192*P
            return ('cross',y,n,N)

def decode(y):
    n=0; P=1
    while P<y: P*=3; n+=1
    ans=[]
    for N in range(n,2*n+1):
        A=2**N*y
        if 191*2**N>192*P: continue
        lo=max(1001, (2*A-n*P+2*P-1)//(2*P))
        hi=A//P
        for x in range(lo,hi+1):
            if phase(x)==('cross',y,n,N): ans.append(x)
    return sorted(set(ans))

assert 3**200<2**317
assert 1000**317<631**200*369**117*3**190
from collections import defaultdict
M=defaultdict(list)
for x in range(1001,100001):
    mode,y,n,N=phase(x)
    assert N <= (x-1).bit_length()+1
    if mode=='cross': M[y].append(x)
assert sum(map(len,M.values()))==3554 and len(M)==2896
for y,L in M.items():
    assert [x for x in decode(y) if x<=100000]==L
```

## 5. Archive and peer links

* [THM-2167: rank-two adaptive finite carry](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2167-rank-two-adaptive-small-base-carry.md): a bounded carry-owner state is not automatic descent. Here the carry interval is logarithmic and the original physical owner is decoded explicitly.
* [THM-2166: low-carry crossing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2166-hybrid-core-smoothing-low-carry-crossing.md): the retained core needs a named arithmetic anchor, not just a Fourier count. Our anchor is the actual terminal integer y with both clocks.
* [Last-consumer multiplication certificate routing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/multiplication_certificate_routing_20261011.out): reusing live slots preserves output only with the recipe intact. Canonical source selection preserves convergence only because both real recipes meet at the literal terminal.

The [conditional central-clock carry theorem](https://github.com/eliottcassidy2000/each-problem/commit/48302f58c4e35d9d1f9cdf0e643c550fc3bf7be5) is a complementary distributional result; our short minimum-root phase supplies an unconditional worst-case carry instead. The [two-ended record cube-root law](https://github.com/eliottcassidy2000/each-problem/commit/2784b08902c593b1d8b3b80f1b41b1d84148ba9e) imposes both a strict minimum and maximum, whereas our ratio terminal need not be the maximum. The open problem is to force enough additional arithmetic joins to eliminate A_min, not just to prove a small statistical fraction of it remains.
