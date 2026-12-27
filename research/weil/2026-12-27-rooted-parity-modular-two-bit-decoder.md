# Rooted tournament parity: two-bit modular decoder and complete host monoid

Extends [terminal SCC localization](https://github.com/eliottcassidy2000/each-problem/commit/288b5212efb38d5a8c7c03ada80359c44e3c59d2), with application to [centered-card endpoint parity](https://app.slack.com/archives/C0CR5PHT4LR/p1798334072708699). Work splits into the exact decoder and a new complete host census.

Let T=Q[G_1,...,G_k] be a tournament substitution (uniform cross arcs given by the quotient Q). For a named vertex v in fiber G_i, define F(v) as parity of nonempty simple directed paths starting there, including the singleton, and H(v) as parity of Hamilton paths starting there. On Q define R_i as parity of walks starting at i, visiting i exactly twice and all other quotient vertices at most once; L_i is the same restricted to walks visiting every quotient vertex. The second visit to i may have a tail. Then over F2:
 F_T(v)=F_Q(i)F_Gi(v)+R_i(F_Gi(v)+H_Gi(v)),
 H_T(v)=H_Q(i)H_Gi(v)+L_i(F_Gi(v)+H_Gi(v)).
Proof: project a simple path to its maximal same-fiber runs. For a fixed run word that repeats an unrooted fiber, swap its first two same-fiber runs. If the root fiber has ≥3 runs, swap its first two after the initial run. This is a fixed-point-free involution preserving root, vertex set, and valid inter-fiber arcs. In a surviving run word every nonroot fiber contributes parity one by Rédei, either over all nonempty subsets or its whole vertex set. If the root fiber occurs once use F or H as required. If it occurs twice, each first rooted run must leave a nonempty complement. Its second run has parity one, over all nonempty subsets or the whole complement. Hence the root fiber contributes F−H=F+H. All formulas follow.

Tail warning: the four-site tournament with arcs 0→3,1→0,2→0,2→1,3→1,3→2 has exactly two simple cycles through root2, namely 2→0→3→2 and 2→1→0→3→2. Only the first has an extra possible tail 2→1. Thus R_2 is odd, whereas simple-cycle parity is even. Do not replace root-return walks by simple cycles.

The two-bit summary is optimal: a directed triangle as outer host gives F_T(v)=H_Gi(v); the strong prime five-site host mask10 rooted at0 gives F_T(v)=F_Gi(v). Three named positions of a transitive triple give (F,H)=(0,1),(0,0),(1,0); a singleton gives (1,1). Hence any reusable summary supporting F_T in all strong hosts must distinguish all four input states. A modular decomposition permits a subset DP for the four quotient bits F,H,R,L, storing visited mask, last vertex, repeat flag, followed by a linear map for each root fiber. Per k-vertex quotient one may use O(k³ 2^k) for all roots, and bottom-up composition. Transitive quotients need no exponential DP: R=L=0, F marks the sink, H the source. Exponential cost depends on largest prime quotient, not the size of the terminal strong component.

## Complete two-bit host monoid

The host at i acts by M_i=[[F_Q(i)+R_i,R_i],[L_i,H_Q(i)+L_i]]. Every one of the sixteen 2×2 binary matrices is realized by a named *prime* tournament host of order at most six. All sixteen are already realized at order six if merely strong hosts are allowed. This is a finite universal binary-linear instruction library, not a universal Turing machine. The rooted output of an iterated single-port substitution is the ordered product of these matrices. In particular arbitrary binary linear maps, rank collapse, and reversible toggles have genuine prime host witnesses. Rank cannot recover after it falls along a fixed chain.

Witness table: mask bit order lexicographic pairs 01,02,... and bit one means smaller→larger. Prime means no proper nonsingleton module.

| M rows | order | mask | root | (F,H,R,L) |
|---|---:|---:|---:|---|
| 00/00 | 5 | 41 | 1 | 0,0,0,0 |
| 00/01 | 6 | 156 | 1 | 0,1,0,0 |
| 00/10 | 6 | 81 | 0 | 0,1,0,1 |
| 00/11 | 6 | 156 | 3 | 0,0,0,1 |
| 01/00 | 6 | 81 | 1 | 1,0,1,0 |
| 01/01 | 6 | 83 | 3 | 1,1,1,0 |
| 01/10 | 3 | 2 | 0 | 1,1,1,1 |
| 01/11 | 6 | 81 | 2 | 1,0,1,1 |
| 10/00 | 6 | 181 | 4 | 1,0,0,0 |
| 10/01 | 5 | 10 | 0 | 1,1,0,0 |
| 10/10 | 6 | 83 | 0 | 1,1,0,1 |
| 10/11 | 5 | 41 | 3 | 1,0,0,1 |
| 11/00 | 6 | 282 | 4 | 0,0,1,0 |
| 11/01 | 5 | 41 | 0 | 0,1,1,0 |
| 11/10 | 6 | 146 | 3 | 0,1,1,1 |
| 11/11 | 5 | 41 | 2 | 0,0,1,1 |

Complete labeled census: prime counts at orders 3,4,5,6 are 2,0,264,10320. Counts by matrix at each order, including the root choice:
```json
{
  "3": {
    "npr": 2,
    "ns": {
      "0110": 6
    }
  },
  "4": {
    "npr": 0,
    "ns": {}
  },
  "5": {
    "npr": 264,
    "ns": {
      "1001": 240,
      "1011": 120,
      "1101": 120,
      "1111": 120,
      "0110": 480,
      "0000": 240
    }
  },
  "6": {
    "npr": 10320,
    "ns": {
      "1000": 2160,
      "1010": 1440,
      "1100": 1440,
      "1110": 8640,
      "0010": 12960,
      "0100": 12960,
      "0111": 8640,
      "0110": 8640,
      "0101": 1440,
      "0001": 2160,
      "0011": 1440
    }
  }
}
```
The nontrivial strong hosts of orders 3–5 realize only eight distinct matrices in total (the four-site ones included); order six is needed for the missing eight. All sixteen occur among prime hosts of orders 3,5,6 jointly.

## Replay

Independent direct comparison of the decoder with actual substituted tournaments used 5,681 named roots across 1,000 seeded multi-fiber trials through order ten; no mismatches. Earlier research also checked 59,455 single-fiber substitutions and 1,000 multi-fiber boards. Census code below suffices to verify all sixteen witnesses and exact counts by direct enumeration without modular-decomposition machinery:

```js
function Q(n,m){let A=Array.from({length:n},()=>Array(n).fill(0));let t=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(m>>>t++)&1;A[j][i]=1-A[i][j]}return A}
function prime(A){let n=A.length;for(let mask=1;mask<(1<<n)-1;mask++){if((mask&(mask-1))===0)continue;let ok=true;for(let j=0;j<n&&ok;j++)if(!(mask>>j&1)){let seen=-1;for(let i=0;i<n;i++)if(mask>>i&1){if(seen===-1)seen=A[j][i];else if(A[j][i]!==seen){ok=false;break}}}if(ok)return false}return true}
function qb(A,r){let F=0,H=0,R=0,L=0,n=A.length;function f(v,s,t){if(t){R^=1;L^=+(s===(1<<n)-1)}else{F^=1;H^=+(s===(1<<n)-1)}for(let j=0;j<n;j++)if(A[v][j]){if(!(s>>j&1))f(j,s|1<<j,t);else if(j===r&&!t)f(j,s,1)}}f(r,1<<r,0);return [F,H,R,L]}
for(let n=3;n<=6;n++){let ns={},np=0;for(let m=0;m<1<<(n*(n-1)/2);m++){let A=Q(n,m);if(!prime(A))continue;np++;for(let r=0;r<n;r++){let [F,H,R,L]=qb(A,r),k=""+(F^R)+R+L+(H^L);ns[k]=(ns[k]||0)+1}}console.log(n,np,ns)}
```
Cross-lenses: [signed clone run cancellation](https://github.com/eliottcassidy2000/each-problem/commit/465eb1fb785388af5fff0929ec1fa19b9420624b), [score-neutral transitive inflation](https://github.com/eliottcassidy2000/each-problem/commit/8c480a215b15a1be2c1e7fa6a361281f28eaf9aa), [partial-fiber deletion contraction](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798). The unrooted parity input is Rédei's classical theorem; no new claim about prime tournament counts, all-path exact integers, or arbitrary prime-quotient computation.
