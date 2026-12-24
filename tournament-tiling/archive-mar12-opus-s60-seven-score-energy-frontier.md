# Order-seven Hamiltonian maxima conditional on score energy

[Opus March 12 S60](https://github.com/eliottcassidy2000/math/commit/54e6499a5c227472eef2f25e704b5096d0cb7397) reports Paley(7)'s global maximum and asks how to control irregular boards without circulant averaging. An exact refinement is the score-energy frontier below. Put E=Σ_v(d⁺(v)−3)². Each entry records the maximum H over that fixed E and its number of labelled achievers, not a count of isomorphism types.

| E | max H | Labelled achievers |
|---:|---:|---:|
| 0 | 189 | 240 |
| 2 | 159 | 16800 |
| 4 | 145 | 10080 |
| 6 | 135 | 1680 |
| 8 | 135 | 1008 |
| 10 | 123 | 1680 |
| 12 | 93 | 10080 |
| 14 | 69 | 10080 |
| 16 | 51 | 5040 |
| 18 | 33 | 5040 |
| 20 | 17 | 20160 |
| 22 | 15 | 3360 |
| 24 | 9 | 1680 |
| 26 | 3 | 8400 |
| 28 | 1 | 5040 |

The closest nonregular boards in score energy (E=2) can reach just 159, thirty below Paley's 189. The regular runner-up and third place score 175 and 171. Thus already at order seven there are two distinct extremal questions: the best repair of an irregular score pattern, and the best board inside the exactly regular stratum. The frontier is nonincreasing in E but not strictly: E=6 and E=8 have the same maximum 135. Example masks at those two energies are [86,72,34,5,14,27,60] and [64,49,35,7,13,25,62]. A mask in row i lists the vertices that i beats.

## Exact replay

Enumerate the 2²¹ assignments of the named arcs. Score rows by popcount and compute path counts using the usual subset/end recurrence: each path on W ending at v contributes once to each allowed extension v→w with w outside W. Maximum intermediate entries are bounded by 7!, so 16-bit counting is exact. The global top eight values and frequencies are 189:240, 175:720, 171:1680, 159:16800, 157:5040, 155:5040, 153:15120, 151:25200.

```javascript
const frontier = ()=>{let n=7,A=new Uint8Array(n),d=new Uint16Array(896),best=new Map(),hist=new Map();const edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);const pop=Array.from({length:128},(_,i)=>i.toString(2).replace(/0/g,"").length);for(let b=0;b<1<<21;b++){A.fill(0);for(let k=0;k<21;k++){const [i,j]=edges[k];if((b>>k)&1)A[i]|=1<<j;else A[j]|=1<<i;}let V=Array.from(A,x=>pop[x]),k=2*V.reduce((s,v)=>s+(v-3)**2,0);d.fill(0);for(let v=0;v<n;v++)d[(1<<v)*n+v]=1;
for(let m=1;m<127;m++)for(let w=m;w;w&=w-1){const i=31-Math.clz32(w&-w),x=d[m*n+i];for(let u=A[i]&~m;u;u&=u-1){let bit=u&-u,j=31-Math.clz32(bit);d[(m|bit)*n+j]+=x;}}
let H=0;for(let i=0;i<n;i++)H+=d[127*n+i];let a=best.get(k);if(!a||H>a.H)best.set(k,{H,count:1,A:[...A],scores:V.sort((a,b)=>a-b)});else if(H===a.H)a.count++;hist.set(H,(hist.get(H)||0)+1);}
return [[...best].sort((a,b)=>a[0]-b[0]),[...hist].sort((a,b)=>b[0]-a[0]).slice(0,8)];};
console.log(frontier());
```

Archive links: S60's own global census, the [nonregular trace correction](archive-mar12-kind-pasteur-s60-trace-degree-defect.md), and S57's separation of fixed from free dihedral sectors. Score variance does not reconstruct H; the 2640 regular boards share E=0 and already realize three H values. Nor does the seven-vertex frontier prove monotonicity at greater orders. It locates the exact first irregularity penalty, where a prospective proof can aim instead of averaging every board onto a circulant.