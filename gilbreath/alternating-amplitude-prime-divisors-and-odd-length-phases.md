# Alternating amplitude d: exact phase counts at even and odd tape lengths

Extend the [joint phase census at unit amplitude](https://github.com/eliottcassidy2000/math/blob/0485115e7cb5f488e4af894c63f62aacbd47d2b6/research/gilbreath-alternating-wheel-joint-phase-moments.md) and the [two-level fixed-wheel phase calculation](https://github.com/eliottcassidy2000/math/blob/8235ece9ad1345a6a4b93a797086400ee857e313/research/gilbreath-exact-amplitude-two-level-wheel-cap-and-phase-budget.md).

Consider n=2m+e candidate vertices (e=0 or 1) whose half-gaps alternate a,a+d with d≥1. At an odd prime p≤n the two marked lanes, of respective lengths m+e and m, have common step S=4a+2d and displacement 2a. For each a modulo p let w(a) be the number of compatible starting points x. The multiset of positive w(a) is:
- If p divides d, only the zero-step a survives, with w=p−1.
- If p does not divide d and p≤m+e, only the zero-step a survives, with w=p−2.
- Otherwise put j=p−m. There are two copies of each 1,…,j−1, one extra copy of j exactly when e=0, and one copy of p−2.

Every listed occurrence is a separate gap phase even when two weights coincide. All p>n automatically miss a residue. Thus arbitrary amplitudes have a new distinction: a middle prime dividing d takes away every nonsingular gap phase, but gives *more* starts on the one it retains. Conversely if d is coprime to the middle band, its residue values themselves do not affect the positive-weight multiset. For odd tape length the extra vertex removes the unique nonsingular count j rather than uniformly reducing every positive weight by one.

Proof. At S=0 there are one or two marked residues according as p divides d or not. If S is nonzero and p divides d, the two interval starts differ by 1/2 in F_p. Their union covers the wheel for p≤n (in the even case p≤2m−1). If p does not divide d, h=2a/S runs bijectively over F_p minus 1/2. That excluded start would cover the clock anyway. If the longer lane has length at least p it covers alone. Otherwise use h in {0,…,p−1}. For e=0 the uncovered counts are the two tail lengths max(0,h−m)+max(0,p−h−m); their positive weights are two of each 1,…,j−1 and one j. For e=1 and h≥1 the longer first interval reduces the first tail to max(0,h−m−1), leaving the second tail unchanged. At h=0 the count is j−1 since the longer interval contains the other. Together these give two of each 1,…,j−1 and no j. CRT multiplies the sums of any given power of these weights, counting ordered lists of marked starts with the same gap.

Example: nine vertices (m=4,e=1) and d=1 give local positive-weight lists at 3,5,7 of (1), (3), and (1,1,2,2,5). There are five first-gap phases and 33 joint phases modulo 105. At d=7 the last list is (6), leaving one first-gap phase and 18 joint phases. At eight vertices the analogous lists at unit amplitude give 12 first-gap phases and 56 joints. The odd-length register therefore retains more than just a phase-blind sample size.

Verified by enumerating every a and d mod p on 4,706 tuples (p,m,e,d), for p in 3,5,7,11,13,17,19,23,31,43 and 1≤m≤p, p≤2m+e. These are exact wheel-phase counts, not a frequency result for primes.
