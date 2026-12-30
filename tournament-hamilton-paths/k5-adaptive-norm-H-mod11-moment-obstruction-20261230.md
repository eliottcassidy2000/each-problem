# A parity and mod-11 first-moment obstruction to every two-read Hamilton decoder

Continue the 32×32 five-tournament norm query problem. The complete search over all centers, norms and reflection directions establishes that two norm reads cannot determine H on any nonzero first fiber. Here is an independent compressed certificate: *no direction enumeration or reflected-pair comparisons are needed*. The obstruction is visible in the cyclic first moments at the prime 11 from 1023=3·11·31.

Use the marked F32 normal basis (3,5,17,12,26) in F2[t]/(t^5+t²+1), extension F1024=F32[w], w²+w+1=0, and the reference tournament i→i+1,i+2. The norm-one generator g=218 in polynomial coordinates has order33. In every nonzero first fiber N(z−a)=c, choose the unique r∈F32* with r²=c and write z=a+r g^j, j mod33. Any second displaced norm read pairs the positions by a reflection j→s−j (and leaves one fixed point); this is the usual quadratic norm-pairing identity.

Let C_h be the number of positions with Hamilton count h and S_h the sum of their j indices modulo11. If the second read could determine H for the entire fiber, every H-class would be invariant under the same reflection. Two necessary conditions are then:
1. Exactly one C_h is odd, since the 33-cycle reflection has one fixed point and all other orbits have size2.
2. For every h, 2S_h=C_h s modulo11, by summing j→s−j within the invariant class.

This is a linear syndrome over F11, with just one unknown s. A nonzero count modulo11 determines s; if all counts are zero modulo11 require all sums zero. No test over the other 32 candidate reflection directions is needed.

**Exact census of these syndromes.** Across all 1024*31=31744 first fibers, only FOUR pass the mod-11 linear equations; all have c=1 and centers represented by masks 0,31,992,1023 (the four elements of F4 in polynomial coordinates). Their moments are all zero modulo11. Every one fails parity:
- centers 0,1023: histogram H=1:5,3:5,5:10,9:10,15:3;
- centers 31,992: H=3:5,5:5,9:10,13:5,15:8.
Each has three odd bins. This proves the universal failure of a second read. Using mod3 instead of11 leaves 262 cases, of which 20 also pass parity; combining mod3 and11 leaves two but is unnecessary. Exactly 3380 fibers pass parity alone.

There is an explanation of the exceptional zero-moment rows: all four centers are fixed by cyclic rotation, and c=1 is a fixed norm value. This actual vertex rotation maps cyclic coordinates by j→64j modulo33, since the basis Frobenius index is 6. Its order-five orbits reduce to multiplicative five-orbits mod11 summing to zero; fixed positions are multiples of11. Each H-class is a union of those orbits, so its mod-11 sum is zero. The finite check excludes every OTHER row, not merely the symmetric four.

Even after the parity filter, only four indicators' first moments are necessary: e.g. h∈{1,3,5,9} suffice. No choice of three of the seven actual H levels does this within this fixed family of first-moment tests. This compressed obstruction concerns exact H-resolvability, not the average-cost mismatch minimum.

## Reproducible replay

```js
const mul=(a,b)=>{let o=0;while(b){if(b&1)o^=a;b>>=1;a<<=1;if(a&32)a^=37;}return o};
const KM=(z,t)=>{let a=z&31,b=z>>5,c=t&31,d=t>>5,bd=mul(b,d);return (mul(a,c)^bd)|((mul(a,d)^mul(b,c)^bd)<<5)};
const B=[3,5,17,12,26],val=new Uint8Array(32),inv=new Uint8Array(32);
for(let i=0;i<32;i++){for(let j=0;j<5;j++)if(i>>j&1)val[i]^=B[j];inv[val[i]]=i;}
const mask=z=>inv[z&31]|inv[z>>5]<<5;
const H=new Uint8Array(1024);
for(let m=0;m<1024;m++){let A=Array(5).fill(0);for(let i=0;i<5;i++)for(let s=0;s<2;s++){let j=(i+s+1)%5,flip=(m>>(i+5*s))&1;let u=flip?j:i,v=flip?i:j;A[u]|=1<<v;}let dp=Array.from({length:32},()=>Array(5).fill(0));for(let u=0;u<5;u++)dp[1<<u][u]=1;for(let S=1;S<32;S++)for(let i=0;i<5;i++)if(dp[S][i])for(let j=0;j<5;j++)if(!(S>>j&1)&&(A[i]>>j&1))dp[S|1<<j][j]+=dp[S][i];H[m]=dp[31].reduce((a,b)=>a+b);}
let powers=[1];for(let j=1;j<34;j++)powers.push(KM(powers.at(-1),218));
if(powers[33]!==1||new Set(powers.slice(0,33)).size!==33)throw Error("order");
const lab=[1,3,5,9,11,13,15], survivors=[], rows=[];let par=0;
const syndrome=(C,S,p,L=lab)=>{let h=L.find(h=>C[h]%p!==0);if(h===undefined)return L.every(h=>S[h]%p===0);let s=0;while((2*S[h]-C[h]*s)%p!==0)s++;return L.every(h=>(2*S[h]-C[h]*s)%p===0);};
for(let c=1;c<32;c++){let r=1;while(mul(r,r)!==c)r++;
let W=powers.slice(0,33).map(g=>mask(KM(r,g)));
for(let a=0;a<1024;a++){let C=Array(16).fill(0),S=Array(16).fill(0);
 for(let j=0;j<33;j++){let h=H[a^W[j]];C[h]++;S[h]+=j;}
 let p=C.filter(x=>x&1).length===1;
 if(p){par++;rows.push([C,S]);}
 if(syndrome(C,S,11)){survivors.push([a,c]);if(p)throw Error("reflection survived");}
}}
if(par!==3380 || JSON.stringify(survivors)!==JSON.stringify([[0,1],[31,1],[992,1],[1023,1]]))throw Error("counts");
if(rows.some(([C,S])=>syndrome(C,S,11,[1,3,5,9])))throw Error("four categories");
for(let a=0;a<7;a++)for(let b=a+1;b<7;b++)for(let c=b+1;c<7;c++)if(!rows.some(([C,S])=>syndrome(C,S,11,[lab[a],lab[b],lab[c]])))throw Error("three categories suffice");
console.log({par,survivors});
```

Three archived lenses: [mod-four parity-fiber phase](https://github.com/eliottcassidy2000/math/commit/66cedfb78a4c29a4061a49a7a2f932bcee8ac6a4) distinguishes actual parity histogram from magnitude; [first-moment repair](https://github.com/eliottcassidy2000/math/commit/c9aae4a21587b106f7cbabd01caa69bbf462d3d6) suggests the cheap modular linear read; [cyclic reflection voltage](https://github.com/eliottcassidy2000/math/commit/82cbba7857355729633a1439b2285814eff64ea3) retains the literal reflection parameter rather than counting one orbit. The new read lower bound uses a marked moment at the aliquot prime 11; it does not show that all higher-order norm-query lower bounds have the same witness.
