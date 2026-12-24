# S67c transfer 448: cyclotomic norm extremality tested through 37, exact norm collision at 19

Source [S67c](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a). The Fibonacci norm is an actual exact scalar observer; it does not generally recover Hamilton counts. This transfer keeps the archived spectral squared magnitudes Q=|lambda|² (not the differently normalized imaginary-part square).

For a prime p=2m+1, let zeta be a primitive p-th root and S a skew connection set. Write B(d)=# ordered pairs in S with difference d. Then q=1+|sum_{s in S} zeta^s|² = m+1 + sum_{d=1}^m B(d)(zeta^d+zeta^-d). Its norm N from the real cyclotomic field to Q is the product of all m nontrivial paired factors 1+Q_j. To compute N exactly use basis e_j=zeta^j+zeta^-j, 1<=j<=m. Independence follows from the sole cyclotomic relation; e_0=2=-2 sum e_j. Multiplication by q uses e_i e_j=e_(i+j)+e_(i-j), reducing indices modulo p and reflection. Thus the m×m integral multiplication determinant equals N, with no unstable floating products.

## Exact finite result
At every tested prime 7,11,13,17,19,23,29,31,37, the unique multiplier orbit minimizing N is the interval orbit, and N=F_p there, consistent with the earlier [Morgan–Voyce theorem](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb). This extends the exact minimum census to 7286 distinct orbits at 37. It is not an all-prime inequality proof.

At p19, there is an actual three-way collision: masks 2,18,29 all have N=261479 and respectively H=1164636013301,1167612276395,1165882939791. The mask convention selects negative step -i at bit i-1. Hence the claim that norm and H order in opposite ways is stronger than needed and fails as a reconstruction statement: the same norm can hide different H. At primes29 and31 another norm collision occurs, but H has not been computed there. At 37 all 7286 norm values are distinct without a general injectivity claim.

There is also a uniform arithmetic restriction for every skew set: N ≡ (5/p) mod p when p≠5, and 0 mod5 at p=5. Indeed all cyclotomic conjugates reduce to their value at zeta=1 in a prime above p; q there is 1+m² ≡ 5/4 mod p. The norm, a rational integer, is congruent to (5/4)^m modulo p. Euler's criterion gives (5/p). This does not distinguish norm collisions (they already lie in that same residue class). In particular the first-prime Fibonacci norm satisfies the same congruence, without postulating any relation to Hamilton counts.

