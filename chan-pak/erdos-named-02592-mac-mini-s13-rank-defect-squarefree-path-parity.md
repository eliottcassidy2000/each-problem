# Transfer 310: graded arc-flip parity and exact low-rank defect ports

Source: [mac-mini S13, HYP-3546](https://github.com/eliottcassidy2000/math/commit/c186713256756618b15a689160c513ae3f948025), chronological index 2592. The archived exhaustive order-five arc-flip experiment is consistent with classical Forcade parity; it does not establish a Ky Fan topological realization. Here is an all-order algebraic proof, plus a marked defect generalization. The determinant method for Rédei/Berge is classical (Irving and Omar, [Revisiting the Rédei-Berge symmetric functions via matrix algebra](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v32i4p43), arXiv:2412.10572); we make no novelty claim for that method or Forcade's theorem.

## 1. Squarefree defect identity

Let A be any loopless finite 0/1 digraph adjacency matrix (both arcs or neither are permitted). Work in R=F2[x_1,...,x_n]/(x_i^2). Put X=diag(x_i), J=11^T, E=J+I+A+A^T. E is alternating over F2; it marks unordered pairs with BOTH or NEITHER arc, not pairs flipped between two tournaments. Set R_A=(I+XA)^(-1)X; its (u,v) entry enumerates simple directed u-to-v paths including their endpoints, with singleton on the diagonal. The inverse is the finite geometric series because X lies in the nilpotent positive-degree ideal.

Let h_A(S) be the parity of Hamilton paths on the induced set S, including h_A(empty)=1. In R the exact polynomial is
```
F_A = sum_S h_A(S) x_S
    = 1+1^T R_A 1
    = det(I+X(A+J))/det(I+XA)
    = prod_i(1+x_i) det(I+R_A E).
```
The first equality to the resolvent uses squarefree vertex labels, killing repeated vertices. Matrix determinant lemma gives the ratio. Since A+J=I+A^T+E and (I+X)^(-1)X=X, factor I+X from the numerator; transpose and use det(I+UV)=det(I+VU) to replace A^T+E by A+E. The ratio becomes det(I+(I+XA)^(-1)XE), as stated. All denominators are units; no characteristic-zero argument.

If rank E=2r and E=U K U^T with U full-column-rank and K invertible alternating of size 2r, the correction is exactly det(I_(2r)+K U^T R_A U). Thus rank, not number of bad pairs, bounds the port dimension; this is not a claim of polynomial total complexity in n because the squarefree polynomial has exponentially many coefficients. At rank two, E=ab^T+ba^T, M=[a b]^T R_A [a b]; the factor is 1+M12+M21+M11 M22+M12 M21.

## 2. One missing or doubled pair is equivalent to a two-ended parity deck

If E marks only {u,v}, the factor is 1+(R_A)uv+(R_A)vu+x_u x_v. Indeed off-diagonal entries already carry both endpoint variables, so their product vanishes; the diagonal entries are x_u,x_v. For S missing one endpoint, h_A(S)=1; for S containing both, the baseline and x_u x_v cancel and
```
h_A(S) = sum_{ {u,v} subset W subset S } e_A(W) (mod 2),
e_A(W) = parity of Hamilton paths on W with endpoints u,v in either order.
e_A(S) = sum_{ {u,v} subset W subset S } h_A(W) (mod 2).
```
The second equality is Boolean zeta inversion (self-inverse in characteristic two). In particular the full induced-deletion parity deck recovers the *entire* endpoint path parity register and conversely, not merely its value on the parent. A missing and a doubled pair obey the same structural formula; actual directed path data can differ. This is a rank-two defect, in contrast to a proper reversal whose E remains zero. No topological simplicial involution is claimed. The physical seam is not recoverable using only the number of defects; the coefficient x_u x_v locates it.

## 3. Forcade graded parity without a topological assumption

When A is a tournament E=0, so every nonempty induced Hamilton count is odd (Rédei). For positions P in {1,...,n-1}, count orders in which every adjacency in P is forward, other positions unrestricted. Maximal consecutive constrained runs form ordered blocks of vertex sizes l_1,...,l_s (include singleton blocks). For every ordered partition of the vertices of those sizes, the number of choices is product of the induced Hamilton counts, hence odd. The parity is therefore n!/(l_1!...l_s!), independent of A. Expand each forced backward edge as 1+forward in F2 to recover any exact orientation word from these partial counts. This proves invariance under every proper arc flip and under any succession of flips, for every n and every word. It is an algebraic realization, not a proof that the invariant is a Ky Fan alternating-simplex count on a specified antipodal complex. At n=2^k, multi-block coefficients are even by Lucas, leaving exactly the single full block in the backward expansion and every exact word odd. This also recovers the classical all-types-odd assertion. Euclid-Euler then identifies even perfect numbers among C(2^k,2) precisely by Mersenne primality (k>=2); it does not say all power-of-two orders yield perfect arc counts or that regularity implies double regularity.

## 4. Checks

Independent exact subset DP on all 4,165 loopless digraphs of orders 1..4: 66,066 induced-set coefficients of the general determinant ratio matched. All 2,298 rank-two cases in that sample matched the compressed two-port polynomial. For every one of 1,024 order-five labelled tournaments, each of 10 named pairs, and each replacement (both arcs or neither), 655,360 induced-set coefficients matched the one-defect zeta formula. Counts include empty sets. Replay: for every start u initialize dp[1<<u,u]=1, extend along each unused out-neighbor by XOR. h(S) is XOR over starts/endpoints; e(S) is dp_u[S,v] XOR dp_v[S,u]. Compute determinant polynomials via principal GF2 minors and multiply with disjoint-mask convolution. Compare all masks, and for rank two use a,b equal to the two rows of E indexed by an edge (E_uv=1); they give E=ab^T+ba^T. The proof above is independent of finite replay.

## 5. Archive bridges and next test

* [Grassmannian rank-two seam](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/shannon-grassmannian-rank-two-tournament-disagreement-seams.md): rank-two alternating matrices are marked tripartite disagreement masks. Our E has the same linear algebra but a different meaning (violations of the tournament condition). The small M preserves named endpoints; no theorem about arbitrary flip masks follows.
* [Odd-table multi-seam rank survival](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/euler-odd-table-multi-seam-rank-survival.md): Woodbury compression there depends on distinct ports; here squarefree vertex marking and characteristic two cause endpoint product cancellation, not a Markov survival estimate.
* [THM-4184 terminal transfer](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4184-path-cover-parity-ordinal-cocycle-and-lollipop-positivity.md): the explicit two-path cover involution is a possible route to replace the determinant proof with a local combinatorial move; it does not itself pair all fixed-type affected words.
* The current [q-ary missing-depth clock](https://github.com/eliottcassidy2000/each-problem/commit/3f6633f498948ccc4acafd7bdd96f2e89da6acf8) motivates the hostile test of distinguishing accepted-word statistics from a physically missing address. Here the omitted pair is a literal port rather than a cylinder: its whole parity deck and the endpoint register are mutually invertible, but there is no claimed transfer to entropy or to Collatz.

Next question: for many defective pairs of rank two, can the full induced parity deck recover all three nonzero color classes' two-ended registers or only the four port combinations above? The theorem does not settle Chan–Pak, Gilbreath, Ky Fan's proposed tournament form, or any perfect-number infinitude claim.
