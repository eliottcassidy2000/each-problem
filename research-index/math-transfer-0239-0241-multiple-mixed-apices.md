# Transfer 239–241: mixed apex copies preserve the collision, but can reverse its sign

Archive readings: [S70](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) compares directed deletion–contraction and chromatic weights; [S71](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4) separates landscape observables and top-degree cancellations; the state-only [S72 manifest marker](https://github.com/eliottcassidy2000/math/commit/aa9a560240c40588eb689326baea12a522bc3368) is supplemented by [its actual path-reversal degree-drop proof](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203). The new phenomenon below is degree drop in the number of apex copies; it is not a Hamilton polynomial claim.

Replace the [single balanced-root apex](https://github.com/eliottcassidy2000/each-problem/commit/aed6ff8e4ae117684e380f4f5f647dfb820ba7bc) by q>=0 transitive copies with identical orientations to the old modules. The same induced decks still match, because any card can see a module's cyclic mark only when that old module is selected in full, even if multiple apices are present. In a selected module of size one or two, its rooted enumerator with any number of apices is independent of its activation. As before, vertex transitivity suffices when a card sees at most one complete mark, and unordered-pair transitivity suffices for two.

**Dependence on a mark requires using the old internal triangle.** In each old module use vertex labels d,u,v with d distinguished. Relabel the two nondistinguished vertices so that d points to u. The only eligible same-module apex-pair is then (d,u) in both an active and an inactive module. External old triangles depend only on base arcs. No triangle contains two new apices. Thus, apart from the optional old internal triangle, the full triangle hypergraph is identical for the two module types. Choose the old internal triangles first, delete their whole modules, then match disjoint edges of the remaining bipartite port graph (left distinguished vertices, right nondistinguished vertices); s such edges use q_(s) possible assignments to apex names. Include any external old triangles avoiding the selected vertices. This is a literal bipartite matching rule, not independent pair sampling.

**Paley(7) eight-deck collision.** Terms using at most two old internal triangles are invariant by vertex/pair symmetry. To reach order four with three internal triangles there is just one remaining triangle. If it uses an apex, the number of eligible port edges on the four remaining base sites is 4 + 2 binom(4,2)=16 on both boards. The fourth-order gap therefore remains exactly 324 in the trace at every q, with the first three packing coefficients tied.

**Order-45 six-deck collision.** For marks {0,1} versus {0,5} on the [same 15-vertex quotient](https://github.com/eliottcassidy2000/each-problem/commit/1aee4cbe142d43d0aa1d9bc8cad75a648f873281), terms with at most one old internal triangle cancel by translation. With both old internal triangles included, the residual port graph has 169 edges and 12690 pairs of disjoint edges in either case. Combined with the full external pair-bin tie, this makes all packing coefficients through four agree for every q. In the fifth coefficient there are three remaining triangles. The zero-apex term gives +37908 in the direction {0,5} minus {0,1}. The one-apex term cancels by the [load-square formula](https://github.com/eliottcassidy2000/each-problem/commit/cec9770327f1ce363b09e1f7272acabafb9a6434): that average for two external triangles depends only on the matched overlap bin. The three-apex port-matching count is 559680 on either residual board. The two-apex plus one old external triangle count is 21344931 versus 21344823, before assigning the two named apex vertices. Therefore

    Δ d_5(q) = 37908 − 108 q(q−1).

The fifth-triangle trace contribution is 15 times that difference. It is always nonzero for integer q>=0 because q(q−1) cannot be 351; it switches sign between 19 and 20. Thus the tails remain genuinely different, but arbitrary mixed-apex padding does not preserve their original magnitude.

```js
function extra(t){
 const n=15,S=new Set([3,8,9,10,11,13,14]), V=Array.from({length:n},(_,i)=>i).filter(i=>i!==0&&i!==t),A=[],C=[];
 const arc=(i,j)=>S.has((j-i+n)%n);
 for(let i=0;i<V.length;i++)for(let j=0;j<V.length;j++){
  if(i===j)A.push([i,2*j]);else if(arc(V[i],V[j])){A.push([i,2*j],[i,2*j+1]);}
 }
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++)
  if(arc(V[i],V[j])===arc(V[j],V[k])&&arc(V[i],V[j])===arc(V[k],V[i]))C.push([i,j,k]);
 const match2=R=>{let sum=0,L=[],M=[],e=0;
  for(const [a,b] of A)if(!R.has(a*3)&&!R.has(3*(b>>1)+1+(b&1))) {e++;L[a]=(L[a]??0)+1;M[b]=(M[b]??0)+1;}
  const bc=x=>x*(x-1)/2;return bc(e)-L.reduce((s,v)=>s+bc(v),0)-M.reduce((s,v)=>s+bc(v),0);
 };
 let J=0,K=0, ok=(a,b)=>a[0]!==b[0]&&a[1]!==b[1];
 for(const [i,j,k] of C)for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)J+=match2(new Set([3*i+a,3*j+b,3*k+c]));
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)if(ok(A[i],A[j]))for(let k=0;k<j;k++)if(ok(A[i],A[k])&&ok(A[j],A[k]))K++;
 return {n:V.length,c:C.length,E:A.length,P:match2(new Set()),J,K};
}
const a=extra(1),b=extra(5);
if(a.c!==87||b.c!==87||a.E!==169||b.E!==169||a.P!==12690||b.P!==12690||
 a.J!==21344931||b.J!==21344823||a.K!==559680||b.K!==559680)throw Error([a,b]);
```
