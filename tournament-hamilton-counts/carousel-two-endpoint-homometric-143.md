# A thirteen-block collision for all pair-endpoint Hamilton moments

The [regular eleven-site chiral founder and its converse](https://github.com/eliottcassidy2000/each-problem/commit/bd8a7451d659ce1714705b00400f0ac8e39754b5) can be substituted in a single odd carousel. This note reduces the carousel homometry witness to thirteen blocks and separates it from the linear return-word decoder. It does not assert thirteen is the first collision of the Hamilton observer by any mechanism.

For a sign word f on Z/m, let H_uv count directed Hamilton paths starting at u and ending at v. Fix the two endpoint blocks i,j and their internal endpoint labels. For any other block, reversing all maximal runs in that block bijects paths before and after conversing that block, preserving both named endpoints. Thus each ordered endpoint-block matrix depends only on its two signs, the directed cyclic difference j−i, and the local labels. This applies to a same-block endpoint pair too, where there is only one sign. Start-only and end-only counts depend only on their respective endpoint-block sign and local label by the same argument. Consequently even the joint multiset of the two-endpoint count and both pairs of one-endpoint counts, collected separately at every directed block offset, is a function of the cyclic autocorrelation and weight. Indeed if k=Σ_i f(i) and C(d)=Σ_i f(i)f(i+d), the four sign-pair frequencies are C(d), k−C(d), k−C(d), m−2k+C(d). Thus all scalar power moments and all mixed sums over an ordered pair of endpoints tie.

Now use the [archived pendant experiment’s two difference sets](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/c13_homometric_pendant_spectrum_20261210.md), S={0,1,3,9} and T={1,2,5,7}. Each has weight four and exactly one ordered pair of each nonzero difference. Their cyclic gap multisets are {1,2,4,6} and {1,2,3,7}, so they are not even dihedrally related; complement changes weight four to nine.

The odd regular carousel is prime: an external vertex of a proper module sees the module entirely inside one locally transitive half. Within such a transitive module, differing internal scores and identical external scores would contradict regularity unless it is a singleton. In the substitution, a module crossing more than one block projects to a module in the carousel: a block outside the projection must see all represented blocks uniformly. The projection therefore covers the entire carousel. If a vertex were omitted from a represented block, it would distinguish the module’s selected vertices in that block’s nonempty out- and in-shores, a contradiction. The maximal proper modules of the substitution are consequently precisely the blocks. A carousel automorphism is a rotation because the source of an outneighborhood canonically picks out its successor, and global converse reflects the carousel and complements the signs. The two 143-site boards are therefore nonisomorphic even up to converse.

On binary words alone, offset pair (1,3) gives a triple count 1 for S and 0 for T. This is an explicit marked escape from the pair obstruction, not a claim that unmarked Hamilton statistics expose that triple. Independently enumerating binary masks and their autocorrelation keys at odd m=3,5,7,9,11 gives no homometric pair even after quotienting by dihedral symmetries, while m=13 does; the loops below check just that small finite claim.

```js
for(let m of [3,5,7,9,11,13]){
 const N=1<<m, M=N-1, seen=new Map();
 const rot=(x,j)=>((x<<j)|(x>>(m-j)))&M;
 const rev=x=>{let y=0;for(let i=0;i<m;i++)if(x>>i&1)y|=1<<((m-i)%m);return y;};
 const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
 let collision=false;
 for(let x=0;x<N;x++){
  const J=Array.from({length:m},(_,i)=>i);
  if(J.some(j=>rot(x,j)<x||rot(rev(x),j)<x))continue;
  const key=J.slice(0,1+(m>>1)).map(j=>pc(x&rot(x,j))).join(",");
  if(seen.has(key)){collision=true;break;}
  seen.set(key,x);
 }
 if(collision!==(m===13))throw Error("autocorrelation census");
}
```

Other archive lenses: [cyclic marker replica degree](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-2439-cyclic-marker-replica-degree-and-homometric-gram-boundary.md) already prices what an energy-only marker omits; [time-resolved angular energy](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/angular_clock_reconstructs_homometric_masks_20261210.md) repairs a related ambiguity by preserving the clock origin rather than increasing moment order.
