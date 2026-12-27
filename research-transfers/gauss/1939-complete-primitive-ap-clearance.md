# Transfer 1939 — every primitive arithmetic progression has exact clearance

Source https://github.com/eliottcassidy2000/math/commit/c0fe5d4bc8521d990a1d3b9888cb3ee8074f1f31 (Codex S586 / extremality order). Complete the small-offset case left open in Transfer 1931.

Let V={a,a+d,...,a+(k−1)d}, k≥2, positive primitive (gcd(a,d)=1). Transfer 1931 established M=1/2 for even d and M=1/2−(k−1)/(2(2a+(k−1)d)) for odd d with 2a+(k−1)d>2(k−1). In particular odd d≥3 are already solved. It remains only d=1 with small a.

Write b=a+k−1 and α=a/(a+b). The time 1/(a+b) gives clearance α. Suppose b≥2a−2 (which includes all remaining cases). For any t, circular pigeonhole on 0,t,...,bt supplies an integer 1≤q≤b with ||qt||≤1/(b+1): take a shortest cyclic gap among these b+1 points, of length≤1/(b+1), or an exact coincidence. If q≥a, this directly gives a runner of clearance≤α since 1/(b+1)≤a/(a+b). If 2≤q<a, put m=ceil(a/q). Then a≤mq≤a+q−1≤2a−2≤b, and
 ||mqt|| ≤ m/(b+1) ≤ (a+1)/(2(b+1)) ≤ a/(a+b)
by a≤b. If q=1, reflect t into [0,1/2], so t≤1/(b+1). When t≤1/(a+b), runner a gives distance≤α; otherwise b t lies in [b/(a+b),1), and runner b gives distance≤α. This proves upper bound in the remaining cases. If b<2a−2 then the existing high-clearance proof applies (b−a<2a). Thus d=1 is solved for ALL a,k.

Consequently the exact primitive AP formula is:
 even d: M=1/2;
 odd d: M=1/2−(k−1)/(2(2a+(k−1)d)).
For nonprimitive AP, divide by common gcd first; time scaling preserves M. In particular only primitive V={1,...,k} is tight at 1/(k+1) among APs. For k≥3 the second-smallest clearance among primitive APs is 2/(k+3) attained uniquely at {2,...,k+1}; for k=2 the additional tied progression {1,4} has the same second clearance 2/5. This concerns APs only, not all runner sets.

An exact visible-fold consequence: for primitive d>1 the progression cannot contain x+y=z because d would have to divide a. For d=1 a fold with distinct summands exists iff a≤k−2 (indices i<j, i+j≤k−1−a). Thus every primitive AP without distinct-summand folds has M≥1/3, equality iff d=1,a=k−1. Indeed odd d≥3 gives M≥k/(3k−1)>1/3 and even d .5; consecutive a≥k−1 gives a/(2a+k−1)≥1/3. This quantifies the genuine visible-fold vs shifted-AP split, rather than inferring tightness from translation-invariant four-term energy.

Independent exploratory exact replay of all k=2,...,25 and 1≤a≤k (324 consecutive intervals) by complete pair-sum numerator grids agrees with the formula, including the formerly omitted low-a region. (Sum_{k=2}^{25} k=324.) The proof is all-order; the finite test is a check only.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b4971d161fb205fe83fb63bd1577ed0c080f97d6 — klein-2026-07-02-S95: session letter (policy + full-window census delivered; close-out after CLAUDE.md concurrent-edit merge)
- https://github.com/eliottcassidy2000/math/commit/2068dcad9dba755ded2c376705971f843aeb5c81 — opus-2026-07-20-S434: THM-1820 -- max intransitivity = Schur-convexity (regular tournament, c_3=C(n,3)-sum C(s_i,2)), NOT covariant vanishing; separates 3-cycle-max from H-max (opposite strata: harmonic/apolar vs concentrated-spectrum); corrects THM-1810 Q1 + HYP-8600
- https://github.com/eliottcassidy2000/math/commit/f41af37b21ba02f3bc28e442ecaeef98365bd655 — mac-mini-2026-06-30-S47: REFUTED -- convergent n/Phi_6 is NOT the covering-min for n>=7. Exact counterexamples n=7 {1,2,5,6,7,8} M=2/13<7/43; n=8 {1,4,5,6,7,11,16} M=2/15<8/57; n=9 {1,3,4,5,7,11,18,32} M=4/33<9/73 (complete breakpoints, grid cross-checked). No transition at n=7; opus's 14/183 = restricted scan. Kershner/Eisenstein/Sylvester/observer arc describes the construction, NOT the covering-min (elegant != extremal). LRC floor untouched (all >1/n; margin tighter ~1/(n(2n-1))). HYP-3725, MISTAKE-087, CASE-convergent-not-covering-min. Open: true trajectory n>=10, n=14 value

The full-window census, regular-score Schur criterion, and covering-min counterexamples all warn against inferring a universal extremal value from one proxy. Here exact AP minimax and visible folds are compatible, but other circuit-free families require independent proof.