```json
[
  {
    "p": 7,
    "orbits": 2,
    "distinct": 2,
    "interval": {
      "mask": 0,
      "N": "13",
      "H": null
    },
    "min": {
      "mask": 0,
      "N": "13",
      "H": null
    },
    "max": {
      "mask": 3,
      "N": "27",
      "H": null
    },
    "minMasks": [
      0
    ],
    "fib": "13",
    "collisions": 0,
    "Hcollisions": 0,
    "witness": null,
    "allResidues": [
      "6"
    ]
  },
  {
    "p": 11,
    "orbits": 4,
    "distinct": 4,
    "interval": {
      "mask": 0,
      "N": "89",
      "H": null
    },
    "min": {
      "mask": 0,
      "N": "89",
      "H": null
    },
    "max": {
      "mask": 2,
      "N": "1024",
      "H": null
    },
    "minMasks": [
      0
    ],
    "fib": "89",
    "collisions": 0,
    "Hcollisions": 0,
    "witness": null,
    "allResidues": [
      "1"
    ]
  },
  {
    "p": 13,
    "orbits": 6,
    "distinct": 6,
    "interval": {
      "mask": 0,
      "N": "233",
      "H": null
    },
    "min": {
      "mask": 0,
      "N": "233",
      "H": null
    },
    "max": {
      "mask": 5,
      "N": "4913",
      "H": null
    },
    "minMasks": [
      0
    ],
    "fib": "233",
    "collisions": 0,
    "Hcollisions": 0,
    "witness": null,
    "allResidues": [
      "12"
    ]
  },
  {
    "p": 17,
    "orbits": 16,
    "distinct": 16,
    "interval": {
      "mask": 0,
      "N": "1597",
      "H": null
    },
    "min": {
      "mask": 0,
      "N": "1597",
      "H": null
    },
    "max": {
      "mask": 4,
      "N": "238883",
      "H": null
    },
    "minMasks": [
      0
    ],
    "fib": "1597",
    "collisions": 0,
    "Hcollisions": 0,
    "witness": null,
    "allResidues": [
      "16"
    ]
  },
  {
    "p": 19,
    "orbits": 30,
    "distinct": 28,
    "interval": {
      "mask": 0,
      "N": "4181",
      "H": "1184212824763"
    },
    "min": {
      "mask": 0,
      "N": "4181",
      "H": "1184212824763"
    },
    "max": {
      "mask": 134,
      "N": "10077696",
      "H": "1172695746915"
    },
    "minMasks": [
      0
    ],
    "fib": "4181",
    "collisions": 1,
    "Hcollisions": 1,
    "witness": [
      {
        "mask": 2,
        "N": "261479",
        "H": "1164636013301"
      },
      {
        "mask": 18,
        "N": "261479",
        "H": "1167612276395"
      },
      {
        "mask": 29,
        "N": "261479",
        "H": "1165882939791"
      }
    ],
    "allResidues": [
      "1"
    ]
  },
  {
    "p": 23,
    "orbits": 94,
    "distinct": 94,
    "interval": {
      "mask": 0,
      "N": "28657",
      "H": "16011537490557279"
    },
    "min": {
      "mask": 0,
      "N": "28657",
      "H": "16011537490557279"
    },
    "max": {
      "mask": 431,
      "N": "1977326743",
      "H": "15760206976379349"
    },
    "minMasks": [
      0
    ],
    "fib": "28657",
    "collisions": 0,
    "Hcollisions": 0,
    "witness": null,
    "allResidues": [
      "22"
    ]
  },
  {
    "p": 29,
    "orbits": 586,
    "distinct": 585,
    "interval": {
      "mask": 0,
      "N": "514229",
      "H": null
    },
    "min": {
      "mask": 0,
      "N": "514229",
      "H": null
    },
    "max": {
      "mask": 2753,
      "N": "4902227890625",
      "H": null
    },
    "minMasks": [
      0
    ],
    "fib": "514229",
    "collisions": 1,
    "Hcollisions": 0,
    "witness": null,
    "allResidues": [
      "1"
    ]
  },
  {
    "p": 31,
    "orbits": 1096,
    "distinct": 1095,
    "interval": {
      "mask": 0,
      "N": "1346269",
      "H": null
    },
    "min": {
      "mask": 0,
      "N": "1346269",
      "H": null
    },
    "max": {
      "mask": 9179,
      "N": "205891132094649",
      "H": null
    },
    "minMasks": [
      0
    ],
    "fib": "1346269",
    "collisions": 1,
    "Hcollisions": 0,
    "witness": null,
    "allResidues": [
      "1"
    ]
  },
  {
    "p": 37,
    "orbits": 7286,
    "distinct": 7286,
    "interval": {
      "mask": 0,
      "N": "24157817",
      "H": null
    },
    "min": {
      "mask": 0,
      "N": "24157817",
      "H": null
    },
    "max": {
      "mask": 17434,
      "N": "238760925056499407",
      "H": null
    },
    "minMasks": [
      0
    ],
    "fib": "24157817",
    "collisions": 0,
    "Hcollisions": 0,
    "witness": null,
    "allResidues": [
      "36"
    ]
  }
]
```

