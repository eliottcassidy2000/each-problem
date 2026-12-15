# Exact fixed XOR fault price of the million-prime cap-eight handoff

The [clean cap-eight-to-six certificate](https://github.com/eliottcassidy2000/each-problem/commit/b5393172dc8849b19644db844cd3c02e5a5036f3) costs 124,511 arbitrary top-flag XORs or hybrid reads on the supplied million-prime depth-139 row. For the same positive certificate, the exact **fixed** costs are:

| Guaranteed tolerance | Minimum number of reads |
|---|---:|
| None | 124,511 |
| One known erasure | 124,512 |
| One wrong reply | 124,528 |

Every read is an arbitrary XOR of top flags or an exact coordinate read. Exact reads may be used with faults, and repeats are permitted and separately faultable. This certifies two-step dropout for the supplied safe reference, from a trusted cap and parity. It does not certify that starting cap or protect the later wall test.

## Linear cost on the top-flag cube

Divide the off-wall row by two and let z_i=[x_i=4]. At depth two, a top value 4 is possible only on a triple of evens in {0,4} with unequal endpoints. So vanishing of the checks z_i+z_(i+2) on every all-even triple is a sufficient certificate. On a fully pure binary even-site subcube it is necessary as well. There is one independent check per triple: within each run the rows have distinct first pivots.

For a binary subcube with reference at syndrome zero, let R be the rank of the required linear checks. Fix all nonvarying coordinates and choose an R-dimensional complement on which the syndrome is injective. Every nonzero offset there is unsafe. Any binary XOR bank must therefore restrict to a binary linear code with dimension R and minimum distance D=2e+s+1 to protect e wrong replies and s known erasures: otherwise the reported neighborhoods of the reference and an unsafe word intersect. All exact pure coordinates also give just binary symbols on this subcube. Conversely, encode the R syndrome bits by a distance-D linear code and query its bits as XORs of flags. For one erasure the shortest code has length R+1. For one lie choose the least h with 2^h≥R+h+1; sphere packing is necessary and a shortened Hamming parity-check matrix with R+h distinct nonzero columns, including h independent columns, attains it.

## Why exact coordinates do not improve these prices

The depth-139 source has 124,511 triple checks. In the relevant even runs, every even value is 0 or 4 except one true 2: the middle of the isolated triple (0,2,0). The reference's endpoint flags also agree there, so **all** 124,511 checks vanish, giving the coded upper bounds without reading any exact coordinate.

If a fixed bank never reads that middle coordinate *exactly*, replace its 2 by 0 in the reference: all reference query answers are unchanged, the replacement is still safe, and we recover a pure binary subcube of full rank R=124,511 (hold any irrelevant 2's outside the long runs fixed). If it reads the middle exactly, hold that coordinate fixed. The other triples still give binary rank R−1=124,510, and at least one counted exact read has become constant. A one-erasure bank thus needs at least (R−1)+1+1=R+1 reads. For a wrong reply the binary core needs 17 check bits at either rank, so the total is still at least (R−1)+17+1=R+17. This argument addresses fixed banks only.

Replay (using consecutive prime differences and the supplied depth 139):
```js

const N=15485863,S=new Uint8Array(N+1),p=[];
for(let i=2;i*i<=N;i++)if(!S[i])for(let j=i*i;j<=N;j+=i)S[j]=1;
for(let i=2;i<=N;i++)if(!S[i])p.push(i);
const a=Int32Array.from(p.slice(1),(v,i)=>v-p[i]);let len=a.length;
for(let t=1;t<139;t++,len--)for(let i=0;i<len-1;i++)a[i]=Math.abs(a[i]-a[i+1]);
if(p.length!==1000000||a[0]!==1||!a.slice(1,len).every(x=>x<=8&&!(x%2)))throw Error("fixture");
let rank=0,mixed=[];
for(let i=1;i<len;){
 if(a[i]%4){i++;continue;}
 let j=i;while(j<len&&a[j]%4===0)j++;
 if(j-i>=3){
  rank+=j-i-2;
  for(let k=i;k+2<j;k++)if((a[k]===8)!==(a[k+2]===8))throw Error("not a zero syndrome");
  for(let k=i;k<j;k++)if(a[k]===4)mixed.push(k-1);
 }
 i=j;
}
if(rank!==124511||mixed.join()!=="982875")throw Error("rank/middle");
function extra(r){let h=0;while((1n<<BigInt(h))<BigInt(r+h+1))h++;return h;}
console.log({rank,mixed,oneErasure:rank+1,oneLie:rank+extra(rank),binaryCoreRedundancy:extra(rank-1)});

```
