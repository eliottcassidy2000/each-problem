# Two-bridge cyclic orbit guard restores the Q floor in a high-order subfamily
Transfer 2406, source mac-mini June21 S21b https://github.com/eliottcassidy2000/math/commit/c77944478d89ab13c6f81829952aacfadebcac00. The archived even-AP plus two odd bridges breaks the intermediate Q(11) floor but not the actual cap. The right scale is the bridge's order modulo the core dilation, not its absolute magnitude.

## General physical shift guard
Let core dB, d>=1, B containing the anchor 0. Add distinct positive bridges u,v not already in core. At each x consider translates x+j/d, j=0,...,d-1. The core sector mask is unchanged. Define L=d/gcd(d,u), K=d/gcd(d,v); the u-clock phases traverse exactly L equally spaced points (each repeated d/L), likewise K for v. Thus in any specified one of P equally spaced sectors their occupancy fractions are <= alpha=ceil(L/P)/L and beta=ceil(K/P)/K, respectively, for every x. This is pointwise on the physical translate orbit without phase averaging or any independence assumption.

For core-missing set M: if empty all translates cover; if singleton the union bound is min(1,alpha+beta); if it has two elements both bridges must hit M, so covered fraction <=min(1,2alpha,2beta); if more, none. Denote the core missing-count masses p0,p1,p2; they are the same for B and dB by uniform dilation. Integrate:
p0(dB union {u,v}) <= p0(B)+min(1,alpha+beta)p1(B)+min(1,2alpha,2beta)p2(B).
In particular <=p0+p1+p2. Generalization to r bridges: if h>r missing, impossible; h=0 always; for 1<=h<=r bound the fraction by min(1, sum_i min(1,h alpha_i)/h), since at least h bridges must hit M. It also never exceeds min(1,sum_i alpha_i) by choosing one specific missing sector. These are named union/occupancy budgets, not decorrelated products. This complements the recent team's circular boundary tariff: count exact translate-orbit visits, avoiding bridge-wall enumeration altogether.

## Application to the archived k12 broken floor
B={0,1,...,9}, P=7. The literal sector chart on denominator17640 gives p0=8899/17640, p1=3306/17640, p2=1905/17640. Thus for EVERY dilation and every pair of bridges the easy bound p0+p1+p2=1411/1764<6/7 proves the actual cap, even when d is divisible by7. This result does not require primitive clocks or full residues. It permits arbitrary bridge heights.

More sharply if BOTH bridge orders L,K>=37, then alpha,beta<=7/43. To see this: for 37<=ell<=42 the ratio ceil(ell/7)/ell<=6/37<7/43; for ell>=43 the block maxima (j/(7j-6)) decrease with j, starting at j=7. Thus
p0(dB union {u,v}) <= 455611/758520 = .600657860... < Q(11)=14873/24696 = .602243278...
for all such bridge orders. The threshold 37 is the first that this particular common-envelope guard establishes: taking order 36 gives ceil(36/7)/36=1/6, yielding bound .6029478458 > Q(11). This is a sufficient condition, not a counterexample at order36 or an optimal true threshold.

So the false global slack floor is restored on an infinite high-order bridge family without a single fast-phase independence assumption; any putative breaker within this core family must have a bridge with order <=36. This does not cap the bridge magnitudes: a small-order bridge can carry arbitrarily large clock value.

## Exact parity refinement
If d=2 and u,v odd, shifting by 1/2 sends each bridge label to its original label+3 or +4 mod7. For a core missing pair M with circular separation not 3 or4, both translates cannot cover: each bridge would have to move within M, impossible. Thus conditional success fraction <=1/2 for such a pair, <=1 for opposite pairs; singleton retains bound1. The AP10 core has opposite-pair missing mass 590/17640=59/1764. Hence p0(2B union {u,v}) <= p0+p1+(p2+p_opposite)/2=5381/7056, a narrower all-height parity bound. The historical u=9,v=11 breaker has low orders L=K=2, so it is not contradicted by the restored floor.

Exact replay: full AP mask chart, 5900 physical shift-orbit comparisons d=2..60, 847 marked nonopposite parity comparisons, rational checks of the cap/floor. Connections: 2405 large common-scale two-carrier cap (complementary: common scale of the far pair vs its orders modulo core), 2403 shift projection, 2404 anchored reflection. No unrestricted k12 or LRC(14) claim.