Exact enumeration: mark every unit-multiplier orbit of each mask, then compute one integer multiplication determinant per orbit by fraction-free Bareiss reduction. For p19 and23 use the pinned exact H values [p19](https://github.com/eliottcassidy2000/math/blob/010c6da275e4f8abc552294f0792aa0efe9a1456/04-computation/experiments/tournament_pseudoprimes_20261021/circ_19.out), [p23](https://github.com/eliottcassidy2000/math/blob/010c6da275e4f8abc552294f0792aa0efe9a1456/04-computation/experiments/tournament_pseudoprimes_20261021/circ_23.out).
```javascript
function det(M){M=M.map(r=>r.map(BigInt));let n=M.length,p=1n,sign=1n;for(let k=0;k<n-1;k++){let z=k;while(z<n&&!M[z][k])z++;if(z===n)return 0n;if(z!==k){[M[z],M[k]]=[M[k],M[z]];sign=-sign;}let a=M[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)M[i][j]=(a*M[i][j]-M[i][k]*M[k][j])/p;for(let i=k+1;i<n;i++)M[i][k]=0n;p=a;}return sign*M[n-1][n-1]}
function norm(p,S){let m=(p-1)/2,D=Array(p).fill(0);for(let a of S)for(let b of S)D[(a-b+p)%p]++;let M=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?m+1:0));for(let j=1;j<=m;j++)for(let k=1;k<=m;k++){let c=D[k];for(let u of [(j+k)%p,(j-k+p)%p]){if(!u)for(let i=0;i<m;i++)M[i][j-1]-=2*c;else M[Math.min(u,p-u)-1][j-1]+=c;}}return det(M)}
function census(p,input){let m=(p-1)/2,B=1<<m,seen=new Uint8Array(B),h=new Map(),out=[];function maskOf(S){let mask=0;for(let s of S)if(s>m)mask|=1<<(p-s-1);return mask}function orbit(S){return Array.from({length:p-1},(_,a)=>maskOf(S.map(s=>s*(a+1)%p)))}if(input)for(let x of input.matchAll(/S=\{([^}]+)\}.*? H=(\d+)/g))h.set(Math.min(...orbit(x[1].split(",").map(Number))),x[2]);for(let i=0;i<B;i++)if(!seen[i]){let S=Array.from({length:m},(_,j)=>i>>j&1?p-j-1:j+1),o=orbit(S);for(let k of o)seen[k]=1;out.push({mask:i,N:String(norm(p,S)),H:h.get(Math.min(...o))??null})}let min=out.reduce((a,b)=>BigInt(a.N)<BigInt(b.N)?a:b),max=out.reduce((a,b)=>BigInt(a.N)>BigInt(b.N)?a:b),D=new Map();for(let x of out){if(!D.has(x.N))D.set(x.N,[]);D.get(x.N).push(x)}let collisions=[...D.values()].filter(x=>x.length>1),hc=collisions.filter(x=>new Set(x.map(v=>v.H)).size>1);let fib=0n,g=1n;for(let j=0;j<p;j++)[fib,g]=[g,fib+g];return {p,orbits:out.length,distinct:D.size,interval:out[0],min,max,minMasks:out.filter(x=>x.N===min.N).map(x=>x.mask),fib:String(fib),collisions:collisions.length,Hcollisions:hc.length,witness:hc[0]??null,allResidues:[...new Set(out.map(x=>String(BigInt(x.N)%BigInt(p))))]}}
```
Three archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [primitive Moore ramification](https://github.com/eliottcassidy2000/math/commit/3a750de90a60e414f49e87babad60ed29740b2e5), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). Peer [dilation aliquot reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/32b5470c37d70e96a07a568c4095a977d388682b) recovers named values from a full finite exponential bank, unlike a single norm. This also explains why the earlier [prime spectral rigidity](https://github.com/eliottcassidy2000/each-problem/commit/308e89a77040af31229f43b223474ef3e2150dfa) uses an algebraic coordinate, not the norm. No Hamilton-extremal or Fermat cutoff result.
