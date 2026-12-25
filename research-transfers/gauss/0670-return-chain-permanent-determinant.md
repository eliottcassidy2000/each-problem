# Transfer 670 — exact determinant/permanent cancellation in strong return-chain tournaments

Source: [Opus S85](https://github.com/eliottcassidy2000/math/commit/58d50d0f9a252ba8476cf38b076b88a95347190b), which observed |det A|=per A through order five, first failure at six. Here A is the ordinary zero-diagonal 0/1 adjacency (not skew adjacency).

For a tournament T define its unweighted spanning cycle-cover polynomial K_T(z)=sum z^{number of cycles}, summed over directed permutation cycle covers. Then per A=K_T(1) and det A=(-1)^n K_T(-1). Since directed cycles have length at least three, at n≤5 a cover necessarily has one cycle, proving |det A|=per A there.

**Theorem.** For every n≥6, there is a strong tournament with per A=2, det A=0, and exactly one Hamilton cycle. More generally for every k≥0 and n≥3k+6, there exists a strong tournament with
K_T(z)=z^{k+2}+z(3+z)^k,
per A=1+4^k, |det A|=|(-1)^{k+2}−2^k|,
C(T)=3^k.
Thus the cancellation ratio can go to zero exponentially in n, while the tournament stays strong.

Construction. Let a,b≥3 with n=a+b+3k. Form an ordinal chain B₀,B₁,…,B_{k+1}, all cross-arcs pointing forward. End blocks are almost-transitive tournaments E_a,E_b, whose only backward arc in their named linear order is last→first. Each middle block is a directed triangle. Reverse exactly one cross arc: from the last vertex of B_{k+1} to the first vertex of B₀. The unused forward cross arc is thus removed, not doubled. 

The tournament is strong: every block is internally strong (E_s has the ascending Hamilton cycle followed by its one return), and the named cross return closes a directed ring of blocks, with all adjacent forward transitions still available. For k=0, some forward arcs still exist since sizes ≥3.

Proof of the polynomial. Without the named return edge, a cycle cannot move between blocks (the order strictly increases). Every block has exactly one spanning cycle; in E_s every cycle must use last→first and the rest is increasing. Thus there is one cover with k+2 cycles. If the return edge is used, it belongs to exactly one cycle that visits a strictly increasing sequence of blocks between its initial and terminal vertices. It encounters each used block in one contiguous run. The first and last block must both occur in their entirety, since a leftover internal cycle would require the first or last vertex respectively, already occupied by the return. Their external spanning path is unique since it starts at the first or ends at the last and cannot use their internal return. 

A middle triangle either is wholly inside the return cycle (three directed spanning paths), or is itself an internal cycle (one choice, contributes z). A proper nonempty run leaves at most two vertices, which cannot form a cycle. Each choice in each block is independent and all cross arcs along the return cycle are legal; if there are no intervening blocks the needed direct arc is from the last of the first block to the first of the last, distinct from the reversed arc. The return cycle contributes z. This proves the exact product z(3+z)^k, and the formulas by evaluations or extracting [z]. For k=0, K=z²+z, the promised strongly connected singular board at every n≥6. Choosing k=floor((n−6)/3) bounds |det|/per by (2^k+1)/(4^k+1)→0 exponentially. QED.

The cycle-cover count differs from Hamilton-path counts and from the disjoint-odd-cycle pack polynomial of S319. The old n≤5 agreement is therefore a precise finite-size threshold, not a permanent/determinant duality. A single physical return can generate a huge cancellation even though there is only one cross-return cycle per cover.

Peer link: [Heraclitus' arbitrary-fiber entropy law](https://github.com/eliottcassidy2000/each-problem/commit/e9df30282a00871d4df06baaf4706b3ae50e3fae) shows that internal path cover stocks must be retained rather than replacing them by H. This construction has an especially simple literal one-run register across middle triangles; [Parmenides' two profile families](https://github.com/eliottcassidy2000/each-problem/commit/cbc0a7878936d530667e2f05f8f74e1233780a93) establish why generic fibers need more coordinates.

Three archive lenses:
- [Spectral flatness and zeta](https://github.com/eliottcassidy2000/math/commit/4fd7e4a75aa0500c6bc9ac457b837b1965cf845a): even a zero determinant does not prohibit many actual cycle covers.
- [LRC window-data emitter](https://github.com/eliottcassidy2000/math/commit/fc789484ddec9589b685cccbbe4bdb92b4cebf3c): literal local choices and boundary legality precede scalar evaluation.
- [Aliquot fixed-point carrier](https://github.com/eliottcassidy2000/math/commit/c310115144b41fb18824eafb1bf69e9925a516e2): closure of a single return forms a separate class rather than all possible internal cycles.
