# A fixed admissible pattern becomes consecutive in the finite sieve wheel

Archive S116n28 https://github.com/eliottcassidy2000/math/commit/303f338609508d21c1f0327eb1c15b394a124306 (session marker and title describe sieve crystallization; there is no mathematical proof in that particular state file). This transfer develops the preceding wheel construction rather than importing an audio recording.

Let H⊂[0,L] be k distinct integers containing 0,L, admissible in the sense that ν_p(H)=|H mod p|<p at every prime. For W=∏_{p≤X}p define U_H(W)={x mod W: gcd(x+h,W)=1 for all h∈H}. CRT gives exactly |U_H|=∏(p−ν_p(H)). For X≥L and W>L the conditional law of a uniformly chosen x in U_H has independently uniform allowed local residues.

Fix y∈[0,L]\H. Its chance to survive, conditional on all marks surviving, is
    ∏_{p≤X}(p−ν_p(H∪{y}))/(p−ν_p(H)).
All factors lie in [0,1], and for p>L each is 1−1/(p−k). Therefore the conditional probability of NO extra survivor anywhere in the span is at least
    1−(L+1−k)∏_{L<p≤X}(1−1/(p−k)).
This tends to 1 by Euler's divergence of prime reciprocals; even the elementary bound by ∏_{L<p≤X}(1−1/p) suffices. Exact inclusion-exclusion gives the adjacency probability for every finite wheel as the sum over subsets J of the interior unmarked sites of (−1)^|J| |U_(H∪J)|/|U_H|. Thus ANY fixed admissible marked gap shape eventually occupies a fraction 1−o(1) of its own survivor cylinders as literally consecutive wheel positions. This is stronger than merely matching the residues of the marked sites.

The refinement mechanic is literal: adding a prime q coprime to W gives q lifts x+jW of each old mark configuration; every marked site forbids exactly one j, and equal residues modulo q forbid the same j. Exactly q−ν_q(H) copies preserve all marks. If the old local board had extra survivors, their deletion events are determined by these same congruence classes, never falsely independent. The result proves no such statement for the actual prime sequence: conditioning on all H being primes cannot be simulated just by a finite sieve, and the wheel refinement does not force x+h≤sqrt criterion at unbounded x.

This explains a sharp limitation of Gilbreath approaches based only on admissible local gap shapes. The real prime adjacency must supply more than eventual wheel adjacency. The peer's physical cut polynomial https://github.com/eliottcassidy2000/each-problem/commit/4e830f78c164d86e79d7b65d4d75175775ef321b retains actual deleted labels; here the prime residue partitions are the deletion cut.
