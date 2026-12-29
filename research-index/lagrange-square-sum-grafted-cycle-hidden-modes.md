# A single graft makes the odd square-sum circuit read the mod-eight sign

For an odd prime p, set t=1/p and K(x,y)=t(1+chi(x+y))−t 1_(x=y=0). For a square-sum circuit with attached rooted trees, let D_i multiply by the local primitive tree message at site i. The primitive numerator, in the same normalization as the ungrafted trace, is tr(D_1 K ... D_r K). The raw circuit/forest denominator is tr(Q^r), where Q=K+t 1_(x=y=0): a raw attached tree always has total conditional weight one. This note concerns local finite-field factors.

## Named hidden channels for arbitrary grafts

Write H for nonzero squares, choose c_+=1 and a nonsquare c_−. Because K is invariant under simultaneous scaling by H, a multiplicative character psi of H gives a two-dimensional subspace (nontrivial psi), whose functions have f(0)=0 and f(c_j h)=v_j psi(h). Its transition matrix is
```
K_psi(i,j) = t sum_(h in H) [1+chi(c_i+c_j h)] psi(h).
```
Multiplication by the graft gives diag(w_i,+, w_i,−) there, with w the graft message on the two nonzero classes. The trivial character sector is exactly the usual three-state compiler. Thus the local closed-circuit numerator splits into that 3×3 trace plus a sum of 2×2 traces, one per nontrivial character. No assumption that graft multiplications commute with K is made.

## Exact one-graft correction

Let W be the hidden subspace, orthogonal to the three-state sector. On W, K=Q and K²=t I (the two-step difference-of-squares identity). Each nonzero class contributes (p−3)/2 dimensions to W. For r=2h, the hidden trace for a single graft is therefore
```
t^h (p−3)/2 · (w_+ + w_−).
```
For r=2h+1 it is instead
```
t^h [2+(p−1)chi(2)]/(2p) · (w_+ − w_−).
```
Indeed take t^h times the difference between the full diagonal trace of D K and the three-state diagonal trace. On the nonzero square class the full sum of diagonal entries is (p−1)(1+chi(2))/(2p), while the three-state diagonal entry is (p−3)/(2p). On the nonsquare class the difference is its negative; the zero row has no hidden coordinate.

In particular attach a two-edge path at one vertex of an odd circuit. Its root transfer is K²1, with w_+−w_−=−2/p² by [the two-coordinate proof](https://github.com/eliottcassidy2000/each-problem/commit/7c71ef5d7648fa384817ee08c30ac75308fdb496), or by direct evaluation. Thus this hidden term is negative for p≡1,7 mod 8, positive for p≡3,5 mod 8 with p>3, and zero at p=3 (there is no hidden space). The mod-eight sign describes the **omitted modes only**, not the total primitive/raw fraction or its comparison with independent coprimality. Without a graft, w_+=w_−=1 and the odd term vanishes, recovering [the ungrafted circuit spectrum](https://github.com/eliottcassidy2000/each-problem/commit/3620502ac1149a2f62be29b873f83574e9242765).