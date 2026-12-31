# Non-erasing combinators: the free associative marked-order observer

Source: sigilante/lean-ski pinned f6ecd6a481fd51eb82a58e7e076198d59a7922a4, [WeakBases.lean](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/WeakBases.lean), Law 3 (evalM2_bconv) and Law 4 (RightVarLe1); [paper-combinators](https://github.com/sigilante/paper-combinators), repository overview. This is an independent elementary extension, not a Lean replay or a new assertion of universality.

## Exact free model

Let X have k named marks. Flatten an open application tree to its left-to-right variable word, ignoring closed combinator tokens. Let L(w) retain the LAST occurrence of each mark, in its original order. On injective words (including empty) define u*v=L(uv). This multiplication is associative with empty identity, because L(L(u)L(v))=L(uv). Interpret every S,B,W,I as the identity; variables are their singleton words.

S has the parent and three ordered child expressions x,y,z. The redex changes xyz to xzyz, where the first copy of z is entirely shadowed by the last copy, so L(xyz)=L(xzyz). B changes only association, W changes xy to xyy, I removes a token; all preserve L, including in every application context and under symmetric conversion. Thus non-erasing syntax actually preserves the ordered last-occurrence register, not just variable support or the last variable of a word.

In fact this is the free **unital associative** model of S, or S together with any subset of B,W,I. Suppose an associative monoid validates the equations for all elements. Setting all S arguments to 1 forces S=1; the same test forces every other included combinator to be 1. S then gives xyz=xzyz. Setting x=y=1 gives z=z²; setting x=1 gives yz=zyz. Conversely these two laws give S, B, W and I. Delete a repeated letter before its last occurrence using a v a = v a (including empty v); iteration reduces every word to L(w). Distinct injective words are separated by the model just constructed. Hence this is the free right regular band with identity, not merely a convenient quotient.

The exact state count is D_k=sum_{j=0}^k k!/(k-j)! = floor(e k!) for k>=1. With all k marks present there are k! distinct states. The pair of labels a,b has precisely five states: empty, a, b, ab, ba. Forgetting everything except the final mark (or empty) gives THREE states, with fibers of sizes 1,2,2. This is a literal 3-to-5 refinement: two singleton last-mark classes split, the empty class stays fixed. This is NOT the source's distinct M3 applicative algebra nor an identification with Platonic solids or Moore graphs. The five-state model also maps onto the four-state support semilattice by forgetting order.

For k>=2 the restrictions to every two-letter subalphabet recover the full observer: they recover the support and every relative order among present marks. On fixed full support each restriction is a named orientation of an edge of a transitive tournament. All binom(k,2) pair restrictions are necessary in any fixed bank of such probes: put a missing pair adjacent in an arbitrary permutation; swap it, leaving every other pair read invariant. This does not forbid adaptive sorting with fewer queries. The full ordered observer has D_k states exactly and no smaller deterministic observer can recover it. A fixed terminal-mark observer cannot see x y z vs y x z; the stronger one distinguishes them even though all variables survive and the terminal z is unchanged.

Adding C forces x y z=x z y, hence commutativity by x=1; T forces the same law. The universal unital associative model then becomes the free semilattice of 2^k supports. Adding K additionally forces xy=x for all x,y, whence every y=1 by x=1. Thus the hierarchy is exact within this restricted class of models: order + support -> support -> trivial. Associativity collapses the I/B distinctions, so this does NOT reproduce the full source cube or decide weak reduction/HNF.

## Tree resource conservation

Under an S step every preexisting marked leaf in x,y has one successor, every leaf in z two successors; the forward ancestry map from post-step leaves to pre-step marked leaves is a surjection. These maps compose, and the increase in each marked multiplicity is precisely its count within z. B and C have one-to-one ancestry, I removes no marked leaf, W duplicates its second argument. This makes the third-child copying rule an exact graded resource statement. Parent combinator-token leaf count has increment |z|-1 under S. Last-occurrence order is the quotient that forgets the multiplicity gain but retains relative order. K lacks this surjection. In non-C bases the quotient forces any named full-support linear target to have the original mark order.

## Transfer and limits

The all-pair order register is analogous to a named tournament deck, but only transitive tournaments occur; Hamilton path count is identically one on that quotient. Thus a Chan–Pak transfer must escape the associative observer and preserve the actual physical lift (not just an order). The rightmost-variable model alone is insufficient. Exact residue addresses in Collatz likewise are not a proof of physical well-foundedness; a branching ancestry certificate or shrinking mass does not imply termination. The 3→5 split is the universal two-label order-refinement calculation, not evidence that hyperbolic ternary trees are Collatz trees.

Three related archived proof mechanisms:
- [Ferrers row/range collision](https://github.com/eliottcassidy2000/each-problem/commit/de7de5d0c957b544d52fb3c123de26609b7b8c34): endpoint marginals cannot reconstruct named order.
- [Legal polygon rotations](https://github.com/eliottcassidy2000/each-problem/commit/ad6c394e037adc85dd298cca20e6ed388d868360): reassociation legality depends on physical chords.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): named tests distinguish what a quotient loses.
- [Hadamard's marked two-port matching](https://github.com/eliottcassidy2000/each-problem/commit/1c34bc0b1b3a9b29800d906dbc0705b03edabf4b): crossing a seam needs actual marked endpoints (the linked card concerns SCC seam products).

Independent exhaustive checks: for k=1,2,3,4 enumerate all injective words (2,5,16,65); for all 278854 ordered triples simultaneously check association and S identity. For each k verify all pairs plus support identify every state. Mathematical proof above covers all k.

```js
function L(s) { return [...new Set([...s].reverse())].reverse().join(""); }
const mul=(a,b)=>L(a+b);
for(let k=1;k<=4;k++){
 let w=[""]; for(let i=0;i<w.length;i++) for(let j=0;j<k;j++)
   if(!w[i].includes(String(j))) w.push(w[i]+j);
 let seen=new Set;
 for(let x of w){
  let sig=[...Array(k)].map((_,i)=>x.includes(String(i)));
  for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)sig.push([...x].filter(z=>z==i||z==j).join(""));
  seen.add(JSON.stringify(sig));
  for(let y of w)for(let z of w){
    if(mul(mul(x,y),z)!==mul(mul(x,z),mul(y,z)))throw Error("S");
    if(mul(mul(x,y),z)!==mul(x,mul(y,z)))throw Error("assoc");
  }
 }
 if(seen.size!==w.length)throw Error("read");
}
```
