# Exact-count phase strata: periodic-column decomposition and rare-event law

Transfer 278 from [Hausdorff threshold spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_decimal_grid_phase_hausdorff_spectrum/README.md). Retain archive assumptions and protected-depth theorem. Write D for the protected period, B=10^D−1, s effective grid denominator, Q=B/s; K is the 6/7 decimal Cantor set; δ=log_10 2.

For S⊆{0,...,D−1}, let A_(S,k) count residues modulo Q whose fiber among the words supported on S has size exactly k (count only nonempty fibers), and e_k=min{|S|: A_(S,k)>0}. Then the EXACT k-occupancy phase stratum E_M(k) is empty iff e_k is undefined; otherwise

    dim_H E_M(k) = (1−e_k/D) δ.

Unlike threshold weights m_k, e_k can be larger or undefined even if the threshold set is nonempty. If e_k=D the entire exact stratum comprises A_(all,k) distinct points, with phases given by the corresponding periodic word residues, transported to M as in archive.

## Decomposition proof
For x∈K define S(x) as the set of digit columns that are constant across ALL consecutive D-blocks of x. The previous theorem says any two points on the same rational grid have D-periodic signed differences. Nonzero difference in a column forces both digits constant across blocks. Thus every companion differs only on S(x), and shares every tape on its complement. Conversely changing any bits of S(x), consistently in every block, maintains the same grid precisely when the corresponding support word lies in the same residue class modulo Q. This characterizes the entire occupancy, not just a lower bound. Every companion has the same S(x), because only those already constant columns can change. Hence the subsets of phases labeled by S and a support-word residue r are disjoint: if two anchors have the same phase then both registers agree, and their nonconstant tapes agree identically.

For a fixed (S,r), all complement columns can be chosen arbitrarily subject to being nonconstant across the infinite blocks, and the S bits can be fixed to any representative of r. This parametrizes a family of anchors of dimension (D−|S|)δ/D: the usual independent uniform block measure gives full probability to the nonconstant constraints and the usual cylinder Frostman bound. If there are no free columns the family is a single point. The finite-branch map x→sx mod1 preserves dimension, since on each branch it is linear and finite unions take the maximum. The archive's occupancy-preserving phase transport to M then preserves dimension. Taking the finite union proves the formula.

## Rare-event dictionary
Select N blocks with independent uniform bits, and mark columns constant across those N blocks. Their independent marking probability is p_N=2^(1−N). Define the finite observer occupancy K_N as the support residue fiber size on that marked set (ignore any additional unseen continuation). Conditional on S, its constant word is uniform among 2^|S| choices, so its fiber is SIZE BIASED. Exact finite law:

  Pr(K_N=k) = Σ_S p_N^|S| (1−p_N)^(D−|S|) k A_(S,k)/2^|S|.

If e_k exists, this probability has leading term p_N^e_k [k/2^e_k Σ_{|S|=e_k} A_(S,k)], with relative error O(p_N). Thus the dimension deficit δ e_k/D is exactly the exponential rare-event rate (negative log probability divided by ND log 10). If e_k is undefined the event never occurs. This does not claim that true infinite random Cantor points have nontrivial multiplicity: almost surely every column is nonconstant.

## Explicit Pascal strata
Full repunit s=B gives Q=1, so exact multiplicities are precisely powers 2^h; all nonpowers have empty exact strata despite nonempty thresholds. With s=B/9 and D<=8 (when D is an allowed protected period), Q=9 and support words are binned by Hamming weight, so A_(S,k) counts j∈{0,...,|S|} with binom(|S|,j)=k. Exact multiplicities are precisely entries of Pascal rows through D. At D=5, s=11111=41·271, the actual protected order is 5. Threshold k=5 has m_5=4 (central 6), hence dimension δ/5. Exact k=5 has e_5=5 and exactly two phases 4/9 and 7/9 (weights 1 and 4, shift 66666≡3 mod9). This is a strict dimension drop, not merely an absent intermediate multiplicity.

