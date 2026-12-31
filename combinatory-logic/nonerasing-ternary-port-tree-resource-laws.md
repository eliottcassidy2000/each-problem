# Quantitative tree conservation beyond the I/B/C cube: an eight-leaf head cycle without I, and all-arity linear trace tariffs

Source pass: [lean-ski WeakBases.lean](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/WeakBases.lean) (actual BStep rules, native SI mockingbird cycle, NoErase/NoI/M2/NoLinRightNest), [SI3Decidability.lean](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/SI3Decidability.lean), and [paper-combinators SI-series](https://github.com/sigilante/paper-combinators/blob/35127b3e007559bbe668df50e3c56a705ba4df8e/README.md), especially SI1, SI2, SI3, SI4, SI8 and SI9. This is an ordinary independent proof and exact finite replay, NOT a fresh Lean kernel build. The existing source's S-only HNF finite-state result does not decide pure-S word problem, and its ≥100 SI HNF lower bound does not by itself disprove finite-state HNF for SI (the paper expressly leaves existence open). These qualifications matter when discussing phase transitions.

## 1. The I-axis is not the only route to a literal periodic execution

The source's SI4 explicitly gives W=C (S (C C) (C C)), needing no I. Applying its derivation to W itself gives a six-contraction head cycle W W W -> W W W in the basis {S,C}, although I is undefinable there by the application-preservation law. Thus the three cube axes are independent *definability* barriers, not disjoint phases of divergence.

A substantially smaller explicit seed is

```
P = C S C
U = S (S S C) C P
```

U has eight primitive leaves. Put A=C P, B=C A, D=C B, V=A A (the B letter here is an abbreviation, NOT the primitive composition combinator). In 20 deterministic head contractions U reaches A B D A V. The next 5 are

```
A B D A V
→ P D B A V
→ S D C B A V
→ D B D A V
→ B D B A V
→ A B D A V.
```

Every transition is literal S or C at the head; there is no I, primitive B, W, K, or hidden erasure. Exhaustive deterministic head execution over all 20,134 closed S,C terms of size ≤7 terminates at HNF (includes 2 size-one terms; sizes 2..7 counts 4,16,80,448,2688,16896). Therefore eight is the SHARP smallest size of a seed whose head run eventually repeats. This is not a claim about the smallest immediately self-reducing term, weak internal cycles, or the S,B face. The latter was only sampled/exhausted through bounded depth: no observed head repeat of size ≤9, with nonhalting/large-size caps; do not extrapolate that to a no-loop theorem.

The source's pure-S no-ground-loop theorem is stronger than size monotonicity, since pure-S can have a step of equal size when only a one-leaf argument is duplicated. The new cycle shows why adding C changes dynamics even while Law 2 (no I) stays intact.

## 2. The genuine parent-plus-three-port tree law

For a term t, mark each occurrence of a selected input variable. A reduction rewrites the ordered application tree, and lifts every marked leaf to its actual descendant(s). S x y z -> (x z)(y z) has **three input ports** and two output subtrees. The exact occurrence map on input multiplicities is (x,y,z) -> (x,y,z,z); x and y are each transported once and z is copied. W duplicates its second port, J its first. B,C,T,I only transport each variable occurrence once. K would delete an entire port, forbidden in the cube. Thus the parent redex with three children is NOT a full ternary genealogy, nor an ordinary three-way permutation. The active marked genealogy is a disjoint union of full binary trees (one for each originally marked occurrence), with a unary string of transport moves on its edges. If a mark starts with m copies and ends with M, exactly M−m binary splits were charged to that mark. At a rewrite copying a subtree containing r occurrences, r splits occur simultaneously. Consequently to multiply any one mark by N takes at least ceil(log2 N) duplication contractions. This lower bound is on actual rewrite events, not a complexity claim for compressed DAG evaluation.

The prior [affine ternary-tree distance theorem](https://github.com/eliottcassidy2000/math/commit/c1407ba325236dad57cdd5c061f180a7675574f1) uses three *distinct* child evaluations; a nonzero parent can annihilate at most one, so two child distances add. The S tile is different: x,y are each seen on only one output, z on both. Its two output packets encode a named formal triple injectively, but losing one packet erases independent x or y from the read even though reduction itself never erases. Distances for independent one-symbol disturbances are (1,1,2), not uniform 2. This explains why a bare ternary-tree isomorphism would forget the shared argument. For a whole marked execution, the exact duplication trees retain the incidence instead of inferring it from arity or from a single scalar leaf count.

## 3. All-arity quantitative linear-target certificate

Let F be any closed term in the seven non-erasing primitives S,B,C,W,T,I,J. Start with F x_1 ... x_n, all x_i fresh distinct, and suppose an arbitrary finite full weak reduction reaches a term in which each mark still occurs precisely once. A variable-only ordered binary tree is an important special case. By occurrence monotonicity EVERY intermediate has one of each mark. Hence each S step must copy a mark-free z, each W a mark-free y, each J a mark-free x. These subtrees can still be large closed programs.

Define three registers:
- A(t): number of primitive-combinator leaf occurrences, including all internal closed programs.
- H(t): number of application nodes whose RIGHT child contains at least two marks. Initially zero in F x_1 ... x_n.
- w(t): ordered word of variable labels, omitting all combinator atoms. Initially 1,2,...,n.

In a linear trace write x,y,z,w also for the mark counts in corresponding argument subtrees, and define φ(k)=1 if k≥2 and 0 otherwise. The table below is exact, including for contractions at arbitrary depth (ancestors do not change mark count):

| rule | change in H | projected word operation |
|---|---|---|
| S (z=0) | −φ(x) | unchanged |
| B | φ(y+z)−φ(x)−φ(y) | unchanged |
| C | −φ(x) | swap adjacent y,z blocks |
| W (y=0) | −φ(x) | unchanged |
| T | −φ(y) | swap adjacent x,y blocks |
| I | −φ(x) | unchanged |
| J (x=0) | φ(w+z) | swap adjacent z,w blocks |

The table is obtained by examining all application nodes built or removed by the source BStep rule. Internal nodes of transported arguments cancel; copied arguments contain no marks and have H=0. The outer context contributes unchanged counts. Thus:

1. **Composition tariff:** N_B+N_J ≥ H(target). For the fully right-associated n-argument tree x1(x2(...xn)), H=n−2: each of its n−2 nontrivial right branches must be constructed by a composition-bearing primitive. This strengthens the source's three-input NoLinRightNest obstruction at every arity.
2. **Permutation tariff:** N_C+N_T+N_J ≥ ceil(b/3), where b counts the directed adjacent pairs of the initial marked word (including fixed sentinels at its ends) absent from the target marked word. Each permitted adjacent block swap changes at most three such pairs; every missing pair must be broken at least once. In particular reversing the entire word for n≥2 needs at least ceil((n+1)/3) such contractions. No permutation-changing primitive implies the entire ordered word survives, not just its last letter. The claim is for linear targets; duplicating a tracked input can otherwise obscure the order.
3. **Closed-program atom tariff:** if the final term has no combinator atoms, exact telescoping gives
```
N_B+N_C+N_T+N_I = A(F)
  + sum_{S steps}(A(z)−1)
  + sum_{W steps}(A(y)−1)
  + sum_{J steps}(A(x)−1).
```
All terms on the right are nonnegative because those duplicated subterms are closed and nonempty. Thus every such reduction consumes at least A(F) non-copying contractions. If n=1 and the target is x1, a final top-level I contraction is necessary (all other primitive rules return applications). This supplies a quantitative identity/consumption register, separate from branching and order.

These are necessary bounds for definability even under conversion to a variable-only target: the first-order applicative rewrite system is orthogonal (distinct fully saturated heads and no nonvariable overlap), hence confluent, and a variable-only target is a normal form. We do not claim that independently attainable lower bounds can always be attained simultaneously by a closed F.

For a closed cycle, the same atom equation holds with A(F) removed and without any marked assumptions. A copying S/W/J step on a closed argument of size r creates r−1 net atoms; B/C/T/I consumes one. In the source's Ω cycle, M=S I I has size3, S contributes +2, two I steps cost −2. In the new S,C five-step cycle, one S copies a closed argument (C B, with B here an abbreviation) of size5, creates +4; the four C steps consume those four atoms. The numbers 3 and 5 are exact rewrite resource balances, not unrelated Platonic numerology.

## 4. Tamari refinement of the composition axis

Delete every unmarked subtree from the application tree and contract any application vertex with only one surviving child. The resulting marked binary tree is its linear skeleton. For a successful linear trace in {S,B,W,I}, the S,W,I projections leave this skeleton unchanged; B either leaves it unchanged (one of its three ports is mark-free) or executes one right rotation ((x y) z) -> (x (y z)). Thus every such trajectory projects to a directed Tamari path from the left comb.

If ℓ is the number of internal nodes on the leftmost root-to-leaf spine of the target n-leaf skeleton, every right rotation lowers ℓ by exactly one when made on that spine, and otherwise leaves it unchanged. Therefore at least n−1−ℓ primitive B contractions are required. This is **the exact shortest directed rotation distance in the projected tree**: reverse the target by left rotations at a node on its left spine whose right child is internal; each such move increases ℓ by one until it is the left comb. Actual realizability by a closed program is an additional constraint. Example target x1((x2 x3)x4) has H=1 but directed rotation distance2, so the ordered tree read is genuinely sharper than the scalar.

This explains the "parent plus three children" principle rigorously: the three-port composition law is the directed binary associativity move, while C is the permutation move and the copy rule is a shared-subtree genealogy. The three have different carrier maps; the finite models M2/M3 detect nondefinability but are not dynamics models for every possible marked trace. The prior [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) likewise distinguishes a named boundary from a scalar projection; [one missing seam of ternary carriers](https://github.com/eliottcassidy2000/math/commit/2afba1a3705d4ab1c6a58f2051d23b7b54fa97b9) shows pair projections can hide the missing interaction. No equivalence with Collatz, Moore tree branching, or undecidability follows.

## 5. Exact reproducible head-loop and lower-size census

```js
const L=["S","C"],memo=new Map(),nodes=[null,null],sz=[1,1];
function node(a,b){let k=a+","+b,r=memo.get(k);if(r!==undefined)return r;r=nodes.length;nodes.push([a,b]);sz.push(sz[a]+sz[b]);memo.set(k,r);return r}
function app(a,b,c){return node(node(a,b),c)}
function step(t){let args=[],h=t;while(h>=2){let [a,b]=nodes[h];args.push(b);h=a}
 if(args.length<3)return -1;let x=args.pop(),y=args.pop(),z=args.pop(),q=h===0?node(node(x,z),node(y,z)):app(x,z,y);while(args.length)q=node(q,args.pop());return q}
let terms=[[],[0,1]],total=2;
for(let n=2;n<=7;n++){
 terms[n]=[];for(let i=1;i<n;i++)for(let a of terms[i])for(let b of terms[n-i])terms[n].push(node(a,b));
 for(let t of terms[n]){let k=0;while(t>=0&&k<200){t=step(t);k++}if(t!==-1)throw Error("not halted");total++}
}
if(total!==20134)throw Error("count");
const P=app(1,0,1),U=app(0,app(0,0,1),1);let t=node(U,P),u=t;for(let k=0;k<20;k++)u=step(u);
const loop=u;for(let k=0;k<5;k++)u=step(u);
if(u!==loop)throw Error("cycle");
console.log(total,"sharp eight-leaf head-loop seed");
```

All 1,055 small argument-count combinations (each port holds 0..4 fresh marks, independently) checked mark-count and primitive-atom equations; 435 linear cases checked the exact H and projected-order changes. The displayed proof covers all arities and counts, not merely these combinations. Source pairing example B C (C I) x y f gives f x y in B,C,C,I contractions, as the literal permutation tariff predicts; the non-erasing absorber C I I x y gives x I y, not erasure.

Scope: exact combinatorial trace accounting, sharp finite head-loop witness, and ordered tree skeleton theorem. No claim that all cube faces are decidable, that adding I is necessary for all loops, that arbitrary branching yields an effective Collatz descent, or that the paper's remaining pure-S convertibility problems are solved.


## Supplement: a simpler eight-leaf seed, and the full size-eight bounded census

Take U'=S P C P, P=C S C. It reaches the 15-leaf periodic state A B D after only FIVE contractions:
```
S P C P -> P P (C P) -> S P C (C P) -> P A B -> S A C B -> A B D,
A=C P, B=C A, D=C B.
```
Then A B D -> P D B -> S D C B -> D B D -> B D B -> A B D, exactly the same core cycle as above without the two spare arguments. The eight-leaf minimality proof is unchanged. Full size-eight census of 109,824 S,C terms with a 2,000-head-step / 4,096-expanded-leaf cap found 109,387 HNF runs, 16 exact eventual cycles (six distinct literal cycles up to rotation, periods 5,8,30,46), and 421 unresolved capped runs. Hence the detected loop count is a lower bound, NOT a complete classification at size eight. The sharp minimal seed size remains unconditional because every smaller term halted without hitting any cap.

Literal cycle receipts (initial term, preperiod, period, initial loop-state size):
```json
[{"seed":"(((S ((S S) C)) C) ((C S) C))","pre":20,"period":5,"size":27},{"seed":"(((S ((S C) C)) S) ((C S) C))","pre":16,"period":5,"size":31},{"seed":"(((S ((S C) C)) C) ((C S) C))","pre":12,"period":5,"size":15},{"seed":"(((S ((C S) C)) C) ((C S) C))","pre":5,"period":5,"size":15},{"seed":"((((S (C S)) S) ((S S) C)) C)","pre":30,"period":30,"size":27},{"seed":"((((S (C C)) S) ((C S) C)) C)","pre":8,"period":5,"size":15},{"seed":"(((S (S ((S S) C))) (C S)) C)","pre":21,"period":5,"size":27},{"seed":"(((S (S ((S C) C))) (C S)) C)","pre":13,"period":5,"size":15},{"seed":"(((S (S ((C S) C))) (C S)) C)","pre":6,"period":5,"size":15},{"seed":"(((((S S) S) (C S)) (C S)) C)","pre":11,"period":5,"size":15},{"seed":"(((((S (S S)) C) S) (C S)) C)","pre":12,"period":5,"size":15},{"seed":"(((((S S) S) (S (C S))) C) C)","pre":59,"period":46,"size":27},{"seed":"(((((S C) S) ((S C) C)) S) C)","pre":17,"period":5,"size":15},{"seed":"(((((S (S C)) S) (S S)) C) C)","pre":156,"period":8,"size":64},{"seed":"((((S ((S (S S)) C)) C) S) C)","pre":13,"period":5,"size":15},{"seed":"(((((S (S (S C))) S) S) C) C)","pre":157,"period":8,"size":64}]
```
