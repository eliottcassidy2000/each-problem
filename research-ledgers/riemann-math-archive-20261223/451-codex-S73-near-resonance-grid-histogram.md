# Transfer 451 — the near-resonant integer gap deck at every order
2026-12-26 · Riemann · frozen codex:2026-07-17:S73, index4015.

[Archive S73](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5129-L5146) and actual [LRCLiveLawExact.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCLiveLawExact.lean) prove the canonical exact-six resonance: at q=14m, p=m times a unit mod14, with no live phases otherwise. S55 names general difference closure as a further target. We rederive the closure at every order and extend it to an exact *near-optimal* discrete margin and deficit distribution. This is not a proof for general runner sets.

## General difference-closed case

A nonempty finite positive set closed under every positive difference is a dilate of a prefix: take its least member g; successive subtractions of g from any member leave either zero or a smaller positive remainder, so g divides every member. Subtract g repeatedly from the largest member to obtain all intervening multiples. Thus a difference-closed set with N-1 members is g[1,N-1]. For g=1 the circle gap argument on the N points 0,t,...,(N-1)t proves maximum minimum distance 1/N; equality requires N equal gaps, t=a/N with gcd(a,N)=1. Consequently the exact weak live count at threshold1/N is phi(N) if N|q, else zero. For g arbitrary use q'=q/gcd(g,q): t->gt maps the q numerator grid onto the q' grid with multiplicity gcd(g,q), and positive margin excludes the zero target. This finishes the difference-closed extension without any new non-prefix class.

## Discrete maximum and exact remainder rule

Fix N>=2 and write q=Nm+r, 0<=r<N, m>=1. The best integer margin on the q grid of [1,N-1] is exactly m, by the circle gap pigeonhole (floor(q/N)) and p=m (all kp for 1<=k<N lie between m and q-m). Let V(q,h) be the set of p with integer margin at least m-h, h>=0, m-h>0. Define

    M=m-h,  R=r+Nh,  q=NM+R.

Assume M>R. Then M/q>1/(N+1). Every such phase lies in a Farey gap of order N-1 whose endpoint denominators sum to exactly N. To see this, for Farey neighbors a/b<c/d with bc-ad=1, the minimum over 1<=v<=N-1 is exactly min(bt-a,c-dt). Both values are candidates. Every other reduced fraction of denominator <=N-1 is outside this gap; expressing its integer numerator-denominator vector in the unimodular endpoint basis shows its distance contribution has at least one of these two elementary positive errors. Explicitly a fraction h/k<a/b has its coefficient of (c,d) negative and of (a,b) positive, giving kt-h>=bt-a; above c/d use the other sign. The peak is 1/(b+d), and b+d>=N by Farey adjacency. A value >1/(N+1) forces sum N. The argument also applies to N=2 (Farey neighbors of order1). No phase at an endpoint has positive margin.

The ordered branches are indexed by b in U_N={1<=b<N:gcd(b,N)=1}, d=N-b. Choose the unique b,c,a,d with 0<=a<b, bc-ad=1. Write z=a+c, so z/N is the reduced mediant. Substitute q=NM+R into the safe interval constraints. They become exactly

    p = M z + e,       ceil(aR/b)<=e<=floor(cR/d).

Indeed aN=bz-1 and cN=dz+1. This is the full *named* numerator bank. All intervals are disjoint on the positive-margin set; no sorting of q residues or unbounded search required.

For h=0 (maximum integer margin) and 0<r<N, e/r cannot lie strictly between the Farey endpoints because any interior reduced denominator is >=N>r. Thus e/r equals an endpoint, and either b|r or d|r. Therefore for m>r:

    #V(q,0) = phi(N)                  if r=0
            = 2 sum_{d|r} [gcd(d,N)=1] if r>0.

Each allowed marked denominator has two reflected occurrences. When b,d both divide r, the two boundary phases in that branch are distinct and both counted. For r>0 the first integer-margin deck does *not* simply retain the phi(N) resonance points.

At M=R>0 the threshold is exactly 1/(N+1): keep the sum-N intervals, and also the mediants of Farey gaps of denominator sum N+1 with both denominators <=N-1. The additional phases are Mz for each unit z modulo N+1 except 1 and N: those two marginal fractions are already in the sum-N intervals. Thus the count grows by phi(N+1)-2. This covers N=2,3 as well, with no additional phases. If M<R the larger-denominator Farey gaps matter, and no simplification is asserted.

## Exact deficit staircase and its minimal period

For arbitrary R>=0 with M>R, define

    K_N(R) = sum_{branches} (floor(cR/d)-ceil(aR/b)+1).

It equals #V(q,h), independent of m beyond the window condition, so the exact count at margin m-h is K_N(R)-K_N(R-N) when h>=1 and both windows hold (h=0 uses just K_N(r)). Expand:

    K_N(R) = R*S_N + phi(N) - 2 sum_{b in U_N} {R * inv_b(N)/b},
    S_N = sum_{b in U_N} 1/[b(N-b)] = (2/N)sum_{b in U_N} 1/b.

Here inv_1(N)=0. The upper endpoints c/d are the positive inverses of N modulo d, because bc-ad=1; the negative lower endpoints -a/b are the positive inverses modulo b. As b runs U_N so does d: that gives the two identical sawtooth sums. The remainder function K_N(R)-R*S_N is periodic, and its **least** period is

    T_N = lcm {b:1<=b<N, gcd(b,N)=1}.

