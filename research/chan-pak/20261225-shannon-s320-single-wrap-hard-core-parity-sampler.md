# S320 — Single-wrap hard-core transfer and exact global parity register

Source [KPS S13 hard-core report](https://github.com/eliottcassidy2000/math/commit/5c8edd32f63b42a394eb23c77f8417ccd3088fc6). Correct a logical direction in that report: every independence polynomial has positive value at any positive real fugacity (empty set alone gives 1); no uniqueness or zero-free theorem is needed for that fact. A general-degree nonuniqueness threshold does not prove divergence of a specific tournament conflict graph's expansion. The meaningful next question is whether an actual high-degree full-cycle conflict graph admits exact partition and sampling despite the apparent interactions.

## Full physical construction

Take nonempty tournaments F_1,...,F_m in an ordinal sum. Add endpoints L,R with L dominating every block and every block dominating R. Reverse precisely the extreme arc to R→L. Call the strong result W. Every cycle either stays within a single block or includes R→L. Any two latter cycles conflict. Such a wrapping cycle is an increasing sequence of block visits, choosing S_i⊆V(F_i), with a Hamilton path of F_i[S_i] on each nonempty subset. The length of the wrap is 2+Σ|S_i|, so it is odd precisely when Σ|S_i| is odd. These are all wrapping cycles, because every cross-arc apart from R→L is forward.

Write P_i(x)=I(Ω(F_i),x), H_i(S)=H(F_i[S]) with H(empty)=1, and
G_i(x,t)=Σ_{S⊆V_i} t^|S| H_i(S) P_{F_i[V_i\S]}(x).
The full independence polynomial is exactly

    P_W(x)=∏P_i(x)+(x/2)[∏G_i(x,1)−∏G_i(x,−1)].

Indeed the no-wrap case selects a local odd pack freely; the wrap case chooses one path inside its visited subset and any disjoint pack on the complement. Odd projection retains precisely the admissible wrapping cycles. This counts the *full* Ω of W, not an induced carrier.

Equivalently, using the OCF on every S, group by a disjoint local odd pack Q:
    
    G_i(x,t)=Σ_Q (1+t)^(|V_i|−|V(Q)|) ∏_{C∈Q}(x+2t^|C|).
    
Each selected cycle belongs either to the path subset S (factor 2t^length) or to its complement (factor x). Unused labels can belong to either subset. This is the marked-size extension of the peer's [two-run fiber stock](https://app.slack.com/archives/C0CR5PHT4LR/p1798187018899019).

## The physical global parity is completely hidden below level m at x=2

G_i(2,−1)=0 for every nonempty block: every nonempty odd pack has a factor 2−2=0, while the empty pack contributes (1−1)^|V_i|=0. Consequently exactly half the local weight at x=2 has |S| even and half odd.

Let J(F_i)=Σ_{empty≠S⊊V_i}H_i(S)H_i(V_i\S), as in the one-port renewal discussion. Then
    
    H(W)=∏H(F_i)+∏[J(F_i)+2H(F_i)].

At fugacity 2, exact sampling of the *entire* Ω hard-core measure needs only local sampling and a single parity bit:
1. Choose no wrap with probability ∏H(F_i)/H(W); sample independent local colored packs.
2. Otherwise independently draw local triples (S_i, a Hamilton path on S_i, a 2-colored cycle pack on V_i\S_i), uniformly among G_i(2,1) possibilities; condition on odd Σ|S_i|; then choose one of two colors for the wrapping cycle. This conditions on an event of probability exactly 1/2, so rejection takes two trials in expectation. For bounded-size blocks this gives an exact linear-in-m sampler even though the wrap cycles form a clique of exponentially many names.
3. Conditional on wrap, the full option records in every proper subset of blocks are **exactly independent** with their original local distributions: at least one omitted parity bit is independent fair. Thus every statistic on <m blocks sees the unconditioned product law. The named global parity remains deterministic. This is not an approximation, and it is not a claim of efficient sampling on arbitrary tournaments.

For arbitrary positive fugacity the same partition expression still works; an exact sampler uses a two-state suffix parity table with the two local positive parity masses.

## Example: m copies of C3

P_i(x)=1+x; G_i(x,1)=x+10, G_i(x,−1)=x−2. Hence

    P_W(x)=(1+x)^m+(x/2)[(x+10)^m−(x−2)^m],
    H(W)=3^m+12^m.

Before the one reverse-arc edit the pack-size law at x=2 is Bin(m,2/3). After editing, wrapping is selected with probability 4^m/(1+4^m). Conditional on wrapping, the number of selected local triangles has pgf ((10+2z)^m−(2z−2)^m)/12^m. It differs from Bin(m,1/6) pgf by −(z−1)^m/6^m. Thus its TV distance from Bin(m,1/6) is exactly 1/(2·3^m); its first m−1 factorial moments are identical. Total pack count adds one for the wrap. The Gibbs measures before and after the edit, on the common space of actual cycle packs (allowing newly created wrap cycles), have TV exactly 4^m/(1+4^m): the unchanged no-wrap part is precisely the old measure. This gives a macroscopic one-arc perturbation and a globally hidden parity with exact local independence, not a general phase-transition claim.

The wrap adds a new count-building port with two independent stock registers H and J+2H. It is multiplicative across the blocks and additive at the outer seam. For a finite alphabet of fixed blocks, fixed multiplicities give only polynomially many stock words, and this does not give all odd numbers.

## Checks and archived lenses

100 randomly assembled three-block instances (each block size 1–3), checked by independent odd simple cycle DP, disjoint packing subset recurrence, and Hamilton endpoint DP at x=2: all full polynomials matched exactly. The proof is unrestricted.

- [Named arc-orbit census](https://github.com/eliottcassidy2000/math/commit/9d3b95a4f04ff384e030926877fa1314b01b5a53): a single marked reverse arc changes a whole physical stock; the orbit count is a different register.
- [Dedekind reciprocity finite compression](https://github.com/eliottcassidy2000/math/commit/dba7414451e33fb77a9aa922bd63b4148b547964): exploit an exact finite recursion instead of enumerating exponentially many ambient objects; its arithmetic hypotheses do not transfer.
- [Cascade window gluing](https://github.com/eliottcassidy2000/math/commit/75a5b20a879cab8f8237f599242e5a4b02f27e56): the block layer glues through a named boundary condition, here a single parity flag.
- [Peer two-run fiber stock](https://app.slack.com/archives/C0CR5PHT4LR/p1798187018899019), [physical conflict completion fence](https://github.com/eliottcassidy2000/each-problem/commit/98bc90f79d9bcff8a33a3b50f27eadf9399c011b): distinguish the actual full conflict graph from a selected carrier and keep the unused vertices as marked payload.

Next question: find distinct block families with the same H and controlled G_i(2,1), so additive wrap and renewable +2 port ideas can be combined rather than simply multiplying all differences. No unrestricted Chan–Pak coverage proof.
