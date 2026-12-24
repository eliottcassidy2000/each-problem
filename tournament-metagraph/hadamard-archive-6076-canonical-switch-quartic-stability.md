# 6076: canonical parity switch and quartic stability

Source: [boundary Pfaffians](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_weil_boundary_pfaffians_20261209) (README and QUARTIC). The nearby F1 correspondence surface and the Walsh sheet-form packet are related marked-observer lenses. Compare Fermat's [rank-two Gram reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/226a68be) and [skew conference dyadic Smith ladder](https://github.com/eliottcassidy2000/each-problem/commit/189d9361e52bba558bdf24904db8670c5dff6714).

## Theorem
For a skew tournament matrix S at order n = 3 mod 4, let G=S^T S and d=(tr(G²)-n²(n−1))/4. Let p_i be the product of the nonzero entries in column i and let S'=diag(p) S diag(p). Then S' is canonical under switching, up to the irrelevant common sign of the switching vector, and
[
G'=nI-J+4K,qquad S'1=4z
]
where K is integral symmetric with zero diagonal and z is integral with zero sum. If b=||S'1||², then b≤2d, ||K||_F²≤d/2, and ||G'−(nI−J)||_F²≤8d. More precisely every nonzero d satisfies
[
d\ge 2(\sqrt{n+4}-2)^2 .
]
The regular canonical case has the stronger bound d≥4(√(n+4)−2)².

## Proof
For distinct i,j the product of the n−2 nonzero common column products is −p_i p_j. Thus G_ij = n−3−p_i p_j mod 4. The stated switching sends every off-diagonal entry to −1 mod 4. The product of all p_i is (−1)^{n(n−1)/2}=−1. The new column products are all −1, so outdegrees are odd and scores multiples of four. Under a further switch by q, the column products become p_i q_i times the product of all q_j (n odd), so the canonical board is unchanged.

Write k_ij for K entries with i<j. Expanding the Gram square gives d=8Σk_ij²−4Σk_ij; G'1=4K1 implies b=8Σk_ij. Since k²≥k for integer k, b≤2d. Also ||K||_F²=2Σk²=(d+b/2)/4≤d/2. The squared Gram error is 16||K||_F².

If z≠0, K1=−S'z, and on 1-perpendicular the Gram gives ||S'z||²≥(n−4||K||op)||z||². Since z is integral, ||S'z||∞≤||z||₁≤||z||². Thus ||K1||₁≥n−4||K||op whenever the latter is positive, and trivially otherwise. But ||K1||₁≤2Σ|k|≤2Σk²≤d/2. Hence n≤d/2+4√(d/2), giving the bound.

If z=0, S' commutes with J and G', hence with K. Suppose K≠0; let h be its number of active vertices and m its number of nonzero upper triangular entries. Choose a nonzero column v of K of support ≤2m/h. It sums to zero and S'v has support among the h active sites, by commutation. Consequently ||S'v||²≤h||v||₁²≤2m||v||². The Gram lower bound gives n≤2m+4||K||op≤d/4+2√d (now d=8Σk², ||K||_F²=d/4). This proves the second statement.

The exact difference in squared Gram error after a further switch on T is 8[|T|(n−|T|)−4Σ_{i in T,j outside T} k_ij]. Therefore a nontrivial cut of size greater than d cannot improve the error: d≥4Σ_{k>0}k. This is a cut certificate, not a claim that the canonical switch always minimizes the error.

## Controls and scope
At d=0 this is the doubly regular tournament Gram, with no search over switching cuts. At orders 3 and 7 the smallest positive defect at order 7 is 16, by exhaustive enumeration of 2^21 labeled boards; counts by d at n=7: 0:15360, 16:322560, 32:817152, 48:465920, 64:322560, 80:107520, 112:46080. At any doubly regular tournament order a single arc flip changes n−3 of the affected upper-triangular Gram entries from −1 to −3 and the other affected entries from −1 to +1, so d=4(n−3). A linear-scale gap is therefore the right order on such families. No general DRT existence, edit-distance stability, or Weil positivity theorem is asserted.

The analogy to the archived F1 correspondence is literal only at this Gram boundary: bounded defect implies a named integral error bank, not a globally reconstructed cohomology. The Walsh mark is a single degree parity vector, not a full Gram bank.
