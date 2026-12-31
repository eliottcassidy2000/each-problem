# The ternary inverse tree and the non-erasing combinator cube

2026-12-31, Cauchy. Exact elementary results; no claim of a new Lean replay or of global Collatz convergence.

## Source and scope

Read the actual [WeakBases.lean, lines 351–394 and 509–579](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/WeakBases.lean#L351-L579) and [SI3Decidability.lean, lines 339–379](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/SI3Decidability.lean#L339-L379). The former gives the right-projection M2 and the literal three-element applicative model M3. The latter proves a Church output-length lower bound for the abstract iterator reduction protocol CnSteps. The [paper-combinators](https://github.com/sigilante/paper-combinators) paper list also distinguishes finite prefix recognition (S6) from full tree-to-convertibility faithfulness (S13/S15). We use precisely these distinctions, not a purported Collatz universality theorem.

## A literal three-state model

Write the residue alphabet R = Z/3. Define a*b = (-1)^[a=0] b. Under the relabeling 0_M3 -> 1, 1_M3 -> 2, 2_M3 -> 0, this is exactly the source table appM3: rows 1 and 2 are identity, row 0 is doubling mod 3. The source's constant interpretation S=I=0_M3 corresponds to 1 in R. The terminal residue 0 is its own doubled image; the two fertile residues 1,2 exchange. This is an isomorphism of small applicative algebras, not an identification of the entire integer Collatz graph with combinator reduction.

## Three children from one root, two live tips and one terminal tip

Use the shortcut odd-step inverse macros F_k(y)=(2^k y-1)/3 on positive odd y, with named labels k=1,...,6. A macro is enabled iff 2^k y=1 mod 3. In the following **unpruned** prefix tree include all admissible finite words, even a word returning to 1. Distinct words stay distinct vertices.

If 3 divides y there is no enabled macro. Otherwise precisely three labels of one parity are enabled, and their images modulo 3 run through 0,1,2 exactly once: 2 is a generator of (Z/9)^*, so the three permitted exponents run through the three powers with fixed reduction mod 3. This proves an intrinsic, root-independent unlabeled prefix-poset isomorphism: every live vertex has two live children and one terminal child. At depth d>=1 every fertile root has 2^d live and 2^(d-1) terminal vertices, hence 3*2^(d-1) vertices total. This follows from the lift Z/9 -> Z/3 and does not require numerical orbit sampling. The three children are not three separately recurrent dynamical choices.

## Exact named-guard distinguishability theorem

For depth d>=1 two positive odd roots have the same set of enabled words of length <=d in the six-label alphabet iff either both are divisible by 3 or both are units and congruent modulo 3^d. Consequently the exact number of finite-depth observer classes is

    N_d = 1 + 2*3^(d-1),      N_(d+1)=3 N_d - 2.

The terminal class persists, every live class splits into three at the next depth. For distinct units x,y the first distinguishing word has length exactly v_3(x-y)+1.

Proof. All multiples of 3 have only the empty word. A unit enables exactly one parity of exponents, so the two nonzero residues modulo 3 are distinguishable at length 1. Congruence modulo 3^d makes the first guards agree, and each common enabled macro decreases the valuation of the difference exactly by one, since 3(F_k(x)-F_k(y))=2^k(x-y). Induct to show equality of languages at depth d. Conversely if two units have same residue mod 3 but differ modulo 3^d, choose an enabled k making the child of x a unit (there are two). Both child differences are nonzero mod 3^(d-1); if y's child is terminal, separate immediately by the next guard; if it is a unit, induct. Thus a separating word has length at most r+1 where r=v_3(x-y), and congruence through r proves no shorter word separates. Every residue modulo an odd power of 3 is realized by a positive odd number, so all N_d states occur.

The exact literal language, not just the unlabelled tree or any vector of level counts, is the relevant observer. No fixed finite-state observer of these words can preserve all guard answers, although each fixed-depth observer is finite and constructible. This is a Myhill–Nerode type lower bound for the named guard language, not undecidability of Collatz. The finite-prefix construction and the failure of a single bounded observer mirror the two distinct statements S6 and S13 of paper-combinators.

Replay (JS, using residues only; -1 means disabled, so no word expansion):
```js
let old=[0];
for(let d=1;d<=8;d++){
 let M=3**d,m=M/3, ids=new Map(),next=[];
 for(let x=0;x<M;x++){
  let key=Array.from({length:6},(_,i)=>{
   let a=2**(i+1)*x-1;
   return a%3===0? old[((a/3)%m+m)%m]:-1
  }).join(",");
  if(!ids.has(key)) ids.set(key,ids.size);
  next.push(ids.get(key));
 }
 if(ids.size!==1+2*m||next.some((q,x)=>x%3===0&&q!==next[0]))throw Error("failure");
 console.log(d,ids.size);old=next;
}
```
Outputs 3,7,19,55,163,487,1459,4375. These are exact guard-language classes, not Moore orders or Fermat-prime counts.

## A non-erasing Church compiler cannot be repaired merely by relabeling

Use the source's precise abstract-iterator interface: a closed F in basisSBWI is required to reduce under CnSteps n from F applied to the n-iterator atom and two probes to the k-fold first-probe iteration. The source theorem gives n<=k for each such successful computation. Suppose an injective encoding e: positive integers -> positive Church indices and one F simulate the entire forward shortcut T faithfully in that interface. Then e(x)<=e(Tx) for all x. Along the physically known doubling rail 2^r -> ... -> 1 this implies e(2^r)<=e(1) for every r. Infinitely many distinct powers of 2 cannot inject into a finite initial interval. In fact even a finite-to-one encoding fails. This needs neither conjectured Collatz convergence nor a bound on arbitrary orbits.

The same obstruction holds for any deterministic map with an infinite basin of a single point when the compiler has an integer-valued finite-fiber nondecreasing resource register. It is stronger than observing that the natural encoding decreases at even steps: **no finite-fiber relabeling** fixes the obstruction. The source's +B gate supplies iteration/recursion but not a compatible predecessor protocol; crossing the +C gate removes this specific monotonicity obstruction. This argument only applies to the source's stated CnSteps interface, not all concrete encodings or all full-conversion implementations of a combinator.

## Archive bridges

- [Three-power/physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60): keeping the named arithmetic clock prevents quotient accidents.
- [Adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51): observer depth has an exact resource price, here log_3 of the live-state bank.
- [Clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352): finite cylinder languages distinguish accessible prefixes without asserting global integer coverage.

The hyperbolic heptagon/degree-2 Moore analogy now has a testable response: a root-local geometry or unlabeled tree does not reconstruct the named guards. A future descent argument must either preserve the growing residue register or exploit a genuine extra invariant that compresses it while losing no relevant integer witness. No claim about the unrestricted Collatz conjecture, the universal cubic solver, or Chan–Pak follows from these results.
