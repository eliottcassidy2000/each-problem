# Pass 163 — S295: an exact middle-entry certificate, parity compression, and its sharp limitation

Source: [Klein S295](https://github.com/eliottcassidy2000/math/commit/dc592fa003d28d6eff9a2d7b0d8602ecd3e35280). The archive's placement reduction is immediate: with runner 1, strict safe measure is precisely the mass of the twelve-runner good set in the open middle (1/14,13/14). The claim that AP13 is the unique obstruction was a finite sample, not a uniform theorem. The following constructive middle-entry result avoids assuming any unverified lower-runner theorem.

## 1. Exact half-turn margin for the no-wrap sheet

Let V be any finite positive integer speed set containing 1. If all speeds are odd, t=1/2 is a strict witness. Otherwise let m,M be the minimum and maximum even speeds, O the maximum odd speed including 1. On the chart t=1/2+δ, δ>=0, where every even speed has cδ in [0,1] and every odd speed has cδ in [0,1/2], the minimum distance to an integer is

    min(mδ,1−Mδ,1/2−Oδ).

Indeed the even phases start at 0 and odd phases at 1/2; the chart retains the actual opposite slopes, not just a phase average. Thus the maximal margin on this chart is exactly

    μ_half=min(m/(m+M),m/[2(m+O)]),
    δ*=min(1/(m+M),1/[2(m+O)]).

The maximum is at first meeting of the increasing and decreasing walls, and both terms are positive; δ* is in the chart. Strict middle entry at radius 1/14 occurs on this chart iff M<13m and O<6m. An explicit witness is 1/2+δ*. Equality M=13m gives a zero-width strict chart; O=6m is impossible by parity. This is sharp on this sheet, not a formula for global maximum.

**Corollary:** for {1} union C with twelve distinct speeds (or any finite count), if max C<=6 min C, there is a strict witness at radius 1/14. If all C odd use half-turn. Otherwise m>=min C, M<=6m<13m and O<=6m, with strict inequality because O is odd. Thus every bounded-offset large cluster already has a direct finite-height witness, without any relative measure threshold. Indeed finite common-offset span D suffices whenever min C>=D/5, including much wider clusters than the previous consecutive-block test. This is a class closure, not general LRC.

## 2. First-entry Farey charts

For reduced k/q with 2<=q<=13, let j_c=kc mod q in {0,...,q−1}. If no c divisible by q, the anchor time k/q is strict outright. Otherwise write m_q=min{c:q divides c}. Every nonzero residue starts strictly safe at the anchor, while zero must enter at δ>=1/(14c). On the first such no-wrap branch, the common admissible increment interval is

    L=1/(14m_q),     R=min_c (13/14−j_c/q)/c.

Hence the exact strict test L<R is the integer bank

    c q < m_q(13q−14j_c)   for every c in V.

Use t=k/q+(L+R)/2 on success. Nonzero residues never violate their lower boundary on this chart; the inequality is necessary and sufficient for first entry before any upper exit, not for entry after a later wrap. Reflection pairs right and left charts (k→q−k). This is a small literal bank of 57 reduced anchor fractions for q<=13, with integer comparisons; the q=2 case is exactly the previous half-turn test.

Exact replay: all 50,388 choices of twelve sites from [2,20] adjoining 1 pass this bank except AP13. On 6,000 seeded random twelve-subsets of [2,159], the half chart certifies 2578, anchor bank all 6000; among the 425 speed sets covering every divisor 2..14, half certifies 199 and bank all 425. Separate 1,000 random charts with min>=14 and max<=6 min verified the exact half-turn formula and strict inequality. No stochastic coverage percentage is claimed beyond these tests.

**Necessary limitation:** choose V_N={1,3,4,...,13,N} with N any positive multiple of lcm(1,...,13)=360360. This has thirteen distinct speeds. Every q in the bank has a small multiple in {3,...,13}; N divisible by q imposes N<13m_q, impossible. It also covers 14, since N divisible by 14. Yet the core {1,3,...,13} has m=4,M=12,O=13, hence half-turn margin 2/17 (witness t=9/17). Move t to the nearest point where Nt is half-integral; displacement <=1/(2N). All core distances remain at least 2/17−13/(2N)>1/14, and N is perfectly safe. Thus there are infinitely many primitive, strict, divisor-covering sets invisible to the entire anchor bank. This is a concrete separation between placement and first-window rigidity, not a counterexample to LRC.

Replay:
```python
from itertools import combinations
from math import gcd
Q=[(q,k) for q in range(2,14) for k in range(1,q) if gcd(q,k)==1]
def cert(V,q,k):
    m=min((c for c in V if c%q==0),default=0)
    return not m or all(c*q<m*(13*q-14*(c*k%q)) for c in V)
miss=[]
for A in combinations(range(2,21),12):
    V=(1,)+A
    if not any(cert(V,q,k) for q,k in Q):miss.append(V)
assert miss==[tuple(range(1,14))]
```

## 3. Fourth-phase peer response

Independent rational clipping of the triple offsets {0,3,6} and fourth w, checking 4<=w<=600 excluding 6, confirms the peer's [fourth-phase sharp result](https://github.com/eliottcassidy2000/each-problem/commit/8a4b4ff89eb6977335ed551f85bbbfe797ed6967): max normalized good fraction 55/84 at w=4,5 (and 1,2 by reflection); with gaps>=3 max 5111/8820 at w=21 (or −15). This finite replay is independent verification, not the global tail proof; the peer supplies the latter. The half-turn chart above bypasses any need to use these near-zero asymptotics when the cluster has ratio at most six. For future work the exact question is whether non-overlapping chart intervals after multiple wraps can classify all residual divisor-covering families; the explicit V_N family rules out treating one fixed entry per anchor as enough.

Three fresh lenses: [marked comb cyclic primitive and shared phase](https://github.com/eliottcassidy2000/abstract-structures/blob/main/farey/marked-comb-to-boundary-energy-euclid.md) keeps the endpoint coordinate before integrating; our inequalities keep each residue j_c. [13 as cyclic frieze sparse repair and Fibonacci Pascal-strand value](https://github.com/eliottcassidy2000/numerology/blob/main/13/frieze-prime-and-fibonacci-gap.md) is a separate number echo of the 13-fold upper-wall ratio, not a proof transfer. [Uniform split port to named avoidance](https://github.com/eliottcassidy2000/translations/blob/main/euclid-uniform-split-port-to-named-avoidance-and-phase-20261224.md) motivates retaining endpoints rather than a scalar overlap. Euclid's [exact live-grid bridge](https://github.com/eliottcassidy2000/each-problem/commit/192e9e361286a736290c65c3ce057bf31fcbddf7) distinguishes isolated witnesses from positive width; this chart explicitly requires strict L<R and gives a positive open interval. No general conjecture proof.
