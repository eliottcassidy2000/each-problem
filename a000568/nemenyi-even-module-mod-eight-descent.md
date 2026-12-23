# Even module substitution descends modulo eight

**PROVED (arbitrary finite tournament module substitutions); full two-port reconstruction remains open.** Archive pass 2, packet 772. Source: [two-port twelve principles, T1](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_port_twelve_principles_20261103/PROOF.md).

Let M,N be same-order tournaments, Q a quotient with one distinguished vertex, H the number of directed Hamilton paths, and c_k the integer uniform skeleton coefficient enumerating k nonempty module runs. The inherited exact expansion is H(Q[M])=sum c_k q_k(M), with c_1=H(Q), q_k=k! times the weighted unordered path-cover partitions. Write d=H(M)-H(N), and C for the difference of counts of spanning directed odd cycles, interpreted as 0 when the order n is even. Then:

- For even n, H(Q[M])-H(Q[N]) ≡ (H(Q)+2c_2)d (mod 8).
- For odd n, H(Q[M])-H(Q[N]) ≡ H(Q)d + (c_2+c_3)(2d-4C) (mod 8).

In particular equality of the actual ambient query counts implies equality of the even-size internal module query modulo eight, not merely four. The odd case requires the marked spanning-cycle difference (the missing coordinate).

## Proof
All induced nonempty tournament path counts are odd, so q_k(M)-q_k(N) is divisible by 2k!, annihilating every k≥4 modulo eight. Use THM-466 (odd simple cycle count o on all subsets): H(B) ≡1+2o(B) mod 4. For k=2,3 the product difference in each weighted unordered partition reduces to twice the sum of its block cycle-count differences modulo four. A given cycle of length l is contained in one block in exactly S(n-l+1,k) partitions, after contraction of that cycle to one vertex (S is the Stirling number of the second kind). Hence

q_k(M)-q_k(N) ≡ 2k! sum_{odd cycles with sign M minus N} S(n-l+1,k) mod 8.

S(m,2) is odd precisely m≥2. S(m,3) is odd precisely odd m≥3, by its elementary formula (3^m−3·2^m+3)/6. Since l is odd, m=n-l+1 has the same parity as n. For n even, q2 difference is 4(o(M)−o(N))≡2d; q3 difference vanishes. For n odd, both differences equal 4(o(M)−o(N)−C)≡2d−4C. Insert in the inherited skeleton expansion. H(Q) is odd, so the even-module scalar multiplier is a unit modulo eight.

## Exact controls
Enumerated every labeled tournament of orders 2,3,4,5 (1,098 tournaments) against the transitive tournament. Endpoint-subset path recurrence, ordered partition recursion q(S,k)=sum_{nonempty U⊆S} H(U)q(S\U,k−1), and literal directed spanning-cycle enumerations starting at vertex 0 give all 1,098 q2/q3 congruences. Includes 66 even-order and 1,032 odd-order tests. No claim of an exact integer cancellation theorem.

## Cross-index
The archive's named three-path tensor, [matrix-half marks](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-binary-matrix-halves) and [period-versus-cokernel](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/period-vs-cokernel) explain the distinction between the invertible odd scalar and surviving cycle support. The scope is arbitrary quotient but even-sized attached core; when incorporating m ports, use the total module size n+m. For odd total size the formula identifies exactly the additional mod-two spanning-cycle observation needed.

Next: test the order-twelve prime converse residual with mod-eight responses and find a low-degree polynomial read of the new carry. This strengthens a necessary condition, not sufficiency or an A000568 formula.
