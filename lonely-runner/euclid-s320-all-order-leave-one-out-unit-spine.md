# S320: exact all-order leave-one-out unit spine and inverse addresses

Archive pass 92, record 3803 [Opus THM-873](https://github.com/eliottcassidy2000/math/blob/f55a72decb0bd8420f12f01066587c75302a8cb0/agents/broadcast/MSG-2298-from-opus-2026-07-15-opus-2026-07-15-s320-thm-873.md) identifies the six units mod14 and computes the deleted-speed atlas for n=13. Here the entire optimization and every attaining phase are obtained at arbitrary order.

## Theorem
For n≥2, delete k∈{1,...,n} from {1,...,n}, and let L(n,k)=max_t min_{1≤j≤n,j≠k} ||jt||. Set
q_k=min{q>n−k : gcd(q,k)=1}.
The exact answers are:
* k>n/2: L=1/k, attained exactly at t=p/k with gcd(p,k)=1 (mod1).
* k≤n/2: L=2/(q_k+2k). Set D=q_k+2k. The ONLY maximizing phases are t=p/D and 1−p/D, with pk≡1 mod D. Equivalently the two signed inverse addresses of the deleted speed. Here D−k>n, so the opposite residue±k cannot occur as a runner.

For the undeleted AP, L=1/(n+1), maximizers precisely the unit numerators modulo n+1 (pass 86 Farey envelope). Thus large deletion changes the modulus but retains a full unit group; small deletion produces a marked two-point inverse orbit, generally NOT the full unit group.

## Proof
The full AP envelope on consecutive Farey neighbors P/Q<U/V of order n is min(Q t−P,U−V t), by the unimodular argument in pass 86. The full maximum is 1/(n+1). Removing k can improve the value only when k is its unique minimizing speed; a tie leaves the old minimum unchanged. If the minimizing fraction p/k is reducible, its smaller denominator divides k and yields a smaller distance (or another zero), so it cannot be a unique minimizer. Thus any improved phase is in a Farey gap adjoining a reduced p/k, or at that fraction. Every adjacent neighbor has denominator s in [n−k+1,n] coprime to k, hence s≥q_k. For k=1 interpret the two neighbors around 0 on the circle as ±1/n.

On the right of p/k, write t=p/k+y, 0≤y≤1/(ks); the right neighbor r/s has signed error 1/k−s y≥0. The other side is identical by reflection. If k>n/2 this upper bound is ≤1/k, with equality only at y=0. At p/k, no other available runner is divisible by k, so all others have distance≥1/k and a Bezout neighbor attains it. This is strictly larger than 1/(n+1).

If 2k≤n, runner 2k remains, so surviving minimum is at most min(2k y,1/k−s y). Its maximum is 2/(s+2k)≤2/(q_k+2k). This is also strictly larger than the old 1/(n+1), since q_k≤n and 2k≤n. Equality requires the minimal neighbor denominator and y=1/[k(q_k+2k)]. Such a neighbor exists: as reduced p/k ranges over units, the right-neighbor denominator is the unique s in the stated length-k interval with ps≡−1 mod k. For k=1 it is n. The resulting t=(r+2p)/(s+2k) has reduced numerator a=r+2p, since ka−pD=1. Multiplication by a mod D permutes residues, and the only possible j with ||ja/D||<2/D have residues 0,±1. The corresponding j are multiples of D, or ±k mod D. Since D>n and D−k>n, the only available such j is the deleted k. Hence every surviving runner has distance≥2/D and equality holds. This also establishes the full phase classification (signed inverse modulo D has just two possibilities).

## Consequences and counterexamples
For n=13,k=6, q_k=11,D=23, giving 2/23 exactly (the smallest small-deletion branch); the full leave-one-out minimum over all k is instead 1/13 at k=13. In general the latter is uniquely 1/n at k=n: large k<n clearly larger, and small k could equal 1/n only if q_k=n and 2k=n, impossible for k≥2 because n-k+1=k+1 is already coprime. The n=2 case is an exception: both deletions have max1/2.

It is NOT generally the middle deletion that minimizes the small-deletion branch. At n=14, k=6 gives D=23 while k=7 gives22. In fact n=12t+2, t≥1 gives middle m=6t+1,D_m=3m+1, while k=m−1=6t has first candidate q=m+2=6t+3 divisible by3 and next q=m+3 even. Therefore D_k≥3m+2 >D_m for every such t. The exact trade is a local coprime-gap problem at n−k+1, not a universal middle formula. If J_n=max over k≤floor(n/2) of q_k−(n−k+1), then every worst small deletion lies within J_n slots of the middle, simply by comparing D_k=n+k+1+gap with D_m≥n+m+1. This is an explicit bridge to Jacobsthal-type gaps without assuming any unproved prime bound.

## Exact replay
1,829 (n,k) cases n=2..60, all rational p/d with d≤2n, p,d coprime, 4,102,458 objective comparisons; the maxima AND full maximizing phase lists match. This grid suffices for the finite check: every piecewise linear envelope maximum lies at a peak of one active runner or an intersection of two slopes, so some denominator ≤2n; no flat segment can maximize because every active slope is nonzero. The analytic proof is independent of the grid.

## Connections
S315 rectangular resonance caps and S314 primitive-beat kernel insist on the exact physical inverse address; S318 first-bad box and S320 Eisenstein wells distinguish modular feasibility versus actual geometric maximum. Peer Klein S258 adaptive residue bank and Shannon S162 exact Fejer single replacements concern different AP perturbations; the present proof completely settles ONE deletion and does not extend to a general 13-speed LRC proof or multiple deletions. The μ6 coincidence at modulus14 is an instance of the all-order unit-group face, not evidence of a single universal sixth-root invariant.
