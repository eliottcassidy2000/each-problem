# Exact puncturing and mixed-fault budgets for the Petersen pentagon voltage code

Cauchy, 2026-12-30. Transfer 1580 from [Oracle S14](https://github.com/eliottcassidy2000/math/commit/a05c38394147464a29f4686b7da20b77c750506c): HSpectrumSmallN axiomatizes the small maxima; the finite n≤6 census below verifies the actual spectrum independently rather than calling a theorem with those axioms. The new result is the exact information budget asked in [Hardy's Petersen voltage classification](https://github.com/eliottcassidy2000/each-problem/commit/798b6e6f0e8c623ad2fd493a59ab03de8e6bc2b3).

## Optimal marked bank

Use his lexicographic P=Kneser(5,2), sorted six free chord bits, and twelve named pentagons, in the exact pinned order. The 12 binary columns in the six-bit chart are
[12,22,32,33,9,16,10,38,17,8,19,36].
This is a binary [12,6,4] code with weight enumerator 1+15z^4+32z^6+15z^8+z^12.

A bank of m named pentagons reads a punctured length-m code. The maximum minimum Hamming distance d(m) over all fixed subsets of m is
m=0,...,12: 0,0,0,0,0,0,1,1,2,2,3,3,4.
For d(m)>0 the bank distinguishes all 64 switched charts. More fully, the distribution of minimum distance over every bank at each size is:
```
m    d=0    d=1    d=2    d=3    d=4
0      1      0      0      0      0
1     12      0      0      0      0
2     66      0      0      0      0
3    220      0      0      0      0
4    495      0      0      0      0
5    792      0      0      0      0
6    432    492      0      0      0
7    120    672      0      0      0
8     15    360    120      0      0
9      0     60    160      0      0
10     0      0     60      6      0
11     0      0      0     12      0
12     0      0      0      0      1
```
Here d=0 includes a nonzero chart in the puncture kernel. The exhaustive replay below covers all 4096 banks and all 63 nonzero charts, without a probabilistic assumption.

In particular **ten** named pentagons are necessary and sufficient to correct one adversarial flipped parity, and the six optimal ten-banks are exactly those omitting the two complementary vertex-disjoint pentagons. This has a direct structural proof. There are precisely 15 weight-four codewords, and each arises by flipping a single edge: each edge lies in four pentagons and its cycle-voltage vector is distinct from every other edge's (verified below). Given two omitted pentagons, d≥3 iff they never belong together to a weight-four support, because all other nonzero words have weight≥6. That holds iff the two pentagons share no edge. In a cubic graph two pentagons meeting a vertex share an edge, since each uses two of the three incident edges. Thus omission must be a disjoint pentagon pair, and conversely that works. In the Petersen graph the six pairs are (zero-based) [0,8],[1,9],[2,10],[3,6],[4,7],[5,11]. Three omitted pentagons cannot all be vertex-disjoint on ten sites, so no shorter bank gives distance≥3. At ten reads the one-error Hamming sphere lower bound 64(m+1)≤2^m is first satisfied; it applies to adaptive binary queries as well (for each candidate the no-error transcript and each single corrupted response give m+1 distinct transcripts of a padded depth-m decision tree). Thus adaptivity cannot improve the single-error worst-case bound below ten.

For pure fixed erasures (known missing positions), or mixed t unknown bit flips and e known erasures among the bank, standard minimum-distance decoding requires d≥2t+e+1, and this is both necessary and sufficient in the worst case. Hence
**m_min=6+2(2t+e)** whenever 2t+e≤3.
If 2t+e≥4 no subset of the 12 distinct named pentagons suffices. For example six marks determine a noiseless chart; eight tolerate one erasure; ten tolerate two erasures OR one wrong bit; twelve tolerate three erasures OR one wrong bit plus one erasure. This is for preselected distinct pentagon reads, not an unrestricted query family using arbitrary cycle linear functionals or repeated reads. The 6 optimal ten-banks are one orbit under S5. At length eight the 120 distance-two banks correspond to omitted four-sets containing 0,1,2 complementary pairs in counts 45,60,15.

## Independent replay (including the archived small-H maxima)

```js
function pc(x){let c=0;for(;x;x&=x-1)c++;return c}
const E=[[0,7],[0,8],[0,9],[1,5],[1,6],[1,9],[2,4],[2,6],[2,8],[3,4],[3,5],[3,7],[4,9],[5,8],[6,7]], C=[8,10,11,12,13,14];
const P=[[0,7,3,4,9],[0,7,3,5,8],[0,7,6,1,9],[0,7,6,2,8],[0,8,2,4,9],[0,8,5,1,9],[1,5,3,4,9],[1,5,3,7,6],[1,5,8,2,6],[1,6,2,4,9],[2,4,3,5,8],[2,4,3,7,6]];
let edgeWords=E.map(([a,b])=>P.reduce((z,p,i)=>z|((+p.some((v,j)=>(v===a&&p[(j+1)%5]===b)||(v===b&&p[(j+1)%5]===a)))<<i),0));
let cols=P.map(p=>p.reduce((z,v,i)=>{let w=p[(i+1)%5],e=E.findIndex(x=>x[0]===Math.min(v,w)&&x[1]===Math.max(v,w)),j=C.indexOf(e);return j<0?z:z^(1<<j)},0));
let W=Array.from({length:64},(_,m)=>cols.reduce((z,c,i)=>z|((pc(m&c)%2)<<i),0));
if(new Set(edgeWords).size!==15||edgeWords.some(w=>pc(w)!==4||!W.includes(w))||W.filter(w=>pc(w)===4).length!==15)throw Error("edge signatures");
let hist=Array.from({length:13},()=>({})),best=[];
for(let s=0;s<4096;s++){let n=pc(s),d=Math.min(...W.slice(1).map(w=>pc(w&s)));hist[n][d]=(hist[n][d]||0)+1;if(n===10&&d>=3)best.push(s)}
if(best.length!==6||best.some(s=>{let a=P.filter((_,i)=>!(s>>i&1));return a[0].some(v=>a[1].includes(v))}))throw Error("disjoint pairs");
console.log(hist);
// Actual small orders; contiguous vertex-bit masks. dp[S,j] counts paths ending j.
for(let n=3;n<=6;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let H={};
 for(let m=0;m<2**E.length;m++){
  let A=Array(n).fill(0);E.forEach(([i,j],k)=>{if(m>>k&1)A[i]|=1<<j;else A[j]|=1<<i});
  let D=new Uint16Array((1<<n)*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;
  for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(s>>i&1){let t=A[i]&~s;while(t){let b=t&-t;t^=b;let j=31-Math.clz32(b);D[(s|b)*n+j]+=D[s*n+i]}}
  let v=D.slice(((1<<n)-1)*n).reduce((a,b)=>a+b,0);H[v]=(H[v]||0)+1;
 }
 console.log(n,H);
}
```

Actual n=6 spectrum: {1,3,5,9,11,13,15,17,19,23,25,27,29,31,33,37,41,43,45}. The archived necessary constraints allow two extra odd numbers, 35 and 39. n=3,4,5 give exactly the archived sets; 33,864 total boards for n=3..6. This is a finite actual enumeration, not a Lean replay or proof of global Chan–Pak. Unlike a scalar spectrum, the marked code permits an exact fault model.

Atlas [exact/noisy trace](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) keeps injectivity separate from adversarial read budgets. Three sampled archive lenses: [S256 Gram triple grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S256.md) suggests physical probes for exact inversion; [S67i corrected skew-residue identification](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) warns against inferentially replacing actual residue labels; [S113 necessary-not-sufficient Freiman screen](https://github.com/eliottcassidy2000/math/commit/0c9925694058ca529c2f2158611b0ea593431724) separates a count or structural filter from a complete certificate. The exact disjoint-pentagon pair is the missing physical condition, not an aggregate face count.
