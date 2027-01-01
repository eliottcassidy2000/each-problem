# Syntax-aware tournament factorization versus opaque Hamilton prognostics

Sources: [actual SFBasis.lean](https://github.com/sigilante/lean-ski/blob/master/Ski/SFBasis.lean), especially eF2_steps_F, eS2_steps_S and sf_unique_min_single_basis; [actual Atiyah preprint](https://arxiv.org/html/2612.50377v1), section 1.2. These are separate sources: the latter is about ranks over graphs of groups, not combinatory logic. Its minimizing intermediate projection is likewise retained factorization data. The Lean file explicitly constructs F from eight copies of X2=S⋆F via seven reductions; its compound F rule exposes the two application children, permitting extraction of S after F is available. Pure-S, pure-F and F⋆S are closed under the relevant restrictions, establishing the minimality claim in that file. This is a source reading, not a new Lean kernel replay.

Here is a literal tournament analogue of the difference between an opaque value and an observer that can take a constituent apart.

## 1. Opaque uniform contexts cannot recover a tournament module, even with every joint deletion card

Let M be a labeled module in a tournament T: for each external vertex x, all arcs from x to M have the same orientation. Let T' reverse every internal arc in M, leaving its external incidence fixed. For every named vertex subset U,
H(T[U])=H(T'[U]).
More generally this holds after attaching any additional vertices whose arcs to M are uniform, and allowing arbitrary arcs elsewhere.

Proof: in any directed Hamilton path of the selected vertices, reverse each maximal consecutive run of M-vertices. Within a run this converts its arcs to their reversed versions. At each run boundary, external compatibility is unchanged by the uniform module condition. All exterior vertices remain in their original order. Runs are the same vertex sets after the transformation, so it is an involutive bijection of Hamilton paths between the two boards. The argument does not require a Hamilton path to traverse M in a single contiguous run.

For a concrete nonisomorphic internal alias take M=C3→{singleton}. Its converse is {singleton}→C3. Their sorted outdegrees are (0,2,2,2) versus (1,1,1,3); both have H=3 by the ordered SCC product rule. No uniform exterior context, even with a full deterministic labeled induced-Hamilton deck, decodes that internal orientation. This is the tournament analogue of opacity, not a limitation of the underlying adjacency data.

Even the SCC factorization of a scalar Hamilton count is not unique: on six vertices C3→C3 has count 9, while the strong 5-tournament with masks [16,1,3,7,14] followed by a singleton also has count 9. The former has SCC sizes 3,3 and the latter 5,1. The latter five-board has nine directed Hamilton paths by literal enumeration. Scalar value equality is not a syntax isomorphism.

## 2. A sharp intensional apex decoder using only Hamilton counts of small named cards

Let T have n named vertices. Give each vertex i a distinct binary code b(i) of length k=ceil(log₂ n). Add k marked apices z_j, where i→z_j iff bit b_j(i)=0, and z_j→i iff b_j(i)=1. Orient the arcs between apices arbitrarily. For each unordered core pair {i,l}, choose any coordinate j where their codes differ; let a have bit zero and b bit one. The named three-card on {a,z_j,b} already has a→z_j→b, so its Hamilton count is
H({a,z_j,b})=1 if a→b, and 3 if b→a.
Thus all labeled arcs in T are recovered exactly from one chosen binary-valued Hamilton read per pair. Conversely, if two vertices have the same code under k such marked apices, every card containing that pair and one apex is transitive regardless of their mutual arc. Changing just that arc leaves every allowed two-core/one-apex read unchanged. Hence at least ceil(log₂ n) shared apices are required for THIS exact observation class, and the construction attains the bound. This is not a bound for arbitrary larger/adaptive probes.

There are exactly 2^binom(n,2) labeled orientations, so any lossless bank of individual binary-valued reads requires at least binom(n,2) bits in the worst case. The decoder attains this as well by picking just one separating coordinate for each pair. A small generator/control bank does not mean a small total observation budget.

If a fixed five-vertex card is desired, append an ordered pair of new sinks to all the original vertices and apices. In a card consisting of the three selected vertices and these sinks, every Hamilton path first traverses the triple then the unique oriented sink-pair path; its count is unchanged. Thus the binary decoder works with marked five-vertex Hamilton cards too. The number five here is just card size; this is not itself Glazer's P5.

The accompanying verification uses literal path enumeration to check both the nine-count strong five-board and the full decoding of every labeled tournament through order five.

## 3. Precise finite prognostic transfer and limitations

The decoder is a deterministic bijection between the orientation cube and its selected read vector of 1/3 Hamilton values. Accordingly the full JOINT law of those reads determines the full orientation law, including every named edge cylinder. For finite P5-style positive-intersection questions (e.g. [the switching/relabeling fairness obstruction](https://github.com/eliottcassidy2000/each-problem/commit/87f3307cecb919e2caa84dbeca60888cb55003a5)), the corresponding cylinder events under reads have exactly the same probabilities and intersections. Syntax-aware readout does not cure a zero intersection; it makes it visible rather than hiding it behind extensional compression. Separate read marginals remain insufficient, and the construction breaks the unmarked symmetry by design. No infinite projective-family P5 implication follows.

The SF rule can recover children because the factorable term itself carries a presentation. Likewise the tournament decoder exploits controlled, named incidence instead of recovering orientation from the integer H alone. For Chan–Pak this supplies an exact construction-interface analogy and a lower bound on its inspection budget; it neither constructs tournaments for all desired integers nor produces an arithmetic factorization of a scalar Hamilton witness. The Atiyah source's intermediate projection and the module-run bijection above both emphasize retaining the actual interface, which is what the opaque count forgets.
