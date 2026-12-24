# S69 transfer 452: exact rooted Omega_3 from a forbidden-face bipartite graph

Source [S69](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). The proposal that spectrum determines the per-eigenspace profile at prime order already follows at orbit level from [prime spectral rigidity](https://github.com/eliottcassidy2000/each-problem/commit/308e89a77040af31229f43b223474ef3e2150dfa); a single nontrivial algebraic magnitude identifies the multiplier orbit. It does not directly explain a particular chain dimension or the labels of Fourier modes. Here is a literal third-chain formula, over every field and integrally.

## Exact formula
Let G be an odd finite abelian group of order n=2m+1, S skew, and fix the start at 0. In the distinct-vertex path convention every allowed three-edge path is encoded by (s,t,u) in S^3, with sum z=s+t+u nonzero. The first and third faces are allowed. The two interior deletions have opposite signs; first forbidden face is present iff s+t=z-u belongs to -S, second iff t+u=z-s belongs to -S. They cannot be the same row: one has forbidden first step and allowed last step, the other the reverse.

For a fixed endpoint z put F_z={s in S : s-z in S}. Build a graph with two copies of F_z and a ground vertex. For every pair s,u in S with t=z-s-u in S, draw an edge between left u (if u in F_z, otherwise ground) and right s (if s in F_z, otherwise ground). A double-ground edge is a loop with zero incidence; parallel edges are retained. This is the exact rooted forbidden-face matrix, with one row for each ungrounded vertex and one column for each candidate path. Every row is realized: in a regular tournament every directed edge belongs to a directed triangle, since its endpoints have equal outdegree; equivalently every -s is a sum of two elements of S. The forbidden constraints are the reduced oriented incidence matrix (delete ground row). Hence over Z it has unit nonzero Smith factors, and over every field the kernel dimension is
 Omega_3(0,z) = # ordered (s,t,u) with sum z - 2|F_z| + kappa_z,
 where kappa_z counts components not containing ground. The incidence rank proof is the usual spanning-forest elimination, with one omitted row in each component. This proves field-independent root-constraint dimensions and an integral basis from graph cycles. Translation lifts the entire chain module as a free copy of the group algebra per rooted basis element (no character basis needed).

Summing z!=0 for distinct paths gives
 Omega_3 per root = m(m-1)(2m-3)/2 + sum_{z!=0} kappa_z.
Indeed sum |F_z| over nonzero z is m(m-1), and the excluded ordered triples at z=0 count the directed triangles through a vertex of the regular tournament, m(m+1)/2. For the ordinary repeat-permitting convention include z=0 instead, obtaining m³-2m²+sum_z kappa_z. This explicitly separates chain dimensions rather than interchanging the two conventions.

### Exact interval profile
For G=Z_(2m+1), S=[1,m], and z=1,...,m-1, F_z=[z+1,m]. The two-copy graph is connected and ungrounded because s,u in that range are joined iff s+u>=m+1+z; the maximum m in each shore joins every site in the opposite shore. No u<=z can give the required third allowed step when the other endpoint is in F_z, so ground does not touch it. Thus kappa_z=1. For z negative, z=-d with 1<=d<=m-1, F_z=[1,m-d]. Every left or right row meets ground by selecting the other mark m, since the remaining step m+1-d-s belongs to S. Thus kappa_z=0. At z= +/-m, F is empty. At z=0 in the ordinary convention the entire bipartite graph on S is connected ungrounded by the same threshold. Consequently:
- distinct rooted Omega_3 = m(m-1)(2m-3)/2 +(m-1);
- ordinary rooted Omega_3 = m(m-1)^2.
This explicitly recovers the interval excess from literal endpoint components. No higher homology yet.

## Finite census
In every noninterval prime multiplier orbit through 23, all nonzero-endpoint components ground, i.e. kappa_z=0 for all z!=0; the distinct rooted Omega_3 dimension equals the common base. This is an exact finite result only, not an all-prime proof. At n=9 the two noninterval orbit types with H1=Z have sum kappa=2, compared to 3 for interval and 0 for the remaining orbit. Thus the criterion finds more structure than the yes/no difference coverage alone. The p11 Paley rooted dimension 70 matches the historical count. 
```json
[
  {
    "n": 3,
    "count": 1,
    "hist": {
      "0:0": 1
    },
    "ex": {
      "0:0": {
        "S": [
          1
        ],
        "d": 0,
        "ordinary": 0,
        "k": 0
      }
    }
  },
  {
    "n": 5,
    "count": 1,
    "hist": {
      "2:1": 1
    },
    "ex": {
      "2:1": {
        "S": [
          1,
          2
        ],
        "d": 2,
        "ordinary": 2,
        "k": 1
      }
    }
  },
  {
    "n": 7,
    "count": 2,
    "hist": {
      "11:2": 1,
      "9:0": 1
    },
    "ex": {
      "11:2": {
        "S": [
          1,
          2,
          3
        ],
        "d": 11,
        "ordinary": 12,
        "k": 2
      },
      "9:0": {
        "S": [
          6,
          5,
          3
        ],
        "d": 9,
        "ordinary": 10,
        "k": 0
      }
    }
  },
  {
    "n": 9,
    "count": 4,
    "hist": {
      "33:3": 1,
      "30:0": 1,
      "32:2": 2
    },
    "ex": {
      "33:3": {
        "S": [
          1,
          2,
          3,
          4
        ],
        "d": 33,
        "ordinary": 36,
        "k": 3
      },
      "30:0": {
        "S": [
          8,
          2,
          3,
          4
        ],
        "d": 30,
        "ordinary": 33,
        "k": 0
      },
      "32:2": {
        "S": [
          1,
          7,
          3,
          4
        ],
        "d": 32,
        "ordinary": 36,
        "k": 2
      }
    }
  },
  {
    "n": 11,
    "count": 4,
    "hist": {
      "74:4": 1,
      "70:0": 3
    },
    "ex": {
      "74:4": {
        "S": [
          1,
          2,
          3,
          4,
          5
        ],
        "d": 74,
        "ordinary": 80,
        "k": 4
      },
      "70:0": {
        "S": [
          10,
          2,
          3,
          4,
          5
        ],
        "d": 70,
        "ordinary": 76,
        "k": 0
      }
    }
  },
  {
    "n": 13,
    "count": 6,
    "hist": {
      "140:5": 1,
      "135:0": 5
    },
    "ex": {
      "140:5": {
        "S": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "d": 140,
        "ordinary": 150,
        "k": 5
      },
      "135:0": {
        "S": [
          12,
          2,
          3,
          4,
          5,
          6
        ],
        "d": 135,
        "ordinary": 145,
        "k": 0
      }
    }
  },
  {
    "n": 17,
    "count": 16,
    "hist": {
      "371:7": 1,
      "364:0": 15
    },
    "ex": {
      "371:7": {
        "S": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "d": 371,
        "ordinary": 392,
        "k": 7
      },
      "364:0": {
        "S": [
          16,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "d": 364,
        "ordinary": 385,
        "k": 0
      }
    }
  },
  {
    "n": 19,
    "count": 30,
    "hist": {
      "548:8": 1,
      "540:0": 29
    },
    "ex": {
      "548:8": {
        "S": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "d": 548,
        "ordinary": 576,
        "k": 8
      },
      "540:0": {
        "S": [
          18,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "d": 540,
        "ordinary": 568,
        "k": 0
      }
    }
  },
  {
    "n": 23,
    "count": 94,
    "hist": {
      "1055:10": 1,
      "1045:0": 93
    },
    "ex": {
      "1055:10": {
        "S": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11
        ],
        "d": 1055,
        "ordinary": 1100,
        "k": 10
      },
      "1045:0": {
        "S": [
          22,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11
        ],
        "d": 1045,
        "ordinary": 1090,
        "k": 0
      }
    }
  }
]
```
Reproduction:
```javascript
function omega3(n,S,distinct=true){let m=S.length,set=new Set(S),out=[];for(let z=0;z<n;z++){if(distinct&&z===0)continue;let F=S.filter(s=>set.has((s-z+n)%n)),iF=new Map(F.map((s,i)=>[s,i])),N=2*F.length+1,par=Array.from({length:N},(_,i)=>i);function root(i){while(par[i]!==i){par[i]=par[par[i]];i=par[i]}return i}function join(i,j){i=root(i);j=root(j);if(i!==j)par[i]=j}let count=0;for(let s of S)for(let u of S){let t=(z-s-u+2*n)%n;if(!set.has(t))continue;count++;let a=iF.has(u)?1+iF.get(u):0,b=iF.has(s)?1+F.length+iF.get(s):0;join(a,b)}let k=new Set(Array.from({length:N},(_,i)=>root(i))).size-1;out.push({z,C:count,F:F.length,k,omega:count-2*F.length+k})}return{omega:out.reduce((a,x)=>a+x.omega,0),components:out.reduce((a,x)=>a+x.k,0),out}}
function census(n){let m=(n-1)/2,seen=new Set,hist={},ex={};for(let mask=0;mask<1<<m;mask++){let S=Array.from({length:m},(_,i)=>mask>>i&1?n-i-1:i+1),key=Infinity;for(let a=1;a<n;a++){let gcd=(a,b)=>b?gcd(b,a%b):a;if(gcd(a,n)!==1)continue;key=Math.min(key,S.reduce((z,s)=>z|1<<(s*a%n),0))}if(seen.has(key))continue;seen.add(key);let d=omega3(n,S,true),o=omega3(n,S,false),k=d.omega+':'+d.components;hist[k]=(hist[k]??0)+1;if(!ex[k])ex[k]={S,d:d.omega,ordinary:o.omega,k:d.components}}return{n,count:seen.size,hist,ex}}
```

Three roots: [forbidden two-path fibers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [ghost-cycle obstruction](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9). Peer [first-vertex constraint block proof](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) separates translation-root blocks; the new endpoint graph prices the first nontrivial internal constraint layer exactly. No deterministic H extremal or all-order anomaly claim.
