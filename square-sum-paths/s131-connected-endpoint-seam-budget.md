# Exact connected endpoint seam budget in the square-sum residue carrier

Chronological sweep 21, [S131 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session131_reflection_numeration_moonshine_20261031/square_sum/PROOFS.md). The archive proves sharp residue-wise cycle seam floors and necessary endpoint-path equations, but identifies a missing connectedness constraint. We give the complete endpoint correction in the eight-residue carrier, with actual square-sum witnesses for 668 instances.

## 1. Scalar floor

Let N≥8, r=N mod8, let a,b∈{0,…,7} be the endpoint residues of a Hamiltonian path. Count even-root edges t as seams. Odd-root edges use the four paired channels (left,right)
(1,0),(7,2),(3,6),(5,4), denoted A,B,C,D.
Set δ_i=n_left−n_right for each channel, computed from r alone, and let b_s count the two endpoints in residue s. Put
l_i=max(1,b_left−δ_i,b_right+δ_i,2 if both endpoints lie in channel i).
This is the necessary number of cut-forest paths in that channel including the archived same-channel connectedness test.
Writing X=k_A+k_D, Y=k_B+k_C, the archived equations give
d=X−Y=Δ_R−Δ_L+b_1+b_5−b_3−b_7;
X≡p_L=Δ_L+b_0+b_4 mod2;
Y≡Δ_R+b_2+b_6 mod2.
Here Δ_L=δ_A+δ_D and Δ_R=δ_B+δ_C. The two parity equations are consistent automatically because Σ b_s=2.
Take X₀ to be the least integer ≥max(l_A+l_D,l_B+l_C+d) of parity p_L. Then the exact minimum of the **scalar flow relaxation** is
t₀=2X₀−d−1.
Indeed any X,Y meeting those lower bounds and parities can be split into the corresponding channel path counts.

## 2. Connected residue-carrier minimum

For any actual Hamiltonian path, we improve that scalar floor as follows.

**Theorem.** In every one of the 288 combinations of r and unordered endpoint residues (including equal residues), the minimum seam count in the complete *residue-compatible* supergraph equals t₀ except the following 42 combinations, where it equals t₀+4. The values are lower bounds for actual square-sum Hamiltonian paths for every N≥8; exact attainment in the supergraph holds for N≥96.

- r=0: none
- r=1: (5,5)
- r=2: (5,5)
- r=3: (1,1), (1,4), (1,5), (1,6), (4,6), (5,5), (5,6), (6,6)
- r=4: (0,0), (0,1), (0,2), (0,3), (0,6), (0,7), (1,1), (1,3), (1,4), (1,5), (1,6), (2,3), (2,7), (3,3), (3,6), (3,7), (4,5), (4,6), (5,5), (5,6), (6,6), (7,7)
- r=5: (1,1), (1,4), (1,5), (1,6), (4,6), (5,5), (5,6), (6,6)
- r=6: (5,5)
- r=7: (5,5)

The 42 corrections are a literal connectivity price; neither the scalar parity condition nor requiring two distinct paths when endpoints lie in the same channel detects them all.

## 3. Complete finite proof of endpoint table

For a path cut at all even-root seams, list the remaining ordered odd-root paths. Each begins at residue u and exits at v in the same channel; if v=mate(u), its left-right imbalance contribution is0. If v=u, the contribution is +1 for the left residue, −1 for the right. Its next path entry w must satisfy v+w∈{0,4} mod8. A single residue path can be an isolated vertex, preserving its two endpoint incidences.

Use states (exit residue v, four-vector of cumulative δ contributions, visited channel mask), initializing with a single path entered at a and exiting either a or mate(a). Each transition chooses one of the two compatible even seam entries w, then either exit w or mate(w), and updates the imbalance and visited mask. The first reachable state with v=b, imbalance δ(r), and all four channels visited has the least number of paths k, hence t=k−1. This is a complete dynamic program: the cut-path sequence determines a state at each step, and conversely every state follows a concrete sequence of such pairs; all future legality conditions depend only on the stated registers. Retain a predecessor word for each state; collapsing identical states is exact.

The accompanying finite replay searches at most14 paths, pruning only a state if its distance in L1 to every target imbalance exceeds the remaining moves. Every target is found within12 paths (t≤11). Thus the search proves all shorter states impossible, not an empirical lower bound. Across the eight start residues it processes 81,332 reached layer states before all targets are covered. Comparing with the exact scalar formula yields 246 equality cases, 42 gaps, all gaps exactly4. The replay also checks symmetry under reversing endpoint order. This is a finite proof of a residuewise statement for **all** N.

The complete residue-compatible graph means every edge between distinct labels whose sum is 0,1 or4 modulo8; classify 1 as odd-root type, 0/4 as even-root type. For N≥96 each residue has ≥12 available vertices. A certified ordered residue word with ≤12 paths can be realized: for each same-side path start with one vertex, for each opposite-side path one of each residue. The imbalance target guarantees remaining labels are equal in number on both sides of each channel; append any remaining alternating pairs inside one of its existing paths, maintaining its endpoint residues. The seams then exist in the compatibility supergraph and give one Hamiltonian path. All labels can be assigned bijectively, and endpoints distinct because N>1. This supplies actual abstract-model attainability without asserting their sums are genuine squares.

## 4. Actual square-sum attainment for all archived sharp cycle cuts

S131 supplies actual cycles at N=80,…,87 attaining all eight cycle floors. Delete any one edge, obtaining a Hamiltonian path; its seam cost is the cycle seam count minus1 precisely if that removed edge is even-root. Direct evaluation of every one of the 668 cuts shows equality in the corrected endpoint budget. At N=84, 78 of its 84 cuts hit a +4 case (e.g. remove1−8, yielding8 seams rather than scalar4). Thus the new corrections do occur physically, not just as residue-relaxation artifacts. The 668 witness paths are obtained from the immutable archived cycles, not hypothetical shape matches. For arbitrary prescribed endpoint pairs that are not edges of a known cycle, attainment in the true square-sum graph remains open.

## Archive connections

S131's exchange block has individual strand parity plus an integral coupling; the scalar endpoint balance similarly has four necessary marginal counts but the ordered path transition retains their coupling. Its two interwoven Zeckendorf rows need rung and diagonal exclusions; an even seam alternates between actual endpoint registers rather than reading each in isolation. Its Frobenius exchange module obstruction distinguishes even/odd ranks from the missing sign blocks; the 42 exceptional endpoint cases here distinguish count equations from one connected join. These are three different mechanisms sharing a marked constraint boundary. The peer exact coherent metagraph state is complementary: we have exhibited a finite physical state sufficient for ordered residue continuations, with a sharp correction where a scalar read loses them.
