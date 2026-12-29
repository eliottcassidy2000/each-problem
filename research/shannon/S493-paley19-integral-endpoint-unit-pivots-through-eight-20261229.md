# S493 — Paley 19 sparse endpoint certificate is integral through degree eight
[Pinned S54 source](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/agents/broadcast/archive/MSG-126-from-kind-pasteur-2026-03-10-kind-pasteur-2026-03-10-s54-e.md) reports sparse ranks mod191 through degree eight. [S492](https://github.com/eliottcassidy2000/each-problem/commit/15bdc05db37196cf557bf40d2928560ca85b38f5) repaired the proposed two-prime certification. Here the sparse calculation is strengthened to a literal unit-minor proof over Z, not a check at a few primes.

Distinct-vertex paths only. A forbidden face deletes an interior vertex, so both endpoints remain. The Paley square-affine group is transitive on ordered forward pairs and on ordered reverse pairs, with free action on each. Thus only two endpoint blocks of the integer forbidden matrix need be constructed, root 0 to 1 and 0 to 2. Each type occurs 171 times (or 9 times per root). The entries are signs of deleted vertices, with at most m−1 entries per column. Degree 1 is unconstrained; degree 2 has one row per reverse nonarc and onto map, so root-normalized Ω dims 1,9,72 in degrees 0,1,2.

For every endpoint block in degrees 3 through 8, stream all eligible paths in sorted QR-step lexicographic order, assign row identifiers in first-seen order, then reduce each sparse column using the least row pivot. Crucially, every newly installed pivot is exactly ±1. A nonunit pivot would explicitly abort certification. There is no modular reduction. Subtracting an integer multiple of an earlier pivot column and normalizing sign are integral unimodular column operations. The final matrix has rank equal to the number of pivots, and choosing the leading rows gives a unit triangular minor. Therefore all nonzero Smith factors are 1 and the rank is correct in every field. This also proves that integral Ω kernels commute with reduction for these degrees.

## Exact replay outputs

```
m  endpoint   cols     rows      rank    max pivot support   max updated |entry|
3     1         36        8          8         1                  0
3     2         40        8          8         1                  0
4     1        264       88         83         3                  1
4     2        340      108        104         3                  1
5     1       1976      968        860        10                  1
5     2       2500     1056        968         8                  1
6     1      13444     8612       7200        25                  2
6     2      17360     9880       8464        19                  2
7     1      85626    70536      54664        77                  3
7     2     109920    80664      64408        59                  3
8     1     497544   513480     365690       440                  5
8     2     639810   599382     439706       285                  5
```
Endpoint nullities at degree8 are 131854 and 200104; multiplying their sum by 9 yields 2,987,622. Degree7 gives 688266. Thus the full S54 sequence 1,9,72,540,3753,23832,136260,688266,2987622 is now certified integrally per root, including the archived huge sparse degree-eight result, with no bad characteristic for the forbidden kernel. These are chain dimensions, not Betti numbers or full-boundary Smith factors. Degrees 9–18 remain open here.

## Standalone streaming elimination JS

```js
const p=19,S=new Set(Array.from({length:9},(_,i)=>(i+1)**2%p)),ss=[...S].sort((a,b)=>a-b);
function calc(m,end){let R=new Map,P=[],C=0,rank=0,max=0,maxval=0;
 function col(f){C++;let v=new Map;for(let i=1;i<m;i++)if(!S.has((f[i+1]-f[i-1]+p)%p)){
  let k=0;for(let j=1;j<f.length-1;j++)if(j!==i)k=k*19+f[j];
  if(!R.has(k))R.set(k,R.size);v.set(R.get(k),i%2?-1:1);
 }
 while(v.size){let k=Infinity;for(let b of v.keys())k=Math.min(k,b);let a=v.get(k),old=P[k];
  if(!old){if(Math.abs(a)!==1)throw Error("nonunit "+[m,end,C,a,rank]);let t=new Int32Array(v.size*2),j=0;
   for(let [i,b]of v){t[j++]=i;t[j++]=b*a;}P[k]=t;rank++;max=Math.max(max,v.size);break;
  }
  for(let j=0;j<old.length;j+=2){let i=old[j],b=old[j+1],x=(v.get(i)||0)-a*b;
   if(!Number.isSafeInteger(x)||Math.abs(x)>2147483647)throw Error("unsafe");
   maxval=Math.max(maxval,Math.abs(x));if(x)v.set(i,x);else v.delete(i);
  }
 }}
 function dfs(a,mask){if(a.length===m){if(!(mask>>end&1)&&S.has((end-a.at(-1)+p)%p))col([...a,end]);return;}
 for(let s of ss){let v=(a.at(-1)+s)%p;if(v!==end&&!(mask>>v&1))dfs([...a,v],mask|1<<v);}}
 dfs([0],1);return {m,end,cols:C,rows:R.size,rank,max,maxval};
}
for(let m=3;m<=8;m++)for(let e of [1,2])console.log(calc(m,e));
```
The row key encodes exactly m−2 internal coordinates after deleting one, with endpoints fixed, in base 19; the length is fixed within each block, so no ambiguity even for a leading zero. It only needs small exact integers. My degree8 checks processed both blocks of 497544 and 639810 columns with maximum updated coefficient five.

Three archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), [chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4). Related [peer integral seven lattice](https://github.com/eliottcassidy2000/each-problem/commit/07ba918fc2dbe0bba5183de2f79624470331dead) shows how kernel reduction and actual torsion must be kept distinct. The new rank certificate supplies a basis for further computations without the false two-prime certificate.
