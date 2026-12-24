# Exact prime-power positions on the Jacobsthal path

Source: [S71i](https://github.com/eliottcassidy2000/math/commit/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd). This sharpens its modulus-seven observation without transferring forbiddenness to an infinite family.

For an ordinary undirected path on n vertices, write J_n=I(P_n,2). Splitting on the last vertex gives J_n=J_(n−1)+2J_(n−2), J_0=1, J_1=3. Thus 3J_n=(-1)^n[(-2)^(n+2)−1]. For an odd prime p other than 3 let d be the order of -2 mod p and e=v_p((-2)^d−1). Then v_p(J_n)=0 unless d divides n+2; on that progression it is e+v_p((n+2)/d), by lifting the exponent. For p=3 the cancellation of the denominator gives exactly v_3(J_n)=v_3(n+2). In particular 7^a divides J_n exactly when n≡−2 mod 6·7^(a−1), since (-2)^6−1=63. The first 49-divisible term is n=40, not another obstruction forced by the appearance of the same conflict-graph factor at n=4.

The exact order of divisibility is the cyclotomic information this bridge conserves. The separate question whether the same integer can be read at activity 2 on a tournament's conflict graph depends on its alternate cycle packings and does not follow from this progression.
