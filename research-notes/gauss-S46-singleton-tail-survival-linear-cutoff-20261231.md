# S46: singleton survival for a bounded-core multiple tail

Unconditional slices of the S596 family, not the full LRC. Let n≥120, B=n+11, D=n(n−1)+1, θ=n/D, and P=[1,B] without n. A core S⊂P has size n−2. Append nw, w≥1. We call j∈[1,n−1] omitted if j∉S.

**Theorem.** (i) If an omitted j>B/2 exists, then M(S∪{nw})>θ for every w, except possibly j=n−1, w=n−1, where the same witness gives ≥θ. (ii) Every omitted j≤B/2 gives a strict witness for all w≥n−j. (iii) If gcd(j,n)=1 and either j≥12 or n+j∉S, then an omitted j gives a strict witness for 2≤w≤n−j. For prime n, consequently any omitted j≥12 suffices at every w≥2 (weak at the stated exceptional mark); for arbitrary n the only remaining regime of this argument is small w, no high hole, and no usable unit hole.

This is the physical width / tail alignment extension of the peer's singleton base-mask argument (Slack 1798676684.813719), and the bounded-core problem in [S596](https://github.com/eliottcassidy2000/proven-conjectures/commit/eaf86f0019366a2b73cfb66ec330f4b4b3e57cc0). No primality of the core or tail is assumed in (i) or (ii); indeed primitivity is unnecessary for these certificates.

## 1. High holes, including composite n

Write r=n−j, d=gcd(n,j), j>B/2. If j does not divide nw, t=1/j already clears θ: only j is a multiple of j in P, and every nonzero residue including the tail has clearance ≥1/j>θ.

Otherwise w≥j/d. Choose b a unit mod j, a its inverse, and move left from a/j by δ=θ/(nw). Tail clearance is θ; a slightly larger δ makes it strict whenever the core is strictly safe. Since j>B/2, r<(n−11)/2 and d≤r, we have B δ≤B θ d/(nj)<1/j (use θ<1/(n−1), B r<n(n−1)). All residues of initial distance ≥2/j remain strictly safe. Residue −1 improves under the negative shift (distance stays below 2/j<1/2). Residue +1 decays by at most Hδ, where H is the largest physical member of P with residue b mod j. Thus it suffices that

    D−nj > H d.                                             (1)

Normally b=1, H=j+1 except when j=n−1, then H=1 because n is absent. For r≥2, if d≤r−1, (1) follows from D−nj=n(r−1)+1>(j+1)(r−1). If d=r and r(r−1)≥n, it follows from n(r−1)+1−r(j+1)=r(r−1)−n+1>0.

Only d=r and r(r−1)<n remain. Choose a central unit b∈[j/2−2,j/2]: for odd j take (j−1)/2; for j=2k with even k take k−1, with odd k take k−2. These are units by Euclid. Now b>r+11=B−j, since n−3r>26 for n≥120 and r(r−1)<n (e.g. r<sqrt(n)+1, n−3sqrt(n)−3>26). Hence H=b≤j/2; Hd≤rj/2<n(r−1)+1 for r≥2. That proves (1). For r=1, H=d=1 and D−nj=1 exactly; the core receives ≥θ at w=j, strictly >θ for w>j. If 1 is absent, even the equality case can be made strict by a small extra shift. This is a literal residue owner correction, not an assumption of prime order.

## 2. Lower and middle holes: a large-tail cutoff linear in n

For j≤B/2 build an open interval on which precisely j is unsafe among P. Start at a/j, a unit, and move right by δ. Define

    lo=θ/(2j), hi=min(θ/j,(1/j−θ)/H).

In each case below hi−lo>2θ/[n(n−j)]. Every δ in (lo,hi) makes j unsafe and all other members of P strictly safe.

A. j≤(B+1)/3: take a=1, H=B. Nonmultiples obey the distance Lipschitz bound ≥1/j−Bδ>θ; multiples other than j have θ<uδ<1−θ because u≥2j and uδ≤Bδ<1/j−θ. For j=1 only the multiple condition is needed.

B. j>(B+1)/3 and j≤(n−13)/2: take a=1, H=2j−1. The largest physical residue −1 is at most 2j−1 because 3j−1>B. All other nonmultiples except +1 have distance ≥2/j initially and stay safe since Bθ<2−jθ (indeed θ(B+j)<2). The +1 residue improves: at these j, the displacement is <3θ and 1/j+3θ<1/2. Multiples have θ<uδ<3θ<1−θ.

C. (n−13)/2<j≤B/2: take b central unit as in section 1, a=b^{-1} modulo j. The largest negative-residue owner is at most H=2j−b≤3j/2+2: 3j−b≥5j/2>B since n≥120 implies B<5j/2−2 in this range. The same bounds for all other residues and multiples as in B apply.

