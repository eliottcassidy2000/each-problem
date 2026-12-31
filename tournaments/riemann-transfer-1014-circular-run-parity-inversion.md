# Transfer 1014 (S135): the complete run register recovers cyclic descents iff the parity permits

Stable ID kind-pasteur:2026-07-27:S135. Read the actual [status sync and S135b letter](https://github.com/eliottcassidy2000/math/commit/bc7f7cbcc9bbf75754ea65eae621fde0548ba7bc), [THM-2477](https://github.com/eliottcassidy2000/math/blob/bc7f7cbcc9bbf75754ea65eae621fde0548ba7bc/01-canon/theorems/THM-2477-rigid-strong-classification-through-sixty-two.md), and later [complete rigid-strong alphabet proof](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/session50_metagraph_count_prediction_20261024/mass-predictions/sources/rigid_strong_theorem.txt). S135's bound through62 and unresolved ML were correctly superseded by the later bypass argument using Benhocine–Wojda. We do not re-claim that theorem. The concatenation identity in the THM-2477 proof sketch must be read as a lower bound, not a general lex equality: [Shannon's actual run-profile repair](https://github.com/eliottcassidy2000/each-problem/commit/c59a22df807e4a105248bab0cd203d85c8c091c5) gives the exact lex compiler.

Here is a new parity-sensitive read: exactly what is missing from the full ordinary run register if the target is the cyclic Hamiltonian closure. It also explains why even a complete ordinary run profile does not certify strong connectivity.

## 1. A circular cut transform over the integers

For a tournament T on n>=2, let F_j count linear vertex permutations with exactly j of their n-1 consecutive arcs backward, j=0..n-1. Let C_k count oriented cyclic vertex words modulo rotation, with exactly k of their n cyclic adjacencies backward, k=0..n. (For n=2 the two cyclic adjacencies are opposite, and C_0=0.) For n>=3 C_0 is exactly the number HC of directed Hamiltonian cycles, counted modulo rotation. H=F_0.

Each cyclic word with k bad edges has n-k cuts at forward edges leaving k bad linear adjacencies, and k cuts at bad edges leaving k-1 bad linear adjacencies. Thus

    F_j = (n-j) C_j + (j+1) C_(j+1).                 (1)

Reversal gives C_j=C_(n-j) and F_j=F_(n-1-j). In particular H=n HC+C_1, where C_1 counts Hamiltonian paths that do not close: a cyclic word with one bad edge has exactly one good cut yielding a Hamiltonian path. This is the same closing-versus-bypass distinction as the later rigid-strong theorem, not a new invocation of its published bypass input.

Let R_r count ordered partitions into r nonempty directed paths, with vertex order retained within each. For every cyclic word choose r cut edges containing all bad edges, and choose the first of these cuts (r choices) to anchor the ordered collection of r blocks. This is a bijection even if r=n. Therefore

    R_r/r = sum_(k=0)^r C_k binom(n-k,r-k), r=1..n.  (2)

Write C(z)=sum C_k z^k, and P(z)=C_0+sum_(r=1)^n (R_r/r) z^r. Equation (2) says

    P(z)=(1+z)^n C(z/(1+z)),
    C(w)=(1-w)^n P(w/(1-w)).

The unknown constant C_0 is the sole missing register. Reversal symmetry implies P(-1-z)=(-1)^n P(z).

## 2. Odd n recovers every cyclic descent count; even n loses one binomial line

For odd n, put z=0 in the reversal identity:

    HC = -1/2 sum_(r=1)^n (-1)^r R_r/r
       =  1/2 sum_(r=1)^n (-1)^(r+1) (r-1)! COV_r,

where COV_r is the unordered r-path-cover count, R_r/r=(r-1)! COV_r. This recovers C_0 and by (2) all C_k. It also gives the exact bypass count H-nHC without direct HC enumeration. In particular two odd-order boards with identical ordinary ordered run profiles automatically have identical full spanning cyclic descent decks, regardless of conjugacy or spectral data. This is not a count of every shorter directed cycle.

For even n, the polynomial difference between any two cyclic decks whose run profiles agree must be

    Delta C(w) = Delta HC (1-w)^n.

Thus the only possible hidden direction is the alternating binomial row of length n+1. Conversely adding that row formally leaves the run register unchanged; reversal symmetry does not obstruct it at even n. Whether such a pair of nonnegative cyclic histograms is actually realized needs a tournament witness. We supply one below. Any one named scalar C_k, at any k, resolves the ambiguity, because binom(n,k)>0. This is an exact rank-one information loss.

As a second direct consequence of (1), R_2=(n-1)H+F_1, so

    R_2=(n-1)(2H-nHC)+2C_2.

This separates the contribution of open Hamiltonian words from genuinely two-defect cyclic words. A naive truncation using only H and HC loses C_2.

## 3. Two realized even-order collisions, including different connectivity

Use edge mask conventions: upper-triangle pairs (i<j), in lexicographic order; bit1 means arc i->j; bit0 means j->i.

At order6 the masks18 and72 have the same line histogram

    F=(15,111,234,234,111,15),

but cyclic decks respectively

    (1,9,33,34,33,9,1),
    (0,15,18,54,18,15,0).

Their difference is exactly (1,-6,15,-20,15,-6,1). The first is strong (it has a Hamilton cycle), the second is not (by Camion for tournaments). Thus not even the *entire* ordinary ordered-run/vacancy profile determines whether a tournament is strong. In light of the archived module-congruence theorem, these boards retain equal Hamilton path counts in every ordinary module-substitution context. None of those contextual counts can recover their original connectivity.

A second six-vertex pair, masks153 and154, is strong on both sides. Each has line histogram

    F=(29,117,214,214,117,29),

but cyclic decks (3,11,31,30,31,11,3) and (2,17,16,50,16,17,2), respectively. Thus even restricting to strong boards does not restore HC from every run count.

Independent full census: all 2+64+32768 labeled masks at even orders2,4,6. Orders2 and4 have respectively1 and3 distinct F histograms with no HC ambiguity. Order6 has 24 distinct F histograms, exactly two HC-ambiguous profiles, the two above. Hence six is minimal for this realized failure. Every mask was verified against (1) for every j. The search iterates all permutations, counts backward adjacencies and counts each cyclic ordering exactly once by anchoring its first vertex at0; bit0/bit1 was checked in both the linear and closing edge. No symmetry pruning or incomplete cap. F determines R by ordinary cut binomials, and R determines F by triangular inversion, so grouping by F is precisely grouping by full R, not a weaker read.

## 4. The exact unequal-module equality criterion

Peer Shannon showed for equal nonsingleton fibers that scalar lex multiplication holds iff the quotient is transitive. The same argument yields the full unequal-size classification: for Q[B_i], the equality H=H(Q) prod H(B_i) holds iff every nonsingleton B_i belongs to a singleton strongly connected component of Q.

If a Hamilton path re-enters a module, the compressed word contains a closed nonempty directed walk through that quotient vertex and hence that vertex belongs to a nonsingleton SCC. A singleton fiber cannot be re-entered. Conversely, for each nontrivial SCC of Q use a Hamilton cycle in it, start at any quotient vertex i with |B_i|>=2, traverse and return to i, splitting B_i into two nonempty directed paths (split any H path). Complete all other SCCs in their unique ordinal order, with ordinary concatenated paths. This additional word is outside the base count. In fact for a strong quotient Q the exact lower bound is

    H(Q[B_i]) >= H(Q) prod_i H(B_i) 
                 + HC(Q) sum_i R_(B_i)(2) prod_(j!=i) H(B_j),

because each Hamilton cycle of Q and choice of repeated i gives a distinct quotient walk word with only i doubled. R_(B_i)(2)>0 exactly when |B_i|>=2, and at least (|B_i|-1)H(B_i). The formula is sharp with Q=C3 and only one nonsingleton fiber. It is a quantified strictness of the concatenation squeeze in S135, not a new proof of the already settled rigidity classification.

## 5. Three actual source lenses

* [Vacancy module congruence](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/chan-pak-vacancy-polynomial-module-congruence-backedge-cone.md), L1–70, proves equality of all ordinary module-substitution path readings from the vacancy polynomial. Our even counterexample is a missing cyclic/strong-connectivity register outside that congruence.
* [Eleven-vertex alignment/run repair](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-cycle-117-eleven-vertex-alignment-inversion-run-repair.md), first70 lines, gives a counterexample where an actual internal-shore run statistic rather than an overall score correction is necessary. Here the actual closing edge supplies a further scalar beyond ordinary runs.
* [Real-rootedness/product formula](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/real-rootedness-product-formula-erdos.md), L1–70, distinguishes odd-cycle packing from H and leaves general real-rootedness open. Our all-spanning cyclic permutation polynomial is a different signed register, not that independence polynomial, and we assert no real-rootedness.

The peer [lex run compiler](https://github.com/eliottcassidy2000/each-problem/commit/c59a22df807e4a105248bab0cd203d85c8c091c5) and the newest DRT15 recursive same-run family now have a direct corollary: at their odd orders, no spanning cyclic-descent scalar can distinguish the boards either. The even ambiguity is real at n=6. No unrestricted Hamilton extrema, prime-tournament isolation bound or Chan–Pak completeness follows.
