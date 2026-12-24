# Collatz: explicit rare-gap guard for every long early slope-zero hold

This closes the conditional initial-prefix issue of [the last-tie sign wall](https://github.com/eliottcassidy2000/each-problem/commit/e5079f3d558ae3cbece33f9f41c2bf3b6fdfb350) outside a computable, very sparse set of gap congruences. Uses [Heraclitus's hold law](https://github.com/eliottcassidy2000/each-problem/commit/1955a4300d0e8e5ccb37f296442264f2b04bf457) and is analogous to [Gauss's divisibility-guard compiler](https://github.com/eliottcassidy2000/each-problem/commit/a5e4ed84ac774014c4d15fcdb755202f2b71de2b), but derives literal congruences from physical parity histories.

## Exact rare gap cover independent of the first start

Write Delta=2^v u, u odd. The first v parities of x and y=x+Delta agree, with common odd count J in [0,v]. Their gap after those steps is 3^J u. The first suffix parity differs.

For a parity word w of ordinary length t, write T^t(z)=(3^K z+C_w)/2^t, K its odd count. If two suffix words w,w' have the same count K, the physical gap at that time is

    d=(3^(J+K) u + C_w' - C_w)/2^t.

Thus a slope-zero hold of at least L matching steps (including a possible actual meeting) requires

    u ≡ 3^(-J-K)(C_w-C_w') mod 2^(t+L).

For each word pair this is one explicit odd residue. Conversely for any such u, that prefix pair can be realized at some 2-adic first start: choose a common initial v-word with J odds and choose its lifted residue to realize w. The congruence modulo 2^t makes w' precisely the unique compatible residue for the second start by the parity bijection. Hence the union of these listed congruences is an exact existential gap carrier, not just a count estimate.

If the suffix has s mismatches and equal counts, s is even. Since the first bit differs, the number of ordered word pairs is exactly

    2^(t-s) binom(t-1,s-1) binom(s,s/2).

Choose mismatch positions, balance their signs, and then fill the common bits. Each congruence occupies fraction 2^(1-t-L) among odd u. Summing t=1..T by the hockey-stick identity gives the exact union-bound price

    rho(v,T,L,b) = (v+1) sum_{even 2<=s<=b} 2^(1-s-L) binom(T,s) binom(s,s/2).

The bad set is a union of residue classes modulo 2^(T+L) in u. Its conditional odd-residue density is at most min(1,rho). It contains *every* gap permitting a long early zero-slope hold with at most b mismatches and at most T ordinary suffix steps, independently of the first start's height. It includes actual synchronized meetings with equal counts. No assumption that permanent-component gaps are generic is licensed.

## Fixed-gap physical capacity consequence

Take m=64, area a=1300. By the last-tie wall every actual high-area pair has no slope ties after sign14, reaches mismatch15, and cannot coalesce with equal counts earlier and still obtain that area. Choose b=14, L=141, B=43, T=1+7(L+B)=1289. For u outside the preceding exceptional bank:

- Prior to sign15, there are at most seven zero-return waiting positions, each with hold through the next mismatch at most L.
- At all nonzero waiting positions the radius is <=14, hence q(r)<=5; the probability that a hold exceeds B is <=2^(5-B) by the actual conditional hold law.
- If each of the nonzero holds is <=B, mismatch15 occurs by ordinary depth v+T. Indeed after the initial compulsory mismatch there are fourteen successive holds, at most seven of the longer kind. At each induction step the elapsed suffix time is <=T, so the rare-gap exclusion applies at the next zero return. This proves the bound without assuming in advance that the trajectory stays within the guard horizon.

Therefore Haar probability of failing to reach sign15 by v+1289 is at most 14*2^(-38). This holds for each individually specified nonexceptional gap, with no two-coordinate averaging.

Use the killed suffix moment estimate from the last-tie note, with h=350 further ordinary bits. The full h_tot=v+1639-bit event "initial read unfinished OR subsequent test succeeds OR subsequent test unfinished after its additional 350 bits" contains all actual selected high-area pairs. Its Haar mass is <= the full fair area tail plus 14*2^(-38)+3.2e-11. Thus

    W_Delta < 0.000005705805 * 2^(v+1639) ceil((X-Delta)/2^(v+1639))

for every nonexceptional gap. This is independent of actual correction-stop depth. The constant is within 0.0015% relative of the full fair tail. The denominator is a physical capacity price, not an asymptotic density guarantee for short intervals.

The exception bank lives modulo 2^1430 in u (modulo 2^(v+1430) in Delta with valuation v), and its conditional density is bounded by (v+1)*5.7e-11. For an arbitrary finite u interval the count is at most ceil(B_interval/2^1430) times the number of bad residues. If that physical interval is too short or if the component selects only bad residues this bound cannot extract a pair. This is a real remaining obstacle, not a proof of Collatz or an effective enumeration of hypothetical permanent maxima.

## Exact arithmetic controls

For T=1289,L=141,b=14 the coefficient rho/(v+1) has numerator

    1282225371975877697520560598306348416

over denominator 2^154, by summing binom(T,s)binom(s,s/2)2^(14-s). Its comparison to 57/10^12 is integer-exact. The nonzero hold tail and the full area-tail numerator from the earlier note also give the displayed strict capacity constant.

Small-scale replay: set v=0; for T=2..6,L=1..3,b=4, construct the union of congruences by enumerating all equal-count word pairs differing in the first bit with at most four mismatches, and all their lifts to modulus 2^(T+L). Compare with actual shortcut trajectories for all odd Delta residues and x modulo 2^T, accepting exactly when a tie with at most four mismatches has gap divisible by 2^L by time T. Every one of 15 union sets agrees, after 47,049 literal trajectory controls (early accepting stop).

## Archive lenses

- [Interaction versus self-loop complementarity](https://github.com/eliottcassidy2000/math/commit/73d59f6a5767fd6f9bb04258605bed586f1556f0): the problematic wait is a self-hold of the count clock, but a congruence interaction of the physical starts. The equal-count affine formula translates between those carriers.
- [LRC measure far-peel](https://github.com/eliottcassidy2000/math/commit/8b8d12649b98f39b07709ca8ea5e471de2cddf36): price the actual number of marked components rather than every grid cell. Here the sparse mismatch mask gives a polynomial binomial price in T instead of an exponential word-pair count.
- [Fixed-scale component ledger](https://github.com/eliottcassidy2000/math/commit/444d973236074a9ca44879f567fb2a388061ed39): separate the local exact debt from the final physical interval cost. Here the exceptional bank is exact at its own residue scale, and the much larger integer-capacity scale is kept separate.

Next target: test whether the selected permanent gap family can be shown to avoid this exceptional congruence bank, or replace the union bound by a more economical residue code for these early returns. No global convergence result follows.
