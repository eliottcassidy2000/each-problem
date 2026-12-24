# S6299: Sharper rational defect tariff for pentagon core absorption

Source: [pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/conjectures_io_defective_pentagon_absorption_20261129/README.md). Transfer to each-problem, 2026-12-24.

Improve the archive's sufficient defect inequality 15s+37Δ≤a without changing the decoder. For normalized type weights w_i let e_i=w_iw_{i+1}, t=min(w_i+w_{i+1})≤2/5. The inherited cut lemma gives ∑e≤min(1/4,(2−5t+5t²)/4) and min e≤t²/4. Assign minimum probability p=27/200 to every one of the five cuts and put the remaining 1−5p on a minimum-product pair. Expected uncut mass is bounded by
 p min(1/4,(2−5t+5t²)/4)+(1−5p)t²/4.
For t≤t0=(5−√5)/10 it is increasing, and at t0 it is <1/25: use t0²=(3−√5)/10<191/2500 to bound p/4+(1−5p)t0²/4<.04. On [t0,2/5] expression is convex (sum of positive quadratic coefficients), hence bounded by its endpoints, with equality 1/25 at 2/5. Thus the same cut distribution works with every cut probability at least 27/200>2/15.

Every bad satellite in the archived decoder pays at least a/2 missing intended contacts, each saving at least p in expectation; incompatible core contacts cost ≤Δ[1+2(1−2p)]=(3−4p)Δ, because either of the two route-edge cuts separates a distance-two contact. Incompatible satellite contacts cost ≤s per bad endpoint. Therefore the sufficient condition improves to
  400s +984Δ ≤27a.
It implies a>2Δ (a>0), preserving all common-neighbor assumptions of the original decoder. For complete core Δ=0, s≤27a/400 instead of a/15. For balanced equal sizes, s/N≤27/2027 instead of 1/76. The same five-cut algorithm works. This remains a pentagon-core criterion for Erdős23, not a global theorem. Euclid's exact canonical equality intervals (57ce3304da8756720a58854f6486a688fef85268) likewise improve an endpoint guard without solving the unrestricted runner conjecture.