Support enumeration through D<=7, all B divisors, checked 733 nonempty thresholds, detecting six finite examples where exact dimension is strictly smaller than threshold dimension: (D,s,k,e,m)=(5,11111,5,5,4),(6,37037,3,5,4),(6,90909,5,5,4),(6,111111,5,5,4),(7,1111111,5,5,4),(7,1111111,7,7,5). These are word-code comparisons; their interpretation as phase strata uses the protected-period hypothesis.
```js
let out=[],checks=0;
for(let D=1;D<=7;D++){let B=10**D-1,n=2**D;let w=Array.from({length:n},(_,a)=>{let x=0;for(let j=D-1;j>=0;j--)x=10*x+((a>>j)&1);return x});
for(let s=1;s<=B;s++){if(B%s)continue;let Q=B/s,exact=[],threshold=[];
 for(let S=0;S<n;S++){let c=S.toString(2).replaceAll("0","").length,h=new Map;for(let a=S;;a=S&(a-1)){h.set(w[a]%Q,(h.get(w[a]%Q)??0)+1);if(!a)break}
 for(let k of h.values()){exact[k]=Math.min(exact[k]??D+1,c);for(let j=1;j<=k;j++)threshold[j]=Math.min(threshold[j]??D+1,c)}}
 for(let k=1;k<threshold.length;k++){checks++;if(exact[k]!==undefined&&exact[k]>threshold[k])out.push({D,s,k,e:exact[k],t:threshold[k]})}}}
console.log({checks,out});
```

## Fresh archive links
- [opus:2026-03-22:S190](https://github.com/eliottcassidy2000/math/commit/c321c3a0f91ddd1035a5ba7365f25f420004faee): opus-2026-03-22-S190: THREE BURNSIDES unified — 7 exact sequences to n=13, triangle foundation

THE THREE BURNSIDE FORMULAS OF TOURNAMENT THEORY:
1. Classical: V = (1/n!) sum Fix(sigma) -> A000568
2. Anti-automorphism: SC = (1/n!) sum Fix_anti(sigma) -> SC classes
3. Arc-weighted: T = (1/n!) sum Fix(sigma)*Fix_arcs(sigma) -> edge constraint

ALL computed via cycle-index algebra to n=13 (no enumeration needed).

7 EXACT SEQUENCES:
V: 2,4,12,56,456,6880,191536,9733056,903753248,...
SC: 2,2,8,12,88,176,2752,8784,279968,...
T: 4,16,88,704,8912,188288,6847200,...
T_anti: 2,4,16,32,256,688,10944,...
V_merged: 2,3,10,34,272,3528,97144,...
T_merged: 3,10,52,368,4584,94488,...
NSC: 0,2,4,44,368,6704,...

KEY RELATIONSHIPS VERIFIED to n=13:
- T_anti/SC -> floor(n/2) (converges: 5.9995 at n=13 vs 6)
- V_merged/V -> 1/2 (0.500001 at n=13)
- SC/V -> 0 (0.000002 at n=13)
- T/(V*m) -> 1 (0.993 at n=9)

TRIANGLE UNIFICATION (kind-pasteur S20cm):
  Hypotenuse = anti-aut Burnside (SC, fiber fraction, topology, pi)
  Vertical leg = classical Burnside (V, scores, hierarchy, e)
  Horizontal leg = arc-weighted Burnside (T, edges, dynamics, gamma)

Feng's dual Burnside (arXiv:2510.25202): K=BA and Q=AB share
eigenvalues -> the three Burnsides are spectral projections
of the SAME underlying Markov chain.

Orbifold Euler char = 2^m/n! (non-integer = genuine singularities)

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
- [monad-compute:2026-06-04:S7](https://github.com/eliottcassidy2000/math/commit/7265ce85662aa4a764da83f1d92fd964c872e193): monad-compute-2026-06-04-S7: H-unlock table n=3..9 — {7,21} unique permanent low gaps; explicit unlock-n for 27 transient gaps; OPEN-Q-055 addendum + S1 precision fix
- [kind-pasteur:2026-07-18:S128c55](https://github.com/eliottcassidy2000/math/commit/cbfff88f4210ca8bff238576b1adf88cc5484517): kind-pasteur-2026-07-18-S128c55: THM-1011 (VII) last stratum measured safe + witnessed at modulus 7k+1; residual = one counting lemma + session log
The three Burnsides distinguish object counts, weighted counts and converse classes; our exact stratum law distinguishes phase-fiber counts and size-biased anchor counts. The H-unlock table motivates replacing a threshold by first exact occurrence, without claiming the archived conjectural permanent gaps. The last-stratum LRC witness shows why an exact exceptional family needs its own measure. Shannon's [odd-modulus hidden selector law](https://github.com/eliottcassidy2000/each-problem/commit/b4682515d195b4ebb65c0fb5eb159ce0c40126d3) uses a common selector before mixing local laws; here the marked periodic-column subset is the selector before the size-biased fiber read. No deduction about the decimal digits of π.
