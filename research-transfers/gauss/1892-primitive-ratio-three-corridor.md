# Transfer 1892 — the full primitive ratio-three corridor

Source: [Codex S553b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57908), [THM-394](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-394-lrc-n4-13q-family-measure-formula.md). The next target was the multiplicative corridor (a,3a,c). Here gcd(a,c)=1 and the three speeds are distinct.

**Theorem.** At threshold 1/4, the positive safe measure for (a,3a,c) is exactly 1/12 for even a. For odd a≥3 it lies in [(a−1)/(12a),(a+1)/(12a)]. Among all such primitive triples except (1,2,3) and (1,3,4), the minimum measure is 1/18, attained only at the unordered triple (1,3,9). The exact maximal clearance is 1/2 when a,c are both odd. Otherwise it is
```
max(1/4, 1/2−3/[2(3a+c)]).
```

Proof of measure: write x={at} and t=(j+x)/a, j=0,...,a−1. Ignoring isolated wall points, the first two speeds force x∈[5/12,7/12]. The omitted boundary singletons x=1/4,3/4 do not change measure. Since c is invertible mod a, for each x the phases of c t form the equally spaced a-grid shifted by c x/a. Exactly a/2 points lie in the safe half-circle for even a, except at finitely many endpoint alignments. For odd a the number is (a±1)/2. Integrating across a central interval of length 1/6 gives the bounds. If odd a≥5 its lower bound is at least 1/15. For a=3, equality at the lower bound requires {cx} throughout the central x-interval to avoid the upper-count half-circle. That upper-count set is the half-circle centered at zero for the grid of size 3: equivalently count integers in [3/4−cx,9/4−cx]. If c≥4 the x-window projects to length c/6>1/2 so it cannot lie entirely in the lower-count half. The coprime c=1 lies wholly in the lower-count half (x near 1/2); c=2 lies wholly in the upper-count half (2x near 1); c=3 is excluded. Hence equality only c=1. The a=1 case is the archived exact THM-394, whose exceptional measure 1/18 is q=9.

Proof of optimum: at any α>1/4, the first two speeds force x=1/2+u, |u|≤(1/2−α)/3. This follows by splitting the second phase into its three strips; either outside strip can meet the first interval only for α≤1/4. As j varies, the phase c(j+1/2)/a forms a grid whose smallest distance to 1/2 is 0 when a,c both odd and 1/(2a) otherwise (coprimality). Allowing u moves every center by c(1/2−α)/(3a) in either direction. To intersect the safe arc centered at 1/2 with radius 1/2−α is therefore equivalent to
```
1/(2a)≤(1/2−α)(1+c/(3a))
```
in the opposite-parity case. The optimum above 1/4 is the stated endpoint. The only exceptional (a,c) with 3a+c≤6 and distinct speeds, opposite parity, gcd=1 is a=1,c=2; that AP has clearance 1/4 at the side wall (α>1/4 impossible). If a,c both odd, the center itself attains 1/2. This establishes the formula and compact boundary handling.

Replay: 445 distinct primitive pairs a≤16,c≤45, measure by exact endpoint intervals and maximum by all slope-change/tie rational walls (floating evaluation tolerance 1e−9). Only (a,c)=(1,9),(3,1) attained 1/18; both are the same unordered triple. Thus the entire archived next corridor closes, not arbitrary n=4 triples.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c5ed6acc155afeb63ae5862d49ba139bb43b4638 — opus-2026-06-03-S570: worry framework on the 64 self-converse round classes; transversal census all lonely via unblocked small pair; AP unique tight (HYP-2097)
- https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261 — opus-2026-03-09-S51k: global LES ker=3 refuted; res surjectivity discovered
- https://github.com/eliottcassidy2000/math/commit/acb92c9d97cd27b1a19c8e57503d467cb93aeffc — opus-2026-07-14-S279: THM-745 pairing theorem PROVED IN FULL for W >= 14 maxJ -- segment-bijection lemma (mirror M1-M4: ||b(1-u)||=||bu||, arc transport, endpoint swap via j in Z, exposure transport) + grid-count identity (floor(W-x)=W-ceil(x)) + NO-WRAP lemma (0 in J buries heights < 1/14: exposed h >= 1/14 > alpha, rho = -(K+1)alpha^2/2 deterministic); first try's wrong-sign transport documented; verified exact both shapes (Lemma B as Fraction list-equality, zero wraps, pairing exact W=90..800); mirror = time-reversal of the runner system. Canon 2b + INDEX + script/out
