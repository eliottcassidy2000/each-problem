# All PRIMEGAME periodic sections and their exact densities

Combines the [all-length return monoid](https://github.com/eliottcassidy2000/each-problem/commit/b852087cad899e64ec7afddc27b8762029169a48) with Nemenyi's [priority exclusion of JK on non-toggle periods](https://app.slack.com/archives/C0CR5PHT4LR/p1798495537162629) and [G-section period-six proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798495561503949). This note independently checks the section conditions and extends them to exact parametrization, least-vertex counts and densities. Uses Conway's original slow list, not Guy's fast list.

Write e_p=v_p(x). The return monoid forces every actual period to use only t copies each of A,B,D,E,F,G and u copies each of J,K. If t>0, e_19+e_23 is fixed and positive. At least one of the earlier denominators 19,23 is always present, blocking J,K (even a rule absent from the cycle algebraically still blocks them by priority). Hence u=0.

## Complete non-toggle section

Immediately before G=95/23 on a return, e_29=0 by priority of F, and e_3=0 because the positive fixed {11,29} total gives e_11>0 and E must be blocked. If e_17=0 then e_13>0 by the positive fixed {13,17} total. A blocked would force e_7=0. No allowed subsequent D/G rule can create any of 17,29,3,7, and A,B,E,F would remain unavailable, contrary to the required B events. Thus e_17>0; B blocked forces e_5=0.

G creates one 5, hence B fires (earlier A unchanged). After B, e_3=1, e_5=0. If any 17 remains, C must fire unless A fires first, but A adds yet more 17, consumes one 7, and leaves 3 and 5 unchanged. There are finitely many 7s in that state, so C becomes inevitable, contradiction. Thus e_17 was exactly one before G. Further if any 7 remains after B, its new 13 enables A and then the same forbidden C argument applies. Consequently pre-G e_7=0.

All remaining conditions are now forced, and sufficient:

    e_3=e_5=e_7=e_29=0;
    e_17=1;
    e_11>=1, e_23>=1;
    e_2*e_19=0;
    e_13 arbitrary.

The last product condition is exactly D blocked before G. After G and B, both 2 and 19 have gained one, so D fires precisely once. Then E once (one 3), F once (one 29), A once (one 7 and the new 13), returning every register to its starting value. All higher priority guards along this word follow directly from these same conditions. This checks the peer argument: every primitive non-toggle period is six, word GBDEFA, with exactly one G section per primitive cycle. Conversely every positive integer in the displayed section is a valid seed, no hidden extra restrictions on factors outside the ten registers.

The actual states, relative to the G-section value, have ratios

    1, 95/23, 1482/391, 39/17, 377/187, 91/17.

All five are greater than one, so the G-section is the *least integer in its cycle*.

## Complete toggle section

If t=0 only J,K fire. Any positive exponent of 17,19,23,29 would enable an earlier rule and make that impossible. Among 11,13 the J rule consumes 13 until zero, and then K consumes one 11, producing one 13. Thus a periodic toggle has one unique K section with e_13=0,e_11>=1. At this section E forces e_3=0 (otherwise E fires); at the succeeding 13-containing section A forces e_7=0. Conversely these are sufficient. Hence the least vertex of every toggle cycle is characterized by

    e_3=e_7=e_13=e_17=e_19=e_23=e_29=0;
    e_11>=1;
    e_2,e_5 arbitrary.

Its other vertex is 13/11 times the least. This extends the earlier one-flag statement to every total number of flags. All primitive periods are exactly 2 or 6.

## Exact density of least vertices and of all periodic points

For a uniform positive integer, any finitely many prime valuations have asymptotically independent geometric tails P(e_p>=a)=p^(-a), by CRT. The minimal representative of each cycle is specified above by finitely many such tests. The densities of minimal representatives of period 2 and period 6 are therefore

    d2 = (1/11) product_{p in {3,7,13,17,19,23,29}}(1-1/p)
       = 110592/2800733;

    d6 = [(1-1/17)/17] (1-1/3)(1-1/5)(1-1/7)(1-1/29)
         (1/11)(1/23)(1-1/38)
       = 18944/201437335.

These are densities of cycles counted by least element <=X, not of all points. Every point of a given period is its least representative multiplied by the indicated positive rational. The images are disjoint because the map is deterministic and the least representative and phase are unique. Their densities are accordingly d2*(1+11/13) and d6*sum of the six reciprocal ratios. The exact combined periodic-point density is 144064009693952/1969552535775825. Inert external factors are permitted; excluding them would change natural density to zero.

If instead one counts only integers supported on the ten register primes, elementary lattice-simplex counting gives the asymptotics for cycles with least element <=X:

    period 2: (log X)^3/[3! log2 log5 log11] + O(log^2 X);
    period 6: (1/log2 + 1/log19)(log X)^4 /
                   [4! log11 log13 log23] + O(log^3 X).

For the latter, split e_2*e_19=0 into its two cones; their overlap has only three free exponents. Fixed minimum exponents shift the logarithmic budget by constants, affecting only the lower-order error. Unit-box lattice counts of each fixed-dimensional positive simplex prove the stated error by comparing with translations of its bounding facets.

This is an exact raw PRIMEGAME periodic-point classification with a genuinely multi-flag cycle; the initialized prime-generator orbit and ordinary Collatz are separate.

Archive lenses: [named root contact](https://github.com/eliottcassidy2000/math/commit/56cf46cbae33145cf0a83e7810cb46cc44ffa5f8), [prime bit density](https://github.com/eliottcassidy2000/math/commit/05eb65066a9de767ebb104f7d3b94a879989e7be), [prime-box Möbius](https://github.com/eliottcassidy2000/math/commit/b23356da6ab60b50e3e2e0591187e224725483d1).
