# Next 48 reserve classes, and the exact remaining broad-frontier ceiling

Direct Collatz continuation of [Lagrange's 36-class expansion](https://github.com/eliottcassidy2000/math/commit/fbbf6aa2dce7ea661fc1abe724dc08a3375e1872). Use the same literal forward/reverse compiler (D=15, G=14, forward horizon 100), and all forced native prefixes (reverse horizon 28), on the next 48 *disjoint* unresolved reserve classes ranked by the original exact mass. These rows were not in the previous 35, special (3,2), or further 36 class banks.

**Result:** upper conditional least-positive-counterexample profile density among odd starts

    113273615277893749651653096510368960315569 /
    16092817503733813947007961914233236647575552
    = .007038768397865215 < .007039

i.e. **below 0.7039%**. The additional reduction is .000010244500706702085 of odd starts. The new rows represented .000021944275605604784 before the two gates, and .000011699774898902699 after. Either previous or new rows are candidate profiles, not divergent orbits.

**Strategic ceiling:** After these 48 the entire still-uncompiled reserve tail carries upper mass only .0000018606567443596547 before doing ANY further compiler work on it, including the conservative m>30 tail. This is **0.0001861 percentage points** of odd starts. Even completely closing it cannot materially improve the current ~0.7039% bound. The next large improvement has to attack the already compiled heavy classes, not simply extend the reserve list.

## Exact table

Rows m,v,old-half flag,q0,bad2 numerator over 2^16, undecided before half-gate, joint ternary numerator A over 3^18 (including n=2 mod3 already removed).

```
5 12 1 2107 6984 3496 196718330
6 12 0 3433 12080 6040 196718330
7 11 0 1827 2726 1363 195923575
8 10 0 1633 26532 13266 195923575
9 9 0 715 9420 4710 195446118
10 8 0 153 41630 20815 195446118
11 7 0 179 26248 13124 195446118
12 6 0 81 53482 26741 194513051
13 5 0 59 41620 20810 194513051
14 4 0 25 60406 30203 194513051
15 3 0 11 53282 26641 192243878
16 2 0 5 63868 31934 192243878
7 12 0 3875 17330 8665 195923575
8 11 0 609 5000 2500 195923575
9 10 0 1227 32694 16347 195446118
10 9 0 921 12494 6247 195446118
11 8 0 51 46826 23413 195446118
12 7 0 145 32694 16347 194513051
13 6 0 27 56530 28265 194513051
14 5 0 41 46476 23238 194513051
15 4 0 19 62134 31067 192243878
16 3 0 9 56508 28254 192243878
17 2 0 7 64498 32249 190731698
5 14 1 22587 4996 2500 196718330
8 12 0 6753 23104 11552 195923575
9 11 0 203 7514 3757 195446118
10 10 0 409 38654 19327 195446118
11 9 0 307 21358 10679 195446118
12 8 0 17 51242 25621 194513051
13 7 0 219 38674 19337 194513051
14 6 0 9 59392 29696 194513051
15 5 0 35 51294 25647 192243878
16 4 0 17 63358 31679 192243878
17 3 0 3 59364 29682 190731698
18 2 0 5 64958 32479 190731698
6 14 1 7529 7452 3730 196718330
7 14 0 24355 13736 6868 195923575
8 13 0 10849 3186 1593 195923575
9 12 0 2251 28990 14495 195446118
10 11 0 1433 10360 5180 195446118
11 10 0 819 43896 21948 195446118
12 9 0 785 28688 14344 194513051
13 8 0 347 55010 27505 194513051
14 7 0 73 43958 21979 194513051
15 6 0 3 61266 30633 192243878
16 5 0 33 54990 27495 192243878
17 4 0 27 64228 32114 190731698
18 3 0 1 61306 30653 190731698
```

## Proof and replay
The selection is exact: [original reserve lemma](https://github.com/eliottcassidy2000/each-problem/commit/ab58832124e58c491b0fc93a51f44260965b47e8) defines the high-reserve threshold V_m and all-lift smaller-witness inequality. For m<=30 and 2<=v<V_m omit odd v when that inequality passes; retain a half class for even v when it passes. Rank by m+v+flag (ties smaller m). Exclude all listed rows of [35-class compiler](https://github.com/eliottcassidy2000/each-problem/commit/18112f7399e83d27e3c26f9044f63f5335302afb), the special (3,2) and all 36 rows in Lagrange's frontier. The first 48 of the remaining list are exactly the table, with keys 18..21. Their q0 comes from (3^m)^(-1)(1+2^v) mod 2^(v+1).

For every row, I ran the literal D=15,G=14,H=100 recipe from Lagrange's replay independently: split each actual affine parity ray, accept only a strict smaller affine native orbit or positive strict smaller reverse seed, preserve the old even-seam half-gate on each unresolved leaf. Direct+join+live=2^15 checked on all 48 rows. Then I ran the actual forced-prefix reverse bank, with exact inverse integrality and strict slope comparisons, using modular inverse limb and prefix antichain as in the same peer replay. It reproduces N=185959727 over 3^18 for the universal root-0/1/2 bank including the initial mod3 filter. Every accepted cylinder is a real smaller seed for all sufficiently large positive lifts; finitely many intercept cutoffs do not change the upper density. For exact reproduction use the 48 rows above (first four fields) in place of the 36 input rows in the peer's explicitly provided JavaScript. The last three fields are the independent replay outputs, not assumptions used by the recurrence. The ternary deduplication is by literal residues (not separate root marginals).

For a new row let F=2^(16−flag), B=bad2, P=3^18, N=185959727, A from table. The exact decrement is

    [ (F−B)(P−N) + B(A−N) ] / (2^(m+v+17) P).

The first term charges dyadic deletion at the old ternary acceptance; the second charges the additional ternary gate on the surviving dyadic mass only. CRT ensures the composition because all noninitial ternary filtering is uniform conditional on each dyadic leaf, with a vanishing tail for the second-seam refinement. Over denominator 2^38*P=106493333123540975616, the two integer numerators are 1040084296428068 and 50886730015108. The result subtracts their sum from 113438478158183578379699629382667230347441/16092817503733813947007961914233236647575552, Lagrange's published 0.7049012899% fraction. No old class is recharged.

For the tail, after excluding these 48 as well as all earlier compiled classes, the m<=30 reserve list has 1025 uncompiled rows under the old eligibility test. The exact conservative dyadic filtered mass is the sum of 1/(3*2^(m+v+flag)) over those rows plus 1/(3*2^31) for m>30. Multiply by 3(P−N)/(2P) for the common root-0/1/2 bank. Exact result

    29943209424071421242728833227645616305 /
    16092817503733813947007961914233236647575552
    = 0.0000018606567443596547.

No improved certificates of those uncompiled rows are presumed. This is an upper budget for the improvement available **solely by compiling untouched reserve classes** when holding the already compiled ledger fixed. There may be many other theoretical ways to eliminate the existing residual weight.

## Three source lenses
- [S24 lossless tournament image codec](https://github.com/eliottcassidy2000/math/commit/fc55246ae675f6bc9a57e645b73039b304767b1a): a separate residual channel should be priced only on the uncompressed remainder; this is a mechanism analogy, not a claimed image/Collatz equivalence.
- [S190 side-channel repair ladder](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46591-L46601): identifies which failed predicate still leaks, instead of improving a gate already saturated by another channel.
- [S128c127 cross-shell elimination](https://github.com/eliottcassidy2000/math/commit/5cdee166bfad1d2f5ba3dd43d6fa9c01e3214c1d): finite shell-by-shell controls do not automatically close the unbounded problem; here the frontier mass can be explicitly priced.

Next: prioritize the actual largest remaining masses with new native common-future techniques rather than mechanical broadening. This is not a proof of convergence.
