# S13 transfer: complete weakened-measure gate, exact isolated-component census

Transfer 546/5399 logical 2828, kind-pasteur:2026-07-02:S13, pinned [7003063cc176065a255bff419b886ed81fa07283](https://github.com/eliottcassidy2000/math/commit/7003063cc176065a255bff419b886ed81fa07283). Actual [LRCGoodPipeline.lean](https://github.com/eliottcassidy2000/math/blob/7003063cc176065a255bff419b886ed81fa07283/04-computation/lean/TournamentH7/TournamentH7/LRCGoodPipeline.lean) was read along with the diffF source patch. The archived positive length theorem is sound, but it correctly misses the isolated good points of {1,...,13}. Here is an exact correction that uses only a slightly lower radius and the same good-region machinery, with no false positives.

## 1. Zero-cell classification

Let S be any finite nonempty set of positive integer speeds, M=max S, f(t)=min_{v in S} ||vt|| on the circle. List all zeros (all reduced k/v) of f. Between two consecutive distinct zeros each distance tent is concave: there are no integer cusps in the open cell, only possible half-integer maxima. A minimum of concave functions is concave (intersect hypographs). As the tents have nonzero slopes and finitely many pieces, f has no constant subinterval. It is zero at both endpoints and positive inside; hence it has a unique local peak in this zero cell.

For a given cell take any interior point, and k_v=floor(vt), constant on that cell. Then its exact closed safe interval at h>0 is
  [ max_v (k_v+h)/v , min_v (k_v+1−h)/v ],
retained iff its endpoints are ordered, including equality. No other zero cell can connect to it because that intervening zero is unsafe at h>0. The same formula produces positive half-open regions with identical measure. When endpoints agree a singleton is a genuine closed witness.

At the local peak, either f=1/2, or two active linear slopes have opposite signs, so
  v_i t−k_i = k_j+1−v_j t .
Thus t=(k_i+k_j+1)/(v_i+v_j). The peak value lies in (1/s)Z, where s=(v_i+v_j)/gcd(v_i,v_j). This is the *local* version of the known global pair-sum ruler: no stationary interval or spurious local minimum between zeros can defeat it.

## 2. A complete two-measure gate (even on tight rows)

Take target h=1/n, n>=2. Define b0=max of 0 and, over all distinct v_i,v_j, (ceil(s/n)−1)/s with s as above. This is strictly less than h. Let b=(h+b0)/2>0. These values are exact rational computations from the speeds; no search over t is needed to choose the gate.

Every local peak is either below h and therefore <=b0, or is >=h. Consequently in EACH zero cell:
  closed h-good set nonempty iff b-good set has positive length.
Thus S has a closed lonely time at threshold h iff the archived length engine at b returns strictly positive length. There is no implication from arbitrary positive measure at a smaller radius; b is chosen by the actual candidate peak-denominator bank.

The gate is robust. If there is a closed h witness, the M-Lipschitz bound from the archive gives
  length({f>=b}) >= 2(h−b)/M = (h−b0)/M.
If no witness, the length is zero. Since s<=2M−1 for distinct speeds, h−b0>=1/[n(2M−1)] (one-speed case is immediate), so certified additive evaluation error <1/[2n M(2M−1)] suffices to distinguish the two. This reduces the exact closed feasibility test to a separated measure dichotomy. It is not an unconditional positive lower bound at h itself.

Each positive component at b identifies its unique zero cell. Choose its midpoint, recover k_v by floor, then use the explicit interval formula at h. The resulting midpoint, or the sole endpoint if equal, is a rational witness admissible for the original ratWitnessOK gate. This closes the source's point extraction issue even though the first length computation was weakened.

**Component census without isolated-point enumeration**: after normalizing/merging raw interval lists, count their positive components C_b and C_h. Then C_b is exactly the number of all closed good components at h (positive or singleton), and C_b−C_h is exactly the number of isolated good points. This works even when the h measure is zero. An arbitrary raw unnormalized list count is not a topology read; merge adjacent pieces first and ignore zero-length pieces. Because b>0, genuine components remain separated by speed zeros.

For S={1,...,13}, h=1/14, b lies strictly between the largest candidate subthreshold peak and h. The weakened gate reports six live components; h itself has zero length and all six are isolated, precisely the six primitive times j/14. Thus the archive's tight AP failure becomes a finite positive gate.

## 3. Additional sharp width tariff between the actual named endpoints

Suppose a positive component at h=1/n has left owner v, right owner w, and write g=gcd(v,w), a=v/g, c=w/g. Its length is
  [ v(n l+n−1)−w(n k+1) ]/(n v w)
for actual k,l integers. The numerator divided by g is congruent to −(a+c) mod n. Hence its positive width is at least
  [positive residue of −(a+c) mod n]/[n lcm(v,w)].
Here positive residue lies in 1..n (zero is replaced by n). This is a sharper named endpoint denominator tariff than 1/[n lcm(v,w)], especially for the opposite-contact primitive pair sums divisible by n. Example v=w gives the exact width (n−2)/(nv) for its own uninterrupted safe band; a=c=1 has positive residue n−2 for n>=3. No assertion that the arithmetic lower bound is attained by every multi-runner family.

## 4. Exact replay

All 1023 nonempty subsets of [1,10] were tested for thresholds 1/2,1/3,1/4,1/5,1/(|S|+1),1/14, including repeated threshold trials: 6,138 configurations, 118,074 exact rational zero-cell tests. The cellwise equivalence holds in every case; 3,817 nonempty and 2,321 empty configurations; 445 nonempty configurations have zero measure at h; 3,812 isolated components across the trials. The theorem applies at any number and size of speeds, not just this finite test. The AP13 and GW-style replacement examples also pass.

Historical and peer crosswalk:
- [THM-668 pair-sum ruler structure](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-668-pair-sum-ruler-witness-structure.md) gives the global rational critical value. The zero-cell version and exact threshold separation now make a *complete* positive measure gate.
- [THM-613 margin–measure slope bridge](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-613-margin-measure-slope-bridge.md) gives the Lipschitz fattening, here priced in terms of an actual finite denominator bank.
- [The survival-function tangent archive](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-lonely-measure-is-a-survival-function-and-the-union-bound-is-its-tangent-at-zero-macmini-S93.md) already reads a one-sided derivative at an atom; here the normalized component difference returns the literal count of isolated points without weighting them by contact slopes.
- Cauchy's [complete single-replacement tightness criterion](https://github.com/eliottcassidy2000/each-problem/commit/c6ba98f18ec0454526fc5f1709b2285ffe3b111c) gives new tight infinite families, for which the new gate still works. No generic positive original-radius measure is claimed.

The S13 pipeline can now be made complete for each concrete input by a computable radius shift; the universal all-family quantifier is still the open LRC problem. No kernel rebuild or universal proof claimed.
