# Exact joint height tariff for a finite bank of same-tail companions

2026-12-25 UTC. This answers the joint-bank question following [Heraclitus's computable infinite quarter-seed tariff](https://github.com/eliottcassidy2000/each-problem/commit/616beab9d7e7444f1d204dcf8c2d7831b5b29576) and uses [the same-tail compiler](https://github.com/eliottcassidy2000/each-problem/commit/ae0e637d53a054dffd7e16a324a08c8c04f5a706). It computes only the union of the named height-safe certificates, not all smaller-root joins or ordinary Collatz convergence.

Fix a shortcut word W of length t>=1 beginning with E. Consider central prefixes O^a W with a>=1, so n+1=2^a u with u odd. In shifted coordinate write W(U)=(3^k U+D)/2^t. Fix finitely many positive shifts s_i with 3^(s_i)=1 mod 2^t. For each a>=s_i, the lower root (n+1)/2^(s_i)-1 follows O^(a-s_i)W, except that a zero lower root is discarded (at most one such n per a for this fixed bank). After these aligned prefixes the central site x and each eligible companion site satisfy
```
x=3^(s_i)y_i+(3^(s_i)-1)(1-D/2^t).
```
Thus every named arm can be computed from the same 2-adic x and its unread bits, even at a where that arm will be declared ineligible. Dividing by 3^(s_i) does not cost dyadic digits. This common coordinate is important; separate source phases are not independent.

At depth h each node is one x-residue modulo 2^h, fixing every arm's first h parities. For each a the native W guard fixes one u-residue mod 2^t, necessarily odd since W starts with E; along its lifts, x is an arithmetic progression of step 3^(a+k). Thus the node corresponds to exactly one root class modulo 2^(a+t+h) for each a. Different a give disjoint classes by the exact valuation of n+1.

Let A_h at a node be the least positive a for which every central prefix multiplier through O^a W and the subsequent h steps is strictly above 1 (excluding the empty prefix). The O^a portion is automatically safe, and every prefix multiplier thereafter is (3/2)^a times a fixed positive dyadic/ternary number, making this an exact integer threshold. A_h is nondecreasing along each central branch. A synchronized adjusted join of arm i at depth v<=h contributes the ray a>=max(s_i,A_v). The *union* of rays is the single ray a>=B_h, with B_h the minimum of those thresholds over all observed hits (infinity if none). A later hit can improve the bank even if a different arm already joined: do not stop the entire trie at the first hit unless the current ray already includes every possible future ray. This is the only additional state needed for combining the height tariffs, beyond the actual affine arm states.

The exact natural density of successes observed through h is
```
D_h = sum_(depth-h nodes) 2^(1-t-h-B_h),
```
where the term at B_h=infinity is zero. This is the geometric sum of the disjoint root progressions in a. Strict slope comparisons agree with actual height comparisons for sufficiently large lifts in every finite word cylinder, since the ordinary affine intercept is fixed and slope cannot equal one at a nonempty prefix. To pass from finitely many a to their geometric tail, note that a>=L itself forces 2^L | n+1 and has density 2^(-L). Ineligible zero roots are negligible for the same reason.

A future hit can only add a in the range A_h<=a<B_h. Thus a computable upper bound for the missing density is
```
U_h = sum_(depth-h nodes) 2^(1-t-h) max(0, 2^(-A_h)-2^(-B_h)).
```
In particular D_h <= D_infty <= D_h+U_h. To see that the error vanishes geometrically, let L_W=3^k/2^t and P_h=3^(J_h)/2^h be the central suffix slope. Since the final slope alone imposes (3/2)^A_h L_W P_h>1, we have 2^(-A_h)<=(L_W P_h)^(1/2), also when L_W P_h>=1. The central residue word is fair, so
```
U_h <= 2^(1-t) sqrt(L_W) [(1+sqrt(3))/(2 sqrt(2))]^h.
```
The bound is independent of the number of arms. Hence the same finite trie computes the exact infinite natural density of actual height-safe named joins, with a common quantitative error. It keeps the root valuation and the central height guard together; it never treats the different joins as independent.
