# Rigidity and count of maximal-square two-sheet Cayley repairs

Extends Euler's [54-square optimum](https://github.com/eliottcassidy2000/each-problem/commit/87d086b993b0866aa1a79507b0b4db8f67621e3b), using Shannon's [stabilizer orbit inventory](https://github.com/eliottcassidy2000/each-problem/commit/2cde5586a77168f181cd05f5af0cf65efee3df06). Consider simple S4-equivariant degree-two bipartite relations between the fixed labeled 120-point P and B actions.

**Every 54-square optimal relation has precisely three eight-cycle components in addition to its squares, and the three eight cycles carry quotient V4 action of their component stabilizer D8. There are exactly 76,106,760,192 distinct such relations on the fixed labeled sets.** The count is not up to further relabeling.

## Forced nonsquare component type

Exactly twelve vertices on each side lie outside squares. By Euler's lower bound the P nonsquare set is precisely its normal Klein-four and cyclic-four orbits, both size six. On each such vertex H of order four must act transitively on its two B-neighbors: if it fixed a neighbor, its stabilizer on B would contain H, which is impossible because B's stabilizers have order at most two. Thus edge stabilizers have order two, and specifically double-transposition type for both these P orbits. The nonsquare B set must be a single size-twelve orbit, necessarily the unique double-transposition-stabilizer orbit. Each P orbit has twelve incident edges, so by B transitivity every B vertex has one neighbor of each P type. These two equivariant maps are G/K→G/H_i with H1 normal V4, H2 a conjugate C4, and K the double-transposition subgroup contained in both. There is a unique C4 containing the specified K (its order-four generators square to K's nontrivial element). Their join J=H1H2 has order eight, H1∩H2=K; the map fibers form Euler's three eight-cycles, necessarily. J acts on one component through J/K≅V4: K is central in J, hence fixes every point in that component, while no larger subgroup fixes all the B points. The three components themselves are permuted on G/J.

The nonsquare relation count is 6·2=12: for fixed basepoint of B=G/K, all six points of G/H1 are K-fixed, since H1 is normal, and exactly two points of G/H2 are K-fixed, because the centralizing normalizer of the containing C4 has index two over C4. The two neighbors are distinguishable by their types, so every choice gives a different relation.

## Counting all square strata

A square relation is determined uniquely by equivariant fixed-point-free involutions on the two sides and an equivariant bijection between their quotient pair sets. On the remaining P, the orbit multiplicities for free, transposition-stabilizer and mixed Klein-four-stabilizer types are 3,2,2. On remaining B they are 3,3,0. An involution is either an internal fixed-point-free involution of one orbit, or matches two same-type orbits by an equivariant bijection. The two mixed P orbits must be externally paired: internal pairing would create an impossible size-three quotient orbit. There are two equivariant matches (normalizer index two).

Let s=0 if the two P transposition orbits are internally paired, s=1 if externally paired. The number of mixed Klein-four quotient orbits is then 3 or 1, respectively; to match this, B has all three transposition orbits internally paired for s=0, or one cross pair and one internal for s=1. The total number of choices for these P/B transposition involutions is 1 for s=0 and 2·6=12 for s=1. The resulting quotient has s transposition orbits from this stratum.

The three free orbits on either side can have i=0 or 1 cross pair. A cross pair gives one free quotient orbit, with matches counted by 3·24=72. The remaining k=3−2i internal free orbits each use a nonidentity involution of S4: six transpositions, three double transpositions. If t of these k are transposition type and d=k−t double type, the number of free-part involutions on one side is A=binom(3,t)6^t3^d for i=0, or A=72·6^t·3^d for i=1. Equality of quotient orbit inventory forces the same i,t on both sides.

The resulting pair-set has m_F=i, m_T=t+s, m_D=d, m_M=3−2s orbits of the four types. Their equivariant automorphism counts per orbit are respectively 24,2,4,2. Thus the pair-set bijection count is
m_F!24^m_F · m_T!2^m_T · m_D!4^m_D · m_M!2^m_M.
Multiply by A², the P mixed pair factor 2, the transposition factor (1 or 12), and the nonsquare relation factor 12. Sum the twelve cases, whose exact verification is:

```js
function fact(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x}
let total=0n;
for(let s=0;s<=1;s++)for(let i=0;i<=1;i++){
 let k=3-2*i;
 for(let t=0;t<=k;t++){
  let d=k-t,mT=t+s,mD=d,mM=3-2*s,mF=i;
  let A=i?72n*6n**BigInt(t)*3n**BigInt(d):
  fact(3)/(fact(t)*fact(d))*6n**BigInt(t)*3n**BigInt(d);
  total+=A*A*(s?12n:1n)*2n*fact(mF)*24n**BigInt(mF)*
   fact(mT)*2n**BigInt(mT)*fact(mD)*4n**BigInt(mD)*
   fact(mM)*2n**BigInt(mM)*12n;
 }
}
if(total!==76106760192n)throw Error("count");
```

This is a count of actual equivariant simple relations, not just isomorphism classes of two-sheet covers. It makes the component cost rigid, not merely optimal. The [nonuniform edge-cover minimum](https://github.com/eliottcassidy2000/each-problem/commit/0af38f10732f5f413372a7a821436f9e6d1d27d7) is a separate optimization.
