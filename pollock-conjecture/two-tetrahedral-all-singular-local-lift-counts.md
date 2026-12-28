# Exact singular-lift counts for every local two-tetrahedral target

Extends [sharp two-summand local sufficiency](https://github.com/eliottcassidy2000/each-problem/commit/985160e51dff431e24318918f07ba6a933314263) and [Euler's exact zero-target count](https://app.slack.com/archives/C0CR5PHT4LR/p1798489830190889). This identifies the COMPLETE singular local correction for arbitrary N, including targets close to but not equal to a critical value.

Fix p≥5 and f(x)=x³−x; the equation is f(x)+f(y)=G=6N, with N∈Z_p. Write χ for the Legendre symbol. Let R_k(G) count ordered pairs mod p^k. Every smooth mod-p solution lifts to p^(k−1) solutions modulo p^k. The only potentially singular residues occur when both derivatives vanish: 3x²=3y²=1. They exist only when χ(3)=1 and give precisely G≡0 or G²≡16/27.

Define two exact local correction counts for u,v restricted to pZ_p modulo p^k, with t=v_p(δ)≥1 (including t=∞):

Split product uv=δ:
- if t≥k: S_p(k,t)=p^(k−1)[1+(k−1)(p−1)];
- if 1≤t<k: S_p(k,t)=(t−1)(p−1)p^(k−1).

Inert norm u²+v²=δ when χ(−1)=−1:
- if t≥k: I_p(k,t)=p^(2 floor(k/2));
- if t<k and odd: I_p(k,t)=0;
- if t<k and even: I_p(k,t)=(p+1)p^(k−1).

For the split product, if v_p(u)=i, 1≤i≤k−1, the number of such u is (p−1)p^(k−i−1), and the product equation gives p^i choices of v provided the required valuation holds; also u=0 contributes p^(k−1) only when δ≡0. This proves S. For the inert norm, its valuation on a nonzero pair is twice the minimum coordinate valuation because −1 is nonsquare. For t≥k both coordinates must be divisible by p^ceil(k/2). For t=2s<k, divide by p^(2s); the unit norm equation has p+1 solutions mod p and each lifts in p^(k−2s−1) ways. Restoring p^s free higher digits in each coordinate gives I.

## A. Zero-residue targets G≡0 mod p

Put b=1+χ(3). There are 2p−χ(−3)−b affine solutions mod p, since the equation factors as (x+y)(x²−xy+y²−1), and the line and conic intersect at exactly b points. At those b transverse crossings the two factors themselves provide local coordinates: their Jacobian determinant at (a,−a) is −6a, a unit. The p-adic inverse function theorem gives a bijection on the whole corresponding residue ball, including each finite precision.

With t=v_p(G), the exact answer for ALL N divisible by p is therefore

R_k(G)=(2p−χ(−3)−2b)p^(k−1)+b S_p(k,t).

At G=0 this recovers Euler's depth-linear enhancement. For finite t, its enhancement saturates at t; at t=1 the singular balls provide no lifts modulo p² and beyond. If χ(3)=−1 there are no crossings, and the result is pure smooth lifting.

## B. Nonzero critical targets: one node, split or inert

Assume χ(3)=1 and G≡G_*≠0 mod p with G_*²=16/27 mod p. There is a unique p-adic critical root a satisfying 3a²=1 and 2f(a)≡G mod p. Put δ=(G−2f(a))/(3a), of valuation t≥1. For integer or p-adic N with this residue, t=v_p(243N²−4), since G=6N and the opposite critical value differs by a unit.

Translate x=a+u,y=a+v, u,v∈pZ_p. The equation becomes exactly

u²(1+u/(3a))+v²(1+v/(3a))=δ.

The square roots of the units in parentheses exist uniquely in 1+pZ_p. The maps u↦u sqrt(1+u/(3a)), v↦v sqrt(1+v/(3a)) are analytic bijections of pZ_p, including at every finite precision, by their unit derivative and Hensel inversion. Thus the singular residue ball is EXACTLY the quadratic model U²+V²=δ. If χ(−1)=1, split it by the invertible linear transformation (U+iV,U−iV), i²=−1; its count is S_p(k,t). If χ(−1)=−1, use I_p(k,t).

It remains to count smooth points in this singular mod-p cubic. At G=2f(a), translate as before and use directions v=h u. For u≠0 the equation is u(1+h³)+3a(1+h²)=0, giving one nonzero affine point except when h³=−1 or h²=−1. These exceptional sets are disjoint at p≥5. Their sizes are 2+χ(−3) and 1+χ(−1). The vertical direction gives one additional nonzero point (u=0,v=−3a); include the node itself. Thus the number of smooth mod-p points is p−2−χ(−3)−χ(−1).

Consequently the exact lift count is

R_k(G)=(p−2−χ(−3)−χ(−1))p^(k−1)
      + [S_p(k,t) if χ(−1)=1, I_p(k,t) if χ(−1)=−1].

In the inert rail an odd finite depth t kills every lift in the singular ball at higher precision, despite the existence of smooth solutions elsewhere. In the split rail the multiplicity is linear in min(t,k) with the precise zero-product endpoint.

## C. All remaining targets

There are no singular mod-p solutions, so R_k(G)=R_1(G)p^(k−1). This completes the local singular multiplicity correction for every N, not just zero. The smooth base count of a nonsingular cubic can still vary with its elliptic trace. The formula strengthens the local-address description without inferring positive integer heights or the global Pollock conjecture.
