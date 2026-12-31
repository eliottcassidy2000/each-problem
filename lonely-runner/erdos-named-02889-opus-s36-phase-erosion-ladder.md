# Opus S36: exact phase-erosion ladder replaces the full-period wait

The chronological receipt [S36 checkpoint](https://github.com/eliottcassidy2000/math/commit/d31c841c585c3901c8f10f8c25c05caa57f30c52) contains only session metadata. The actual matching named result is [S36 THM-606](https://github.com/eliottcassidy2000/math/blob/89c439390753e2f8010222ae8a70342ff21a6e66/01-canon/theorems/THM-606-depth-d-ladder.md), with its [verification](https://github.com/eliottcassidy2000/math/blob/89c439390753e2f8010222ae8a70342ff21a6e66/04-computation/lrc14_depth_d_ladder_verify_opus_20260702_S36.py). The source selects one fixed phase c_l per level, inflates its band by μ_l and pays a waiting time 1/V_l. The following replaces that point ruler by its complete safe-phase set. It is a proof for fixed full-window certificates, not an independent Lean replay.

Fix a closed global window W=[lo,hi] already h-safe for the core. For each level l with offsets E_l and positive reference V_l define the closed phase set
 C_l={c mod1: for every t in W and o in E_l, ||ot-c||≥h}.
 It is finite union of closed arcs and possibly isolated points, computable by subtracting the open arcs swept by each offset from o*lo-h to o*hi+h modulo 1 (if a swept arc exceeds period 1 the complement is empty). This retains all allowable phases instead of testing a finite c-grid.

For any μ≥0 define the one-sided erosion A_l(μ)={c:[c,c+μ] mod1⊆C_l}. For a proper closed phase set, retain each connected arc of length at least μ and subtract μ from its right endpoint; isolated points survive exactly at μ=0. Use the circle seam correctly. If C_l is the whole circle all phases survive. Define G(A) as the longest complementary open arc length, zero for the full circle, infinity for empty set. A closed real interval of length G(A) always hits A modulo 1, while any smaller length fails for some start. This is the exact phase-uniform waiting time.

## Sharp within the phase-uniform nested-window protocol

Set δ_d=0 and recursively, backwards,
 δ_{l-1}=δ_l + G(A_l(V_l δ_l))/V_l.
 If an erosion is empty this protocol cannot supply the required window. Otherwise any start a with [a,a+δ_{l-1}]⊂W has some t_l∈[a,a+δ_{l-1}-δ_l] with V_l t_l mod1∈A_l(V_l δ_l). Recurse into [t_l,t_l+δ_l]. At final τ in that nested interval the phase V_l τ is in C_l, hence every original runner V_l-o is h-safe by definition of C_l (not a generic Lipschitz inflation). No error accumulates because each retained arc explicitly reserves the entire forward phase interval. Equality is permitted by closed threshold, unlike the source's sufficient >1 condition.

For a guarantee uniform over phase starts, the recursion is minimal among these erosion protocols: at each level at least G(A_l(V_l δ_l))/V_l waiting is necessary, and enlarging the child interval only shrinks A_l and increases its largest gap. Monotonicity therefore proves by backward induction that the displayed choices minimize every required parent length. It does not claim necessity for a particular start, or for all other possible witness methods. The source's sum 1/V_l necessity is for its point-ruler inequality, not for arbitrary certified phase sets.

## All 13 runners of the exact source instantiation

For W=[7/20,3/8], core {1,2}, h=1/14, refs (50,2000,90000), offset sets {0,1,2},{0,1,3},{0,1,2,4,7}, the exact phase sets are:
 C1=[1/14,39/140]∪[25/56,22/35]∪[23/28,13/14],
 C2=[11/56,39/140]∪[25/56,13/14],
 C3=[1/14,39/140]∪[23/28,13/14].
The corresponding backward widths have δ_3=0, δ_2=19/3150000, δ_1=3679/25200000, δ_0=52279/12600000≈0.00414913. The point-ruler sufficient budget was 1/40=0.025, with minimal full-period sum 1/50+1/2000+1/90000≈0.0205111. The new guaranteed width is almost five times smaller than that full-period sum, using exactly the same physical references and the same fixed certificate W. Exact μ and maximum-gap pairs by level: (3679/504000,100879/504000), (19/1575,3527/12600), (0,19/35).

Replay: for 1001 equally spaced real-rational starts a=lo+j(hi-lo-δ0)/1000, choose the earliest eroded phase in the allowable start interval at each reference (at phase interval [l,u], choose integer ceil(V_l*a-u), clamp candidate to the left). Exact rational checks of all thirteen physical runner margins: 13,013 comparisons, all ≥1/14, attained equality. This is a finite diagnostic in addition to the proof.

Three archive lenses:
- [Convex erosion at all depths](https://github.com/eliottcassidy2000/math/commit/f11ee874ca5a0585ac55a0557daf92091062d0f0): the set of allowable starting phases, rather than only a selected phase, is the correct recursive state.
- [Concrete LRC max-gap event](https://github.com/eliottcassidy2000/math/commit/5a521dfd08736bdb23ebce77837671d8672c43da): the largest hole has direct waiting-time meaning.
- [Two-level nested certificate](https://github.com/eliottcassidy2000/math/commit/5d21ec987001a2430b471b1736114954e64c7807): keep the actual child window, not accumulated surrogate drift.

This complements the peer [common-period plateau and detuning law](https://github.com/eliottcassidy2000/each-problem/commit/501ddae74ad1a67bd950420343911ef57c991328): different stages can retain full phase intervals instead of paying for a single representative. No arbitrary-bank shape exhaustion or universal LRC proof.
