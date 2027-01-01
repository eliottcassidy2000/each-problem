# Minimal primitive extraction from SF's smallest generator; a tournament syntax barrier

Read [SFBasis.lean](https://github.com/sigilante/lean-ski/blob/master/Ski/SFBasis.lean) (blob 57225142ecefdf66e1f67b11e5bcf26e66d30ef0) and [SFReify.lean](https://github.com/sigilante/lean-ski/blob/master/Ski/SFReify.lean), including SFCompound, SFStep and normal-form characterization. The source proves 2-leaf generator uniqueness, and exhibits eF2 with eight X2 copies/seven steps. eS2 contains four eF2 and one X2, so the expanded witness has 33 copies (66 primitive leaves) and its exhibited tree-step derivation takes 30 reductions. This is an upper bound, not tight extraction cost.

Let X=SF, A=XX, B=AX. An exhaustive census of applicative trees over X gives the following sharper **minimum primitive extraction sizes**:
- F first occurs at 8 copies, with 2 trees reducing to F.
- S first occurs at 10 copies, with 2 trees reducing to S.
- In particular (A (B B)) A reduces to S in 10 steps. This uses 10 copies, just 20 primitive leaves, rather than the source's expanded 66.

The tree counts by n=1,...,12 are Catalan C_(n-1), and counts of normal forms (compound,F,S) and maximum steps under the stated root-first left-before-right strategy are

    n  compound  F   S  max
    1      1     0   0   0
    2      1     0   0   0
    3      2     0   0   1
    4      5     0   0   3
    5     14     0   0   4
    6     42     0   0   7
    7    132     0   0  11
    8    427     2   0  15
    9   1423     7   0  23
    10  4827    33   2  35
    11 16668   120   8  47
    12 58259   481  46  71

Every one of these 82,500 trees terminates in this strategy; no timeout or divergent cases were counted as negative. The lower bound on convertibility follows using the source's confluence theorem (not a fresh Lean kernel replay): a normalized compound cannot be convertible to the distinct normal atom. X3=F(FS) likewise first extracts S at 4 copies and F at 5 copies; all trees through 7 copies terminate by the same finite check, confirming the source's witness sizes are minimal for that basis. This is a computer-assisted finite certificate and constructive extraction, not a claim that 10 is the minimal reduction-step count across all strategies.

Explicit ten-step tree path for S (application is left-associated unless parenthesized):
1. A (B B) A
2. F (B B) (X (B B)) A
3. F ((F X A) B) (X (B B)) A
4. F (B S F) (X (B B)) A
5. F (F X A S F) (X (B B)) A
6. F (S S F F) (X (B B)) A
7. F (X (F F)) (X (B B)) A
8. B (F F)
9. F X A (F F)
10. F F S F
11. S.

A proof by structural replacement now gives a compiler for a fixed target with s S-leaves, f F-leaves using at most 20s+16f primitive leaves and 10s+7f chosen reductions. This is still larger than the source's X3 compiler (12s+15f leaves, 3s+6f steps), making generator-size versus code-size distinction literal.

## Tournament barrier: substitution and destructors cannot by themselves be one-point universal

Fix a finite collection of tournament templates of orders at most b, allowing repeated substitution of whole tournaments into template vertices, ordered joins, converses, relabeling, induced deletion, and extracting module quotients. A module is a set to which each exterior vertex has a uniform orientation. In a substitution every inflated block is a module. Every induced prime subtournament of order≥3 either lies entirely in one block or uses at most one vertex per block, since its intersection with any block is a module in the induced tournament. Inductively no generated object has an induced prime subtournament larger than b. Induced deletion preserves this property; quotient by a partition of modules is isomorphic to selecting one representative per block. Relabel and converse preserve primeness. Substitution of already generated templates also preserves this property, since a prime crossing blocks embeds into the template. Therefore no finite such basis can generate every tournament even with these destructors.

Witnesses of arbitrarily large size: the odd carousel T_(2m+1) (arc i→j iff (j-i) mod 2m+1 in 1,...,m) is regular and each in/out-neighborhood is transitive. If a proper module of size≥2 existed, every vertex inside would have equal internal outdegree (equal exterior contribution by modularity and equal total score by regularity). Thus the module would be regular. But it lies in one of the transitive neighborhoods of any exterior vertex, so is transitive; a transitive regular tournament has size 1. Contradiction.

For the finite P5 support analogue, any law on the n-edge-coordinate cube with positive probability of both assignments of every individual arc and the zero-intersection implication for disjoint banks must have full support: inductively splice one assigned arc at a time. At odd n>b the missing carousel violates this property for a bounded-template syntax law. Explicitly take an inclusion-minimal missing partial assignment from the carousel; both a proper initial portion and its last arc are positive but their union is not. This is not an inference about Glazer's infinite Borel object. It proves that merely adding a module destructor to a bounded-template tournament calculus cannot recover arbitrary arc syntax. A universally expressive tournament language needs a prime-creating operation. It does not by itself exclude all odd Hamilton counts in a bounded-modular-width family. However if the constructors are *only ordered joins* of finite templates and induced factors, the accessible Hamilton counts lie in the multiplicative semigroup of their finitely many induced factors' counts; infinitely many odd primes are missed. This obstructs this restricted Chan-Pak construction, not general substitution or the full conjecture.

## Atiyah paper is separate

[The linked Mghirbi–Douglas preprint](https://arxiv.org/html/2612.50377v1), §§1.1–1.3 and Theorem C, concerns exact group-ring rank via marked edge projections, not the SF calculus. A concrete tie to the preceding [Cayley tree proof](https://github.com/eliottcassidy2000/each-problem/commit/f686f2a44338186a2171ad3b7497597797ca9b78): the rational matrix M=((1,1),(-1,1)) generates an infinite cyclic subgroup of GL₂(Q), since det M=2, while its projective image has order four since M²=2J, J²=-I. The actual subgroup has d(G)=1; its projective image has d=4. The theorem's rank denominator for the GL₂ subgroup is 1 according to the paper; the finite projective group has normalized rank 1/4 from its averaging idempotent. Thus the projective syntax read creates an actual torsion denominator absent from the original matrix group. This is a concrete connection to the preprint, not a proof of its full theorem or of Chan-Pak.

Three archive roots: [hidden module converse](https://github.com/eliottcassidy2000/each-problem/commit/5fce0d5e49d1718ce434991a53602c886dc9f791), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). The recent [two-leaf source](https://github.com/sigilante/lean-ski/blob/master/Ski/SFBasis.lean) and [marked rank localization](https://arxiv.org/html/2612.50377v1) distinguish syntactic generators from scalar readouts.

## Standalone exact replay (JavaScript)

```js
// Exact finite census; normal forms and confluence used from SFReify/SFConfluence.
function census(basis,maxN) {
  const nodes=[null,null], map=new Map(), cache=new Map();
  function ap(a,b){const k=a+","+b;if(map.has(k))return map.get(k);
    const t=nodes.length;nodes.push([a,b]);map.set(k,t);return t}
  const X=basis===2?ap(0,1):ap(1,ap(1,0));
  function arity(t){let n=0;while(t>=2){t=nodes[t][0];n++}return n}
  function step(t){
    if(t<2)return null;if(cache.has(t))return cache.get(t);
    const [a,b]=nodes[t];let z=null;
    if(a>=2){const [a1,y]=nodes[a];if(a1>=2){const [h,x]=nodes[a1];
      if(h===0)z=ap(ap(x,b),ap(y,b));
      if(h===1){if(x<2)z=y;else if(arity(x)<=2)z=ap(ap(b,nodes[x][0]),nodes[x][1])}
    }}
    if(z===null){const sa=step(a);if(sa!==null)z=ap(sa,b);else {
      const sb=step(b);if(sb!==null)z=ap(a,sb)}}
    cache.set(t,z);return z;
  }
  function fmt(t){return t===X?"X":t===0?"S":t===1?"F":"("+fmt(nodes[t][0])+" "+fmt(nodes[t][1])+")"}
  const ts=[[],[X]], result=[];
  for(let n=1;n<=maxN;n++){
    if(n>1){ts.push([]);for(let i=1;i<n;i++)for(const a of ts[i])for(const b of ts[n-i])ts[n].push(ap(a,b))}
    const h={compound:0,S:0,F:0};let max=0;const witnesses=[];
    for(const t of ts[n]){
      let v=t,k=0;const seen=new Set();
      while(true){if(k>=2000||seen.has(v))throw Error("Unresolved term at "+n);
        seen.add(v);const u=step(v);if(u===null)break;v=u;k++}
      // independently check the structural normal-form predicate
      function normal(z){if(z<2)return true;const [l,r]=nodes[z];return arity(z)<=2&&normal(l)&&normal(r)}
      if(!normal(v))throw Error("Not a normal form");
      const d=v===0?"S":v===1?"F":"compound";h[d]++;max=Math.max(max,k);
      if(d!=="compound"&&((basis===2&&(n===8||n===10))||(basis===3&&(n===4||n===5))))witnesses.push([d,k,fmt(t)]);
    }
    result.push({n,h,max,witnesses});
  }return result;
}
console.log(JSON.stringify({X2:census(2,12),X3:census(3,7)}));

```
