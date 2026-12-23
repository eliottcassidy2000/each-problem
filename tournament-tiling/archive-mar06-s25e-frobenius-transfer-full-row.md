# March 6 S25e: the full order-21 Frobenius transfer row

[Original S25e](https://github.com/eliottcassidy2000/math/commit/bf5e3d3c61965163b244e6880e62a94a90011c3e) tested one seam. The entire row can be computed with about 16 MiB of count arrays, not a separate order-21 prefix and suffix table for every port.

Write the group coordinates (a,b) as a+7b, with multiplication (a,b)(c,d)=(a+2^b c,b+d) in the two residue fields. The connection set is {1,2,3,7,8,20,16,19,15,18}. If D(M) counts the paths on M ending at identity, then D({e})=1 and D(M)=Σ D(u⁻¹(M−e)), where u ranges over in-neighbors of e in M. Crucially the index order is by cardinality: translating a smaller set can increase its numeric bitmask. The same recurrence using out-neighbors gives the starts table by reversing all arcs and path order. Every pair table then comes from complementary subsets, with the second subset translated by the inverse of its starting vertex.

For b≠e, let B_b(z) count all marked splits by first-path size minus one, *whether or not the seam joins*. The signed row is:

| b | Seam present | B_b(−1) |
|---:|:---:|---:|
| 1 | yes | 45478409 |
| 2 | yes | -77432074 |
| 3 | yes | -17625831 |
| 4 | no | -17625831 |
| 5 | no | -77432074 |
| 6 | no | 45478409 |
| 7 | yes | 6402396 |
| 8 | yes | 21394131 |
| 9 | no | -76357877 |
| 10 | no | 80151016 |
| 11 | no | 23835838 |
| 12 | no | 37981382 |
| 13 | no | -43827390 |
| 14 | no | 6402396 |
| 15 | yes | 37981382 |
| 16 | yes | 80151016 |
| 17 | no | 21394131 |
| 18 | yes | -43827390 |
| 19 | yes | 23835838 |
| 20 | yes | -76357877 |

The original 45,478,409 seam and H=123,522,430,238,361 replay exactly. Every off-diagonal entry is nonzero, even the ten seams where no Hamilton path can contain e→b. The diagonal endpoint count is H/21. The off-diagonal entries occur in inverse pairs, and sum to 0.

Inverse pairing follows from the all-order signed transfer symmetry and left translation: M(e,b)=M(b,e)=M(e,b⁻¹). This route needs no global arrow reversal. Unlike [the abelian marked-reflection argument](archive-mar06-s25cc-marked-reflection-seam.md), the two split polynomials need not individually be palindromic. In fact the first and last coefficients differ on all twenty seams here. This verifies failure of scalarity for this Cayley tournament; it does not establish a general iff criterion involving self-converseness. A global anti-automorphism alone does not supply the pair-specific symmetry used in that proof.

Replay (JavaScript; n=21, all counts shown are within the exact-integer range):
```javascript
function run(S){const n=21, F=(1<<n)-1,E=Array.from({length:n},(_,i)=>[i%7,Math.floor(i/7)]),pow=[1,2,4];
const mul=(i,j)=>{const [a,b]=E[i],[c,d]=E[j];return (a+pow[b]*c)%7+7*((b+d)%3)};
const inv=E.map((_,i)=>E.findIndex((_,j)=>mul(i,j)===0));
const tables=E.map((_,i)=>E.map((_,j)=>mul(i,j)));
const perm=tables.map(t=>{const l=new Int32Array(2048), h=new Int32Array(1024);for(let m=1;m<2048;m++)l[m]=l[m&(m-1)]|(1<<t[31-Math.clz32(m&-m)]);for(let m=1;m<1024;m++)h[m]=h[m&(m-1)]|(1<<t[11+31-Math.clz32(m&-m)]);return [l,h]});
const shift=(i,m)=>perm[i][0][m&2047]|perm[i][1][m>>>11];
function DP(gens){const D=new Float64Array(1<<20);D[0]=1;for(let w=1;w<=20;w++)for(let x=(1<<w)-1;x<D.length;){const M=2*x+1;let z=0;for(const u of gens)if(M>>u&1)z+=D[shift(inv[u],M^1)>>>1];if(!Number.isSafeInteger(z))throw Error('overflow');D[x]=z;let low=x&-x,y=x+low;x=y|(((y^x)>>>2)/low)}return D}
const A=DP(S.map(i=>inv[i])),B=DP(S);
let vals=[];for(let b=1;b<n;b++){let c=Array(n-1).fill(0);for(let x=0;x<A.length;x++){const M=2*x+1;if(M>>b&1)continue;let u=x,k=0;while(u){u&=u-1;k++}c[k]+=A[x]*B[shift(inv[b],F^M)>>>1]}vals.push({b,edge:S.includes(b),first:c[0],last:c.at(-1),alt:c.reduce((z,v,k)=>z+(k%2?-v:v),0)})}return {H:n*A.at(-1),vals}
}
console.log(run([1,2,3,7,8,20,16,19,15,18]));
```
