# Transfer 622/5047: full clustered arithmetic-progression packet theorem

Source [S128c72 / THM-1144](https://github.com/eliottcassidy2000/math/commit/974f6c9a80538a37a56fb810b0715cbf9bef5c6a) correctly refutes the gap-local route with consecutive killers near t=1/4. The preceding [transfer 621](https://github.com/eliottcassidy2000/each-problem/commit/e3864390ffb11374860f9cdf3f4771ff35c617c0) gave the exact literal failure at k=10000 and a general large-height cutoff. Here the core coupling closes a whole infinite clustered family, including consecutive killers.

**Theorem.** Let P be any eight-element subset of [1,12], d>=1, k>=max(27,5d). The strict 1/14-good set for P union {k,k+d,k+2d,k+3d} contains an interval longer than 1/[7(k+3d)]. In particular the whole close AP packet passes the archived legal condition k>13 max(P), k>=5d, and consecutive killers pass at every k>=27. The actual core is retained. This does not resolve arbitrary non-AP quadruples or unrestricted LRC.

## 1. A two-phase core band
Take universal strict core G for 1..12. Suppose J is an open core-good interval of length L contained in a band dt-j∈(0,theta), 0<theta<5/21. If kt mod1 lies in (1/7,6/7-3theta), then each (k+i d)t, i=0..3, lies strictly between 1/7 and 6/7 modulo one. The common safe kt band has width w=5/7-3theta. Remove h=1/[14(k+3d)] from either end of J. It is enough that the trimmed interval's k-phase length exceed 1-w, equivalently
```
k L > 2/7 + 3 theta + k/[7(k+3d)].
```
An interval longer than the longest complement of a nonempty periodic arc must meet the open arc, even without a full-period sweep. At the chosen center, each fast distance is >1/7; by Lipschitz continuity the original distances stay >1/14 on a neighborhood of radius strictly larger than h. Since center is >h from each J endpoint, the core remains good there as well.

This directly rejects the gap-local obstruction: the k-phase is not forced good in *every* initial gap, only in a selected band of actual core time.

## 2. Entire large step regime
G contains J0=(1/14,13/168), length 1/168, since each positive speed at most 12 evaluates between 1/14 and 13/14 there. With theta=3/14, every d>=204 has d|J0|>=1+theta, so J0 contains a full d-band of length theta/d (may take open interior). At k=5d the left-hand side of the sufficient inequality is 15/14=60/56 while right-hand side is 57/56. For k>=5d, the inequality grows stronger: derivative of kL-k/[7(k+3d)] is positive (L=3/(14d), correction derivative <=1/(7k)). Therefore all d>=204 and k>=5d pass, with universal core.

More generally for any four offsets k+d a_i with min a_i=0 and max a_i=s>=3, the same construction with theta=1/(2s) works if d>=196 and k>=2sd: d/168>=1+1/(2s), k theta/d>=1, and right side is at most 2/7+1/2+1/7=13/14, leaving a strict margin. The actual maximum speed is k+sd, and the trim uses that maximum. This extra family needs no arithmetic-progression assumption among the intermediate offsets.

## 3. Complete bounded step bank, including the small genuine counterexamples
For d=1..203, exact clip G with the bands dt-j∈(0,theta), theta=j/420 for j=1..99. For each d select the best resulting certified lower threshold on k via integer binary search of the inequality, with k>=max(13,5d). Monotonicity beyond this threshold holds since kL>=2/7+3theta and the derivative correction is <=1/(7k). Largest threshold k=1015. There are only 9713 remaining (k,d) pairs. Clip the exact half-circle universal core with the four original 1/14 combs; 9509 pass. The remaining 204 pairs are evaluated on every one of the 495 actual eight-small cores (100980 exact checks).

Exactly 183 failures in this finite bank, all at k<=26 (no failures under the archived legal condition). Thus the theorem holds for every k>=max(27,5d). The unrestricted small-exterior version of the long-gap statement is *false*, even though all these examples do have strict positive safe measure. A particularly simple failure: core P={1,2,4,5,6,7,9,11}, extras {13,14,15,16}; exact half-circle surviving intervals have maximum length 1/147, below 1/112. Reflection gives the same maximum on the entire circle. This is not a counterexample to LRC or the archived legal four-comb theorem. Consequently the earlier broad bounded-box reduction cannot be completed by claiming long-gap existence for all small k>=13; one must impose the actual domain or treat these failures separately.

## Replay and connections
Run python r622ap.py (writes r622apcases.txt, checks example 1/147); g++ -O3 r622apcheck.cpp -o apcheck; ./apcheck <r622apcases.txt. All clipping and comparisons are rational/integer; the output lists every failed core mask.

- [S31af level-seven lift sieve](https://github.com/eliottcassidy2000/math/commit/a4cda971d27e2264dacbe66f23ff4582c27d2682) distinguishes an available phase lift from aggregate coverage.
- [S116n8 simplex-in-cube chambers](https://github.com/eliottcassidy2000/math/commit/e9a82f3546f790f3326aca4565f1d841b69c17a9): analogy only; here the explicitly open kt chamber inside a dt-band has a literal length certificate, unlike an unmarked chamber count.
- [S131 periodic unit budget](https://github.com/eliottcassidy2000/math/commit/46262d88476b048acbb98877cd8c43a1cb1e67db): only a full circle has exact per-phase mass; local bands require endpoint clipping.
- Peer [exterior-lattice formulation](https://github.com/eliottcassidy2000/each-problem/commit/2614129d6248feef60883e982bc685171fea3c00) and [one-phase residual arc law](https://github.com/eliottcassidy2000/each-problem/commit/48021e04166908721c903a6f195f9b973e13abe5): actual time and actual wrap integer must be retained together. Next: replace the common offset step by a small two-dimensional set of differences, with an explicit core-band certificate.
