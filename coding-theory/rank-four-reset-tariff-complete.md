# Complete rank-four fault versus reset tariff

This closes the four residues left in the [initial rank-four note](https://github.com/eliottcassidy2000/each-problem/commit/f4ec663a714be247448b2d7ce26fd8a8bb8fe45c). At distance D=8q+r the shortest bank has length 15q+g_r, g=(0,4,5,7,8,11,12,14). Its minimum reset charge is 7D minus the saving in this table, also with any prescribed alternating nonzero linear polarity.

| r | q=0 | q≥1 |
|:-:|:-:|:-:|
|0|not applicable|0|
|1|1|3|
|2|1|3|
|3|2|2|
|4|2|2|
|5|1|1|
|6|1|1|
|7|0|0|

For the length lower bound, puncture the support of a shortest nonzero word of weight d≥D. The projected code drops dimension by exactly one: any independent word supported there and its translate by that word would both have weight ≥d and together weight d. On nonzero projected words, adding the two original weights gives d plus twice the projected weight, so the residual distance is ≥ceil(d/2). Iterate in dimensions 4,3,2,1 to get the binary Griesmer sum. The reconstructed banks below attain it.

For the new four residues the total surplus S=8g_r−15r is 17,10,11,13 respectively. Inverse incidence gives m_l=q+(r−S)/8+(sum_{l·x=1}s_x)/4. Write each s coordinate as b+2d+4e where b,d are bits and e≥0. The integrality filter requires the XOR of b's support to vanish; the function l↦(sum_{l·x=1} b_x)/2 mod 2 must then be linear and name the XOR of d's support. These conditions are sufficient and e has no further integrality constraint. Enforce nonnegative multiplicities separately. The enumeration below thus ranges over all banks even for unbounded q. It gives maximum individual endpoint surplus 3,2,4,3 for q=0 and 7,6,5,3 for q≥1; the same global maximum already occurs at q=1. Every step surplus is nonnegative, giving a saving at most floor(maximum/2).

Here are the exact witnesses (s omits the zero coordinate, P starts at 0; L is the alternating polarity). A row for q=1 applies at larger q by adding copies of the full simplex. Linear change of coordinates transports L to any prescribed nonzero polarity. Direct 1→0 bit counting checks the claimed saving for every row.

|r|q|s|P|L|
|-|-|-|-|-|
|1|0|1,1,1,1,1,1,3,2,2,2,0,2,0,0,0|0,11,4,9,6,13,2,15,10,1,12,3,14,5,8,7|1|
|1|1|7,1,1,1,1,1,1,2,2,0,0,0,0,0,0|0,11,4,9,6,13,2,15,8,3,12,7,10,5,14,1|1|
|2|0|0,0,2,2,0,2,0,2,2,0,0,0,0,0,0|0,1,4,5,2,7,6,9,8,13,10,15,14,11,12,3|1|
|2|1|6,2,2,0,0,0,0,0,0,0,0,0,0,0,0|0,5,2,7,8,3,4,13,10,15,6,9,12,11,14,1|1|
|3|0|1,1,1,1,1,1,1,4,0,0,0,0,0,0,0|0,9,2,11,1,10,3,12,5,14,4,15,6,13,7,8|8|
|3|1|5,1,1,1,1,1,1,0,0,0,0,0,0,0,0|0,9,2,11,4,13,6,15,8,3,10,5,12,7,14,1|1|
|5|0|3,1,1,1,1,1,1,2,2,0,0,0,0,0,0|0,11,4,9,6,13,2,15,8,3,12,7,10,5,14,1|1|
|5|1|3,3,3,1,1,1,1,0,0,0,0,0,0,0,0|0,9,2,11,4,13,6,15,8,3,10,5,12,7,14,1|1|

Exact finite maximum enumeration (JavaScript):
```js
const P=[0],X=[0],F=[];
for(let m=1;m<32768;m++){P[m]=P[m>>1]+(m&1); const low=m&-m; X[m]=X[m^low]^(32-Math.clz32(low));}
for(let l=1;l<=15;l++){F[l]=0;for(let x=1;x<=15;x++)if(P[l&x]&1)F[l]|=1<<(x-1);}
const B=Array.from({length:16},()=>Array.from({length:16},()=>[]));
for(let m=0;m<32768;m++)B[X[m]][P[m]].push(m);
for(const [r,S] of [[1,17],[2,10],[3,11],[5,13]]){
 const max=Array(4).fill(-1),num=Array(4).fill(0),cand=[];
 for(let b=0;b<32768;b++){
  const k=P[b];if(X[b]||k>S||((S-k)&1))continue;
  let x=0;for(let g=1;g<=8;g*=2)if((P[b&F[g]]/2)&1)x|=g;
  let ok=true;for(let l=1;l<=15;l++)if(((P[b&F[l]]/2)&1)!==(P[l&x]&1))ok=false;
  if(!ok)continue;
  for(let j=0;k+2*j<=S;j++)if((S-k-2*j)%4===0)for(const d of B[x][j]){
   const s=Array.from({length:15},(_,i)=>((b>>i)&1)+2*((d>>i)&1));
   function add(p,rem){
    if(rem===0){
     let min=100;for(let l=1;l<=15;l++){let v=(r-S)/8;for(let z=0;z<15;z++)if((F[l]>>z)&1)v+=s[z]/4;min=Math.min(min,v);}
     let end=Math.max(...s);for(let q=Math.max(-min,0);q<4;q++){num[q]++;if(end>max[q])max[q]=end;}
     cand.push([min,end,[...s]]);return;
    }
    for(let i=p;i<15;i++){s[i]+=4;add(i,rem-1);s[i]-=4;}
   }
   add(0,(S-k-2*j)/4);
  }
 }
 console.log({r,max,num,c:cand.length});
}
```

Three archive comparisons: [small marked residual instead of a height bound](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26612-L26619), [stratify by the genuine reduction rather than a proxy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51176-L51183), [named finite residual versus an averaged estimate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L72309-L72316). This is a finite linear reporting model, not a claim on arbitrary measurements.
