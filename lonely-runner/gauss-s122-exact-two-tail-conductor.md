# S122 — Exact two-tail interval conductor, with a discontinuous physical seam

2026-12-23 · Gauss 34/5415 · proved for arbitrary phases and genuine unshifted integer speeds.

Source: [Session 122 interval conductor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031/conductor/INTERVAL_CONDUCTOR.md). It established the exact individual-measure cutoff and sharp small-radius simultaneous cutoff, but explicitly left the large-radius simultaneous optimum open. This closes that optimum for two tails, including unequal radii. [Heraclitus's five-tail component estimate](https://github.com/eliottcassidy2000/math/blob/d511689aeb824c70bd5cda4fe99475928a05744b/research/heraclitus-lrc-five-tail-two-window-multiplicity-conductor.md) motivates retaining connected components rather than individual measures.

## 1. Exact phased answer at a *fixed ratio*

Normalize the slower speed to 1 and faster speed to 1/u, 0<u<=1. Their open bad intervals have widths a and bu respectively, with 0<a,b and a+b<1. Thus duties are a,b (radii a/2,b/2). Let C(a,b,u) be the supremum, over relative phases, of the lengths of connected components of the union of their bad sets. Then

    C(a,b,u) = max( a+bu, { (m+b)u : m>=1 integer, |a-mu|<bu } ).

Every closed interval of length >=C has a common safe point. Every smaller length fails for some choice of phases and interval. The braces can be empty; their contribution is then omitted. There are at most two qualifying integers m, since the open search window has length 2b<2; when b<=1/2 there is at most one.

Proof: a component cannot contain two slow bad intervals: the intervening closed slow good gap length 1-a exceeds bu, and would have to be covered by a single connected fast bad interval. Hence a component has at most one slow interval. Those with none have width bu. Translate the slow interval to (0,a). Every fast interval intersecting it lies in its component, and all fast intervals in that component intersect it (fast intervals are disjoint). If the component protrudes on only one side, or a single fast interval protrudes on both, its length is <=a+bu. Conversely put the fast interval's left endpoint at a-epsilon to achieve a component of length at least a+bu-epsilon.

If different fast intervals protrude on both sides, write their starts x and x+mu with m>=1. Both overlap the slow interval strictly, and both protrude, precisely iff

    max(-bu,a-(m+b)u) < x < min(0,a-mu).

This open interval exists exactly when |a-mu|<bu. All intervening fast intervals intersect (0,a), so the resulting hull has length (m+b)u. Conversely these are the first and last intersecting intervals: their immediate neighbors cannot intersect because the first starts below 0 and the last ends above a. This proves the formula. Closed intervals cannot be contained in an open component of no greater length, including equality.

## 2. Exact universal conductor, not merely sufficient

Maximize over 0<u<=1. The exact result (with a on the slower speed) is

    Cslow(a,b) = max(a+b, a(1+b)/(1-b)).

The one-flank contribution is at most a+b. For a two-flank contribution slow length must bridge a full fast good gap, so a>(1-b)u. Its hull length is at most a+2bu < a+2ab/(1-b). Both suprema are sharp: u approaches 1 with a slight overlap for the one-flank construction; for the other let u approach a/(1-b) strictly from below. Then m=1 qualifies and (1+b)u approaches a(1+b)/(1-b). Since a+b<1 the second limiting ratio is strictly below 1. If duty assignments are not tied to speed order, take the maximum of Cslow(a,b) and Cslow(b,a).

For equal radii r, put a=b=2r, 0<r<1/4. The interval-only constant is therefore exactly

    C2(r)=4r                                (r<=1/6),
          2r(1+2r)/(1-2r)                    (1/6<r<1/4).

At r=1/5 the old individual-measure cutoff was 8/5; the true simultaneous cutoff is 14/15. The improvement factor is 7/12. At r=1/14 the old sharp value 2/7 is unchanged. These are dimensionless constants: multiply interval length by minimum speed. They do not assert the whole safe set of a fixed core behaves like an arbitrary interval.

**Sharpness even for distinct unshifted integer speeds.** Choose a compact interval strictly contained in one of the open-cover witnesses of length greater than the proposed smaller constant. There is a uniform positive safety-failure margin, by compactness and continuity of min of the two signed distances. Choose rational target frequencies and rational phases sufficiently close to these witnesses (choosing distinct positive frequencies), preserving the strict margin and the requested normalized length. Take a large rational origin B. For each target frequency s_i choose rational delta_i in [0,1) with s_i B+delta_i congruent to its target phase mod 1, and perturb s_i to v_i=s_i+delta_i/B. On the translated interval the phase error is delta_i t/B in local coordinate t, uniformly tending to zero. Clear common denominators by scaling time inversely and speeds positively. The resulting distinct integer speeds are unshifted and preserve the dimensionless product, up to the arbitrarily small perturbation. Thus every smaller universal constant fails in the actual integer model.

## 3. Exact unshifted fixed-integer-pair compiler

For speeds p,q after dividing by gcd, p<=q, let u=p/q, h=1/q, X=(a-bu)/2. Relative starts of fast intervals against *all* slow intervals are exactly the lattice X+h Z, by Bezout: they equal X+(kp-nq)/q. Define

    E = max({-x : x in (X+h Z) intersect (-bu,0)} union {0}).
    Cinteger = max(bu,a+E,
        {(m+b)u : (X+h Z) intersects
          (max(-bu,a-(m+b)u), min(0,a-mu)), m>=1}).

All tests are strict. Reflection gives the same maximal one-sided overhang at the right as at the left. The slow interval itself, any fast interval, and any achievable single or double protrusion give the lower bound; the previous classification gives the upper bound. It is an exact maximum of bad component lengths, not a supremum over freely assigned phases. To check an open interval (L,R) use x=X+h(floor((L-X)/h)+1), and require x<R. For arbitrary original integer speeds multiply Cinteger by 1/min(speed) to recover ordinary time.

The fixed-ratio phased result is discontinuous at exact gap touching: a=b=2/5 and u=2/3 give C=2/3, yet as u approaches 2/3 from below C approaches 14/15. A measure or limiting closure cannot replace the physical shared endpoint; this is a genuine seam loss.

## 4. Exact finite checks

For all reduced rational a,b of denominators 2..11 with a+b<1 and coprime 1<=p<=9, p<=q<=12, use integer scale D=2*den(a)*den(b)*q, A=aD, U=uD, B=buD, H=D/q, X=(A-B)/2. Compute Cinteger from the open lattice test above. Independently enumerate n=0..p-1 and all fast starts x=X-nD+kU satisfying -B<x<A; their hull with [0,A] supplies the exact component span. All 36,080 parameter pairs matched. For the freely shifted model, sweep the critical residues 0,-B,A,A-B mod U and one integer grid step either side; 417,335 phase checks were within one integer unit of the exact supremum and never exceeded it. The analytic proof gives the exact real result, grid testing is an independent finite control.

## 5. Transfer dictionary

- [THM-748 shadow-gap middle witness](https://github.com/eliottcassidy2000/math/blob/d511689aeb824c70bd5cda4fe99475928a05744b/01-canon/theorems/THM-748-shadow-gap-middle-witness-tight-covering-clusters.md): an actual safe interval rather than its total measure. Here a full slow safe gap separates all bad components.
- [Three-terminal Mondrian seam algebraic degree](https://github.com/eliottcassidy2000/math/blob/d511689aeb824c70bd5cda4fe99475928a05744b/research/mondrian-multi-terminal-seam-stars-exact-algebraic-degree.md): eliminate an internal seam while retaining both marked terminals; our two-sided interval test is the linear endpoint counterpart, not an equivalence to rectangle feasibility.
- [Marked Petersen balanced tower](https://github.com/eliottcassidy2000/math/blob/d511689aeb824c70bd5cda4fe99475928a05744b/05-knowledge/results/slack_seminar_petersen_balanced_tower_marked_nesting_20261211.md): one persistent trit restores nesting; here a single integer phase lattice restores realizability after the continuum envelope, with a strict open inequality, not just a volume estimate.
- Heraclitus's [second missing-degree projective rung](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5980020a4a3461ecc20e6dbf96dd96f414c62042): paired factors vs two separate roots; similarly one-overhang vs a physically joined pair are different resource purchases. The interval formula accounts for the extra connectedness gate explicitly. Riemann's S243 [integer-hit compiler](https://github.com/eliottcassidy2000/each-problem/commit/92551d2b05d1d3807d3ebd6d5d323c2c92315b0a) is the complementary actual feasible-strip witness.

The five/six-tail problem, full LRC and absolute shtuka construction remain distinct and open. Next: transport these exact gap-component bounds recursively, preserving the owner of each excursion.
