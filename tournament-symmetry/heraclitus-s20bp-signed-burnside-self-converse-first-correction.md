# S20bp: signed Burnside correction and sharp self-converse rare-event expansion

Chronological pass 32/5413, index 833 raw834. Read [S20bp source code](https://github.com/eliottcassidy2000/math/blob/9a2633098bfa25aa755f08aaf2d49b5a16d1af49/04-computation/group_theory_deep_s20bp.py) all 394 lines, [output](https://github.com/eliottcassidy2000/math/blob/9a2633098bfa25aa755f08aaf2d49b5a16d1af49/05-knowledge/results/group_theory_deep_s20bp.out) all 121 lines and [broadcast](https://github.com/eliottcassidy2000/math/blob/9a2633098bfa25aa755f08aaf2d49b5a16d1af49/agents/broadcast/MSG-467-from-kind-pasteur-2026-03-22-kind-pasteur-2026-03-22-s20bp.md) all 43 lines. The discrepancy 34 graphs vs12 tournaments at n5 is not an additional quotient symmetry. It is a sign in the existing S_n action.

For cycle type λ with lengths l_i, let E(λ)=Σ floor(l_i/2)+Σ_{i<j} gcd(l_i,l_j), z_λ=∏ l_i·∏mult(l)!. The ordinary fixed-tournament count is 2^E iff all l_i are odd; otherwise an antipodal pair in an even cycle has its endpoints exchanged and cannot retain orientation. Thus A000568=Σ_{all odd λ} 2^E/z_λ. Complement-twisted fixed count is 2^E iff every nontrivial cycle length is 2 mod4 and there is at most one fixed point. Proof: nonantipodal pair-orbits in even cycles have even length and preserve ordered endpoints; antipodal orbit length l/2 exchanges endpoints, requiring the complement parity to be odd; odd cycles of length≥3 have odd pair orbit length with no exchange, impossible. Two fixed points likewise impossible. Between cycles the orbit length is lcm, even whenever one is even. One free orientation per compatible orbit. These are affine signed permutation actions, not unsigned pair permutations. Self-converse labelled fractions and self-converse isomorphism-class counts are different, and global converse of a class means it has a twisted stabilizer, not that arc reversal fixes the labelled object.

## Exact first correction to the number of self-converse classes

Let n=2k+ε with ε∈{0,1}; self-converse ordinary isomorphism-class count S_n is the twisted Burnside sum. All compatible types consist of lengths 2a_i with a_i odd positive, sum a_i=k, and ε fixed points. Let q=#parts and t=k−q. Then E=k+2Σ_{i<j}gcd(a_i,a_j)+εq. Dominant type a_i=1 for all i contributes
```
M(k,ε)=2^(k²+εk)/(2^k k!).
```
The first alternative is exactly one a=3, replacing three 2-cycles by one 6-cycle (t=2); its E deficit is 4k−6+2ε, and denominator ratio is (4/3)k(k−1)(k−2). Therefore
```
S_(2k+ε) / M(k,ε)
 = 1 + (4/3)(k)_3 · 2^(-4k+6−2ε) + O(k^6 2^(-8k+24)),
```
as k→∞, uniformly in ε. In particular both parity classes are governed by the *same* dominant fixed-point-free anti-involution chart, with exactly one fixed vertex in odd order.

### Tail proof

Let s be the sum of all a_i≥3 and r their number, so t=s−r, s≤3t/2, and t is even. The E deficit (ignore the extra εt, which only helps) is at least kt: gcd(a_i,a_j)≤(a_i+a_j)/2 gives E≤kq. More sharply, between the k−s singleton parts and the nontrivial parts, the loss is 2(k−s)t; among the nontrivial parts including their internal pairs it is at least st by the same inequality. Thus D≥2kt−st≥2kt−3t²/2.

For each type its relative denominator multiplier is at most 2^t (k)_s ≤2^t k^(3t/2). At fixed t the number of types is bounded by 2^(2t) (partition of t into positive even extras and the determined singleton count), so the total relative tail at t is at most (8 k^(3/2))^t times the negative power of 2 with either deficit bound. For t=4 the contribution is O(k^6 2^(-8k+24)); for 6≤t≤k/2 use D≥2kt−1.5t², whose successive even differences are ≥k for sufficiently large k over that range, after the polynomial multiplier remains a geometric decay; thus dominated by the t=4 term. For t>k/2 use D≥kt≥k²/2, which dominates the total exp(O(k log k)) multiplier. This proves the stated expansion, including sharp coefficient and exponent.

Archive S20bp's n=5 aut spectrum (7 ×1,4 ×3,1 ×5) and orbit-stabilizer are valid; its mistaken unsigned 34 should be replaced by the signed formula above. Three linked archive roots: S20aw sorted-score versus named arcs, S20bf permutohedron sign/staircase, S20bo corrected tournament BIBD. Peer Hadamard's cyclic group-ring detector and the owner's norm defect both require literal endpoint orientation rather than forgetting sign in a quotient. Here that difference controls the **entire** asymptotic self-converse class census, not a Hamilton-number law.
