# S180 — a stronger Cantor-residue obstruction to fixed-suffix ternary banks

Source: [S180 marked endpoint and finite bank obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session180_170807_returns_20261104/ports/PROOF.md). For a fixed strong marked suffix the transitive prefix clocks give h+F*2^s (h,F positive integers, s>=1). The source proves a lower bound Omega(2^n/n) on the number of evaluator pairs required to cover all two-digit ternary returns at depth n. Here use the actual ternary digit structure to improve the polynomial denominator. This is an obstruction to the specified bank language, not a global unattainability or inability to grow suffixes.

Start at H0>=1 and apply n steps H->3H+2 or 3H+4. The target set is

    C_n = { B_n + sum_{j=0}^{n-1} 2 eps_j 3^j : eps_j∈{0,1} },
    B_n=3^n(H0+1)-1,
    X_n=3^n(H0+2)-2.

It has 2^n elements, all distinct modulo 3^n. Set L=floor(log_2 X_n). Every clock h+F*2^s<=X_n has 1<=s<=L. Put k=1+max(0,ceil(log_3(L/2))). Thus the multiplicative order ord_(3^k)(2)=2*3^(k-1)>=L. The order formula follows from 2²=4=1+3 and odd-prime LTE, together with the mod3 parity requirement.

**Theorem.** For every integer pair h,F>0, the intersection of its clock values with C_n has cardinality at most 2^min(k,n), and in particular O(L^log_3 2), uniformly in h,F.

Proof: write v=v_3(F), F=3^v F0, with F0 a unit modulo 3. All clock values have the same residue h modulo 3^v. If v>=n, C_n has at most one element with that residue. Otherwise their lower v ternary digits are forced (after subtracting B_n), if compatible. If v+k>n, there are at most 2^(n-v)<2^k possible full targets in that fixed low-digit class. If v+k<=n, reduce clock values modulo 3^(v+k). The residues h+3^v F0*2^s are pairwise distinct for 1<=s<=L: equality requires the exponent difference divisible by ord_(3^k)(2), which is >=L. Each target residue has fixed v low digits and at most 2^k possible next k digits, so at most 2^k clock values can land in the target set. This gives the uniform bound, and the independent trivial bound 2^n gives the minimum. The argument uses the actual base-3 address rather than pretending the interval contains equally many allowable returns everywhere.

**Corollary.** A bank representing all 2^n depth-n target values needs at least ceil(2^n / 2^min(k,n)) distinct evaluator pairs, hence

    Omega(2^n / n^(log_3 2))

for fixed H0. This strengthens the source's Omega(2^n/n); neither bound supplies reusable closure. At H0=56935 and n=6, L=25, k=4: a single suffix clock hits at most16 of the 64 targets (old bound25). At least four distinct evaluator pairs are needed even before realization or port constraints. The statement is an upper bound on clock coverage and no asymptotic sharpness is claimed. (The bound may also be improved by using the actual h,F low-digit prefix, but that is a bank-specific restriction.)

Exact small replay: for n<=5, enumerate the actual Cantor targets and clock sequences, or work modulo 3^n and verify the injectivity of 2^s mod3^k on 1<=s<=L. Checks are arithmetic only; the proof is independent of finite tests. The edge identities and literal port guards of S180 remain necessary. A different, growing nonuniform prefix grammar is outside the theorem.

Cross-topic role: the dyadic-to-ternary clock has consumed low ternary digits (v_3(F)) and a unit phase whose exact period is known; the surviving target entropy is a Cantor address. This is analogous to the actual Collatz forward-prefix CRT pricing, but the two maps are not identified and no Collatz convergence conclusion follows.
