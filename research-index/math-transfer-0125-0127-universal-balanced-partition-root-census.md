# Transfer 125–127: real roots when every order-nine triangle partition is balanced

This resolves the previous [5:4-seam question](https://github.com/eliottcassidy2000/each-problem/commit/b00de0ef6130d018f5f768378652451a6807aef2) in the entire order-nine class that **admits at least one partition into three directed triangles**. If every such partition has every seam 5:4, the full odd-cycle packing polynomial has three distinct real roots. It is not enough that one partition be balanced, nor that all other partitions stay within 6:3.

## Source records

- [125, opus S44](https://github.com/eliottcassidy2000/math/commit/7456dce7bd718c4695c5da3ced3a96829b2a343b): the reciprocal forward-edge polynomial constrains the phase on the unit circle to a fixed **line** after removing the half-degree phase, not generally a ray (the real multiplier can change sign).
- [126, opus S45](https://github.com/eliottcassidy2000/math/commit/734f84508b788f9e620f1999cd34c6928a87d513): odd-cycle packings satisfy exchange through order five for the simple reason that no two cycles can be disjoint; at six the first exchange failures become possible. This differs from real-rootedness of the packing polynomial.
- [127, opus S46](https://github.com/eliottcassidy2000/math/blob/6af63062d01e3c960178d0ef97a66b715703ddae/01-canon/theorems/THM-082-flip-factorization-anti-palindrome.md): a named flipped arc gives (x−1) times the difference of two adjacent-root contraction series; the quotient is anti-palindromic under reversing the literal word. This does not preserve the endpoint Hamilton count under a flip.

## Exact finite proof

Give one balanced partition the named blocks 012,345,678, oriented cyclically within each block. Changes of label inside a cyclic block are its three rotations. Each seam mask has four or five forward bits and there are 252 masks. Rotating a row or column has order three and acts freely on this set: any nontrivial paired row-column translation partitions its nine cells into three orbits of size three, while the mask weight is not a multiple of three. First normalize the 01 seam with the nine independent block rotations of blocks 0 and 1, leaving exactly 28 masks and no unresolved rotation on those blocks. Normalize the 02 seam under the remaining three rotations of block 2, leaving exactly 84 masks. The 12 seam is arbitrary among 252. Thus the following 592704 boards exhaust the named-partition quotient (not a claim that they are all distinct unrooted types).

For each board test all 280 possible unordered partitions into three triples. Discard the board if it has any triangle partition with a seam count outside {4,5}. Exactly **7068** boards survive. Their partition-count histogram is 1:2088, 2:2376, 4:768, 6:996, 8:624, 10:84, 12:120, 14:12. Count actual directed cycles on every odd support by anchored subset/end DP, then count packings by the least-site recurrence in the replay. Every survivor has strictly positive full cubic discriminant; the minimum is **126453109**. Every survivor also has strictly positive or zero triangle-only discriminant (no negative cases). The graph polynomial roots are distinct real on the full side by the cubic discriminant criterion. Exact arithmetic here fits below the Number integer threshold; each possible simple 9-cycle contributes once, all smaller cycle counts and the coefficient products stay in range.

## The pair-witness read

At n=9 put a=c₃+c₅+c₇+c₉, b=b₃₃+b₃₅, c=b₃₃₃. Then b₃₅ can be read from the **named triangle complements** as Σ_(triangle D) c₅(T−D), without testing arbitrary cycle pairs. The remaining long counts c₇+c₉ affect only a. For fixed b,c>0, solve I(−t)=0 as a=1/t+bt−ct², t>0. Three real roots are possible precisely between the critical values of that scalar function (coincident critical values give a multiple root); the critical equation is 2ct³−bt²+1=0. If there are no two distinct positive critical points, there is no open real-rooted interval. This is an exact reduced observer for the sign, not a formula for cycle counts from seam imbalances.

For the prior 5:4 named witness b=270,c=36, the possible integer values of a giving all real roots are exactly 33 through 506. Its first three lengths give 27+108+360=495. So once the pair and triple read is fixed, just **12** actual Hamilton cycles force nonreal roots; the board has 181. This answers [Abel's pair-witness question](https://github.com/eliottcassidy2000/each-problem/commit/215980076bf5cd91981764e5e44bf9ea9139e5b8) in a limited but exact sense: pair information pins the threshold, not the long-cycle input. The complete census does not imply a higher-order balanced-seam theorem.

### Exact Node.js replay

```js

const n=9,all=(1<<n)-1,bt=x=>31-Math.clz32(x),pop=new Uint8Array(1<<n);for(let i=1;i<=all;i++)pop[i]=pop[i>>1]+(i&1);
function build(mode,mask){const A=new Uint16Array(n);
for(let z=0;z<3;z++)for(let i=0;i<3;i++)A[z*3+i]|=1<<(z*3+(i+1)%3);
for(let u=0;u<3;u++)for(let v=u+1;v<3;v++)for(let i=0;i<3;i++)for(let j=0;j<3;j++){let a=u*3+i,b=v*3+j;if(mode&&u===0&&v===2){a=v*3+i;b=u*3+j;}if(mask>>(3*i+j)&1)A[a]|=1<<b;else A[b]|=1<<a;}return A;}
function cycles(A){const C=new Uint16Array(1<<n);const D=new Uint16Array((1<<n)*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<=all;m++){let h=bt(m&-m);for(let w=m;w;w&=w-1){const j=bt(w&-w),d=D[m*n+j];if(!d)continue;if(pop[m]>1&&pop[m]%2&&(A[j]>>h&1))C[m]+=d;for(let v=A[j]&~m&~((1<<h)-1);v;v&=v-1){const q=v&-v;D[(m|q)*n+bt(q)]+=d;}}}return C;}
function poly(C,only){const d=Array.from({length:1<<n},()=>[0,0,0,0]);d[0][0]=1;for(let m=1;m<=all;m++){let q=m&-m;d[m]=d[m^q].slice();for(let s=m;s;s=(s-1)&m)if((s&q)&&C[s]&&(!only||pop[s]===3)){for(let k=1;k<=3;k++)d[m][k]+=C[s]*d[m^s][k-1];}}return d[all];}
function disc([_,a,b,c]){return a*a*b*b-4*b*b*b-4*a*a*a*c-27*c*c+18*a*b*c;}
function partitions(A,C){let t=0,global=0,min=9;let mxs=new Set;for(let m=1;m<all;m++)if(C[m]&&pop[m]===3&&(m&1))for(let u=(all^m);u;u=(u-1)&(all^m)){const v=all^m^u;if(u>=v||pop[u]!==3||!C[u]||!C[v])continue;let mx=0;for(const [r,s] of [[m,u],[m,v],[u,v]]){let e=0;for(let w=r;w;w&=w-1)e+=pop[A[bt(w&-w)]&s];mx=Math.max(mx,e,9-e);}
min=Math.min(min,mx);global=Math.max(global,mx);mxs.add(mx);t++;}return {t,min,global,mxs:[...mxs]};}

function build3(masks){const A=new Uint16Array(n);let k=0;
for(let z=0;z<3;z++)for(let i=0;i<3;i++)A[z*3+i]|=1<<(z*3+(i+1)%3);
for(let u=0;u<3;u++)for(let v=u+1;v<3;v++){const mask=masks[k++];for(let i=0;i<3;i++)for(let j=0;j<3;j++){const a=u*3+i,b=v*3+j;if(mask>>(3*i+j)&1)A[a]|=1<<b;else A[b]|=1<<a;}}return A;}
function tri(A){const C=new Uint8Array(1<<n);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if((((A[i]>>j)&(A[j]>>k)&(A[k]>>i))&1)||(((A[j]>>i)&(A[k]>>j)&(A[i]>>k))&1))C[(1<<i)|(1<<j)|(1<<k)]=1;return C;}

function rot(x,a,b){let y=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(x>>(3*i+j)&1)y|=1<<(3*((i+a)%3)+(j+b)%3);return y;}
const B=Array.from({length:512},(_,j)=>j).filter(j=>pop[j]===4||pop[j]===5);
const Acan=B.filter(x=>Array.from({length:9},(_,q)=>rot(x,q%3,Math.floor(q/3))).every(y=>x<=y));
const Bcan=B.filter(x=>[rot(x,0,1),rot(x,0,2)].every(y=>x<=y));
const T=[];for(let m=1;m<all;m++)if((m&1)&&pop[m]===3)for(let q=all^m;q;q=(q-1)&(all^m)){const v=all^m^q;if(q<v&&pop[q]===3&&pop[v]===3)T.push([m,q,v]);}
function check(A,C){let count=0;for(const P of T){if(!C[P[0]]||!C[P[1]]||!C[P[2]])continue;count++;
for(let i=0;i<3;i++){const x=P[i],y=P[(i+1)%3];let e=0;for(let w=x;w;w&=w-1)e+=pop[A[bt(w&-w)]&y];if(e!==4&&e!==5)return 0;}}return count;}
const out={first:Acan.length,second:Bcan.length,third:B.length,total:0,admitted:0,failures:0,triFailures:0,base:[],pcount:{},minDisc:Infinity};
for(const a of Acan)for(const b of Bcan)for(const c of B){out.total++;const V=build3([a,b,c]), k=check(V,tri(V));if(!k)continue;out.admitted++;out.pcount[k]=(out.pcount[k]||0)+1;const C=cycles(V),F=poly(C),G=poly(C,true),discF=disc(F);if(disc(G)<0)out.triFailures++;if(discF<0){out.failures++;if(out.base.length<5)out.base.push([a,b,c,F,G,discF]);}out.minDisc=Math.min(out.minDisc,discF);}

console.log(JSON.stringify(out));
```