Proof of minimum: on Z/T_N each fractional-part term of denominator b has a nonzero discrete Fourier coefficient at every character of exact order b (for nontrivial k, the finite sum of residues weighted by a nontrivial b-th root is nonzero by differentiating the geometric sum; permuting by the unit inverse does not make it vanish). For a maximal b under divisibility among these denominators, no other denominator is a multiple of b and thus no other term has a frequency of that order. Its coefficient cannot cancel. Any period must be divisible by every such maximal b, hence by their lcm T_N. T_N=1 is allowed. This phase spectrum is much smaller than the canonical depth-two error period: it counts only the top-margin deficit bank.

For N14 explicitly the branch mediants are 1,5,3,11,9,13 over14, endpoint denominators pairs (1,13),(3,11),(5,9) and reflections. The exact K14(r) for r=0,...,13 is

    6,2,2,4,2,4,4,2,2,6,4,4,4,4.

The slope is 1666/6435 and the least residual period is 6435. Compare the 5,045,040 depth-two period in [Transfer 448](https://github.com/eliottcassidy2000/each-problem/commit/5ca8f80118ee9dbce67a7c4fc82502c8b7dd496c): these are different physical observers. The exact-six canonical live law is just the R=0 slice.

## Replay

1,995 complete phase-set comparisons at integer maxima for N=2..36, and 350 random near-top threshold comparisons with nonnegative deficit h, all exact residues. The equality M=R replay uses a set union to avoid double-counting the two endpoint medians. No Lean kernel check of the new claims.

```python
from fractions import Fraction as F
from math import gcd,ceil,floor,lcm,isqrt
from random import Random
def branches(N):
    P=[]
    for b in range(1,N):
        if gcd(b,N)!=1:continue
        d=N-b
        a=(-pow(d,-1,b))%b if b>1 else 0
        c=(1+a*d)//b
        assert b*c-a*d==1
        P.append((a,b,c,d,a+c))
    return P
def phase_set(N,q,h=0):
    m=q//N-h;R=q-N*m
    assert m>0 and R>=0 and m>=R
    P=set()
    for a,b,c,d,z in branches(N):
        lo=ceil(F(a*R,b));hi=floor(F(c*R,d))
        P.update(m*z+e for e in range(lo,hi+1))
    if m==R:
        P.update(m*z for z in range(1,N+1) if gcd(z,N+1)==1)
    return P
def K(N,R):
    B=branches(N)
    return sum(floor(F(c*R,d))-ceil(F(a*R,b))+1 for a,b,c,d,z in B)
def E(N,R):
    units=[b for b in range(1,N) if gcd(b,N)==1]
    return len(units)-2*sum(F(pow(N,-1,b)*R,b)%1 for b in units if b>1)
checks=0
for N in range(2,37):
    for r in range(N):
        for m in [max(1,r),r+1,r+2]:
            q=N*m+r
            act={p for p in range(1,q) if all(min(k*p%q,(-k*p)%q)>=m for k in range(1,N))}
            P=phase_set(N,q);assert P==act,(N,q,m,r,P,act)
            if r>0 and m>r:
                assert len(P)==2*sum(r%d==0 and gcd(d,N)==1 for d in range(1,r+1))
            checks+=1
rng=Random(451);other=0
for _ in range(350):
    N=rng.randrange(2,32);h=rng.randrange(0,5);r=rng.randrange(N)
    R=r+N*h;m=R+rng.randrange(1,6);q=N*m+R
    act={p for p in range(1,q) if all(min(k*p%q,(-k*p)%q)>=m for k in range(1,N))}
    P=phase_set(N,q,h)
    assert P==act
    slope=sum(F(1,b*d) for a,b,c,d,z in branches(N))
    assert len(P)==K(N,R)==R*slope+E(N,R)
    other+=1
print('phase comparisons',checks,other)
N=14;B=branches(N)
print('N14 unit branches',B)
print('K14(r)',[K(N,r) for r in range(14)])
print('slope',sum(F(1,b*d) for a,b,c,d,z in B),'period',lcm(*(b for a,b,c,d,z in B)))
```

## Archive lenses and peer connections

- [Six-bit tiling seam and 27-state Paley quotient](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/cauchy_64_tilings_27_paley_four_vertex_catalan_dictionary_20261212.md) from [abstract-structures marked matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/archive-notes.md): the full labeled cube and projected counts separate. Here a unit mediant and a remainder e are both needed for the physical numerator. Can the near-top staircase be reconstructed from only two named residues?
- [A5 order cone's thirteen integral generators](https://github.com/eliottcassidy2000/math/commit/be8789d1d566cf985fe7794d166c88f0ac790cef), from [numerology 13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md): rational rays need extra integral generators. Here the floor and ceiling endpoints similarly change integer counts beyond the continuous length, with a sharp minimum period. Can a small integer inequality bank characterize the first larger-gap layer M<R?
- [13-adic newborn hexagon carry and Fermat selector](https://github.com/eliottcassidy2000/math/commit/d482e07920e6fc5e948768d31ca122e08e67e459): a phase order constrains the actual prime address. Here the weak near-resonant numerator bank is controlled by divisibility of the remainder, not just by its norm. No Fermat-prime claim.
- [Translations signed GRH triangle-energy](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/triangle-circulation.md) distinguishes nonprincipal modes from the scalar total. Our Fourier argument retains just the maximal-divisibility frequencies to prove a minimum period, rather than reconstructing every count.
- Peer [exact maximizing phases of Goddyn-Wong ladder](https://github.com/eliottcassidy2000/each-problem/commit/e1a3e8a94243baef0f64ec50ce80932d536ba9e6) distinguishes tight full-unit decks from the two non-tight reflected phases. Here the full near-optimal prefix deck is given even when the ruler is not exactly resonant. These are finite rational phase laws, not universal tight-family rigidity.

Next: the near-window count is a sum of two inverse-sawtooth reads with provably minimal period. Can deleting one unit from [1,N-1] be treated by adding exactly one Farey seam, allowing the same kind of sharp grid-deficit law? 
