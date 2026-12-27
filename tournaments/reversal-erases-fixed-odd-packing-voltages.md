# Reversal erases the voltage in rotation-fixed odd-cycle packings

The [fixed-packing voltage compiler](https://github.com/eliottcassidy2000/each-problem/commit/b7e7d7779ec6c458e3591063b621602df9c7e854) retains the return voltage of each named directed quotient cycle. After summing both orientations, however, the *whole* fixed odd-packing polynomial depends only on the directed contact counts between free rotation orbits, not their voltage assignments. In particular it cannot determine the nontrivial skew Fourier spectrum.

## Reversal identity

Let a cyclic group C_d of odd order act freely on a tournament. Choose a representative per orbit; put A_ij⊂Z/d for directed contact offsets from i to j. For i≠j the tournament condition is A_ji=(−A_ij)^c. Let γ be a quotient directed cyclic order of odd length ℓ≥3 on distinct orbits, and write M_γ=∏|A_ij| along γ and N_γ(v) for the count of its assignments with return v. Write γ^rev for the opposite cyclic order. Then, for every v,

```
N_γ(v)+N_(γ^rev)(−v) = (M_γ+M_(γ^rev))/d.
```

Indeed, reflect the reverse contacts and each becomes the complement of its forward contact. In the sum of the two circular convolutions, each nontrivial Fourier coefficient cancels because complement negates it and ℓ is odd. The constant coefficient is the sum of the two contact-count products. This proof also covers missing directions. Because gcd(d,v)=gcd(d,−v), the combined lift polynomial for an unoriented cyclic order is

```
(M_γ+M_(γ^rev))/d · Σ_(v mod d) x^gcd(d,v).
```

The loop contribution is independent as well: each orbit chooses one offset from each nonzero pair {q,−q}, whose two offsets have equal gcd. Its weight is half the sum over all nonzero q, plus one for leaving the orbit unused. Disjoint quotient cycles have independent choices, and reversing an odd cyclic order on distinct orbits is a distinct orientation. Hence the compiler can group by unoriented quotient cycles and use just these weights. This concerns the fixed bank, not the literal unrestricted packing count obtained with the trivial subgroup.

## Literal nine-site separation

Take the three triples of the [free-threefold construction](https://github.com/eliottcassidy2000/each-problem/commit/ffbba3d10d8ed4e6f5bd0192bfa31a5e2a6f46bf). In its ω sector keep diagonals r,r,−r with r=i√3 and upper contacts a12=−2, a13=2, a23=−2ω^h, for h=0,1,2. All quotient contacts and row sums are unchanged. The cyclic quotient has two choices per forward contact and one per reverse contact, so M_γ+M_(γ^rev)=2³+1=9. The fixed polynomial is (1+x)^3+6x+3x³ for all h. Direct equivariant-permutation enumeration checks the coefficients (1,9,3,4).

In contrast the high-mode determinant is 7r−2i Im(8ω^h), giving 7r,−r,15r respectively. Its modulus is the product of the sector singular values, so these spectra differ. The oriented, character-weighted voltage read detects the difference: it is exactly the information the packing involution cancels. The argument does not prove arbitrary condition numbers are possible at a fixed entire packing polynomial.

Archive parallels: [order-two and order-three orbit bookkeeping](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) separates reversal from cyclic rotation; [forgotten reflection marks](https://github.com/eliottcassidy2000/math/commit/b978b5a9b02e24d376c9a46a426172c865ccb3ce) separates named return signs from unsigned observations; [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) keep the oriented spine rather than a scalar count.

## Exact replay

```js
const assert=x=>{if(!x)throw Error("certificate failed")};
const mod=(x,d)=>(x%d+d)%d;
const conv=(a,b,d)=>{const z=Array(d).fill(0n);for(let i=0;i<d;i++)for(const j of b)z[(i+j)%d]+=a[i];return z};
let checks=0;
for(const d of [3,5,7,9,15]){
 for(const ell of [3,5,7]){
  for(let a=0;a<120;a++){
   let f=Array(d).fill(0n),g=f.slice();f[0]=g[0]=1n;
   for(let j=0;j<ell;j++){
    const m=(BigInt(a+1)*625687323967n+BigInt(j+11)*478213359971n)**5n;
    const forward=Array.from({length:d},(_,i)=>i).filter(i=>!!(m>>BigInt(i+2*j)&1n));
    const reverse=Array.from({length:d},(_,i)=>i).filter(i=>!forward.includes(mod(-i,d)));
    f=conv(f,forward,d);g=conv(g,reverse,d);
   }
   for(let i=0;i<d;i++){
    assert(f[i]+g[mod(-i,d)]===f[0]+g[0]);checks++;
   }
  }
 }
}
let literal=[];
for(let h=0;h<3;h++){
 const T=Array.from({length:9},()=>Array(9).fill(0));
 for(let i=0;i<3;i++)for(let u=0;u<3;u++){
  const x=3*i+u, y=3*i+mod(u+(i===2?-1:1),3);T[x][y]=1;T[y][x]=-1;
 }
 let z=0;
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const phase=[0,0,h][z],sgn=[-1,1,-1][z++];
  for(let u=0;u<3;u++)for(let w=0;w<3;w++){
   let x=3*i+u,y=3*j+w;T[x][y]=mod(w-u,3)===phase?sgn:-sgn;T[y][x]=-T[x][y];
  }
 }
 assert(T.every(row=>row.reduce((x,y)=>x+y,0)===0));
 const out=[0,0,0,0];
 // Directly count all equivariant permutations, allowing fixed sites as unoccupied.
 const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
 for(const p of perms)for(let q=0;q<27;q++){
  const f=Array.from({length:9},(_,x)=>{
   const i=Math.floor(x/3);return 3*p[i]+mod(x%3+Math.floor(q/3**i)%3,3);
  });
  if(f.some((v,u)=>u!==v&&T[u][v]!==1))continue;
  const seen=new Set();let k=0,bad=false;
  for(let u=0;u<9;u++)if(!seen.has(u)){
   let len=0,x=u;
   do{seen.add(x);len++;x=f[x]}while(x!==u);
   if(len%2===0)bad=true;if(len>1)k++;
  }
  if(!bad)out[k]++;
 }
 assert(out.join()==="1,9,3,4"); literal.push(out);
}
console.log({checks,literal});
```
