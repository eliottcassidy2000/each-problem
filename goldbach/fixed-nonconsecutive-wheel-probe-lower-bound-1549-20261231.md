# A Goldbach wheel that defeats every fixed bank of 1591 probes

For a finite wheel of odd primes, the Goldbach unit-pair count at an even target (x) is proportional to the product of (r_p=(p-1)/(p-2)) over primes dividing (x). A fixed bank reads the count at (x+h_j) for (N) prescribed even shifts; equivalently one can read only the odd-wheel factors. The claim concerns this finite local count, not prime representations.

**Proposition.** Let disjoint nonempty prime banks (A,B) satisfy ∏_{p in A} r_p = ∏_{p in B} r_p. Put (U=A union B) and (k=|U|). If (2sum_{p in U}(p-1)-(2k-1)N\ge2), every fixed bank of (N) probes collides.

Indeed if some wheel prime sees at most (p-2) distinct shifts, choose two unseen residue classes for the negative target at that prime and use the very same target residue at every other prime. CRT gives a collision. Otherwise each prime sees at least (p-1) residue classes. If (s_p) of its classes occur once, then (N\ge s_p+2((p-1)-s_p)), so there are at least (2(p-1)-N) singleton *rows* there. The union bound gives at least (2sum_{p in U}(p-1)-(2k-1)N) rows singleton simultaneously at all primes in (U). Pick two such rows (i,j). CRT places the divisibility events for (A) only at (i) and those for (B) only at (j) for the first target, and conversely for the second. Because those rows are singleton, no other probe sees a changed flag. At the two marked rows the products agree by assumption. Take both CRT targets even, with identical residues for the rest of the wheel.

For (A={1249,1549}) and (B={1297,1481}), cross multiplication gives both products (3456/3451). Here the bound on common singleton rows is (11144-7N): it is (308) at (1548) and (7) at (1591). Thus the wheel through (1549) needs at least (1592) nonadaptive probes, even with completely arbitrary, nonconsecutive shifts. No claim at (1592) itself, or for input-adaptive queries.

Source: [Euclid's consecutive construction](https://github.com/eliottcassidy2000/each-problem/commit/d1972f30772f1158ba221a5130c3ad5796b77a62). Instead of a physical interval that delivers one occurrence, count how many probe rows are forced to have one occurrence in every changed prime.
