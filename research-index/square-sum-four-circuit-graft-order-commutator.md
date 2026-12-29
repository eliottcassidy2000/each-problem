# Hidden trace distinguishes alternating and adjacent grafts on a four-cycle

Use the [tree-graft character blocks](https://github.com/eliottcassidy2000/each-problem/commit/120ed90507a9db21405ecb98c9012aa21941b2a4) and their [one-real-parameter form](https://github.com/eliottcassidy2000/each-problem/commit/f0700549f763345592c74ff37fcba9ad7ac9a49d). Let A,B be two grafts with nonzero-class values (s_A,n_A),(s_B,n_B). Then
```
hidden(ABAB) - hidden(AABB) = t³ h(h-e) (s_A n_B - s_B n_A)²,
t = 1/p, h=(p-1)/2, e=1[-1 is a nonsquare].
```
Thus for every p≥5 a leaf and a length-two pendant path give strict distinction. This compares hidden contributions only; a full factor also includes the three-state block and the common raw normalization.

In a nontrivial character block set X=D_A K, Y=D_B K and d=s_A n_B−s_B n_A. Since K²=tI and det K=−t, the commutator equals (D_A K D_B−D_B K D_A)K, has trace zero, and determinant −t d² |b_χ|². Hence tr(XYXY)−tr(X²Y²)=tr([X,Y]²)/2=t d² |b_χ|².

The sum of |b_χ|² off the trivial character is the squared Frobenius norm of the full square-to-nonsquare block less its trivial row sum squared. In each row the root counts sum to h, and have exactly e entries equal to one (when y=−x), with all other entries zero or two. Their squared sum is 2h−e before normalization. Therefore the sum of |b_χ|² is t²[h(2h−e)−h²]=t²h(h−e). Checked in 160 exact integer trace comparisons for p≤31 and four-by-four banks of positive class weights.
