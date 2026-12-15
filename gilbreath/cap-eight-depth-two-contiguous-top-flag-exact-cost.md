# Exact contiguous-XOR price of the two-step cap-eight drop

This is the *early cap handoff*, not [Weil's protected late-wall interval certificate](https://github.com/eliottcassidy2000/math/blob/f97ae966e5d953c4b61a40449e3a202e6d906d7b/research/weil_gilbreath_cap_six_wall_contiguous_xor_exact_fault_cut.md). It combines that prefix graph with the [atlas's local check-space viewpoint](https://github.com/eliottcassidy2000/abstract-structures/blob/20ed05f6838c6305ba8f1cb5378e092f5e15131b/abstract-concepts/pascal-syndrome-minimal-span-width-and-streaming.md) and the [raw-coordinate dropout criterion](https://github.com/eliottcassidy2000/each-problem/commit/26f48f0f6e66bb5ad84e2aa820cceb0e6e1e79af).

## Exact clean hybrid certificate

Given a safe reference off-wall row divided by two, x_i in {0,1,2,3,4}, supply its parity and the cap. We certify the whole off-wall row has divided cap 3 after two absolute-difference steps. Each read either returns one exact coordinate or the XOR of the top flags z_i=[x_i=4] on one contiguous interval. These are *top flags*, not XORs of the heights. We distinguish the reference from every unsafe row with the same supplied parity; no faults are allowed.

Select any set S of actual 2's to read exactly. Cut the row at S and at every odd coordinate. A candidate choice of S is feasible when, on every resulting even run of length L≥3, its reference top flags satisfy z_i=z_(i+2) throughout. The exact minimum number of reads is

    min feasible S: |S| + sum over runs of length L≥3 of (L−1).

With unrestricted XORs of top flags the exact same formula uses (L−2), rather than (L−1). A shortest path in each original even run gives either minimum: vertices are the two sentinels and candidate 2's, edges are feasible open gaps, and the cost of entering an internal vertex is one.

## Proof

A triple can output 4 at depth two iff it lies in {0,4}^3 with unequal endpoints: one first difference must be 4 (forcing 0,4) and the other must be 0. A known odd or an observed true 2 therefore blocks its triples.

For any candidate certificate collect all coordinates it reads exactly that are true 2's into S. On every other even site restrict the alternatives to {0,4}; keep selected separators and odd sites fixed. This does not eliminate any observed reference answer: an unqueried actual 2 becomes 0, which has the same flag. An exact nonseparator even-coordinate query is now a singleton flag query. Thus we must imply every displayed pair equation on this binary subcube. If any reference pair equation is violated, the flag-matching subcube word is already an unsafe indistinguishable alternative.

For unrestricted XORs the equations in an even run are independent, by their distinct leading terms. For intervals introduce prefix flags P. Every interval gives an edge between its two prefix boundaries. An even run of length L has L+1 prefix vertices, with required checks consisting of XORs on four successive vertices. The check is implied iff every connected component of the read graph meets its four sites an even number of times: an edge span on a component consists of all its even subsets. In each run the component labels are therefore 4-periodic (subtract successive four-site checks), with at most two labels because every four-site window has even multiplicities. It follows that the read graph span must contain a forest of rank at least L−1 supported in the run's prefix block. Blocks from different runs share at most one boundary, even after contracting all fixed-zero top flags, so these forest ranks add. Conversely within each such block join the even-offset boundaries in a tree and the odd-offset boundaries in a tree. Their L−1 edges suffice; read all S as well. This proves optimality even for the accepting transcript of an adaptive certificate.

The smallest locality obstruction is one unblocked even triple: the required endpoint XOR is a four-terminal check in prefix coordinates. One interval gives only a two-terminal check, so two contiguous reads are necessary while one arbitrary XOR suffices. Before reading heights, the supplied parity determines exactly which even triples *can* carry this obstruction. In fact the worst safe reference for either priced model is obtained by taking all even sites zero: then no separators are available and the sums of the run prices are unavoidable. No parity-independent obstruction exists on every row, since all-odd parity forces dropout with no reads.

## Exact prime fixture

For the first 1,000,000 primes (through 15,485,863), the off-wall cap-eight row at depth 139 has 62,397 even runs of length at least three and 124,511 triples across them. All runs are pure {0,4} except the length-three run (0,2,0) starting at zero-based off-wall coordinate 982874. An exact middle read costs one instead of two interval reads there, and changes no other run.

| Permitted reads | Exact clean reference cost |
|---|---:|
| exact coordinates only | 218,040 |
| exact coordinates and contiguous top-flag XORs | 186,907 |
| exact coordinates and arbitrary top-flag XORs | 124,511 |

Reproduce from consecutive primes as follows (distinct axes: entry 0 of the physical row is the undivided wall, not part of the query bank):
```js
const N=15485863,c=new Uint8Array(N+1),p=[];
for(let i=2;i*i<=N;i++) if(!c[i]) for(let j=i*i;j<=N;j+=i)c[j]=1;
for(let i=2;i<=N;i++) if(!c[i])p.push(i);
const a=Int32Array.from(p.slice(1),(v,i)=>v-p[i]); let len=a.length;
for(let t=1;t<139;t++,len--) for(let i=0;i<len-1;i++)a[i]=Math.abs(a[i]-a[i+1]);
if(p.length!==1000000 || !a.slice(1,len).every(v=>v<=8))throw Error("cap or size");
let pairs=0,runs=0,intervals=0,mixed=[];
for(let i=1;i<len;){
 if(a[i]%4){i++;continue;}
 let j=i;while(j<len&&a[j]%4===0)j++;
 if(j-i>=3){
  runs++;pairs+=j-i-2;intervals+=j-i-1;
  if(a.slice(i,j).includes(4))mixed.push([i-1,[...a.slice(i,j)].map(x=>x/2)]);
  for(let k=i;k+2<j;k++)if(!a.slice(k,k+3).includes(4)&&a[k]!==a[k+2])throw Error("unsafe");
 }
 i=j;
}
console.log({runs,pairs,allIntervals:intervals,mixed});
```
These are exact query costs on a supplied finite row, not a lower bound on time to compute the prime array and not a proof of Gilbreath.
