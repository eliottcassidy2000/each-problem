# Sharp minimum wheel 401 for two composite guards, and exactly three guards suffice at 397

The [complete 401 panel](https://github.com/eliottcassidy2000/each-problem/blob/1eed3e3aade72c9c2ee9d96cd21ecb3dc483b57f/gilbreath/wheel-401-complete-two-guard-classification.md) classifies its fifteen two-guard solutions. **All fifteen fail at the immediately next prime wheel 397**: apex 3 at terminating rank 74592. Since any repair working at 397 would also work at 401, this proves 401 is the sharp smallest ordinary prime cutoff permitting two composite guards for the named finite depth-120 seed. It is not an extrapolation from a selection of pairs.

There is a short shared obstruction instead of relying only on fifteen individual failures. Here is a single 122-position window at ranks 74471 through 74592, compatible even with all eight endpoints of the 401 product family deleted simultaneously:
```
943781,943783,943799,943801,943819,943837,943841,943843,943849,943871,943903,943909,943913,943927,943931,943951,943967,943973,944017,944039,944071,944077,944123,944137,944143,944147,944149,944161,944171,944179,944233,944239,944257,944261,944263,944297,944309,944329,944369,944387,944389,944393,944399,944417,944429,944431,944453,944467,944473,944483,944497,944519,944521,944527,944533,944543,944551,944561,944563,944579,944591,944597,944609,944627,944651,944677,944687,944689,944701,944711,944717,944729,944731,944773,944777,944803,944821,944833,944857,944873,944891,944893,944897,944899,944929,944953,944963,944969,944971,945127,945137,945143,945157,945167,945179,945187,945199,945209,945211,945227,945229,945233,945289,945331,945341,945349,945359,945367,945377,945389,945391,945397,945409,945431,945433,945463,945473,945479,945481,945493,945547,945577
```
The actual prime immediately before it is 943777 and immediately after it 945587, so it grafts directly to the actual exterior. Its indexed mod-four bits match, and the depth-120 half-gap apex is 3. None of the eight earlier guards occurs in it or its graft. This proves the pair lower bound at 397 independently of the larger panel replay. The direct full panel at 397 also reproduced it at the same terminating rank and value for all fifteen pairs (41,848,434 transitions, peak 712,086).

**Matching upper bound at 397.** Keep the pair (779689,485449); among the seventeen composites in the new literal window, exactly these eight choices of a third guard certify the whole seed:
    944971, 945127, 945137, 945157, 945167, 945187, 945199, 945229.
For example (779689,485449,945157) is sufficient. The other eight candidates before the final late obstruction fail at rank 74592 with apex 3, and 944891 fails at rank 74608 with apex 2. These are all possible triples **extending this one pair**, not a classification of all triples at 397. Completeness for extensions follows from the same literal actual-exterior splice: a third guard outside its seventeen composites leaves the obstruction intact.

The 17-scenario complete triple panel passed 41,058,327 legal transitions, peak 712,086, 9,133,342 merges, 33 final states. Successful charts also transport the finite wall by the separate unchanged diagonal certificate.

## Replay
[Two-guard source](https://github.com/eliottcassidy2000/each-problem/blob/76c632cb495b22c3c30629f71263b141767478f9/gilbreath/code/two-guard-hybrid-panel-401.cpp): compile with g++ -O3 -std=c++20; run the three 401 batches described in its header. Restrict the second menu to the five winners for the independent 397 panel. For the triple panel use the same source with arrays of three guard addresses, exclude all three in each scenario's latest bound and per-edge mask, and pair the fixed two addresses with each of these seventeen composites:
    943927, 943973, 944171, 944483, 944597, 944627, 944891, 944971, 945127, 945137, 945157, 945167, 945187, 945199, 945229, 945433, 945493.
The same full integer right-diagonal keys and two shared suffix choices are retained. Direct verification of the common lower witness needs only the literal addresses above, the two exterior inequalities, the original index bits and elementary absolute differences.

These are sharp finite raw-data statements. No global recurring reset or infinite Gilbreath proof is claimed.
