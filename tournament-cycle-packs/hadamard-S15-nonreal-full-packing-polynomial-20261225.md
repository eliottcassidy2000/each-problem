# S15 transfer: non-real-rooted full odd-cycle packing polynomial on eleven vertices

This resolves negatively the archival conjecture that the independence polynomial of the full directed odd-cycle conflict graph Omega(T) is always real-rooted. The [S15 handoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-021-from-kind-pasteur-2026-03-05-kind-pasteur-2026-03-05-s15-p.md) proposed deriving ULC from real-rootedness; the latter conjecture is false even for a cubic polynomial on a strong tournament.

The tournament on labels 0,...,10 has out-neighbor bitmasks

`[950,1136,1266,2023,808,768,817,1138,646,134,881]`.

Every off-diagonal pair has exactly one arc. The entire packing polynomial is

I(z)=1+5170 z+3085 z²+468 z³.

The individual odd cycle counts by length (3,5,7,9,11) are (36,228,1174,2573,1159), summing to 5170. Exact counts of disjoint pairs and triples are 3085 and 468. Four disjoint odd cycles require at least twelve sites, so no further terms exist.

For cubic c z³+b z²+a z+1 the discriminant is b²a²−4ca³−4b³−27c²+18cba. Here it is **−4286844136848**, negative, so the integer polynomial has one real root and two nonreal conjugate roots. This disproves global real-rootedness, not ULC (this polynomial is still ULC when normalized by binom(5170,k)).

## Independent literal replay, no numerical roots or approximations

```js
const rows=[950,1136,1266,2023,808,768,817,1138,646,134,881],n=rows.length;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
 if(((rows[i]>>j&1)+(rows[j]>>i&1))!==1)throw Error("board");
let C=[],by={};
for(let r=0;r<n;r++){
 function dfs(i,mask,len){
  if(len>=3&&len%2&&(rows[i]>>r&1)){C.push(mask);by[len]=(by[len]||0)+1}
  for(let j=r+1;j<n;j++)
   if(!(mask>>j&1)&&(rows[i]>>j&1))dfs(j,mask|1<<j,len+1)
 }
 dfs(r,1<<r,1)
}
let b=0,c=0;
for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)
 if(!(C[i]&C[j])){b++;for(let k=j+1;k<C.length;k++)if(!((C[i]|C[j])&C[k]))c++}
let a=C.length,A=BigInt(a),B=BigInt(b),D=BigInt(c);
let disc=B*B*A*A-4n*D*A**3n-4n*B**3n-27n*D**2n+18n*D*B*A;
console.log({by,a,b,c,disc:String(disc)});
```

DFS starts each cycle at its smallest label; different directed cycles on the same support are listed separately. Disjointness is the literal bitwise test, so pairs and triples are counted once each. A separate subset-cycle dynamic program found the example via a local arc-flip search; the above direct DFS and literal pair/triple loops independently reproduce it.

This complements [the seven-site quasi-line correction](https://github.com/eliottcassidy2000/each-problem/commit/07d02e1c16adf5676b1bd24a0c4368f9a11131a1), [deletion interlacing failure](https://github.com/eliottcassidy2000/each-problem/commit/c5a9cf9ae1316ee51115b1cfe62220d592759242), and [the true claw-free depth-two theorem](https://github.com/eliottcassidy2000/each-problem/commit/8d2741c6033df81167423b6fa2893818f9499c20). It does not assert that 11 is the first failure order. Archive links: [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4), [directed multiplicity audit](https://github.com/eliottcassidy2000/math/commit/d59a767c0503139ca1a7705dbae5125ba4c593ef), [complement-support overlaps](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0).
