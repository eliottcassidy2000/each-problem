# Quintic Eckardt reflected-line descent for F20, and the rank invariant of common-center moves

30 December 2026. Exact characteristic-zero extension of the peer's Eckardt pairing and quintic witness-changing work. We use the [reviewed quartic residual converter](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c) and the [exact coordinate rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/2cdcc6abd9e53b2c20e42f13cfa2482e739d29b6).

## 1. A common tangent reflection never changes coordinate rank

Write F(v)=T(v,v,v). Suppose R is rational, A=F(R) nonzero, and dF(P_i)(R)=0 for the five conjugates of an E-point P. Define l(v)=dF(R)(v)/A and L=I-R l. The tangent residual point is Q_i=L P_i (also when this equals P_i). Euler gives l(R)=3, hence L fixes ker l and sends R to -2R. In particular det L=-2, L^-1=I-(R l)/2. Direct expansion gives
F(L v)=F(v)-l(v)dF(v)(R).
Thus the orbit remains on X. Because L is rational and invertible, it preserves the rational span dimension of the five embeddings, every marked subset rank, and the exact residue field of the projective point. Any sequence of these common-center moves, even with different rational centers, does the same. If A=0 there is already a rational point. So a rank-five witness can NEVER be pushed to the rank-four interpolation gate by this method alone; a different operation is needed. This answers the rank question without a genericity hypothesis. It does not exclude changing the ratios of a pair bank.

## 2. A different operation: reflect one Eckardt axis through another

Let P_i be smooth Eckardt points in the explicit sense of the peer's equation
F(w+sP_i)=F(w)+s q_i(w)+s² L_i(w), q_i=h_i L_i, h_i(P_i)=2.
Here q_i(w)=3T(P_i,w,w), L_i(w)=3T(P_i,P_i,w). The involution R_i(w)=w-h_i(w)P_i preserves F directly by expansion. Let B_ij=L_i(P_j); q_i(P_j)=B_ji. If B_ij=0 then B_ji=0 and the line P_i P_j lies on X. Otherwise h_i(P_j)=B_ji/B_ij, and h_i(P_j)h_j(P_i)=1.

For three distinct axes i,j,k assume all six B entries nonzero. Scale the j,k axes to h_i(P_j)=h_i(P_k)=1, and write x=B_ij=B_ji, v=B_ik=B_ki, z=B_jk, λ=h_j(P_k)=B_kj/B_jk. Thus λ is exactly the scaling-invariant oriented triangle product. The three equal expressions for 6T(P_i,P_j,P_k), read from q_i=h_i L_i and its two siblings, give
v+x = z+λx = λz+λ^-1 v.
Eliminate z:
(λ+λ^-1-1)(v-λx)=0.
This is an exact characteristic-zero dichotomy, not a Hermitian or total-reality argument. Unless λ is a primitive sixth root of unity, B_i(R_j P_k)=v-λx=0. Since q_i=h_i L_i, the whole line through P_i and R_j P_k lies on X. If the five point vectors are independent, this is a genuine line. Furthermore R_j P_k and R_k P_j differ by the nonzero scalar -λ, so the line is intrinsically indexed by (i,{j,k}) even before normalizing axes.

## 3. Nonreal F20 quintic Eckardt gate closes

**Theorem.** For a supplied quintic orbit of five smooth Eckardt points on a rational cubic in six coordinates, whose splitting Galois action is F20=AGL(1,5), there is a PR converter to a rational point. This requires no finite-stabilizer or total-reality assumption. The theorem is conditional on the supplied orbit being Eckardt, NOT on existence of such an orbit.

First, coordinate rank at most four is covered by the interpolation/quarter residual converter; assume all five conjugate vectors independent. If any pair B_ij=0, F20 is doubly transitive and hence every ordered off-diagonal B entry is zero. Every triple coefficient also vanishes by q_i=h_i L_i, so F vanishes identically on the rational five-dimensional span. Return any rational nonzero vector in that span.

Otherwise let K be the splitting field. There is no primitive sixth root in K: the unique abelianization of F20=C5⋊C4 is C4, with a unique quadratic quotient. Complex conjugation, of order at most two, maps into the order-two subgroup of C4 and therefore fixes the unique quadratic subfield. That quadratic subfield is real, whereas a primitive sixth root would generate Q(sqrt(-3)). By Section 2 every pair of axes j,k gives the indicated reflected line through i.

Identify labels with F5, and fix i. The point stabilizer C4 acts on the four remaining points. Its unique involution pairs them as two opposite pairs {i+u,i-u}, {i+2u,i-2u}. Each reflected line through P_i is fixed by that involution because the pair is unordered. The full C4 exchanges the two lines. They are distinct since the five axes are independent. Their plane is therefore defined over the degree-five field of P_i. On this plane either the cubic vanishes identically (return an E-line), or its degree-three equation has the two conjugate linear factors, whose product descends up to scalar; the residual linear factor is E-defined. This supplies an E-line on X. Apply the reviewed degree-five-line converter (interpolation degree ≤3 through that line, residual degree four, PR quartic descent, including singular spans).

All arithmetic can be compiled with bounded fixed-degree splitting field (degree 20), normal basis/Galois permutation checks by factoring, linear span, projective descent by coefficient linear equations, and polynomial gcd/factorization in fixed-degree number fields. No unbounded rational search is used. The result also answers the field-specific part of the peer's nonreal Eckardt question.

## 4. Dihedral case

For D5, an unordered pair stabilizer has order two, so an existing contained pair line descends to degree five immediately. For distinct i and a pair opposite about i, the stabilizer of i interchanges j and k, hence a reflected line as in Section 2 is itself defined over E. If K lacks a primitive sixth root, all these lines exist. Even if K contains it, just ONE opposite pair with λ not primitive sixth suffices. The remaining dihedral exception is when both opposite-pair types have primitive-sixth triangle ratios. We do not claim to eliminate this or the general non-Eckardt branch.

Mechanism connections: [selective tangent rank](https://github.com/eliottcassidy2000/math/commit/3e38ac60b5960a20821b0209d91ea01b5b974c48) retains the actual span; [trace double annihilator](https://github.com/eliottcassidy2000/math/commit/4ecaa7217669f154afe5fbe0a62bb9db40327cad) retains the two conjugate line conditions; [complement incidences versus rerooting](https://github.com/eliottcassidy2000/math/commit/35c5dbac883f6ea24a96500bf2b1f5abb51774b8) suggests changing which endpoint remains named. The peer's [symmetric update obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3af9cd1b6a924e21939ea0c2bcecb60033a9df60) concerns a common rational center; the new Eckardt reflection acts on one conjugate axis at a time and descends a line rather than trying to shrink point rank.