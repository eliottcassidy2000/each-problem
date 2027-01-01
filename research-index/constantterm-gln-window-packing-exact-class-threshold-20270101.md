# GLn dependency pass: exact window packing threshold and tagged-slot conservation

2027-01-01. Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Continues the [actual window-network audit](https://github.com/eliottcassidy2000/each-problem/commit/ab9822ee5eb89ac9b6d16b71a14639dc333631a2) after Challenge.lean EOF. Read four complete actual dependency files:
* [Windows/ComputedFunctions.lean L1–126](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Windows/ComputedFunctions.lean): composition, junta, pack, decoded selector, enum nth, product and count lemmas.
* [Windows/PieceSystems/Packing.lean L1–126](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Windows/PieceSystems/Packing.lean): Fit, Cls, occ, Cls.room, existsUnique_place_of_piece, fn_occupant_lists.
* [Windows/PieceSystems/EvaluatorCorrectness.lean L1–153](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Windows/PieceSystems/EvaluatorCorrectness.lean): act, itg, site semantics, Sat and Ev_eq.
* [Windows/PieceSystems/Slots.lean L1–148](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Windows/PieceSystems/Slots.lean): Packed, place cardinality, globalWordAtSlot, occurrence uniqueness, product evaluator and weight bounds.

Read only; no independent Lean compilation. Four additional dependency files, not a full-repository coverage claim.

## Exact class tariff using actual active sets

In EvaluatorCorrectness L44–45, itg and act imply true-active items are a subset of false-active items: true means a variable tag is some(some t), false means a variable entry is not none or an operation differs from 1. Let A=card Λ, B=card C, N=A+B, t=#true-active and f=#false-active. Then 0≤t≤A, t≤f≤N.
For the ordinary count model, every such pair is realizable if the tag type T is nonempty and at least one nonidentity menu operation is available (choose t pinned variables, up to A−t unpinned live variables and then nonidentity operations). If no such operation exists use B=0 for feasible active counts; if T is empty restrict t=0 (and omit the true-side minimum below). For particular fixed data these inequalities are necessary, not a claim one can freely change its tensors.

Packing L25–28 defines class j as the smallest integer j≥0 for which t≤2^j and f≤γ2^j, γ≥1. The source charges w(t,f)=γ(1+t)+f. Its Cls.room gives 2^j γ≤2w; packed in Slots L35–44 uses twice the total weight as a sufficient bound.

The exact minimum cost of one piece of class j is:
    w_0=γ.
    For j≥1, h=2^(j−1),
    w_j = min { γ+(γ+1)(h+1) if A≥h+1;
                γ+γh+1 if N≥γh+1 }.
Unavailable terms are infinity. Indeed failure of the preceding class requires t≥h+1 or f≥γh+1. In the first case t=f=h+1 minimizes the tariff; in the second t=0,f=γh+1 does. Both choices fit the next class. This uses the actual subset condition.

Consequently the optimal per-piece multiplicative rounding constant for fixed A,B,γ,J is κ=max over feasible j≤J of γ2^j/w_j < 2.
The supplied factor-two sufficient condition can be replaced in this finite class model by κΣw≤γW2^M. The constant is strictly less than two at finite J but tends sharply to 2 as a feasible false-side class grows. This is independent arithmetic, not a new version of the Lean lemma.

## Exact necessary/sufficient packing and sharp scalar failure threshold

Assume the source's bound N≤2^J, so all pieces have classes ≤J. Let W=card Wi>0, J≤M, and n_j=#pieces of class j. The source's WindowClassPlace has exactly cap_j=W2^(M−j) places (Slots L32–33). The occupant is the literal nth member of its class (Packing L28). Thus the source's actual Packed predicate holds iff, for every j, n_j≤cap_j.
Each class has ranks precisely 0,...,n_j−1; the available places have ranks 0,...,cap_j−1. Enumeration supplies each retained piece once, and rank n_j−1 is absent exactly if the class overflows. In particular the minimal W for this histogram is max_j ceil(n_j/2^(M−j)). There is no hidden matching obstruction in THIS specified enumerator.

For total number s of pieces fixed, the exact least scalar tariff at which Packed could fail in the feasible count model is
    F(s)=min over feasible j with s>cap_j of
         sγ+(cap_j+1)(w_j−γ),
with min empty = infinity.
If a class overflows at least cap_j+1 pieces cost at least w_j, and every other piece costs at least γ. Conversely take cap_j+1 minimal-cost pieces in that class, and every remaining piece of class zero. Thus total tariff strictly below F(s) universally guarantees packing, and equality admits a failed input whenever finite. This is the optimal scalar threshold given these count-model parameters, not a statement that the larger source can realize arbitrary choices independently. In the high false-side class regime with s=cap_j+1 and many capacity slots, F(s)/(γW2^M) approaches 1/2, explaining the all-order factor two.

## Separate physical shared-stock design, not the source indexing

The source offers independent place banks for every j, each of total nominal size W2^M. If one instead requires all pieces to share a SINGLE physical aligned dyadic stock of W blocks of capacity 2^M, with a class-j piece using 2^j addresses, the exact condition is
    Σ_j n_j 2^j ≤ W2^M.
Necessity is immediate. For sufficiency process sizes from largest to smallest, splitting every remaining free aligned block into pairs of equal halves. At level j all previously allocated pieces use integral multiples of 2^j; the remaining number of blocks is exactly (W2^M−Σ_{k>j} n_k 2^k)/2^j, at least n_j by the inequality. Induction constructs a disjoint aligned placement.

Independent banks and a shared bank have a sharp J+1 ratio in total occupied size when every class fills its independent bank (if all classes feasible). The source's Packed does NOT assert shared-stock packing; the indexing systems serve different semantics, and one cannot substitute this alternative without revisiting the evaluator. This is analogous to the earlier fixed-cut rank vs unmarked contraction distinction.

## Exact tagged occurrence conservation

Slots eq_some, nth_ex and slot_unique yield a stronger equality behind the source's card_windowTag_le: under Packed, the literal set of live pinned variable occurrences (v,i) with st(v,i)=some(some t) is in canonical bijection with the set of global slots whose value is some t, preserving t. Send (v,i) to the unique piece place and the unique true-list rank of i. Existence follows from Packed and Fit, injectivity from slot_unique and the unique piece/item at each rank, and surjectivity from eq_some. Therefore for any subset of tag values, restricting to its occurrences gives equality of cardinalities, including repeated tag values at distinct physical locations. The source only needs a one-sided cardinal inequality; the stronger bijection keeps each named occurrence, not merely its value. No assertion these tags alone identify global G-conjugacy.

## Independent exact replay

15,525 feasible integer pairs (A,B=0..8, γ=1..5, all t,f) checked the class minima. 19,440 choices of (A,B,γ,M,W,s), using J=ceil(log2 max(1,N)), M=J or J+1, W=1..3,s=1..8, enumerated 934,992 entire class histograms and agreed with the sharp failure threshold. Replay:
```js
for(let A=0;A<=8;A++)for(let B=0;B<=8;B++)for(let g=1;g<=5;g++){
 let N=A+B,J=Math.ceil(Math.log2(Math.max(1,N))),mins=Array(J+1).fill(Infinity);
 for(let t=0;t<=A;t++)for(let f=t;f<=N;f++){
  let j=0;while(t>2**j||f>g*2**j)j++;mins[j]=Math.min(mins[j],g*(1+t)+f)
 }
 let w=[g];for(let j=1;j<=J;j++){let h=2**(j-1);w[j]=Math.min(A>=h+1?g+(g+1)*(h+1):Infinity,N>=g*h+1?g+g*h+1:Infinity)}
 if(mins.some((v,j)=>v!==w[j]))throw Error("class");
 let feas=w.map((v,j)=>[v,j]).filter(([v])=>isFinite(v));
 for(let M=J;M<=J+1;M++)for(let W=1;W<=3;W++)for(let s=1;s<=8;s++){
  let best=Infinity,cap=j=>W*2**(M-j);
  function rec(i,left,cost,bad){
   if(i===feas.length){if(!left&&bad)best=Math.min(best,cost);return}
   let [v,j]=feas[i];for(let a=0;a<=left;a++)rec(i+1,left-a,cost+a*v,bad||a>cap(j))
  }
  rec(0,s,0,false);
  let expected=Math.min(...feas.filter(([v,j])=>s>cap(j)).map(([v,j])=>s*g+(cap(j)+1)*(v-g)));
  if(best!==expected)throw Error("threshold");
 }
}
```

Three archive lenses: [finite dimension-allocation budget](https://github.com/eliottcassidy2000/each-problem/commit/8b3338eb361f1b6f934b2deaf54506b5b54e5a8b), [marked separation by curvature and duality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). [Cauchy's actual 210-profile/50-gluable HN cover census](https://github.com/eliottcassidy2000/each-problem/commit/f0165afaa0114f2c520a67bb83a9732707b8ddc7) is the contrasting example: scalar capacity is not sufficient in presence of geometric matching constraints. Here exact nth indexing eliminates those constraints, but a different physical shared-stock design must explicitly impose them. No global ABC, RH or Langlands theorem established.
