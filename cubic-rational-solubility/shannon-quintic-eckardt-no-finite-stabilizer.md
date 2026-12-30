# All quintic Eckardt supplied-point gates without finite-stabilizer assumption

Extends [the algebraic reflected-line identity](https://github.com/eliottcassidy2000/each-problem/commit/ae49a1a6035780e027264472da38d314083ff911) and independently audited [finite-stabilizer Gram gate](https://github.com/eliottcassidy2000/each-problem/commit/fea2a7d8007583b4424051db45bd8d85a7fa8555). The following removes the finite-stabilizer assumption also for A5, S5, C5 and the last dihedral case. This is a converter for a supplied smooth quintic Eckardt orbit, not a global method of obtaining such an orbit.

## 1. When no triangle is exceptional, every triangle balances

Let F(w+tP_i)=F(w)+t q_i(w)+t² L_i(w), q_i=h_i L_i, h_i(P_i)=2. B_ij=L_i(P_j). First assume no cross entry vanishes. We have h_i(P_j)=B_ji/B_ij and reciprocal pair products equal 1. The triangle holonomy λ_ijk=h_i(P_j)h_j(P_k)h_k(P_i) is invariant under individual rescalings of the five axes and is Galois-equivariant.

The peer's exact polarization identity, after normalizing h_i(P_j)=h_i(P_k)=1, is
(λ+λ^-1−1)(B_ik−λ B_ij)=0.
Suppose no holonomy is primitive sixth. Fix a root 0 and scale each other P_j so h_0(P_j)=1. Each triangle with root 0 now gives
h_i(P_j)=B_0j/B_0i  (i,j nonzero and distinct).
Therefore EVERY triangle avoiding 0 has holonomy 1 by telescoping, with no positivity or finite-group hypothesis. The transitive quintic group contains a 5-cycle. Any named triple has a translate avoiding 0; apply Galois equivariance to the equality 1 on that translate. Consequently ALL triangles balance, including the rooted triangles. Use the established skew tangent interpolation converter.

This applies to C5 (its Galois field has degree 5 and cannot contain sqrt(-3)), A5 (no quadratic subfield), S5 (a transposition on the two complementary labels fixes each triangle holonomy and acts nontrivially on the only possible quadratic subfield), and F20 (unique quadratic subfield is real, as shown by the peer). Hence no finite-stabilizer assumption is needed in these four cases. For S5, even if its quadratic subfield is Q(sqrt(-3)), the complementary transposition prevents an individual holonomy from lying in its nonreal sixth roots.

## 2. Exact dihedral exceptional-pair exclusion from cubic coefficients alone

For D5, the 5-cycle rotates labels. If either opposite-pair type about a fixed vertex has nonexceptional holonomy, the peer's reflected line is defined over the quintic point field (the point stabilizer swaps the two members of that pair). Use the reviewed degree-five-line converter. It remains to exclude BOTH opposite-pair types primitive sixth roots.

If both exceptional, every triangle is a cyclic translate or reversal of one of these types. The 5-cycle acts trivially on Q(zeta_6) (its image has order dividing gcd(5,2)), so the two gap types (1,1,3) and (1,2,2) have holonomies r,s among zeta_6,zeta_6^-1. Scale root 0's cross h entries to 1. For 0<i<j<5, h_i(P_j)=r if (i,j−i,5−j) contains 3, s otherwise. Reverse entries are reciprocals. There is no Hermitian Gram assumption here: this is a literal Galois/holonomy chart.

Unknowns are the ten upper B_ij entries. Lower B_ji=h_i(P_j) B_ij. Each unordered triple i<j<k supplies two linear equations by equating the three polarization reads
T_i=h_i(P_j) B_ik+h_i(P_k) B_ij, T_j, T_k.
The 20×10 matrix is over Z[zeta_6]. In every one of the four exceptional cases it has rank 10: reduce modulo the prime above 7 with zeta_6→3 and zeta_6^-1→5. The explicit nonzero ten-row minors, with rows numbered zero-based in lexicographic triple order and T_i−T_j followed by T_i−T_k, are:

|r|s|row set (in pivot order)|det mod 7|
|---|---|---|---:|
|3|3|0,2,4,6,10,8,12,14,16,18|1|
|3|5|0,2,4,6,8,10,12,14,16,18|3|
|5|3|0,2,4,6,8,10,12,14,16,18|3|
|5|5|0,2,4,6,10,8,12,14,16,18|2|

These determinants are of the selected rows in the specified pivot order. A modular nonzero minor proves the characteristic-zero rank assertion. For independent replay: columns are pairs (0,1),(0,2),...,(3,4); construct each T_i by writing its two terms into their upper pair columns with multiplier h_u(P_v) whenever B_vu is used. Iterate triples lexicographically and subtract rows. Gaussian elimination yields the table. As a sanity control r=s=1 gives rank 9, the single balanced scalar. The all-primitive-sixth rank 10 forces B=0, contradiction under nonzero-bank assumption. Hence the dihedral remaining branch cannot occur.

## 3. Zero entries and output scope

If the group is 2-transitive, a single zero B_ij forces every cross entry zero, whence L_i and q_i vanish on the span of the five conjugates. The rational span lies wholly on F; return a rational vector. For C5/D5 an unordered pair orbit has size five, so the contained joining line is defined over a degree-five field (or already rational) and the prior converter applies. If coordinate rank ≤4 use the prior rank/degree-four residual converter; if rank 5 the reflected lines in Section 2 are genuine by independence.

Thus every supplied quintic smooth Eckardt point on a rational cubic admits a bounded rational-point converter via the established quartic and tangent residual methods. The proof is algebraic throughout, with finite fixed-size linear certificates. It neither finds an Eckardt point nor applies to an arbitrary quintic smooth point; in particular the actual concurrent Petersen special cubic was independently shown to have no Eckardt points in the first place. Connections: [selective tangent rank](https://github.com/eliottcassidy2000/math/commit/3e38ac60b5960a20821b0209d91ea01b5b974c48), [trace double annihilator](https://github.com/eliottcassidy2000/math/commit/4ecaa7217669f154afe5fbe0a62bb9db40327cad), [complement incidence rerooting](https://github.com/eliottcassidy2000/math/commit/35c5dbac883f6ea24a96500bf2b1f5abb51774b8).