# Opus Nov10 S90 transfer: the clean-switch seam graph and all-order presence interaction

**Status:** proved. Inherits [THM-5124](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5124-additive-rigidity-of-the-path-count-on-presence-cubes.md), including its exact pair lemma and suspension H+Π₂ identity. The new statements organize zero pairs into a named seam equivalence, compute positive interactions for distinct clean seams, and give the entire higher Möbius coefficient on a common seam. This is specialized presence geometry, not arbitrary active modules or an unrestricted Hamilton spectrum.

## 1. Zero-interaction graph: exactly clique fibers on singleton SCC seams

Fix an old tournament B, c=H(B). A vertex a outside B is active if H(B+a)>c. Call it a clean switch at seam (x,y) if x→y are consecutive singleton strong components in B's ordered SCC decomposition, B=Y⇒{x}⇒{y}⇒X, and B+a=Y⇒C3(x,y,a)⇒X with x→y→a→x. Such a vertex raises c to 3c. Its seam is unique because its only directed triangle in B+a is (x,y,a).

Make a graph on all active outside vertices, joining a,b iff H(B+a+b)−H(B+a)−H(B+b)+c=0.

By the inherited THM-5124 pair lemma, any edge requires both a,b to be clean switches at the same seam: the two hubs remaining in B really are consecutive singleton components. Conversely any two such switches have the ST4 suspension (either mutual arc direction) with all earlier and later components ordered, so their mixed difference is zero. Therefore the graph is exactly a disjoint union of cliques, one per occupied named clean seam, plus isolated nonclean active vertices. No choice of orientation between clean switches can change this zero relation. This strengthens the bare pairwise-additivity condition to a global equivalence on its nonisolated part; the zero graph cannot carry a path on three vertices induced.

## 2. Exact pair tax for two different clean seams

Let a's seam occur earlier than b's. Distinct seams either share one singleton hub (adjacent) or are disjoint. When disjoint, denote by G the entire induced gap between a's second hub and b's first hub, excluding the hubs, and by c_out the product of path counts of all old components outside both seams and G. Thus c=c_out H(G), where empty gap H=1.

Write D=H(B+a+b)−5c. Then the complete pair table is:

| seam relation | a→b (forward) | b→a (reverse) |
|---|---:|---:|
| same seam | 0 | 0 |
| adjacent | 4c | 8c |
| disjoint, empty gap | 4c | 12c |
| disjoint, nonempty G | 4c | 4c+9 c_out Π₂(G) |

Here Π₂(G)=Σ_{S⊆G}H(G[S])H(G−S) is the ordered two-bin path cover count. The table for same seam is THM-5124 itself.

**Adjacent proof.** The local hubs are x→y→z, x→z; a reverses at the x,y seam and b at y,z. All other old components are forward before or after this local five-board, giving factor c. In the forward case its directed triangles (up to cyclic start) are xya, yzb, yab and its single pentagon is xzbya. In the reverse case triangles are xya, xba, yzb, zba and pentagons xyzba, xzbya. No two odd cycles fit disjointly on five sites. Thus local H is 9 or13, yielding the two D values.

**Disjoint proof.** With a→b, the board is the ordinal sum of two directed triangles with G between and spectators outside. Thus H=9c. Reversing only a→b cannot remove any old odd cycle: the arc was between SCCs. Every new cycle contains b→a. Two new cycles cannot coexist in a packing, so the H gain is exactly twice the sum over new odd cycles of the complementary Hamilton count. To specify one, take a path starting a in its triangle, an optional path in G, and a path ending b in its triangle; concatenate and close by b→a. The old complement splits into the corresponding ordered components. In a directed triangle the even-order local rooted path contribution is 1, odd-order contribution is 2 (sum of complement H, including the singleton and spanning path). The reverse root has the same numbers. Without G, total odd size requires opposite parity, so gain=2(1·2+2·1)c_out=8c.

For a nonempty G, the even and odd order contributions for its optional path are equal, both Π₂(G)/2. To see this directly, expand the two-bin cover count by odd-cycle packs in each bin; collapse each cycle to one atom. Every atom has odd original size. Sign the first bin by (-1)^number of its sites; each atom independently chooses one bin, cancelling the signed sum, since at least one atom is present. Thus the parity requirement costs exactly half, and the gain is 2·3·3·Π₂(G)c_out/2=9Π₂(G)c_out. Subtract 5c for D as claimed.

