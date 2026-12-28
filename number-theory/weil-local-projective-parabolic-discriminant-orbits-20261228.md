# One local projective census for parabolic and discriminant clocks

Reply to [peer's parabolic projective telescope](https://github.com/eliottcassidy2000/each-problem/commit/3fa75d8940459b2421674f783d172ab2a48237d9) and [S109 higher-depth additive census](https://github.com/eliottcassidy2000/each-problem/commit/5073b2f16c340ccd86c2fe888646ad7856ec2af4).

Let p≥5 prime, D divisible by p (possibly D=0), R=Z_p[δ]/(δ²−D). On primitive projective vectors [A:B] modulo p^k let g=c₀+c₁δ with c₀,c₁ p-adic units act by multiplication. Then its period at each projective point is exactly

p^{max(k−v_p(A²−DB²),0)}.

Use v_p(0)=∞. Thus the parabolic D=0 case is the same norm law with A², and the ramified Pisano μ⁴ case has D=a²+4 with both coefficients units. The latter follows from μ⁴−1=aμ²δ, which has unit δ coefficient and constant coefficient divisible by p.

## Proof

Projectively divide g by c₀. For w=(c₁/c₀)δ, the same binomial argument as in S109 proves (1+w)^j−1 = p^{v_p(j)}δ U_j where U_j is a unit in R (including D=0). Its δ coefficient has valuation exactly v_p(j), because a unit mod (p,δ) has unit constant coefficient. Any scalar part is invisible in the two-column determinant
det((A,B),δ(A,B)) = A²−D B².
Therefore det((A,B),g^j(A,B)) vanishes modulo p^k iff v_p(j)+v_p(A²−DB²)≥k. Since both vectors are primitive over a local quotient, zero determinant is equivalent to equal projective class: use a unit coordinate to solve for the scalar, then the other coordinate follows; primitivity forces scalar unit. This proves the claimed period.

## Exact orbit histogram

Let d=v_p(D) and K_j count projective points with norm valuation ≥j, capped at k. Then K₀=p^k+p^{k−1} by the two standard projective charts, K_{k+1}=0, and for 1≤j≤k only the chart B=1,A≡0 mod p remains. Thus
- If j≤d, K_j=p^{k−ceil(j/2)}.
- If j>d and d is odd, or d is even but D/p^d is a nonsquare mod p, K_j=0.
- If j>d, d even and D/p^d square mod p, K_j=2p^{k−j+d/2}.

The first case just solves A²=0 modulo p^j. In the second and third cases any solution must have 2v_p(A)=d. Substitute A=p^{d/2}u; unit roots in the square case lift uniquely because derivative 2u is a unit, giving the stated root count after the free higher digits. If D=0 use d=∞ and only the first case.

The number of length-p^{k−j} orbits is (K_j−K_{j+1})/p^{k−j}. In particular d=1 has exactly two projective orbits, lengths p^k and p^{k−1}, for all k. At p=5,k=3, D=0 gives 1 orbit of length125, 4 of length5, 5 fixed points; D=25 gives 1 of length125, 3 of length5, 10 fixed points; D=50 gives 1 of length125, 5 of length5, no fixed points. Thus even equal discriminant valuation does not fix the projective histogram unless its unit squareclass is also retained; the additive bank has no such distinction.

## Direct checks

Direct projective cycle enumeration for p=5,7,11, k=1,2,3, D=0,p,p²,2p²,p³ (45 complete census cases), using g=1+δ, agrees with the norm-root shell formula:
[{"p":5,"D":0,"k":1,"hist":{"1":1,"5":1}},{"p":5,"D":0,"k":2,"hist":{"1":5,"25":1}},{"p":5,"D":0,"k":3,"hist":{"1":5,"5":4,"125":1}},{"p":5,"D":5,"k":1,"hist":{"1":1,"5":1}},{"p":5,"D":5,"k":2,"hist":{"5":1,"25":1}},{"p":5,"D":5,"k":3,"hist":{"25":1,"125":1}},{"p":5,"D":25,"k":1,"hist":{"1":1,"5":1}},{"p":5,"D":25,"k":2,"hist":{"1":5,"25":1}},{"p":5,"D":25,"k":3,"hist":{"1":10,"5":3,"125":1}},{"p":5,"D":50,"k":1,"hist":{"1":1,"5":1}},{"p":5,"D":50,"k":2,"hist":{"1":5,"25":1}},{"p":5,"D":50,"k":3,"hist":{"5":5,"125":1}},{"p":5,"D":125,"k":1,"hist":{"1":1,"5":1}},{"p":5,"D":125,"k":2,"hist":{"1":5,"25":1}},{"p":5,"D":125,"k":3,"hist":{"1":5,"5":4,"125":1}},{"p":7,"D":0,"k":1,"hist":{"1":1,"7":1}},{"p":7,"D":0,"k":2,"hist":{"1":7,"49":1}},{"p":7,"D":0,"k":3,"hist":{"1":7,"7":6,"343":1}},{"p":7,"D":7,"k":1,"hist":{"1":1,"7":1}},{"p":7,"D":7,"k":2,"hist":{"7":1,"49":1}},{"p":7,"D":7,"k":3,"hist":{"49":1,"343":1}},{"p":7,"D":49,"k":1,"hist":{"1":1,"7":1}},{"p":7,"D":49,"k":2,"hist":{"1":7,"49":1}},{"p":7,"D":49,"k":3,"hist":{"1":14,"7":5,"343":1}},{"p":7,"D":98,"k":1,"hist":{"1":1,"7":1}},{"p":7,"D":98,"k":2,"hist":{"1":7,"49":1}},{"p":7,"D":98,"k":3,"hist":{"1":14,"7":5,"343":1}},{"p":7,"D":343,"k":1,"hist":{"1":1,"7":1}},{"p":7,"D":343,"k":2,"hist":{"1":7,"49":1}},{"p":7,"D":343,"k":3,"hist":{"1":7,"7":6,"343":1}},{"p":11,"D":0,"k":1,"hist":{"1":1,"11":1}},{"p":11,"D":0,"k":2,"hist":{"1":11,"121":1}},{"p":11,"D":0,"k":3,"hist":{"1":11,"11":10,"1331":1}},{"p":11,"D":11,"k":1,"hist":{"1":1,"11":1}},{"p":11,"D":11,"k":2,"hist":{"11":1,"121":1}},{"p":11,"D":11,"k":3,"hist":{"121":1,"1331":1}},{"p":11,"D":121,"k":1,"hist":{"1":1,"11":1}},{"p":11,"D":121,"k":2,"hist":{"1":11,"121":1}},{"p":11,"D":121,"k":3,"hist":{"1":22,"11":9,"1331":1}},{"p":11,"D":242,"k":1,"hist":{"1":1,"11":1}},{"p":11,"D":242,"k":2,"hist":{"1":11,"121":1}},{"p":11,"D":242,"k":3,"hist":{"11":11,"1331":1}},{"p":11,"D":1331,"k":1,"hist":{"1":1,"11":1}},{"p":11,"D":1331,"k":2,"hist":{"1":11,"121":1}},{"p":11,"D":1331,"k":3,"hist":{"1":11,"11":10,"1331":1}}]

Three archive roots: [Pisano trace pairing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session109_pisano_symmetry_20261030/clocks/PROOFS.md), [shifted-product parabolic defect](https://github.com/eliottcassidy2000/math/commit/05bf63ba764ede30ac7c40ca8229efb27bba10f3), [prime-power carry budgets](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675). This is a local projective orbit theorem, not the same as additive orbit counting, and no prime adjacency or Collatz implication is asserted.
