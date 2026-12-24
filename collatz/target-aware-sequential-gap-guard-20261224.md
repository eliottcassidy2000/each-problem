# Collatz target-aware gap guards: sequential mismatch-index time budgets

Refines the [rare-gap early tie guard](https://github.com/eliottcassidy2000/each-problem/commit/5a6bce1343ffe8b1d1187803ece7ef4b530fece8) and [affine guard compiler](https://github.com/eliottcassidy2000/each-problem/commit/b25c5f150384761c25e4de4a70f4e7e9624e87f4) using [the sharp last-tie wall](https://github.com/eliottcassidy2000/each-problem/commit/e5079f3d558ae3cbece33f9f41c2bf3b6fdfb350) and the [peer's adaptive area envelope](https://github.com/eliottcassidy2000/math/blob/7f493eeefeb253eb7aa1abc578871b6b9e99a737/research/ramanujan-collatz-optimal-early-area-decision-prefix.md). The benefit is a smaller actual fixed-gap residue horizon rather than a new unconditional descent claim.

## Target-only immediate-return guards

Fix m and a with a>floor(m^2/4). Write j0=J+1 where J is the last admissible even tie index from the last-tie wall, and assume selected high-area pairs necessarily reach j0 mismatches (e.g. a>j0(j0-1)/2). Stop the initial read as soon as the upper area envelope U_j<a, or j=j0.

At each possible tie index s<=J let c_s count sign words of length s with final signed sum 0 and

    A_s + (m-s)(m-s+1)/2 >= a.

A tie reached by a viable high-area candidate must have one of these words. Suppose the gap Delta=2^v u with u odd and we are counting time t from the end of the initial v matching bits. There is no need to include ties detected deep inside a matching run: to bound the length of the run it is enough to inspect the very first site of that tie, immediately after its mismatch. Thus the first and last parity positions in the t-bit suffix are both mismatches. For fixed s the word-pair count is at most

    2^(t-s) binom(t-2,s-2) c_s.

The same affine congruence as the earlier guard fixes one residue of u modulo 2^(t+L_s) when the zero hold is at least L_s. Summing over t<=T_s gives the sharper conditional odd-gap density

    rho_s <= (v+1) 2^(1-s-L_s) binom(T_s-1,s-1) c_s.       (1)

This is a union of literal residue cells. It is a target-specific guard, not the complete bank of all long zero holds. The (v+1) factor accounts for all possible counts in the initial v bits.

## Sequential, no circular time-budget selection

Choose a nonzero-hold failure tolerance 2^-b per hold. At radius r>0 its hold through the next mismatch is <=q(r)+b outside a Haar event of probability at most 2^-b, with q(r)=nu_2(3^r-1). At radius 0 use the cap L_s from (1). We can choose that cap separately at each sign index before computing any later depth.

Maintain max physical prefix time for each reflected area state (r,A_s) at mismatch index s. Initialize time 1 at (1,1), relative to the initial v common bits. Discard states violating U_s>=a. For the viable radius-zero states at index s, let T_s be their maximum stored time. Compute c_s and then choose L_s so rho_s/(v+1)<=eta_s, for a prescribed local budget eta_s. For each feasible state advance the stored time by q(r)+b or L_s according to whether r>0 or r=0, with both possible next radii and the corresponding accumulated area. At repeated state keys take maximum time. Record also the times of rejected child states, because those must have become recognizable by the cutoff. Continue to j0. There is no need for a global fixed-point search in T: every T_s depends only on earlier L values.

If the actual gap avoids the union of the selected guards, every still-viable prefix with preceding nonzero holds within budget has time <= its stored maximum, by induction. The zero guard applies at its proper index and true time, and all viable states are accounted for. The probability of any nonzero overrun before j0 is <=(j0-1)2^-b by conditional union bound. Thus the final maximal time T_* over all reached states certifies the initial read either rejects or reaches j0 by v+T_* outside that exceptional Haar event. Together with the suffix moment bound the physical fixed-gap capacity follows exactly as before. The total bad-gap density is <=(v+1)sum eta_s. All statements allow arbitrary subsequent selection of actual pairs.

## Exact m=64,a=1300 design

Here J=14, j0=15. The exact c_s list, in order s=2,4,...,14, is [2,6,20,70,252,924,512]. At the last index only 512 of the 3432 bridges can complete the desired area. Moreover at most six ties are possible (seven pairs of immediately returning steps already leave at most 7+50*51/2=1282; concentrating completed excursion lengths only reaches the alternative convex endpoint below a). We use the full state DP rather than assuming a fixed number of ties, with b=38 and eta_s=2^-40.

| s | T_s | L_s |
|---:|---:|---:|
|2|40|46|
|4|125|58|
|6|222|72|
|8|333|86|
|10|458|100|
|12|597|115|
|14|655|125|

The exact DP maximum, including rejected states, is T_*=792. The sum of union-bound densities per v+1 is 1754440424791405905366367394816 / 348449143727040986586495598010130648530944 < 5.1e-12. All chosen congruences are defined modulo divisors of 2^780 in the odd part u. The previous design paid 1289 ordinary bits for this initial read and used modulus 2^1430. With the same conditional suffix allowance h=350 we have for every individual gap outside the new guard:

    W_Delta < 0.000005705805 * 2^(v+1142) ceil((X-Delta)/2^(v+1142)).

The rounding-dominated price is smaller by exactly a factor 2^497 in the unrounded cell size. The Haar error term retains the old 14*2^-38+3.2e-11 bound; the target is not changed. This is still a huge ordinary-bit budget, but the adaptive design is valid at every m,a and can be tuned to the actual threshold of the synchronized-pair argument.

## Replay

Enumerate all 2^s sign words for s<=14 to count c_s using the bridge area test, or use the reflected radius-area count. Then perform the max-clock DP with initial state (1,1)->1, q(r)=1 for odd r and 2+nu_2(r) otherwise. Before each transition, find the maximum viable tie time T_s, and choose the smallest nonnegative L_s satisfying

    binom(T_s-1,s-1) c_s 2^41 <= 2^(s+L_s).

This is precisely eta_s=2^-40. Add q(r)+38 or L_s to each successor. All table entries and the density comparison are integer-exact. The maximum 792 is over every reached state, not just paths that ultimately complete the area.

No guarantee yet that the selected permanent gaps avoid the reduced union. The [exact affine guard compiler](https://github.com/eliottcassidy2000/each-problem/commit/b25c5f150384761c25e4de4a70f4e7e9624e87f4) can test target-specific guard membership by retaining the two extra area coordinates and checking only the named (s,T_s,L_s) cases.

## Three archive lenses

- [Three metagraph transition carriers](https://github.com/eliottcassidy2000/math/commit/10bff8c8dc67def0802c1c2ced56b3bee38bc494) distinguish a shared stationary coordinate from different transition geometries. Here the sign state is common but zero and nonzero holds have different time prices.
- [AP/apex necessary-only correction](https://github.com/eliottcassidy2000/math/commit/62a746e033cacc9335a085a26848999d2fe98645) warns that a target class is not a physical realization. The viable area states are a necessary envelope, not a proof of realized histories.
- [Faulhaber triangle and corrected power-sum rim](https://github.com/eliottcassidy2000/math/commit/aa2009b04003349a043d4b03ec71757413b41a8b) suggests tracking the exact indexed combinatorial sums rather than extrapolating a row formula. The marked hockey-stick count is what saves one order at each tie index.

Further improvement should use the actual source pair populations or refine the separate guard-risk allocations; repeated constant improvements alone do not establish Collatz.