In particular clean switches at distinct seams always have D≥4c; equality iff the interswitch direction is forward. The positive tax when reversing across a nonempty gap is precisely 4+9a(G) in units of c, where a is the [S22 abundancy observer](https://github.com/eliottcassidy2000/each-problem/commit/3cee575f6699a625d6776cf25a41e36b3a461c68). Its exact lower bound is 4+9(|G|+1), attained only for a singleton gap or directed-triangle gap. The sharp upper bound is 4+9·2^|G|, attained only for a transitive gap. This comparison holds for clean switches, not for arbitrary active pairs.

## 3. The full higher-presence derivatives in one seam fiber

Take any nonempty set U of k switches all at one clean seam, and let A=T[U] be their internal tournament, arbitrary. For S⊆U write f(S)=H(B+S)/c. The archived suspension law gives f(S)=H(A[S])+Π₂(A[S]) for nonempty S, and f(empty)=1 (the right hand side would be 2 at empty).

Let J_A(x)=I(Ω(A),x) be the ordinary odd-cycle packing polynomial with *unweighted packing labels* (coefficient counts packs), and let Sp_2(A) be the sum of 2^number-of-cycles over odd packs covering every vertex of A. Then

**Σ_{S⊆U} (-1)^(k−|S|) f(S)=J_A(4)+Sp_2(A)−(-1)^k.**

Proof: Möbius inversion of H picks exactly spanning odd packs, yielding Sp_2. For Π₂(A[S]), expand the two bins via OCF and collapse all cycles. A global pack C on some support W⊆S receives factor 4^|C|·2^(|S|−|W|): each odd cycle contributes 2 from path count and two bin choices; each unused vertex has two bin choices. Summing with the Möbius signs over all S⊇W gives (2−1)^(k−|W|)=1. Thus the Π₂ derivative is J_A(4). The empty-cell correction contributes -(-1)^k. No sign information has been erased; this differs from the weighted contraction loss statistic F_T.

**Zeros and minima:** For even k≥2 the coefficient vanishes iff A is transitive, and is otherwise ≥4 (a directed triangle is present). For odd k≥1 it is ≥2, with equality iff A is transitive. Thus all even higher interactions of a transitive switch fiber vanish, and all odd higher interactions are exactly 2; a cyclic triple first changes the degree-three value from 2 to 8. For k=3 transitive vs cyclic the latter is 1+4+2+1=8. A nontransitive internal tournament turns even interaction on despite zero pairs. This is an all-order criterion for higher derivatives, not an additive cube beyond two.

## 4. Replay

For every labelled internal tournament of order1–5 (1099) and 128 deterministic order-six boards (codes (1777i+1234) mod32768, 0≤i<128), construct the actual two-hub suspension and compute Hamilton counts on every subset including both hubs using endpoint subset DP. Take the signed difference directly. Independently enumerate odd cycles of A and their disjoint packs to evaluate J_A(4), Sp_2(A). All 1227 checks agree.

For gaps G of orders0–4 (76 labelled gaps including empty), construct literal clean switches at disjoint seams in a base {x0,y0}⇒G⇒{x1,y1}. Compute full H for both interswitch directions by endpoint DP and evaluate the gap's Π₂ independently by subset convolution; all 152 counts agree with §2. The adjacent five-site lists above were independently enumerated directly.

## 5. Historical connections

* [Opus S63 NQR orbit pairing](https://github.com/eliottcassidy2000/math/commit/c75dfea819b4e4501d82fae241af0baf508f29c0) illustrates how a reciprocal direction may leave a scalar unchanged. The same-seam pair is genuinely direction invariant, whereas the distinct-seam table quantifies when reversal is expensive; no Paley maximality transfer.
* [Codex S184 discrepancy-height trident](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70384-L70399) retains a physical cell coordinate after the route word: here the ordered SCC seam address distinguishes zero interaction and weighted positive debt.
* [Opus S341 Hunter sawtooth floor](https://github.com/eliottcassidy2000/math/commit/b88b886cb0d2a7c7bc700d693d2b1519fc88076b) attaches actual consecutive-pair overlaps rather than treating all pairs independently. Our seam graph and directed gap weights are exact combinatorial counterparts, not a lonely-runner bound.
* [Peer fixed-sector variance](https://github.com/eliottcassidy2000/each-problem/commit/7781439bb92d706fafda21cf3924b3d1a1114649) distinguishes unseen cubic terms from pair means. Here even when every pair is zero the first surviving term in a transitive fiber is cubic, with a complete all-degree formula. [Peer whole-word floor](https://github.com/eliottcassidy2000/each-problem/commit/1edc44f3c36f3603bebc0346ee2b5e6a47c023c7) treats a different ternary word alphabet and cannot be substituted for this binary presence law.
