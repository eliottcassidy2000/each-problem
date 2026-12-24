# Integral certificate for the one-return-arc good-vertex counterexample

This strengthens the [rational rank proof](https://github.com/eliottcassidy2000/each-problem/commit/a2edb750e2634e435ab2f61788c0b6aca04cb569). For the strong tournament obtained by reversing 0→5 in R→R (R the cyclic regular five-tournament), **H3 is Z and every vertex-deletion inclusion on H3 is an integral isomorphism**.

Every matrix used in the rank/cut calculation, including the full card D3, card D4, and their forbidden projections, has all nonzero Smith entries equal to one. The attached replay certifies this without guessing Smith factors from a list of primes: repeatedly pivot on a literal ±1, subtract multiples of its column to clear the pivot row, then clear its column by row additions. All are unimodular operations. The residual matrix is zero in every case. In particular the relevant ranks are the same over every field. The exact cut-rank formula of the rational note therefore gives image rank one on all ten cards over every field, and the separate card ranks give Betti number one on each.

For the integral passage, write B3=im(D4)∩A3 in the ambient regular word lattice, and Z3=ker(D3) on A3. Since im(D4) is saturated by the unit pivots, B3 is saturated in Z3. Consequently Z3/B3 is free of rank one, on the parent and on every card. Moreover the kernels defining cycles and the admissible Ω4 commute with reduction mod p: the corresponding matrices D3 and forbidden F4 have only unit nonzero Smith factors. Thus reduction of the integral homology and inclusion is the field calculation, naturally. An integral map Z→Z surjective modulo every prime is multiplication by ±1. This proves all ten isomorphisms without an integral generator guess.

Roots S45 forbidden faces, S46 good-vertex assertion, S47 inclusion. Hadamard S307 uses a unique run split in a different count; here no ordinal splitting after the return arc is assumed.

```js
const R=(A,p=101)=>{const n=A.length,word=(w)=>w.reduce((a,b)=>a*n+b,0);function rd(d){let X=new Map,Y=new Map,F=new Map,fa=(M,z)=>{if(!M.has(z))M.set(z,M.size);return M.get(z)},cols=[];function go(w){if(w.length<d+1){for(let j=0;j<n;j++)if(!w.length||A[w.at(-1)]>>j&1)go([...w,j]);return}let C=[];for(let i=0;i<w.length;i++){let v=w.filter((_,j)=>i!==j);if(v.some((x,j)=>j&&x===v[j-1]))continue;const a=v.some((x,j)=>j&&!(A[v[j-1]]>>x&1)),b=word(v);C.push([2*b+(a?0:1),i%2?-1:1]);}cols.push(C);}
go([]);function rank(flag,keep=null){let C=cols.map(c=>{let x=new Map;for(let [i,v] of c)if((!flag||i%2===0)&&(!keep||keep(i))){const z=(x.get(i)||0)+v;if(z)x.set(i,z);else x.delete(i);}return x;}).filter(x=>x.size);
 let r=0;while(C.length){let j=C.findIndex(x=>[...x.values()].some(v=>Math.abs(v)===1));if(j<0)return [r,C.length];let u=C[j];C[j]=C[C.length-1];C.pop();let i=[...u].find(([,v])=>Math.abs(v)===1)[0],a=u.get(i);u.delete(i);for(const x of C){const v=x.get(i);if(!v)continue;x.delete(i);for(const [k,w] of u){const z=(x.get(k)||0)-a*v*w;if(!Number.isSafeInteger(z))throw Error("overflow");if(z)x.set(k,z);else x.delete(k);}}C=C.filter(x=>x.size);r++;}return [r,0]}
return {cols:cols.length,full:rank(false),cut:v=>rank(false,i=>{if(i%2===0)return true;let q=(i-1)/2;for(let k=0;k<d;k++,q=Math.floor(q/n))if(q%n===v)return true;return false;})};}return [rd(3),rd(4)];};
const A=[966,1004,1016,1009,995,193,384,768,544,96];
const f=R(A), rank=([r,left])=>{if(left)throw Error("nonzero residual");return r};
if(f[0].cols-rank(f[0].full)-rank(f[1].full)+rank(f[1].cut(-1))!==1)throw Error("parent");
for(let v=0;v<A.length;v++){
 const ids=[...A.keys()].filter(i=>i!==v);
 const c=R(ids.map(i=>ids.reduce((a,j,k)=>a|((A[i]>>j&1)<<k),0)));
 const z=c[0].cols-rank(c[0].full), B=rank(c[1].full)-rank(c[1].cut(-1));
 const image=z-rank(f[1].full)+rank(f[1].cut(v));
 if(z-B!==1||image!==1)throw Error("card "+v);
 console.log(v,z,B,image);
}
```

The implementation checks integer safety at every update and never divides by a nonunit. No minimum-order claim for the strong case is made.
