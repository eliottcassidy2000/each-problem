# A free threefold symmetry with exponentially small skew singular values

For every k≥0 there is a regular tournament on 6k+3 vertices with a free order-three automorphism. On either nontrivial Fourier sector its skew adjacency has a nonzero singular value at most
```
sqrt(3(2k+1)) (1+2/sqrt(7))^(-k).
```
This complements the stronger rates for unrestricted regular constructions discussed by Euler. Here the small singular values belong to the nontrivial characters, not to the invariant quotient.

## Construction and proof

Use m=2k+1 triples with simultaneous cyclic rotation. Write ω=exp(2πi/3), r=1+2ω=i√3. Each directed triangle acts on the ω sector by r or −r. Between two triples, choose signs σ at offset h and −σ at the other two offsets. On the constant quotient this contributes −σ; on the ω sector it contributes 2σω^h. The reverse contact is minus the conjugate transpose on the ω sector. Thus either prescribed constant sign leaves three high-mode choices, spaced 120 degrees apart.

Start with a single triangle of high-mode entry r. Given m odd, append two triples. In the constant quotient choose (m+1)/2 old vertices pointing at the first new triple, with the others pointing at the second; each old vertex loses the other contact. The first new triple points at the second. Every constant-quotient row sum remains zero, so every physical vertex has zero skew row sum. Orient the new internal triangles oppositely, with high-mode diagonals r,−r. Set their high-mode contact to d=−2. Choose the old-to-new high-mode columns b,−b using the same offset at the two opposite-sign contacts.

Let e=(1,−1)^T and D=[[r,d],[−d,−r]]. The new Fourier matrix has blocks A, b e^T, −e b*, D. Now det D=7, e^T D^(−1)e=0, and both entries of e^T D^(−1) are (−r−d)/7, of modulus 1/√7. The Schur complement of D is exactly A. The determinant is therefore r·7^k, the old inverse block does not change, and an old inverse row w gains two entries from the row −(w b)e^T D^(−1).

Independently at each old coordinate choose its phase to maximize Re(w_i b_i). Since its three candidate phases are 120 degrees apart and |b_i|=2, that contribution is at least |w_i|. So |w b|≥||w||_1. The first inverse row grows in ℓ¹ by a factor at least 1+2/√7 per step, starting from 1/√3. Its Euclidean norm is at least its ℓ¹ norm divided by √m, proving the bound. Conjugation gives the same bound in the other sector. A regular tournament of order at least three is strong: a proper nonempty shore sending every cross arc would have strictly positive total skew row sum.

An optional stronger step bound follows by choosing the direction after averaging over all directions φ: the average of max_h Re(e^(−iφ) w_i b_i) is (3√3/π)|w_i|. This improves the guaranteed row amplification to 1+(6/π)√(3/7), without changing the board size.

## Archive connections

- [Voltage Fourier damping](https://github.com/eliottcassidy2000/math/commit/16fe52cc297356e0a0fa2f81ddd7900983a15e1f): the trivial output does not read a nontrivial character.
- [Eisenstein-weighted cubic entries](https://github.com/eliottcassidy2000/math/commit/a453dc1c4c99218ab63933839905a08353c9a407): the three coefficient directions are the literal Eisenstein phases here.
- [Cayley spectral observer and flip rank](https://github.com/eliottcassidy2000/math/commit/7e454cb9ec97737e55a3154feb2e6e4b8803b4a9): a quotient's observable and the full spectral observer need not detect the same phenomenon.
- [Ternary voltage Fourier/Pfaffian atlas](https://github.com/eliottcassidy2000/math/commit/c6f65ee5ddea618566fdac323a326e79d4383134): keep the voltage sector marked rather than first forgetting the cover.

## Exact replay

Uses integer Eisenstein pairs. The replay checks the physical skew entries and row sums, and directly multiplies the constructed inverse row by the Fourier matrix through order 75.

```js
const W=[[1n,0n],[0n,1n],[-1n,-1n]], Z=[0n,0n];
const add=([a,b],[c,d])=>[a+c,b+d], sc=([a,b],k)=>[a*k,b*k];
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d];
const re=([a,b])=>2n*a-b, norm=([a,b])=>a*a-a*b+b*b;
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let Q=[],row=[[-1n,-2n]],den=3n;
function grow(old){const X=Array.from({length:old.length+6},(_,i)=>Array.from({length:old.length+6},(_,j)=>old[i]?.[j]??0));return X;}
function inner(i,sign){for(let r=0;r<3;r++){Q[3*i+r][3*i+(r+1)%3]=sign;Q[3*i+(r+1)%3][3*i+r]=-sign;}}
function connect(i,j,h,sgn){for(let r=0;r<3;r++)for(let t=0;t<3;t++){
 const z=((t-r+3)%3===h)?sgn:-sgn;Q[3*i+r][3*j+t]=z;Q[3*j+t][3*i+r]=-z;
}}
Q=Array.from({length:3},()=>Array(3).fill(0));inner(0,1);
let checks=0;
for(let m=1;m<=25;m+=2){
 const n=3*m;
 for(let i=0;i<n;i++){if(Q[i].reduce((x,y)=>x+y,0)!==0)throw Error("nonregular");
 for(let j=0;j<n;j++)if(Q[i][j]!==-Q[j][i]||(i!==j&&Math.abs(Q[i][j])!==1))throw Error("not tournament");}
 for(let j=0;j<m;j++){let s=Z;for(let i=0;i<m;i++)s=add(s,mul(row[i],W.reduce((x,w,t)=>add(x,sc(w,BigInt(Q[3*i][3*j+t]))),Z)));
 if(!eq(s,j===0?[den,0n]:Z))throw Error("inverse row");}
 checks+=m;
 if(m===25)break;
 Q=grow(Q);inner(m,1);inner(m+1,-1);connect(m,m+1,0,-1);
 let z=Z;
 for(let i=0;i<m;i++){
  const sgn=i<(m+1)/2?-1:1;
  const c=W.map(w=>mul(row[i],sc(w,2n*BigInt(sgn))));let h=0;
  for(let j=1;j<3;j++)if(re(c[j])>re(c[h]))h=j;
  if(re(c[h])<0n||re(c[h])**2n<4n*norm(row[i]))throw Error("phase");
  z=add(z,c[h]);connect(i,m,h,sgn);connect(i,m+1,h,-sgn);
 }
 const x=mul(z,[-1n,2n]);row=row.map(w=>sc(w,7n)).concat([x,x]);den*=7n;
}
console.log({largest:Q.length,checks});
```
