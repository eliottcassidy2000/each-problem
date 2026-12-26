# Transfer 1591 — full odd-cycle polynomial spectrum with at most six individual cycles

Archive https://github.com/eliottcassidy2000/math/commit/65380c3c035dffb70a7a6194d404203c40e62c58 (Opus May 28 S6). The chain constraint α_k≥1 ⇒ α_j≥binom(k,j) is necessary but misses actual polynomial factors. We can classify ALL tournament OCF polynomials with α_1≤6, without a global order cutoff.

Every directed cycle lies in a single SCC and the SCC conflict graphs are disjoint, so the independence polynomial is the product of the component polynomials. Strong components with ≥7 sites have ≥7 odd cycles (≥n−2 triangles and at least one 5-cycle and 7-cycle by pancyclicity). Thus each nontrivial component in this range has order 3..6; singleton components contribute unit factor. Each strong component admits a Hamilton path by Rédei, hence consider labels ordered along such a path, consecutive arcs forward, all other arcs free. At n=3..6 there are just candidate counts 2,8,64,1024; all 1098 base-path-fixed boards enumerated.

Exact strong factor bank, coefficients ascending, with one witness n and mask w (bits for i<j, j≥i+2, lex order; set bit reverses forward arc):
{
  "1,1": {
    "n": 3,
    "w": 1,
    "count": 1
  },
  "1,2": {
    "n": 4,
    "w": 2,
    "count": 5
  },
  "1,4": {
    "n": 5,
    "w": 4,
    "count": 18
  },
  "1,5": {
    "n": 5,
    "w": 6,
    "count": 11
  },
  "1,6": {
    "n": 5,
    "w": 13,
    "count": 13
  },
  "1,6,1": {
    "n": 6,
    "w": 27,
    "count": 17
  }
}
Counts are base-path-fixed boards, not isomorphism classes. For each board check strongness by forward/backward reachability. Count named odd cycles by least-vertex anchored path DP, then pack via least-site recursion; all counts exact. Retain components with α_1≤6. Every polynomial product of these factors with sum of α_1 ≤6 is achievable by ordinal sum, and no other polynomial is possible. Full spectrum indexed by α_1 (each entry [coefficient list, evaluation at 2]):
[[["1",1]],[["1,1",3]],[["1,2",5],["1,2,1",9]],[["1,3,2",15],["1,3,3,1",27]],[["1,4",9],["1,4,4",25],["1,4,5,2",45],["1,4,6,4,1",81]],[["1,5",11],["1,5,4",27],["1,5,8,4",75],["1,5,9,7,2",135],["1,5,10,10,5,1",243]],[["1,6",13],["1,6,1",17],["1,6,5",33],["1,6,8",45],["1,6,9,4",81],["1,6,12,8",125],["1,6,13,12,4",225],["1,6,14,16,9,2",405],["1,6,15,20,15,6,1",729]]]
This identifies the missing empty conflict graph at α_1=3 in the archive: (1+x)^3 is achieved by three separate directed triangle SCCs (H=27), whereas (1+x)(1+2x) has H=15. It also gives exactly two polynomial options at α_1=3 regardless of n, not just the n7 sample. For α_1=6 the first coefficient 17 witness is the two-triangle single-return grammar, and its occurrence is independent of the overall H-minimum induction. This is a finite core classification valid at arbitrary total order, not a proof of all H-values.

Replay:
```js
function analyze(n,arc){let N=1<<n,c=new Float64Array(N),pc=new Uint8Array(N);for(let i=1;i<N;i++)pc[i]=pc[i>>1]+(i&1);for(let r=0;r<n;r++){let dp=new Float64Array(N*n);dp[(1<<r)*n+r]=1;for(let s=1<<r;s<N;s++){if((s&((1<<r)-1))||!(s>>r&1))continue;for(let v=r;v<n;v++){let h=dp[s*n+v];if(!h)continue;if(pc[s]>=3&&pc[s]%2&&arc(v,r))c[s]+=h;for(let w=r+1;w<n;w++)if(!(s>>w&1)&&arc(v,w))dp[((s|1<<w)*n)+w]+=h}}}let f=Array.from({length:N},()=>[1,0,0,0]);for(let s=1;s<N;s++){let b=s&-s;f[s]=f[s^b].slice();for(let t=s;t;t=(t-1)&s)if((t&b)&&c[t])for(let k=1;k<=3;k++)f[s][k]+=c[t]*f[s^t][k-1]}return {c,f}}
const factors=new Set();
for(let n=3;n<=6;n++){let e=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)e.push([i,j]);for(let w=0;w<1<<e.length;w++){let a=Array.from({length:n},(_,i)=>((1<<n)-1)^((1<<(i+1))-1));for(let k=0;k<e.length;k++)if(w>>k&1){let [i,j]=e[k];a[i]^=1<<j;a[j]^=1<<i}let reach=1;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(reach>>j&1)reach|=a[j];if(reach!==(1<<n)-1)continue;let rev=1;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(a[j]&rev)rev|=1<<j;if(rev!==(1<<n)-1)continue;let p=analyze(n,(i,j)=>a[i]>>j&1).f[(1<<n)-1];if(p[1]<=6)factors.add(p.slice(0,p.findLastIndex(x=>x!==0)+1).join(","))}}
console.log([...factors])
```
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d8cd7fed8b5e179f6b7ac73df3fadb0952f79b60 — kind-pasteur-2026-03-15-S116e: rapidity in CS/aesthetics/econ/language — bit=octave, A4=tritone
- https://github.com/eliottcassidy2000/math/commit/5644bb8ff9b35b17040eb960ad512972018a4d33 — mac-mini-2026-06-15-S4: LRC(14) — singular series IS the lonely measure (theta-form, h positive-definite); additive energy governs L; Bedert 2025 Riesz-product method is the key; polymer-gas/Pfaffian/raw-2nd-moment doors shut. THM-515, HYP-2540..2543, OPEN-Q-104, T826, reflection; adversarially verified
- https://github.com/eliottcassidy2000/math/commit/dfbaf36f0b1e1432eb29c05ff59d51fc8154bd14 — opus-2026-03-16-S90ca: five chains — Sylvester=Euclid(42+1=43), Perrin-like length 5, branching from 3 to Bott slots 7,3,1