Width estimates (using θ<1/(n−1), r=n−j≥(n−11)/2):
* cap θ/j gives excess θ/(2j)>2θ/(nr) because nr>4j.
* A: other excess is [1−θ(j+B/2)]/(jB) > (n−63)/[6(n−1)jB]. This exceeds 2/[n(n−1)r] since (n−63)nr>12jB; use n−63≥n/3, r≥n/2, j≤n/2, B≤1.1n.
* B: other excess is [2−θ(4j−1)]/[2j(2j−1)] >25/[n²(n−1)]>2/[n(n−1)r].
* C: using H≤3j/2+2 the excess is at least [2−θ(7j/2+2)]/[j(3j+4)] > (n−93)/[(n−1)B(3B+8)] > 2/[n(n−1)r]. Last inequality follows from (n−93)n(n−11)>4B(3B+8): n−93≥n/5, n−11≥0.9n, B≤1.1n, 3B+8≤3.37n, n≥120.

The tail's closed unsafe components have width exactly 2θ/(nw), no larger than the bound above when w≥r. A longer open core-safe interval cannot fit inside a single closed unsafe component, so it contains a strictly tail-safe point. This strengthens the earlier coarse quadratic cutoff 2B² to the *per-omission* linear cutoff n−j.

## 3. Small multiple tail and a unit-hole

Assume j is a unit mod n and the two physical representatives of +1 (j and possibly j+n) are absent from S. Choose a=j^{-1} mod n; move left from a/n by δ=θ/(nw). Tail clearance θ. The residue −1 owns speeds ≥n−j, and hence improves to at least 1/n+(n−j)δ>θ if w≤n−j, because θ−1/n=(n−1)/(nD). Residues of distance at least 2/n stay safe since 2/n−Bθ/(nw)>θ for w≥2, by 4D>2n²+nB (equivalently n²−15n+4>0). All changes are too small to wrap the −1 residue past half (1/n+Bθ/(2n)<1/2). The +1 class is absent by hypothesis, and n is not a core member. Perturb δ slightly upward for strict tail safety.

## S46 source and dilation correction

[S46](https://github.com/eliottcassidy2000/math/blob/0184c1b687c31f15b1e1a687b1f79826aab9319f/agents/broadcast/MSG-1681-from-mac-mini-2026-07-04-mac-mini-2026-07-04-s46-corre.md) corrects S45's attempted general compressed floor by dilating an AP core. Its 1/13 example is indeed exact by the general coset lemma: for core gV and appended a, put q=g/gcd(g,a). On every fixed scaled phase x, the g branches give the q equally spaced phases of the new runner, so a branch clears at least (q−1)/(2q). If q≥2 and M(V)≤1/4, the tail is entirely neutral at the original optimum. This uses no coprimality between q and 13. The old global compressed conjecture is not proved; the previous S45 result was only for the explicitly fixed non-dilated shadow. In the new bounded-core theorem, the same distinction is precisely whether the marked denominator divides nw; noninteger phase is a free rider, integer phase needs a physical clearance shift.

Further archive lenses: [sleeve saturation](https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858) distinguishes a point survivor from positive mass; here we need a positive interval larger than one sleeve component. [Difference-set coverage](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) motivates checking physical owners of residue classes, rather than claiming a topological consequence. [Coarse flip graph capacity](https://github.com/eliottcassidy2000/math/commit/7c09a0c14139985b3d498ed3739a483b483e32c6) is the complementary warning that a quotient must keep capacity: the two owners of residue +1 preclude the small-tail proof unless both are absent.

## Exact inequality replay

For n=120..1800 the following integer checks were executed in hosted JavaScript (the same arithmetic in Python is included). Counts: 796374 high-hole cases, 1681 boundary equalities all j=n−1; 815705 lower/middle width checks; 967037 unit-hole checks. The proof is analytic, not bounded by the replay.

```python
from math import gcd
def center(j):
    b=j//2
    if j%2==0:b-=1 if b%2==0 else 2
    assert gcd(b,j)==1
    return b
for n in range(120,1801):
    B=n+11;D=n*(n-1)+1
    for j in range(1,n):
        r=n-j;d=gcd(n,j)
        if 2*j>B:
            b=1
            if r>=2 and d==r and r*(r-1)<n:
                b=center(j);assert b+j>B
            H=b+j if b+j<=B and b+j!=n else b
            assert D-n*j-H*d>=0
            if D-n*j-H*d==0: assert j==n-1
            assert B*d<D
        else:
            if 3*j<=B+1:H=B
            elif 2*j<=n-13:H=2*j-1
            else:
                b=center(j); assert 3*j-b>B
                H=2*j-b
            assert n*r>4*j
            assert (2*D-2*n*j-n*H)*r>4*j*H
            if 3*j>B+1:assert (B+j)*n<2*D
        if j>=12 and d==1 and r>=2:
            assert 4*D>2*n*n+B*n
```

Next: small tails with no unit hole, and small holes whose second +1 owner is present. Also w=1 remains outside the small-tail lemma. No assertion of the complete all-order restricted extremum.
