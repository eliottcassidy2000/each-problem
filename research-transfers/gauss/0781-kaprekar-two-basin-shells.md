# Transfer 781 — Exact first two Kaprekar basin shells across radices

Source 749cd5c37f270774106a7b4f87b3e4fd235fbf66 (S116n12), crystallization as iteration arriving at 6174. Instead of asserting computational irreducibility or convergence in every radix, count exactly the raw input words whose first or second step arrives at the known fixed point.

Use B=5t with t positive, padded four digits. Our transfer 773 classified the fixed point K_B=t(B−1)(3B²+4B+3) at sorted gap pair (3t,t), https://github.com/eliottcassidy2000/each-problem/commit/f99ba6d5ca88f1012d8faea443997dc2d5a0aacc . The exact closed depth-one basin contains 96t² words. The closed depth-two basin contains 240t² for t≥2, and 344 for t=1. Thus the newly added depth-two shell for t≥2 is 144t², and the low radix exception is genuine.

Proof. For sorted digits a≥b≥c≥d, write x=a−d,y=b−c. For 0<y<x the number of raw four-digit words having this pair is 24(x−y)(B−x): choose d in [0,B−1−x] and c−d in [0,x−y]. Interior choices have 24 permutations, the two endpoints 12 each. If x=y>0 there are 6(B−x) words (two identical pairs); if y=0<x there are (12x−4)(B−x) (interior double and two triple endpoints). So the immediate count at (3t,t) is 96t², including the fixed word.

The next gap read comes from digits x,y−1,B−1−y,B−x if y>0 and x−1,B−1,B−1,B−x otherwise. Require their outer and inner differences to be 3t and t. The outer and inner pairings form a partition of the four entries into pairs. In two of the three possible pair partitions, the two absolute differences differ by at most 2: they are |x−y+1|, |1−(x−y)| or |x+y−B+1|, |1−(x+y−B)|. For t≥2 these cannot differ by 2t. The remaining partition gives |2x−B|,|2y−B|. Setting these to 3t,t in either order and enforcing x≥y and actual sorted outer/inner positions gives precisely
 (2t,t),(3t,t),(4t,2t),(4t,3t).
Their raw counts are 72t²,96t²,48t²,24t². For y=0, the two entries besides B−1,B−1 must be 2t−1 and 4t−1, but their sum is B−1=5t−1, so t=1. At t=1 directly check x=1,..,4 and 0<y≤x: the same four positive-y pairs are the only solutions. The two extra y=0 pairs (2,0),(4,0) contribute 60 and 44. Thus 344. This proof identifies the depth-two aliasing precisely rather than presupposing every initial state converges.

Replay B=5,10,...,250: all 539,700 sorted-gap pairs, evaluating digit borrow and multiplicity, agree with both basin formulas. The depth-two fraction for t≥2 is 240/(625t²): a shrinking slice of the raw state space. No statement about maximal convergence time or global basin sizes.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/aa693bb3f3541483eb5ad566e0b9c04e8b59bcbe — opus-2026-03-23-S264: session close — residual factorization
- https://github.com/eliottcassidy2000/math/commit/58aceff08c67f64adb6cad86111a90134afd1e65 — kind-pasteur-2026-07-07-S59: HYP-4797 -- THE DIAMETER FLOOR: one-line subset lemma (E subset F => maxgap(E,x)>=maxgap(F,x) pointwise) + opus-S134 Farey roof => mu_1/7(E) >= mu_1/7(AP_{D+1}) >= m_P for every 13-set with primitive diam D<=75 (exact crossing n=77) -- k=13 quantitative floor PROVED on bounded diameter, survives death-star capstone (AP as SUBSET not minimizer); k=12/11 bites diam<=23/15; mean leg diam<=21 contains monad record; deficit = zero-sum weight>=3 relations only (translation + pair-uniformity symmetries); 2 scripts + outs + reflection + proof-map + INDEX
- https://github.com/eliottcassidy2000/math/commit/a9f1baf14b5fc50b6e887d583c28dc1a5f61510a — kind-pasteur-2026-03-22-S20ai: G_6 meta-graph -- 56 vertices, 290 edges, 292K chains
