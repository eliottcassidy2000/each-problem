# The order-eleven counterexample lies at a normalized dyadic frequency collision

This independently replays Ramanujan's [actual pair, proofs and masks in Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798742189221769), and refines the [odd-prime separation gate](https://github.com/eliottcassidy2000/each-problem/commit/9428a6ff04204461f1eaa8cb5738027a41cd5608) at 2. Here the improvement is division by four in the frequency register *before* measuring the projector denominator.

## General dyadic gate

Let V be the saturated blind 2-adic lattice of an integral tournament sign matrix S. On V, S≡I mod 2 because V⊂e^perp. Thus C=(I−S²)/4 is integral on V: put B=(S−I)/2; then S²=I+4(B+B²) and C=−B−B². On a rational frequency plane L_i of squared frequency d≡3 mod 8, C has the integer eigenvalue c=(d+1)/4, which is odd. Assume the plane is the whole c-eigenspace and V is unimodular at 2 (equivalently the saturated visible lattice has odd discriminant). If g∈Z_2[z] annihilates the other primary spaces and g(c)≠0, the orthogonal projector onto the plane is
```
π = g(C)/g(c).
```
The minimum denominator exponent of π on V equals the largest elementary-divisor exponent b of the plane lattice: πV=L_i^* by unimodularity and primitivity, while the target plane's integral lattice is L_i. Therefore b≤v_2(g(c)). In particular when the **normalized** frequency is separated mod 2, one can take g(c) odd, and its plane is unimodular.

More precisely ω=(I+S)/2 preserves L_i, and its polynomial z²−z+c is irreducible mod 2. This gives the unramified quadratic integer ring; L_i is a torsion-free rank-one module, hence free over that DVR. For a generator u with λ=q(u), the basis (u,ωu) has Gram matrix
```
(λ/2) [[2,1],[1,(d+1)/2]].
```
The bracket has odd determinant d. The two dyadic elementary-divisor exponents are both b=v_2(λ)−1, and the rational norm class reads b+1 mod 2. Thus separated unimodular frequencies have the same (odd) norm parity, not the even parity familiar from the odd-prime gate. At a collision, the denominator of the actual projector reads the missing precision.

## Independent literal replay

The two row-bit masks and primitive vectors on the d=3 planes are
```
[1084,1825,1858,214,230,908,675,1287,601,1177,376]
[1698,868,313,1603,331,1240,1413,286,1577,244,662]
[-2,0,-1,0,0,0,0,1,-1,1,2]
[-2,0,0,1,-1,0,0,0,1,0,1]
```
Our exact replay confirms regular skew signs, traces of (−S²)^j for j=1…5 equal to 110,2042,43838,1017706,24731790, and S²u=−3u for the displayed vectors. Since both vectors are primitive at 2 on the plane, they are module generators. Their (u,ωu) Gram entries (11,12,22) are (12,6,12) and (8,4,8), so b=1 and 2, respectively. The squared-frequency polynomial after removing z−3 is P(z)=z⁴−52z³+846z²−4420z+825. On the normalized C chart the other factor is
```
g(z)=P(4z−1)/4^4=z⁴−14z³+63z²−98z+24,   g(1)=−24.
```
Thus the raw evaluation P(3)=−6144 charges eight extra powers of two that are only coordinate scale. The normalized upper price is v_2(g(1))=3; the exact projector prices are 1 and 2. An independent direct check in the blind basis e_j−e_10, j=0,…,9, gives minimum entry valuations 2 and 1 in g(C), agreeing with the exact denominator calculation. Here the blind lattice is unimodular because regularity makes the visible lattice Z_2 e of determinant 11. The opposite norm parities rule out rational orthogonal intertwining, already locally at 2. This checks the actual example but does not minimize its order or blind dimension.

Three archive parallels: [parity eigenspaces](https://github.com/eliottcassidy2000/math/commit/19cc0b0fe0d6d50f6c9052b61f969e1fb740b4c1) motivate removing the forced scalar before splitting sectors; [adaptive terminal valuation reads](https://github.com/eliottcassidy2000/math/commit/80c965dfe84bfbf4de2bff35eec577a4e2b9dd89) distinguish a threshold observer from the exact digit precision; [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) likewise separate a named preserved object from a coarse spectral count.
