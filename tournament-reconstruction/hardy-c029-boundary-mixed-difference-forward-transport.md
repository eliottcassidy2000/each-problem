# Two-boundary mixed differences with converse marks and the full forward polynomial

Corpus C029 (lines 14001–14500), read in full. The transcript's mixed difference t_n−2t_(n−1)+t_(n−2) counts the tournaments with neither a universal source nor a universal sink. Here is an exact simultaneous refinement by converse, automorphism weight, and the whole forward permutation polynomial. This complements Cauchy's [convex source–sink boundary and marked endpoint cost](https://github.com/eliottcassidy2000/each-problem/commit/30e8b0804e75958d2c6914553ce74fedc3f6a376).

**Unmarked core factorization.** Every nontransitive tournament is uniquely TT_a⊕C⊕TT_b, where C has no universal source or sink. The initial and terminal runs of singleton strong components are intrinsic, so every automorphism fixes each boundary vertex and Aut(T)=Aut(C). Converse interchanges the two lengths and takes C to its converse. Thus for any invariant φ unchanged by adjoining source/sink and also by converse, the generating series over nontransitive classes at φ, weighted by any fixed function of |Aut|, is

T_φ(z;u,v) = B_φ(z) / [(1−uz)(1−vz)],

where B counts the core classes, z counts order, u,v count the two boundary lengths. The transitive class is separate; for φ=H it occurs only at H=1. In particular b_n(φ)=t_n(φ)−2t_(n−1)(φ)+t_(n−2)(φ) for nontransitive classes. For self-converse classes only equal lengths a=b and self-converse cores are allowed, so their series is S_φ(z;uv)=B_SC,φ(z)/(1−uv z²). Equivalently b_SC,n(φ)=s_n(φ)−s_(n−2)(φ), not the ordinary second difference. At fixed total boundary length q, each nonself-converse pair of cores gives q+1 converse orbits, each self-converse core gives floor(q/2)+1. These identities retain arbitrary automorphism weights since endpoints are fixed; they are not merely identities of unweighted counts.

**Exact forward transport.** Let F_T(z)=Σ_π z^(# forward consecutive arcs in permutation π), with n sites. Inserting a universal source or a universal sink has the *same* exact action
F_new(z)=(1+nz)F_T(z)+z(1−z)F_T'(z).
For any permutation with j forward arcs, there are j interior gaps in which insertion replaces one forward arc by one forward plus one backward, leaving j unchanged, and n−1−j backward gaps where the forward count increases. The two ends give one unchanged and one increased insertion. Thus its monomial contributes (j+1)z^j+(n−j)z^(j+1), proving the formula without needing any odd-cycle formula.

Writing W_T(z)=F_T(z)/(1−z)^(n+1), the transport becomes W_new=(z d/dz+1)W_T. After q arbitrary source/sink insertions,
[z^m]W_new=(m+1)^q [z^m]W_T.
Consequently the **normalized Worpitzky register**
φ(T) = ([z^m]W_T/(m+1)^n : m≥0)
is exactly unchanged by arbitrary two-boundary padding; it is converse-invariant by reversing each permutation. Its m=0 coordinate is the constant coefficient F(0)=H(T), and its whole sequence is much stronger than H. For any two orders, equality of these normalized profiles is equivalent to equality of forward polynomials after padding both to a common order. The transport operator is injective over Q, as each series coefficient is multiplied by a nonzero integer. Thus the mixed-difference formulas above apply to whole transported polynomial fibers, not just their value at H. The same-core boundary position is invisible even to this full polynomial. This is the elementary insertion counterpart to Shannon's [analytic Worpitzky/alias completion](https://github.com/eliottcassidy2000/each-problem/commit/685eb03561d38ec0781a7a64e9bd8acb73318f09).

**Exact small bank:** enumerate all labeled orientations, orbit them under every site permutation, and retain core classes. Check converse by the complemented orientation mask and F by literal permutations.

| n | total classes | cores | self-converse all | self-converse cores | distinct forward polynomials on cores |
|---:|---:|---:|---:|---:|---:|
|3|2|1|2|1|1|
|4|4|1|2|1|1|
|5|12|6|8|6|5|
|6|56|36|12|10|17|

Thus the conspicuous 36 at six splits as 10 self-converse and 13 pairs. It is 35 strong cores plus the single two-C₃ ordered core. Its whole forward read already collapses 36 classes to 17, fewer than even the 23 converse orbits. At six the profile-fiber sizes are 1 (four fibers), 2 (ten fibers), and 4 (three fibers); one must not equate the 6×6 tetrahedral address square with an unmarked symmetry bijection. These are exact finite orbit counts, not a proposed structural correspondence with the tetrahedron.

Replay:
```javascript
function perm(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(y=>[x,...y]))}
for(let n=3;n<=6;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let M=2**E.length,seen=new Uint8Array(M),ps=perm(Array.from({length:n},(_,i)=>i)),all=0,core=0,sc=0,scCore=0,hist={};
 function adj(mask){let A=new Uint8Array(n);for(let k=0;k<E.length;k++){let [i,j]=E[k];if(mask>>k&1)A[i]|=1<<j;else A[j]|=1<<i}return A}
 function enc(A,p){let m=0;for(let k=0;k<E.length;k++){let [i,j]=E[k];if(A[p[i]]>>p[j]&1)m|=1<<k}return m}
 for(let m=0;m<M;m++)if(!seen[m]){
  all++;let A=adj(m),isCore=A.every(x=>x!==0&&x.toString(2).replace(/0/g,"").length!==n-1),isSC=false;
  for(let p of ps){let k=enc(A,p);seen[k]=1;if(k===M-1-m)isSC=true}
  if(isSC)sc++;
  if(isCore){core++;if(isSC)scCore++;let F=Array(n).fill(0);
   for(let p of ps){let v=0;for(let i=0;i<n-1;i++)v+=A[p[i]]>>p[i+1]&1;F[v]++}
   let key=F.join(",");hist[key]=(hist[key]||0)+1
  }
 }
 console.log(n,all,core,sc,scCore,Object.keys(hist).length,Object.values(hist).sort((a,b)=>a-b))
}
```

Three archive lenses: [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [recursive tiling incidence caution](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-796-three-sorted-recursive-tiling-line-node-incidence.md), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The first is literal canonical padding; the second warns a marked path endpoint need not be a true source; the third keeps both boundary choices. The next question is whether the *signed* forward polynomial admits a similarly short transport when padding, or needs an additional marked parity register.
