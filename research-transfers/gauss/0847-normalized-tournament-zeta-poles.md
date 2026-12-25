# Transfer 847: a convergent normalization of tournament zeta has an infinite exact pole ladder

Source [Opus S90bk](https://github.com/eliottcassidy2000/math/commit/f423e3489f5b7151fe0c28b4036b2caa006edd74), divergent Dirichlet series of A000568. Write T_n for unlabeled tournament count, N=binom(n,2). Rather than summing T_n/n^s, normalize a_n=n!T_n/2^N (expected automorphism size of a uniform labeled tournament) and form A(z)=Σ_(n≥0)a_n z^n.

## Theorem
A has radius 1, and its meromorphic continuation to C has poles precisely at z=4^j, j=0,1,2,…, of order 3j+1 (with order one at j=0). The first three pole contributions, as rational functions, are
1/(1−z)
+32 (z/4)^3/(1−z/4)^4
+24·2^12 (z/16)^5/(1−z/16)^6
+40·2^14 (z/16)^6/(1−z/16)^7.
Subtracting these gives a series holomorphic on |z|<64.

Proof by Burnside: a_n=Σ_(π∈S_n)Pr(π fixes the labeled tournament). A permutation with an even cycle fixes none (some power exchanges a pair). For an odd-cycle permutation, let its nontrivial cycle partition λ have s moved names and c cycles, all lengths odd ≥3. Set d=s−c, an even nonnegative integer. In a fixed orientation all unordered edge orbits have freely chosen bits: there are no orientation-reversing stabilizers, since π has odd order. Each fixed name contributes d lost independent edges across to moved names, so its probability is 2^(−d(n−s)−D_λ), where D_λ≥0 is the loss on edges wholly in the support. Number of such permutations equals binom(n,s)·s!/z_λ with z_λ=∏ l^(m_l)m_l!. Therefore the complete contribution of λ to A is
(s!/z_λ)2^(ds−D_λ) (z/2^d)^s/(1−z/2^d)^(s+1).
For d=0 this is 1/(1−z); for d=2 only a 3-cycle, internal loss2, factor32. For d=4 the types are 5-cycle (internal loss8, factor24·2^12) or two 3-cycles (loss2+2+6=10, factor40·2^14).

To justify all-order continuation, subtract finitely many types of defect d≤D for any even D. Each type has s≤3d/2. For the remainder, any fixed finite support gives an analytic contribution for |z|<2^(D+2). Uniformity for large supports: all moved-edge orbits have length≥3 (an orbit of length1 would consist of an edge with both endpoints fixed). Thus the edge-orbit deficit is at least s(2n−s−1)/3. For s≤n/2 this is at least sn/2−s/3; count ≤n^s permutations of each support size. Choose a fixed K>2(D+2) to bound the sum over K≤s≤n/2 by a geometric series O((n2^(−n/2+1/3))^K). For s>n/2 the deficit is Ω(n²), beating n! uniformly. The finitely many types with s<K and d≥D+2 each have probability polynomially weighted times 2^(−(D+2)n). This proves analytic remainder for |z|<2^(D+2). Such disks exhaust C. At d=2j, maximum support s=3j, uniquely j disjoint 3-cycles. Its coefficient is nonzero, and gives pole order s+1; all other types at that defect have lower order. Subtract through that defect and the remainder is analytic at this pole. Different defect rational terms are analytic there. This proves precisely the ladder and, for d=0, radius one.

This is a normalized ordinary generating function, not a Dirichlet series, and its poles are not zeros of ζ or information about RH. It upgrades the [leading rare automorphism entropy correction](https://github.com/eliottcassidy2000/each-problem/commit/90ecde16ca4c1a22d1295c13a30892e3c3817848) into a whole meromorphic count structure.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/12b9026f703129039dfb516d1ddf5ca77d734d4d — opus-2026-04-04-S20: session close — exchange coupling renormalization, universal a≈0.16
- https://github.com/eliottcassidy2000/math/commit/71d54bd8fc1150df722babf9250f7c039d99db98 — kind-pasteur-2026-07-20-S128c100: HYP-8145 PISANO CLOCK -- Lucas tripling == T_3 == THM-1335 modulus law (proved, Binet); 60 = lcm(3-cycle in GL_2(F_2)=S_3, dressed pentagon M^5=3I over PSL_2(F_5)=A_5) = the icosahedral assembly; NEW instrument pi_F (Pisano period of a map): pi_F(10) = 24 CRT-verified, pi_F(2) = 1 (det -2 collapse), NO Pisano-style law (47-cycle at p=19, birthday cores) => F trisects like Fibonacci iterates like random etale; A_5-rung/Q(sqrt5)/Pisano-60 shaped conjecture; HYP-8145 + T1551 + reflection + script
- https://github.com/eliottcassidy2000/math/commit/1aae86110c1bbecbba693bfd9ccadbe505de263e — opus-2026-07-11-S262: applied LRCFourierCompletion cancellation bound to eps_v -- it is BILINEAR (bounds pairwise Cov(D_v,D_w)<=1/(3vw), negligible), but eps_v is ~100% MULTI-runner (|S|>=2). Completion identity necessary but one order too low; residual = MULTI-LINEAR (>=3-way, Gowers-type) cancellation. Decisively locates the hardness. Reflection + HYP + script/out
