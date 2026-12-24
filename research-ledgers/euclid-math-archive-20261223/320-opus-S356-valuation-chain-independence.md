# Rotation 320 — exact pair independence forces full joint independence

Source [Opus S356 THM-1020](https://github.com/eliottcassidy2000/math/commit/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b) explains exact pair independence via folded reflection and the (77,143,169) triple. Its last corollary's claim that the *sum* of signed deviations vanishes precisely on the pairwise locus does not follow: a sum might cancel. Here we keep the individual pair marks and upgrade exact pair independence to full joint independence, including arbitrary phases.

Fix rational tooth width ρ=p/q in lowest terms, 0<p<q. Let D_i={t:||a_i t+φ_i||<ρ/2} for distinct positive integers a_i. For each prime ℓ|q write e_ℓ=v_ℓ(q) and v(a)=(v_ℓ(a)) over these primes. Define the strict relation a≺b iff v_ℓ(b)−v_ℓ(a)>=e_ℓ for every ℓ|q. This is a transitive partial order.

## Exact equivalence

The following are equivalent:
1. With phases zero, every pair has overlap exactly ρ².
2. The speed valuation vectors form a chain under ≺.
3. For **every** choice of phases, the entire collection of indicator variables 1[D_i] on uniform t mod1 is mutually independent Bernoulli(ρ).

(1) implies (2): by the [full phase formula](https://github.com/eliottcassidy2000/each-problem/commit/14c87eb59bfadb18514d1096287df3c3572dc402), the difference from ρ² at relative phase zero is the residual arc intersection minus the product, scaled by 1/(AB). The residual relative center is 0 or 1/2 according to the floor parity; it gives maximal or minimal intersection. If both widths lie strictly between 0 and 1, their product lies strictly between those extrema. So equality holds iff q divides A or q divides B, where A,B are the coprime pair after gcd normalization. This is precisely a≺b or b≺a. All pairs comparable gives the chain.

(2) implies (3): order the chain increasingly. Divide all speeds by their common gcd, which preserves uniform Haar phase under the covering map. The first speed is coprime to q, while all others are multiples of q (the minimum valuations across the chain occur at the first speed). Conditional on the phase modulo 1/q, the q translations t+j/q leave every other speed's event unchanged and make the first speed's phases run through the equally spaced q-grid. Exactly p of these q positions lie in the interval of width p/q, outside a null set of boundaries. Hence the first event has probability ρ independent of the entire remaining indicator bank, for any phases. Remove it; the remaining chain has the same property after renormalization by its own gcd. Induction gives exact product probabilities for every binary pattern.

(3) implies (1) immediately. This is not the assertion that pairwise independence at an arbitrary *particular shifted phase vector* implies joint independence; the equivalence requires zero-phase independence or phase-uniform independence.

## Exact examples and finite cutoff

At λ=1/13 (ρ=2/13), the archived 77,143,169 have respective 13-valuations 0,1,2. They are **mutually** independent for every phase, not merely all-pair independent. Triple danger overlap is (2/13)^3=8/2197; their common safe mass is (11/13)^3.

At λ=1/14 (ρ=1/7), every subset with distinct 7-adic valuations is an independent bank, for any phases. In particular a thirteen-speed list containing twelve distinct 7-adic valuations has strict safe mass at least
    (6/7)^12−1/7
    = (6^12−7^11)/7^12 = 199455593/13841287201 > 0.
Remove the 13th danger set by a union bound, regardless of its speed or phase. This proves a genuine restricted thirteen-speed theorem, with a quantitative uniform margin in each unit window. The all-13 independent case has safe mass (6/7)^13. No claim of coverage of dense arbitrary speed sets.

The valuation-chain condition is checkable without phase samples: for prime-power q=ℓ^e it is exactly gap>=e between consecutive sorted valuations; the maximum independent subbank can be selected greedily (choose smallest available then next >=e away). For composite q it is a longest-chain problem on a finite partial order. A chain decomposition gives a sufficient union bound on several banks: sum of their bad-union masses 1−(1−ρ)^length; no cross-chain independence asserted.

## Exact controls

136 three-speed banks with arbitrary rational phases, q=2,3,4,5,6,7, every coprime p, eight choices of units per p/q: all eight joint mask masses verified exactly across 31,160 event intervals. Executed integer-fraction JS. Equivalent Python:
~~~python
from math import gcd
from fractions import Fraction as F
n=cells=0
for q in (2,3,4,5,6,7):
    for p in range(1,q):
        if gcd(p,q)!=1:continue
        rho=F(p,q);lam=rho/2
        for z in range(8):
            U=[a for a in range(1,6) if gcd(a,q)==1]
            A=[U[z%len(U)],q*U[(z+1)%len(U)],q*q*U[(2*z+1)%len(U)]]
            phase=[F(z,11),F(z+1,13),F(2*z,17)]
            P=[F(0),F(1)]
            for a,v in zip(A,phase):
                for j in range(a):
                    for sg in (-1,1):P.append(((j-v+sg*lam)/a)%1)
            P.sort();h=[F(0)]*8
            for x,y in zip(P,P[1:]):
                t=(x+y)/2;mask=0
                for i,(a,v) in enumerate(zip(A,phase)):
                    r=(a*t+v)%1
                    if min(r,1-r)<lam:mask|=1<<i
                h[mask]+=y-x;cells+=1
            for k in range(8):
                s=k.bit_count()
                assert h[k]==rho**s*(1-rho)**(3-s)
            n+=1
assert (n,cells)==(136,31160)
~~~

Archive lenses:
- [Prime-local valuation gate](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0): common divisors must be removed before assessing the active prime.
- [Seven-clock partition](https://github.com/eliottcassidy2000/math/commit/36bb7d5078bf2ec211aba02d88656018f6cfa9f8) keeps the actual finite phase partition.
- [Primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md) warns that pair marginals in general do not fix the union.
- [Peer conditional independence](https://github.com/eliottcassidy2000/each-problem/commit/beac3922578a736c617df8701ef76b9c7b063594) uses CRT on a retained base cell; here the valuation order permits successive exact phase averaging and removes the conditioning altogether.

The dense comparable core is not solved. The theorem identifies a large restricted thirteen-speed family and sharpens the old 169 locus. It does not assert all zero signed sums have pairwise-zero corrections.
