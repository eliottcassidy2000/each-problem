# Exact local information register of the relational Bell basis

Conversation passage 77 (39249–39591), generalizing the pentagon–pentagram 32x32 universe. This is a finite quantum information theorem for the actual compatible-switch state ensemble, not a claim about a physical realization of an absolute geometry.

Let G=(X,E) be a finite oriented contact graph, R a nonempty set of roots meeting every component, A a finite abelian group of size q>=2. Let B=delta{f|f_R=0} be the subgroup of A^E formed by root-pinned gradients. Write k=|X|-|R|, so |B|=q^k. For every coset a+B and every character chi of B use

    |a,chi> = |B|^(-1/2) sum_{b in B} chi(b)|a+b>.

Changing the representative a changes only an overall phase. Distinct cosets have disjoint support, and characters are Fourier orthogonal inside a coset. These q^|E| vectors form an orthonormal basis of the full contact Hilbert space.

**The exact partial read.** For F subset E, H=E\F, let P_F=projection of B on A^F and K_H=B intersect (A^F x {0}^H), regarded as a subgroup of A^F. The reduced state on F of a basis vector is determined by exactly

    syndrome:  a_F + P_F in A^F/P_F
    phase:     restriction chi|K_H.

Two such reduced states are equal iff both named reads agree. Otherwise their supports are orthogonal. Every combination of these reads occurs, and the support rank is |P_F|/|K_H|.

Proof. For x in a_F+P_F, the off-diagonal matrix entry from x to x+d survives tracing out H iff d is the F projection of a unique element k in K_H. Its value is 1/|P_F| times the corresponding character phase (or its complex conjugate, depending on row convention). This follows by summing over the |ker projection_F| gradient preimages of x; their phases cancel in the outer product except for chi(k). Thus the matrix decomposes into |P_F|/|K_H| disjoint K_H-coset blocks, each a rank-one Fourier projector for chi|K_H with equal weight. Different syndromes have disjoint basis support; different restricted characters are orthogonal in every shared block. Conversely equal two reads give the same matrix. Any local syndrome extends to a global coset, and every character of a subgroup of a finite abelian group extends to the whole group. This proves surjectivity and the orthogonal read classification.

With u(F),u(H) counting rootless components, the previous [Schmidt theorem](https://github.com/eliottcassidy2000/each-problem/commit/959228dd728e0e7cf07cb43f1041ca855d749f4c) gives

    |P_F|=q^(k-u(F)), |K_H|=q^u(H).

Therefore the syndrome has precisely |F|-k+u(F) q-symbols, and the phase has u(H) q-symbols. The total number of distinguishable marginal states is q^(|F|-k+u(F)+u(H)), and the support rank is q^(k-u(F)-u(H)). For uniformly distributed full-basis labels, the marginal has exactly (|F|-k+u(F)+u(H)) log_2 q accessible classical bits: their orthogonal supports permit a projective decoder, and nothing distinguishes labels with identical reduced states. These expressions are valid for every finite abelian A, not only a prime field.

**Physical phase thresholds.** A nonzero phase channel exists exactly when the omitted-contact graph H has a rootless component. On K_n and 1<=r<n, the minimum number of selected edges required to see any phase is n-1: disconnecting a nonempty rootless component of size t costs t(n-t)>=n-1; isolating one nonroot attains it. To read all k phase symbols requires K_H=B, which holds exactly when H has only root-to-root edges (loops omitted), since any H contact touching a nonroot can detect a nonzero potential. Thus the minimum full phase budget is binom(n,2)-binom(r,2). For a single root every physical edge is needed for all phase labels. The case r=n has no phase label and requires no edges.

**Connected rail dictionary.** Partition E into l spanning connected rails E_i (for the source's K5 there are two disjoint five-cycles). Fix one spanning tree in each rail and cut r-1 of its edges to make a rooted forest, to express its registers as a local syndrome of |E_i|-k symbols and a common potential coordinate in A^k. The restrictions of B to each rail are injective, so by local coordinate changes the state becomes

    q^(-k/2) sum_{g in A^k} chi(g)
         |s_1,g> |s_2,g+d_2> ... |s_l,g+d_l>.

Here d_i are relative potential offsets and s_i are rail syndromes. This is an exact generalized GHZ basis with the same 16-term Bell state at n=5,q=2,r=1. On any nonempty proper rail subset J, the complement is connected, hence u(H)=0, so there is no observable Fourier phase. The visible labels are just their syndromes and the |J|-1 relative offsets, of total size sum_{i in J}|E_i|-k symbols; their supports are orthogonal. In particular observing either one pentagon at n=5 reveals exactly one parity bit of the ten-bit full basis label, not its 4-bit phase or the relative shift. Both pentagons jointly reveal all labels with a coherent basis measurement. Reading both in the computational basis reveals their syndrome and shift labels but not the Fourier phase. This is a literal information loss, not just a dimension coincidence.

Independent replay: the exact component ranks for every edge subset at n<=6 and every nonempty root count are the same 202,012 literal kernel checks from the Schmidt budget, now defining the count of marginal labels and the equal rank. A direct exact density-matrix check of K3,q=2 and K4,q=2 for every nonempty root count, every subsystem and every coset/character label gives these same equality classes (16,576 reduced-state checks).

Three lenses: [marked cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md), [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [marked merge-grid](https://github.com/eliottcassidy2000/math/commit/3ea8a1881b517acef9c8debb26ab224d15f7d634). The peer's [classical winding edge-distance budget](https://github.com/eliottcassidy2000/each-problem/commit/a956cc0b2b1d4a1c6c2ba5105eb8ceb127b7c677) concerns the same gradient subgroup as a classical code but a different readout task. Here the phase-sensitive partial trace identifies the dual subgroup that cannot be ignored. No claim about finite-shot measurements or subjective states.
