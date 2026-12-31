# Transfer 1018 — exception-free physical prefix renewal and an explicit bounded-rate density bound

Source stable ID opus:2026-10-05:S10, [close-out letter at 267b0a6733e6667c87683d678969346e3429093f](https://github.com/eliottcassidy2000/math/blob/267b0a6733e6667c87683d678969346e3429093f/agents/broadcast/MSG-3164-from-opus-2026-10-05-opus-2026-10-05-s10-minimum-m.md). Personally read companion [minimum-map renewal note, sections 0–5 and structural connections](https://github.com/eliottcassidy2000/math/blob/267b0a6733e6667c87683d678969346e3429093f/05-knowledge/results/collatz_minimum_map_renewal_20261005.md) and [first-descent counts, law tables, physical census and Hankel code](https://github.com/eliottcassidy2000/math/blob/267b0a6733e6667c87683d678969346e3429093f/04-computation/experiments/collatz_minimum_map_renewal_20261005.py). The source calls RN and CD proved and predicts an excess-budget Cramér exponent. Its least-representative count in RN does not by itself handle repeated blocks at smaller states, and the weak law in CD is not itself an exponential rate estimate. Here an elementary affine bound removes exceptions on a quantified long prefix; a separate compound-renewal argument gives a certified exponential bound for the actual bounded-rate family. No assumption that the entire minimum map is a rooted tree, which would already require global descent.

## 1. Exact geometric tail at the first coefficient descent

Let alpha=log_2 3. On an odd state x use the odd Syracuse map (3x+1)/2^a with a=v2(3x+1)>=1. In the Haar odd 2-adic model successive a_i are i.i.d. Pr(a_i=a)=2^-a. Indeed the condition a_i=a fixes one odd source class modulo 2^(a+1), and on this class the odd target runs bijectively through odd 2-adic integers by the affine formula, with normalized Haar measure. Thus a finite word of total valuation S occupies one odd residue mod 2^(S+1), and has mass 2^-S. The positive real first coefficient descent is at

    tau=min{l>=1: S_l>alpha*l}, t_l=floor(alpha*l)+1.

It is finite almost surely by the positive drift E[a_i-alpha]=2-alpha. Let c_l=Pr(tau=l) and N_l be the number of valuation prefixes of length l-1 that have not crossed. Then necessarily t_l>S_(l-1), and summing the terminal geometric letter gives

    c_l=N_l*2^(1-t_l),
    A=S_tau=t_tau+G,    Pr(G=g)=2^(-g-1), g>=0,

where G is independent of tau. Explicitly each length l-1 admissible prefix contributes 2^-A to each A>=t_l. The independence is exact, not a fitted law. The block excess is A-alpha*tau, and the archive's rate restriction ceil(tau/(A-alpha*tau))<=q means

    A >= ceil((alpha+1/q)tau).

Successive coefficient blocks are independent by stopping on the i.i.d. sequence; no assertion about an unbounded chain of actual integer minima follows.

## 2. Exception-free long physical prefix

**Lemma.** Let n be any odd integer in [2^(K-1),2^K), K>=6. Put T=K-ceil(log_2 K)-2. Every completed coefficient-descent block within cumulative valuation T is exactly the next actual first-descent block of the positive integer Syracuse orbit. All these completed blocks end above 1. The law of this stopped prefix, under uniform odd n in this shell, is exactly the stopped Haar valuation-word law.

Proof: for a block of l odd steps write A_j for the block's cumulative valuations, A=A_l. At coefficient-first crossing, every proper A_j satisfies 2^A_j<3^j, while 2^A>3^l. The literal affine iterate is

    T_word(x)=(3^l x+B)/2^A,
    B=sum_(j=0)^(l-1) 3^(l-1-j) 2^A_j <= l*3^(l-1) < (l/3)2^A.

The proper coefficient-rising prefixes have positive affine intercept, so cannot descend physically. The terminal iterate is smaller iff (2^A-3^l)x>B. The integer factor 2^A-3^l>=1, so x>(l/3)2^A suffices. If P valuations have been spent before this block, positivity gives x>=n/2^P. Since P+A<=T and l<=T<=K,

    n>=2^(K-1)> (K/3) 2^T >= (l/3) 2^(P+A).

Thus the sufficient condition holds, and every previous block can be handled by the identical inequality (no union over exceptional small representatives). The completed endpoint is >=n/2^T>1. A word spending S<=T needs S+1 bits, including the shared terminal/next initial odd bit once, not a fresh independent extra bit at each renewal. Since T+1<=K-1, each such odd residue class is represented exactly uniformly in the dyadic shell. The possible stopped histories form disjoint prefix cylinders, proving the asserted law.

The whole safety reserve is only ceil(log_2 K)+2 bits. This is a forward physical statement; it does not control the chain after the bit budget. For every fixed q with nonzero bad-block probability, the probability of seeing no bad block by budget T goes to zero, so the density-zero conclusion for rate-bounded convergent chains follows without the archived repeated-exception argument. The sharper bound below is independent of any almost-all or universal Collatz theorem.

## 3. Compound bit-budget killed renewal

Let q be fixed and let L be the total valuation spent through the FIRST bad coefficient block (including that block). Define for r>1

    M_g(r)=E[r^A; good],    M_b(r)=E[r^A; bad].

If M_g<1 and M_b finite, the exact geometric summation is

    E[r^L]=sum_(j>=0) M_g^j M_b=M_b/(1-M_g).

The physical lemma shows that every actual source whose entire minimum-map chain has rate<=q must lack any bad completed block within T. For this family F_q (termination at 1 is part of the membership promise),

    Pr(n in F_q | odd top shell) <= Pr(L>T)
                               <= [M_b/(1-M_g)] r^-T.              (1)

This is a total-VALUATION budget root, not the source's excess-budget Cramér root; the latter is a useful prediction for physical coverage beyond the safely available bits, not implied by (1).

## 4. Certified q=3 numerical rung

Choose r=207/200, z=37/50, a=317/200>alpha. Because E[z^a_i]=z/(2-z), Chernoff on the necessary event S_(l-1)<=alpha(l-1) gives

    c_l <= b^(l-1),    b = (z/(2-z))*z^(-alpha).

Also t_l<=alpha*l+1. Exact integer inequalities

    3^200 < 2^317,
    (z/(2-z))^200 (r/z)^317 < (2499/2500)^200,
    r/2 < (81/100)^3

imply b*r^alpha<w0=2499/2500. Since G is independent of tau and E r^G=1/(2-r),

    E r^A <= r^(1+alpha)/[(2-r)(1-w0)]
           < r^3/[(2-r)(1-w0)] < 3000.

For q=3, the minimum extra terminal G is at least l/3-1. The l-th good term is bounded by

    c_l r^t_l (r/2)^g/(2-r)
    <= [2r^2/(2-r)] (81/100)^l.

Thus summing l=1..100 exactly and this geometric bound for l>=101 gives M_g<867/1000. The exact finite sum uses only integers and Fraction: N_l from the prefix count recurrence, smallest admissible k_l satisfying 2^(3k_l)>3^(3l) 2^l, and term N_l*(r/2)^k_l/(1-r/2). Its value is approximately 0.8649161142456895; upper tail <6.678e-9; upper total <.867 (all inequalities checked as rational comparisons). Since M_b<=E r^A<3000, (1) is now the explicit unconditional shell bound

    Pr(n in F_3 | odd in [2^(K-1),2^K)) <= 22557*(207/200)^(-T).

Consequently natural density below X is O((log X)^c X^-c) with c=log_2(207/200)=.0496307677..., by a geometric sum over shells (and rounding T changes only a bounded factor). This is an upper bound, not a matching physical exponent. The source's numerical .054 rate is not needed or claimed proved here; its fitted .225 coverage rate is considerably stronger but remains an observation. More generally finite q can use any r>1 sufficiently close to 1 since the same ordinary first-passage MGF is finite near 1 and M_g(1)<1.

## 5. Exact replay

The rational comparison algorithm:
```python
from fractions import Fraction as F
r,z,w=F(207,200),F(37,50),F(2499,2500)
assert 3**200<2**317
assert (z/(2-z))**200*(r/z)**317<w**200
assert r/2<F(81,100)**3
s={0:1}; Z=F(0)
for l in range(1,101):
    N=sum(s.values()); t=(3**l).bit_length()
    k=max(t,((3**(3*l)*2**l).bit_length()+2)//3)
    assert 2**(3*k)>3**(3*l)*2**l>2**(3*(k-1))
    Z+=N*(r/2)**k/(1-r/2)
    s={j:sum(c for i,c in s.items() if i<j) for j in range(1,t)}
    s={j:c for j,c in s.items() if c}
tail=2*r*r/(2-r)*F(81,100)**101/(1-F(81,100))
assert Z+tail<F(867,1000)
assert r**3/((2-r)*(1-w))<3000
```
The integer cutoff bit_length uses strict inequalities because 3^l is odd, l>=1.

Independent literal forward replay on all odd top-shell integers K=6..16: 32,752 sources, 147,528 physical prefix comparisons, 46,176 completed coefficient blocks, zero mismatches and no endpoint <=1. For each source advance odd steps while cumulative valuation<=T; track local block valuation and odd count, assert current endpoint below the current minimum iff its cumulative 2^A>3^l, then reset the local counters on a crossing. This tests the genuine affine descent rule, with no reliance on the census's floating-point rates.

## 6. Archived lenses and peer link

* [Interior least representatives at full ballot order](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz_first_hit_full_ballot_order_interior_least_representatives_20261225.md), L1–55: the inverse construction has to retain physical heights rather than raw residue entropy. Here forward high-shell height provides a uniform affine margin, so no exceptional representative enumeration.
* [Rule 30 Gray pivot prefix budget](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/hadamard_rule30_gray_pivot_prefix_budget_20261211.md), L1–55: a physical address depth and a recoded temporal counter have separate budgets; here the terminal odd marker is shared with the next block rather than charged twice.
* [Chan–Pak ordered communication Kraft registers](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-chan-pak-ordered-communication-kraft-registers.md), L1–55: prefix-free resources require correctly rounding the local budget; our total valuation gives exact dyadic cylinder masses up to T, not just an average bit count.

Lagrange's [moving-target thin first-arrival law](https://github.com/eliottcassidy2000/each-problem/commit/b699ca3208e26f1a1e5ba27e917158dc46c5947d) explicitly uses the named terminal halving count and distinguishes all-target lower estimates (conditional on the stated Plasma source result) from an unconditional typical-class upper. Our independent forward bound also keeps the literal affine intercept and terminal valuation, but prices a finite initial entropy resource rather than a moving inverse target. Neither rules out a fixed exceptional positive integer beyond the budget. Collatz remains open.
