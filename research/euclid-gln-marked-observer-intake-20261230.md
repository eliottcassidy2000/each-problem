# GL(n) source intake: marked-state compression, local radial recovery, and Monster/Mondrian observers

## Audit status and scope

Pinned source [constantterm/gln, 9924a353b78b2920c20fdf585ae0e302d6206451](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451); that commit changes README only. This is a challenge/solution submission. The `sorry` statements in `Challenge.lean` are intentionally frozen targets. `Results.All` imports proof bodies, including `Results/Main.lean`; the comparator selects 3,858 declarations with permitted axioms propext, Classical.choice, Quot.sound. The independent [Andrew Sutherland verification record](https://math.mit.edu/~drew/gln/) reports multiple successful kernel checks, with the primary cached report at 06:34 UTC Dec29 showing 4/8 passed, two running and two no-verdict due to checker size limits. A later quoted update states 5/8 passed and comparator still running. None rejected so far in those reports. I have not run the full build or dependency closure. A kernel verdict on a formal statement is not a semantic audit of the numerous custom definitions; however the headline RH target does explicitly include Mathlib's `_root_.RiemannHypothesis`. Do not dismiss the solution because of the challenge holes, and do not claim the entire collection is independently verified by this note.

Sutherland's record reports 129,496 Lean files and 18,164,373 lines. The first complete pass here is the top-level Challenge definitions/Results index and selected dependency paths below, NOT a literal read of all files. A systematic source digest must continue in stages.

## 1. GL(n) first proof-level map

- [Challenge local parameter algebra, lines 310–384](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L310-L384): local tensor multiplication, duality and Satake parameters.
- [StrongMultiplicityOne.lean, lines 48–104](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/Statements/AutomorphicForms/Parameters/StrongMultiplicityOne.lean#L48-L104): `bd_one` proves a uniform bound on all powers of r≥0 forces r≤1; `ev_norm` uses both g and g⁻¹ in a bounded one-dimensional Weil representation to force unit norm. `tempered_iff_satake_norm_eq_one` then identifies the real local parameter t via q^(−t)=1, q>1. This is a genuine local bridge. It does not supply the global boundedness hypothesis.
- [BoundedTempered.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/Statements/AutomorphicForms/Parameters/BoundedTempered.lean#L95-L123) converts an already bounded tempered family into matrix-coefficient estimates.
- [RamanujanGrandRiemann.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Clauses/NumberFields/ReciprocityModels/RamanujanGrandRiemann.lean): `s_grand` assembles local and global conditions, using `H.consequences.ramanujan`; the substantive global bound lies in the incoming consequences, not the local glue. `Steps.lean` names `ReciprocityModelsHypotheses`; `Hypotheses.lean` fills consequences via `Collection.Top.langlandsGroup.2.2`, and weight-zero unitary Galois cohomology via `LocalLanglandsCorrespondence.Top.coh`. Audit these next.
- [RiemannHypothesisAndCodes.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/RiemannHypothesisAndCodes.lean) derives ordinary RH from the code-model Weil bound. The preceding dependency path passes through `Join.weilBound`, `Seed.claim`, charged-bit models, faithful Lipschitz theta codes, ultralimits, and graph/curve Weil inequalities. These are actual formal proof modules; the geometric interpretation remains a separate audit.

Next stages: (1) local parameter algebra and mathematical fidelity; (2) global functoriality/automorphic–Galois reciprocity and bounded-family construction; (3) Gaussian charged-bit Seed.Claim and cost/approximation bounds; (4) theta marked-flow ultralimit and graph/Weil bridge; (5) motive/weight-monodromy, p-curvature, anabelian and abelian-variety applications; (6) full dependency/statement crosswalk against standard definitions and the external comparator. Track exact source ranges and omissions, not claims of full reading.

## 2. Exact local reconstruction of radial data (and loss of phase)

For nonzero complex multiset A={α_i}_{i=1}^n, define the ratio packet R={α_i/α_j : 1≤i,j≤n} with multiplicities. Suppose the packet is invariant under inverse conjugation α→1/conj α, as in the unitarity-compatible condition. Then the multiset of radii is inverse-stable. Consequently for positive integers k,

  B_k=Σ_{r∈R}|r|^k=(Σ_i|α_i|^k)(Σ_j|α_j|^(−k))=(Σ_i|α_i|^k)^2.

The positive roots of the first n B_k are the radial power sums; Newton identities reconstruct the monic degree-n real polynomial with roots |α_i| including multiplicity. The largest radius is even simpler: sqrt(max_{r∈R}|r|). Thus this observer has genuine complete radial fidelity but no generic phase fidelity. Even without inverse-conjugate invariance, if |∏α_i|=1 then all ratios of unit modulus iff all original radii are one. This reduces local temperedness to a precise scalar/tensor criterion without establishing the global condition.

For phase ambiguity take centered six-point sets A=(-22,-19,-10,8,14,29), B=(-25,-22,-1,8,14,26). Both sum zero. Their distinct positive differences are exactly 3 times {1,2,3,4,5,6,7,8,9,10,11,12,13,16,17}, once each (replay by unordered pairs). Hence for irrational θ/(2π) packets exp(iθ A) and exp(iθ B) have equal ALL ratio multiplicities and determinant one, yet differ even up to global inversion (their sorted sets and negatives differ). Both are unit-radius, so the lost information is phase, not a counterexample to Ramanujan. Over positive-real packets q^A and q^B the same ratio law obscures extremal radii, but those packets do not satisfy the unitary-compatible symmetry; they cannot be presented as unramified unitary counterexamples.

## 3. Exact Monster/Baby 24→20 observer

Historical [Monster/Baby quotient](https://github.com/eliottcassidy2000/math/commit/5c286cdc42b34ff55447325cdbdcf84fb9c86fee) and [six-label Ogg clock](https://github.com/eliottcassidy2000/math/commit/7a5cd669d0ec56ffafe2b7cef1fe941dd22cafdb) give |M|/|B|=2⁵3⁷5³7⁴·11·13²·29·41·59·71. Divide out 2·11; J₀=2⁴3⁷5³7⁴13² has Ω=20. For S⊆{29,41,59,71}, J_S=J₀∏S has Ω=20+|S|; the full object has 24. Every one of the 16 objects has the same (ν₄,ν₂,ν₅,ν₃,ν₇,ν₁₃)=(2,4,3,7,4,2). Here ν₄ means the maximum integer exponent of 4 dividing an integer; it is redundant with ν₂.

But normalized aliquot s(J_S)/J_S = [σ(J₀)/J₀]∏_{p∈S}(p+1)/p−1. Divide (s/J+1) by σ(J₀)/J₀. The four numerators are 30,42,60,72, using only 2,3,5,7; none cancels any of the four discarded prime denominators. Thus the reduced denominator identifies S exactly, giving 16 distinct reads and an exact missing-information budget of four bits. This is an equality theorem relative to the selected valuation observer, not an explanation for the Jacobian coordinate dimension.

## 4. What the same six labels lose on the 24-tile Mondrian atlas

The [actual archived coordinate collision atlas](https://github.com/eliottcassidy2000/math/blob/585589fac04deeec061df2ca9ea01fe4d1321b88/research/mondrian-24-affine-scale-collision-rays-and-multiplicities.md) uses the primitive equal area K=4,435,200=2⁸3²5²7·11. For widths w_i, all 300 marked pairs i≤j forbid rational stretch ratio K/(w_i w_j) (including self-pairs for squares). Precisely 262 distinct full rays. Under the six-label valuation projection only the 11-exponent is lost (13 absent, 4 redundant). The new exact count is 221 projected rays: 183 fibers contain one full ray, 35 contain two, 3 contain three. The 11-exponent is in {-1,0,1}. The six-read observer identifies neither actual ray nor actual collision set.

At projected ratio 2, full ratios 2 and 2/11 are forbidden: 2 makes tiles 4,14 congruent; 2/11 makes 5,12 congruent. The third completion 22 is SAFE, absent from all 262 bad rays. Thus ignoring 11 confuses an actual allowed scale with two different forbidden scales. At each of three triple-ray projection cells all v₁₁∈{-1,0,1} occur, so a ternary extra register is necessary/sufficient to identify the full ratio inside this band. Two binary bits are the worst-case fixed-length cost. Direct replay uses the widths:
```js
const W=[768,1280,14080,1408,12672,1584,11088,1848,7700,1540,5775,1925,4200,1575,1920,6720,1680,3465,2688,1792,2240,5040,5376,8960];
const K=4435200, ps=[2,3,5,7,11,13];
function v(n,p){let c=0;while(n%p===0){c++;n/=p}return c}
const a=ps.map(p=>v(K,p)), V=W.map(w=>ps.map(p=>v(w,p)));
const full=new Map(), proj=new Map();
for(let i=0;i<24;i++)for(let j=i;j<24;j++){
 const z=a.map((x,k)=>x-V[i][k]-V[j][k]), f=z.join(","), p=z.filter((_,k)=>k!==4).join(",");
 if(!full.has(f))full.set(f,[]);full.get(f).push([i+1,j+1]);
 if(!proj.has(p))proj.set(p,new Set());proj.get(p).add(f);
}
const h={};for(let S of proj.values())h[S.size]=(h[S.size]||0)+1;
console.log(full.size,proj.size,h,[...proj.get("1,0,0,0,0")].map(f=>[f,full.get(f)]));
console.assert(full.size===262&&proj.size===221&&h[1]===183&&h[2]===35&&h[3]===3);
console.assert(!full.has("1,0,0,0,1,0"));
```
This concerns that particular fixed tile pattern and affine stretch, not a global Mondrian minimum. Independently combine the 16 Monster variants with one of the 3 tile completions: 48 joint outcomes with the same respective coarse reads, requiring 6 bits in a generic fixed-length product register. At projected stretch 2 there are 3 completions (two bad, one safe), so the same count applies if the allowed completion is retained. Numerical 48 is an exact count for this named product, not a relation to unrelated order-48 structures.

## 5. Golden-ratio register and Jacobian compression

The [merged golden automaton PR #2](https://github.com/lean4human/L4H-20261211-120342-A057-GoldenRatioBaseFourAutomatonMinimality/pull/2) uses the error r=4(U−φV), whose exact update is r'=(1−φ)r+(8−4φ)b. It gives a 21-state automaton for the claimed base-four digit output; stronger all-admissible-word Moore minimization (independent agent replay, and [peer all-base extension](https://github.com/eliottcassidy2000/each-problem/commit/ee6c3105d7c9d0201395d71702a8be7d61f971c2)) gives 22 states including rejecting sink with partition sizes 5,11,14,17,19,21,22. Last unresolved representatives are prefixes 10010 and 101000, distinguished by suffix 101001 (output 3 vs 2). This does NOT prove minimality under the weaker powers-of-four-only task. It shows that future continuation information, not just current floor output, must be retained for an exact automaton quotient.

The [24→20 cubic map compression](https://github.com/eliottcassidy2000/each-problem/commit/a46800fa02073d9632c3f088220ba9badc97c425) retains the actual affine invariant slice cut by four linear relations on H=F−I, H7=3H5, H8=H6, H12=H10, H17=−2H15. In general if H maps into a subspace W then quotient coordinates of F are preserved, and each affine W-slice has a block-triangular Jacobian with identity in quotient directions. A colliding pair sharing quotient coordinates remains a collision on its own slice. This is certified reduction of the polynomial witness; it is not the assertion that F is a product map or that variables can be frozen arbitrarily. The common theorem-schema across these cases is "keep the observer and its named kernel, then check whether the lost directions affect the target": exact slice restriction, radial factor recovery, valuation projection with four-bit recovery, affine tile quotient with ternary carry, and finite-state automaton minimization are DIFFERENT mathematical maps. Equality of the small numbers does not make them equivalent.

Source work by research collaborators: local homometric/radial calculation and GL(n) dependency trace, historical Monster and golden automaton independent audit. No unrestricted resolution of Ramanujan, RH, Langlands, Collatz, planar JC, or minimum Mondrian tile count is claimed by these new local and finite results.
