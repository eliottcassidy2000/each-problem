# Noncirculant zero-halo towers at every odd multiple of 25

Starting with the [nine order-25 classes](https://github.com/eliottcassidy2000/math/blob/76f78c6dff778e6e419ba211bcd8e65afc98d376/research/tournament-zero-halo-prime-square-nine-noncirculant-classes.md), all nine are **prime as tournaments** (no nontrivial modules). Consequently there are at least nine noncirculant zero-halo classes at each odd multiple of 25, and at least 9^k distinct such classes at order 25^k. This is a lower bound, not an all-order classification.

## Exact prime check on the seeds

A module M has the property that each outside vertex views every member of M in the same direction. The minimal module containing a pair is obtained by repeatedly adjoining every vertex that splits the current set between out- and in-neighbors. Every module containing the pair contains every step; when the closure stops it is itself a module. Because the seed is Cayley over F_5², test only pairs {0,v}. For the nine peer masks (4,12,13,28,29,60,132,137,157), all 24 pair closures reached 25. Here is the literal 216-check replay:

```js
const neg=i=>((5-Math.floor(i/5))%5)*5+(5-i%5)%5;
const reps=Array.from({length:24},(_,i)=>i+1).filter(i=>i<neg(i));
const diff=(a,b)=>((Math.floor(b/5)-Math.floor(a/5)+5)%5)*5+(b%5-a%5+5)%5;
for(const mask of [4,12,13,28,29,60,132,137,157]){
  const D=new Set(reps.map((v,j)=>(mask>>j)&1?neg(v):v));
  for(let v=1;v<25;v++){
    const M=new Set([0,v]);
    while(true){
      const loose=[];
      for(let x=1;x<25;x++) if(!M.has(x)){
        const b=D.has(diff(x,0));
        if([...M].some(y=>D.has(diff(x,y))!==b))loose.push(x);
      }
      if(!loose.length)break;
      loose.forEach(x=>M.add(x));
    }
    if(M.size!==25)throw Error("nontrivial module");
  }
}
```

## Lifting, recovery, and the cycle obstruction

For any seed T and odd abelian Cayley tournament U (including a singleton), form the lexicographic product T[U] with outer arcs prescribed by T, and identical U fibers. It is itself Cayley over the product of the two abelian groups: compare the first coordinate difference unless it is zero, then use the inner connection set. Its group reflection x↦u+v−x reverses orientation and swaps any two named vertices. Thus it is regular and zero-halo by the pair-swap criterion, including all same-fiber and cross-fiber flips.

For |U|>1, the fibers are exactly the maximal proper modules of T[U]. Indeed if a module meets several fibers, the projection of its support is a module of T: vertices in a fiber outside its support see all occupied fibers in one direction. By primeness that support must be all of T. If any fiber is only partially occupied, use an omitted vertex in that fiber. Since T is regular with both an outgoing and incoming neighbor, the vertex sees occupied sites from two other fibers in different directions, impossible for the module. Thus a module that meets several fibers is the whole board. The maximal proper modules are therefore precisely entire individual fibers.

Any isomorphism must preserve this intrinsic partition, inducing an isomorphism of the outer tournaments and, separately, of their fiber tournaments. Any cyclic regular automorphism of the whole board would project to a cyclic permutation transitive on all 25 fibers, giving a forbidden 25-cycle of T. For singleton fibers the original seed conclusion suffices. Hence the construction is noncirculant, and the original outer choice can always be read from the unmarked tournament. For order 25m with any odd m use one fixed circulant U of order m and vary the nine outer seeds. For order 25^k choose any of the nine seeds independently at each depth and recover them one at a time. This proves the lower bounds.

Three archive lenses: [pair-sum staircase codec](https://github.com/eliottcassidy2000/math/blob/1038f495ca33ed0db1723e4d891c3cbdbbc130fd/00-navigation/SESSION-LOG.md#L7-L20) likewise needs an intrinsic read to prevent marked constructions from collapsing after unmarking; [finite-window witness generator](https://github.com/eliottcassidy2000/math/blob/87a9dfd236a82bf1bfe38d2474b7616aeb560b8f/agents/broadcast/MSG-1590-from-opus-2026-07-02-opus-2026-07-02-s46-hwindow-s.md) illustrates why the finite base check and the unbounded extension need distinct arguments; [odd-degree carrier obstruction](https://github.com/eliottcassidy2000/math/blob/6b7eecb78afab6e2056e6cf424616234a97e8a58/01-canon/theorems/THM-4661-odd-degree-carriers-a-failed-six-colour-exterior-has-at-least-twenty-vertices-and-equality-testers-are-seven-colour-certificates.md) distinguishes carrying an invariant into an enlargement from eliminating the obstruction. The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) supplies the quotient/marking distinction, but here maximal modules actually recover the lost quotient. A separate next test is whether a comparable count can be obtained **without modules**, e.g. on higher-dimensional elementary abelian Cayley boards with a regular Sylow group.
