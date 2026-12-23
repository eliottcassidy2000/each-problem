# Prime-symmetric two-orbit floor: the first interleaving is an exact boundary correlation

Archive 5904. [Source prime-role tournament symmetry atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_roles_tournament_symmetry_atlas_20261208/README.md) proves the two moving p-orbits contribute H(U)H(V) two-run paths, regardless of their cyclic cross contacts. The next, unavoidable three-run bank admits an exact formula and sharp minimum over all nonuniform cross contacts.

Let U,V be p-vertex additive circulant tournaments on two named copies of F_p, p odd prime. Write D⊆F_p for the cross condition U_a→V_c iff c−a∈D. Nonuniform means ∅≠D≠F_p. Let A_U(δ) count ordered nonempty two-path covers of U whose first path ends at a and second starts at b with b−a=δ (sum over all possible a). Let B_U(ε) count Hamilton paths in U whose end−start=ε. Both vanish at 0, and B_U(ε) is divisible by p (translation orbits). Define the boundary function F_D(t)=#{x∈D:x+t∉D}. It is symmetric in t, and invariant under complementation and reflection of D.

**Theorem.** The exact number of three-run Hamilton paths in U∪V (either U,V,U or V,U,V) is
```
R_3(D) = (1/p) ∑_{δ,ε} [A_U(δ)B_V(ε)+A_V(δ)B_U(ε)] F_D(ε−δ).
```
For fixed U,V its sharp minimum over all nonuniform cross masks is
```
R_* = (1/p) ∑_{δ≠ε} [A_U(δ)B_V(ε)+A_V(δ)B_U(ε)].
```
It is attained exactly by a singleton mask or its complement (all nonuniform masks at p3). This is an all-order interleaving floor, not a claim that the same masks minimize the entire Hamilton count beyond three runs.

Proof: choose an actual ordered two-path cover of U, ending/starting with a,b. For a translation orbit of V Hamilton paths choose the unique representative starting at c; it ends at c+ε. The two joining arcs exist iff c−a∈D and c+ε−b∉D. There are exactly F_D(ε−δ) values of c, proving the formula for the U,V,U order. V,U,V uses −D^c and the same boundary. For every nonzero shift t, F_D(t)≥1, because a nonzero shift generates the additive prime field; singleton and cosingleton masks attain equality at all nonzero shifts. Thus the proposed bound is the exact minimum.

For uniqueness, when 2≤|D|≤p−2, a shift with F_D(t)=1 makes D an interval in the cyclic order with step t (exactly one entering and one leaving boundary); in that order any other shift s≠±t,0 has boundary min(|s/t|_p,|D|,p−|D|)≥2. Hence at most two nonzero shifts can be cheap. The weight in the formula is strictly positive for t=−h−k whenever h is an allowed step in V and k an allowed step in U: constant-step V Hamilton paths and a split of a constant-step U Hamilton path supply the witnesses. Their sumset has ≥p−2 elements by Cauchy–Davenport (two subsets of size (p−1)/2), at least p−3 nonzero. For p≥7 this exceeds two, proving strictness. For p5, calculate A_U=(0,30,30,10,20), B_U=(0,5,0,5,5) for step set {1,2}. All other skew step sets on F5 are dilates, so A_U(δ)>0 at every nonzero δ and B_V has three nonzero support points. For each nonzero t choose ε with B_V(ε)>0 and ε≠t, giving δ=ε−t≠0. Thus ALL nonzero shifts have positive weight and strictness follows at p5 too.

## A useful explicit lower bound independent of the endpoint profiles
For each U Hamilton word and each of its p−1 adjacent positions, split there to get an ordered cover. For each of the (p−1)/2 constant-step V choices h, its translated path has ε=−h. At most one of those choices gives ε=δ. Every other gives at least one permitted cross contact. Therefore
```
R_* ≥ (H(U)+H(V))(p−1)(p−3)/2
```
(the same argument for V,U,V). Distinct split words or selected h/c yield distinct full paths. In a larger tournament with this p-action, insertion lower bound carries over the entire H(U∪V)≥H(U)H(V)+R_*.

## Exact small orbit costs
p3: H(U)=H(V)=3; R_*=12, so nonuniform union already H≥21. p5: 15,15 have R_*=420 and H≥645. p7:
- 175,175: R_*=69524, H≥100149;
- 175,189: R_*=71736, H≥104811;
- 189,189: R_*=78120, H≥113841.
These are partial-run lower bounds, not the exact minima of full H for these orders. In particular for p7 the original bare two-orbit floor30625 can be replaced by100149 for nonuniform contacts, excluding more symmetric prime multiples before using the much higher actual multiple-moving-orbit exclusions in later peer results. Uniform contacts can of course evade the three-run bound; they induce the ordered join and must be handled separately.

Subset DP for each orbit computes path counts with prescribed first and last vertices on each subset. Sum endpoint profiles to compute A and B. Check all nonempty proper D: at p3,5,7 the minimum masks are precisely the 2p singleton and complementary masks. Independently full path DP on the 2p-vertex union, marking run count, gives for p5 D={0},{0,1},{0,1,2} two-run225 and three-run420,660,660; p7 mixed U,V D={0},{0,1},{0,1,2} two-run33075 and three-run71736,122304,149562. This independently verifies the connector formula.

## Further structure
[Physical three-clock repair](hadamard-archive-5896-three-prime-physical-clock.md) likewise preserves the matching actual arc labels across a shared baseline. [Klein packet circuits](../moore-degree-57/hadamard-archive-5895-klein-packet-levi-girth.md) distinguish pair incidences from true longer cycles. [Quartic tournament Smith spectrum](../tournament-structure/hadamard-archive-5902-quartic-tournament-smith-spectrum.md) records exact autocorrelation rather than only orientation support. Peer S5980 ordinal lengths and S5981 three-run seven-adic phase are the complementary arithmetic/dynamical layers; Littlewood S173's equal orbit sizes but different group order likewise warn against using the two-run scalar alone. The three-run boundary is a positive integral correction, not a claim that the remaining arbitrary p or 7p Hamilton counts are realized.
