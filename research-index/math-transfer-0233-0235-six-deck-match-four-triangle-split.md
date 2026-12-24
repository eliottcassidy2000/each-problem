# Transfer 233–235: same six-deck and same cubic correction, different quartic correction

Archive inputs: [S65](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8) tracks the jump to cubic independence data; [S66](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) prices complementary triangle pairs on six physical sites; [S66b](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a) enumerates the all-conflict threshold. We keep the triangle-only gas separate from the complete odd-cycle count and make no Hamilton inference.

**Witness.** On Z/9 use the cyclic tournament with connection set {1,5,6,7}. Replace every vertex by a three-vertex module, with all cross arcs inherited from the base. Inside each module use the transitive triple except at two marked modules, where the internal triple is directed cyclically. Compare marks {0,2} and {0,3}. Both 27-vertex tournaments are strongly connected. They agree on the full induced six-deck and on the numbers of packs of one, two and three disjoint directed triangles. Yet the second has exactly **405** more four-triangle packs. Consequently the four-triangle term in the length-twelve closed-walk correction differs by **4860** (first minus second). Other packet compositions at length twelve are not included.

## Six-deck equality

Expand the contribution of a selection of at most six vertices from the all-transitive-module baseline by inclusion-exclusion on the marked modules. Dependence on one marked module requires selecting all three vertices there: smaller subsets have identical induced decks for transitive and cyclic modules. These two single-module contributions match between the boards because the cyclic base is vertex-transitive. A contribution jointly dependent on both marked modules requires all six vertices in exactly those two modules. It is the formal join product (C3−Trans3) joined to itself; reversing the cross direction has no effect on this formal sum of unlabelled six-cards, since both factors are the same. This proves full deck equality and in fact applies to any vertex-transitive tournament base of fixed size with exactly two active modules.

## Quartic separation

Let d_i count i mutually vertex-disjoint directed triangles, with d_0=1. Every triangle is internal or uses three distinct modules. In a pack, the terms with zero internal triangles do not depend on the marked pair. Those with one internal triangle depend only on its single module and so also agree by translation. For two internal triangles, the external part must avoid the two completely occupied marked modules.

In the residual base after deleting the marks, both boards have 13 base triangles. Consequently d_1,d_2,d_3 match (in d_3 the two-internal part is 13·3³). For d_4 the two-internal part counts pairs of disjoint external lifts. The ordered residual base pairs by intersection size 0,1,2,3 are (14,102,40,13) for {0,2} and (20,92,44,13) for {0,3}. Each ordered pair sharing r sites lifts disjointly in 3^(6−r)2^r ways. Divide by two, giving 37773 and 38178. Thus the d_4 gap is 405. For the signed triangle gas P(z)=sum_i (−1)^i d_i z^i, [z^4](−log P) differs by minus the d_4 difference when the preceding three coefficients match. Multiplication by 12 gives the claimed four-triangle contribution.

This answers the six-deck question posed after the [first six-site trace reader](https://github.com/eliottcassidy2000/each-problem/commit/5e6d6fb2573d0f5dd14a74b8f77dc19affee540c) and agrees with the distinction in the [typed K4 core](https://github.com/eliottcassidy2000/each-problem/commit/a49c3757e2432677ffc2c211a86c24dad61c1c2e) between an actual port and an aggregate branch tally. As a general criterion under this construction, matching the residual triangle count suffices for the cubic tie, and the residual disjoint-pair lift then controls the quartic split.

```js
function host(n,s){
 const m=(n-1)/2, C=[],ad=(i,j)=>{const d=(j-i+n)%n;return d<=m?(s>>(d-1)&1):1-(s>>(n-d-1)&1)};
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(ad(i,j)===ad(j,k)&&ad(i,j)===ad(k,i))C.push((1<<i)|(1<<j)|(1<<k));
 const out=new Map(),pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};
 for(let j=1;j<=m;j++){
 const P=1|1<<j,L=C.filter(x=>!(x&P)),bin=[0,0,0,0];
 for(const x of L)for(const y of L)bin[pop(x&y)]++;
 const d2=bin.reduce((a,v,r)=>a+v*3**(6-r)*2**r,0)/2;
 if(out.has(L.length)&&out.get(L.length).d2!==d2)return {n,s,j,L:L.length,d2,bin,other:out.get(L.length),C};
 out.set(L.length,{j,d2,bin});
 }return null;
}
const z=host(9,1);
if(z.j!==3||z.other.j!==2||z.L!==13||
 z.bin.join()!=="20,92,44,13"||z.other.bin.join()!=="14,102,40,13"||
 z.d2-z.other.d2!==405)throw Error(JSON.stringify(z));
```
