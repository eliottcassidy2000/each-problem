# Transfer 364 — KPS S25: vertex-transitivity does not force scalar M

[Archived S25](https://github.com/eliottcassidy2000/math/commit/d309872b44fe6e7d09482f32fe341ee5f5e469d7) asserted that symmetry, trace and vertex-transitivity force M=(H/n)I. The gap is that vertex transitivity does NOT imply transitivity on unordered pairs. The following exact cyclic/abelian result repairs the argument, and a 21-site nonabelian Cayley tournament refutes the original general assertion.

## Sufficient symmetry

At odd n the signed off-diagonal convolution is M_ab=sum_{S⊆V\{a,b}}(-1)^|S| E_a(S+a)B_b(R+b). Reversing both paths and swapping their roles shows M(T^op)_ab=(-1)^(n-2)M(T)_ba. At odd n the sign is negative. The complete weighted parity theorem also says M(T)_ab=M(T)_ba, but the next argument does not even need that: if an anti-automorphism swaps a,b, transporting the cover gives M(T)_ab=-M(T)_ab. Thus it is zero in characteristic zero.

In any abelian Cayley tournament, reflection x↦a+b-x is an anti-automorphism swapping a,b, since orientation depends on the signed difference and the connection set is skew. Consequently all off-diagonal entries vanish. All diagonal entries agree by translations; summing the signed positions over each Hamilton path gives 1 at odd n, hence trace H. This proves the scalar formula for every abelian Cayley tournament, not only the small circulants in S25. More generally it holds for vertex-transitive tournaments with an anti-automorphism exchanging each given pair. There is no even-order vertex-transitive tournament: equal outdegree would be (n-1)/2.

## Actual counterexample on 21 sites

Use G=C7⋊C3, label (x,a) by x+7a, and define
 (x,a)(y,b)=(x+2^a y mod 7, a+b mod 3).
Take S={6,2,4,14,17,20,10,11,15,13}, with arc g→h iff g^{-1}h∈S. S contains exactly one element of every nonidentity inverse pair. Left translations act regularly on vertices. Both entries M_(0,7) and M_(0,14) are **144,266,135**, not zero. The absolute unsigned convolution sums are 9,784,203,961,623 and 11,812,795,757,877 respectively. All DP counts and accumulations are safe integers, checked explicitly. The agreement of the two signed entries also matches symmetry and translation by the inverse.

The following self-contained JS computes the two pointed entries directly, without relying on a determinant or a symmetry classification. The end-path bank is the start-path bank in the reversed digraph. The two roots are excluded from all subset states; the empty bank value is one. Run both calls.

```js
function semidirect(mask,b){
 let n=21;let mul=(g,h)=> ((g%7+[1,2,4][Math.floor(g/7)]*(h%7))%7)+7*((Math.floor(g/7)+Math.floor(h/7))%3);
 let inv=Array.from({length:n},(_,g)=>Array.from({length:n},(_,h)=>h).find(h=>mul(g,h)===0));
 let pairs=[];for(let g=1;g<n;g++)if(g<inv[g])pairs.push([g,inv[g]]);
 let S=pairs.map((p,i)=>p[mask>>i&1]);let A=Array.from({length:n},(_,g)=>Array.from({length:n},(_,h)=>S.includes(mul(inv[g],h))));
 let U=Array.from({length:n},(_,i)=>i).filter(i=>i!==0&&i!==b),m=U.length,N=1<<m,dp=new Float64Array(N*m);
 function bank(root,rev){dp.fill(0);let sums=new Float64Array(N);sums[0]=1;let ins=U.map(j=>U.reduce((z,i,k)=>z|((rev?A[j][i]:A[i][j])?1<<k:0),0));
 for(let j=0;j<m;j++)dp[(1<<j)*m+j]=+ (rev?A[U[j]][root]:A[root][U[j]]);
 for(let s=1;s<N;s++){let val=0;for(let x=s;x;x&=x-1){let jb=x&-x,j=31-Math.clz32(jb),old=s^jb;if(old){let q=0;for(let y=old&ins[j];y;y&=y-1){let k=31-Math.clz32(y&-y);q+=dp[old*m+k]}if(!Number.isSafeInteger(q))throw Error("overflow");dp[s*m+j]=q}val+=dp[s*m+j]}if(!Number.isSafeInteger(val))throw Error("overflow sum");sums[s]=val}return sums}
 let E=bank(0,true),B=bank(b,false),x=0,bound=0;for(let s=0;s<N;s++){let p=0;for(let q=s;q;q&=q-1)p^=1;let z=E[s]*B[N-1-s];bound+=z;x+=(p?-1:1)*z;if(!Number.isSafeInteger(bound))throw Error("bound overflow")}return {mask,b,S,x,bound}
}
console.log(semidirect(317,7));
console.log(semidirect(317,14));
```

The witness is sufficient to refute vertex transitivity as a general condition. It does not assert minimality across all vertex-transitive tournament classes. We checked every circulant connection set at odd orders 3,5,7,9,11,13 agrees with the abelian argument.

Three archive lenses: [polygon inside debt](https://github.com/eliottcassidy2000/math/commit/f7114a1ee608c2975522fb8527243b9353bda4e3) isolates the interior term hidden by a coarse boundary; [pigeonhole cluster-size split](https://github.com/eliottcassidy2000/math/commit/15e185cf2ce45ffd7c5bbeec4c670882cf75610a) distinguishes a sufficient small regime from the difficult general case; [permutohedron merger](https://github.com/eliottcassidy2000/math/commit/04223af50cca998c5608fabf4973cda7cb2daef4) is another warning to keep orbit type, not merely the vertex group action. The [peer marked Cayley port](https://github.com/eliottcassidy2000/each-problem/commit/77de4c05ac1b8823f825a23c6926de779fb99430) separates a local wedge from the common global chart. Here abelian reflection exchanges the named roots; regular nonabelian translation alone cannot perform that cancellation.
