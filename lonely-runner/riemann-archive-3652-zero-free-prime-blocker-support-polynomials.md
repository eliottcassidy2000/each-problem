# S238: exact zero-free prime blocker support polynomials

Rotation 88/5047, index 3652. [Opus July 11 S238](https://github.com/eliottcassidy2000/math/commit/78c7db73f87ec3d30a9a3b88c22ea0d7a6054936) exhibited a spread divisor-complete family missing every clear phase at 17,19,23 without any runner divisible by those primes. Correct: folded occupancy suffices there. But the suggested universal seven-modulus shortcut is false by [pass79](https://github.com/eliottcassidy2000/each-problem/commit/4edb544faef6962793bc45c52422a49756a5b278), even with long-AP exclusion. We extend the nonzero-residue obstruction across all primes >=17 through53, retaining the distinction between actual live failure and the signed or clean certificate. We also explicitly prove every fixed finite bank of primes >=17 can fail **with no multiples of any bank prime**, at arbitrary height and near-half real margin.

## Exact cover polynomial

For odd prime p>=17 let h=(p-1)/2, identify F_p^*/{±1} with cyclic group Z_h via a generator. Set D={log_g(j modulo sign):1<=j<p/14}; this is the folded nonzero danger set. For all 13 speeds nonzero mod p, let S be the set of occupied folded exponents. The multiplier shift t is dangerous somewhere iff (S+t) intersects D. Thus no multiplier is live iff D-S=Z_h, equivalently S-D=Z_h. (The sign reversal does not change whether every cyclic position is covered.) This is a *cover of the actual unit-clock positions*, not a scalar occupancy bound for |S|. Define H_p(k) to count labelled k-subsets S with this cover property.

Compute H_p as a trace of a binary finite-state transfer: affine automorphisms of Z_h and translating D preserve all cover counts; choose D in [0,w] containing0, with small maximum w. A state stores w consecutive support bits x. Append bit c; reject when all bits at positions in D within the resulting w+1 string are zero, otherwise transition to the shifted window with weight z^c. The trace of transfer^h counts cyclic binary words with distinguished positions, exactly H_p(z)=sum_k H_p(k) z^k. Trace does not divide by necklaces; each actual support has a unique labelled sequence of windows. Cut degree at13, since extra sites cannot be occupied by 13 speeds. For w=0 each bit must be1. Two-cell D is a disjoint union of cycle edge constraints, i.e. ordinary vertex covers. For a cycle of length l, size k cover count is l/(k) * binom(k,l-k) (including k=l), as the complementary independent set has no adjacent missing sites. Multiply cycle generating functions. At p31 there are three 5-cycles, not one 15-cycle.

For a k-subset, each of the 13 labels must occupy some site and every site must occur, giving Onto(13,k)=sum_{j=0}^k (-1)^j binom(k,j)(k-j)^13. Each label has two signs; the total number of named zero-free no-live residue vectors is
```
N_p = 2^13 sum_{k<=13} H_p(k) Onto(13,k).
```
This counts actual no-live failure, not B5<=0 or maxBand>5.

p | h | normalized D | minimum support | number of minimum supports | N_p
---|---:|---|---:|---:|---:
17|8|{0}|8|1|627444579041280
19|9|{0}|9|1|1068696254545920
23|11|{0}|11|1|794933172633600
29|14|{0,1}|7|2|775590460029665280
31|15|{0,3}|9|125|1018449676468224000
37|18|{0,1}|9|2|1041208570690928640
41|20|{0,2}|10|4|471348610596864000
43|21|{0,1,4}|9|308|43361054829639106560
47|23|{0,1,5}|9|46|36426407262101176320
53|26|{0,1,4}|11|624|12195482146386739200

Three-cell support-cover number is genuinely larger than ceil(h/3) at these primes. Entire support histograms at k<=13:
- p29 (k7..13): 2,49,196,294,210,77,14
- p31 (k9..13): 125,375,450,275,90
- p37 (k9..13): 2,81,540,1386,1782
- p41 (k10..13): 4,100,825,2640
- p43 (k9..13): 308,4998,22743,50995,68649
- p47 (k9..13): 46,1081,12535,58604,141381
- p53 (k11..13): 624,17368,125140.
One-cell p17,19,23 have sole full-cover support.

Independent control: enumerate every nonempty h-bit mask, skip weight>13, OR its rotations by -d for d in D, compare all bits set. All ten histograms match the cyclic trace exactly. 2^8+2^9+2^11+2^14+2^15+2^18+2^20+2^21+2^23+2^26=78,957,312 possible masks (including excluded empty/high weights). The simple graph cycles also provide an analytic check of the two-cell minima and multiplicities.

For reproduction, with normalized D in the table:
```python
from collections import defaultdict
from math import comb
def H(h,D):
    w=max(D); ds=sum(1<<j for j in D)
    out=defaultdict(int)
    for init in range(1<<w):
        F={(init,0):1}
        for _ in range(h):
            G=defaultdict(int)
            for (x,k),v in F.items():
                for c in (0,1):
                    y=x|(c<<w)
                    if y&ds and k+c<=13:G[y>>1,k+c]+=v
            F=G
        for (x,k),v in F.items():
            if x==init:out[k]+=v
    return dict(out)
def N(h,D):
    return 2**13*sum(v*sum((-1)**j*comb(k,j)*(k-j)**13
                    for j in range(k+1)) for k,v in H(h,D).items())
```

## Exact simultaneous positive density, despite zero-free bank

For the ten-prime bank, conditional on every speed being nonzero mod every bank prime, joint no-live probability is exactly prod N_p/(p-1)^13 ~1.1908335678132931e-19. For a random primitive tuple (not conditioned nonzero), simultaneous zero-free and no-live density is prod N_p/(p^13-1) ~1.37466174924738e-21. All bank primes are disjoint from divisor-completeness's 2..13 prime blocks, so [pass87's exact primitive DC density](https://github.com/eliottcassidy2000/each-problem/commit/0d67985225e4f2fbe3e048062600663517600678) multiplies it. The resulting exact finite rational product is ~1.539809602893875e-22. This small but strictly positive density explains why naive random searches never see most such banks fail simultaneously. It is not the full no-live density (which also includes zero-residue tuples), nor a density of covers.

In fact for any finite set of primes p>=17, assign the i-th speed residue i mod p, i=1..13. These are all nonzero. For each p, any multiplier gives a member of the 13-point speed set whose distance <=1/14, by the 14-point circular gap argument for {0,t,...,13t}. Equality impossible because p not divisible14; thus the phase is strictly dangerous somewhere. Independently choose residues with v_1=0 mod lcm(1..14), all other v_i=1 there. Every divisor <=14 gets an owner, and no fixed prime divisor of the combined modulus divides every coordinate. CRT gives a fixed admissible residue box. Positive limiting primitive density follows by gcd-Möbius inversion over other primes. Removing a finite list of integer homogeneous linear relations costs O(X^12), so can choose *no 3AP*, or arbitrary prescribed finite dissociation. Restrict all speeds to [ (1-eps)X,X ] for eps>0; box volume remains positive, gcd tail dominated by sum d^-13; at t=1/(2X) the real margin is >=(1-eps)/2. Thus for every bank, even excluding zero residues at its primes does not rescue uniform finite prime detection. No true covering family has been constructed. Composite banks retain additional coupling and are not determined by this local probability product.

## Roots

- [First-kill necklace packed frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-first-kill-necklace-packed-frontier.md): distinguishes rotations of a child at fixed parent phase from unmarked necklaces. Our trace counts marked folded positions, not orbits under cyclic shift. The cardinality correction is exactly why we must not divide by h.
- [S161 exact-period to named unit histogram](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s161-ramanujan-to-named-unit-histogram.md): cycle sums need named corrections. Here support location on the multiplicative quotient is required even after multiplicity histogram is fixed.
- [27 inverse-seam vs Paley field chart](https://github.com/eliottcassidy2000/numerology/blob/main/27/collatz-0110-inverse-depth-and-paley-field.md): keeping the last named state allows continuation; the 4- or 5-bit suffix state in this cyclic observer is a different object with the same need for position information.
- [S5969 moving score cutoff](https://github.com/eliottcassidy2000/each-problem/commit/12a637c6bca71770b09a249e6145e56d2e751450) retains each actual marked omission row before coefficient aggregation. [All-automorphism Burnside trace](https://github.com/eliottcassidy2000/each-problem/commit/d15a7736fa3d9228ebcb07c519d739730bcd3da7) uses actual orbit shifts rather than just lengths. Both are useful parallels; our cover trace is a support-word count, not a tournament automorphism trace.
