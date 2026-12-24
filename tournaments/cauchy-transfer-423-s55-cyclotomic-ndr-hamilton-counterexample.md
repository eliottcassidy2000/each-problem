# S55 transfer: Satake cyclotomic NDR is not a Hamilton maximizer at 13
Source: https://github.com/eliottcassidy2000/math/commit/29b5fcf2989ffadd8a231c7c2f0a14dbd9e7dac6 (S55's T215 proposal). Primary paper: https://arxiv.org/html/2502.12090v2, Theorem 1 and Example 10. Satake proves that the indicated quartic cyclotomic construction for q≡5 mod8 is nearly doubly regular iff q=s²+4. This is a spectral/cycle result, not a Hamilton-path optimality theorem.

**Counterexample to the archived proposed extension:** at 13, CT13 has H=3,703,011, but the interval circulant with steps 1..6 has H=3,711,175: a gap of 8,164. The latter maximizes H among all 64 named cyclic connection sets on Z13 (not asserted among all tournaments). All 12 maximizing sets are multiplicative scalings of the interval set. CT5 has H=15 and all four cyclic sets tie. It is therefore already false that these cyclotomic NDRTs always maximize H.

We use orientation y−x∈D, converse to the paper's convention; reversing every Hamilton path preserves H. Example 10 gives CT13 D={1,2,3,5,6,9}, CT5 D={1,2} (primitive element 2). Exact subset DP on the Boolean lattice: f(M,v) counts Hamilton paths of support M ending at v. Initialize singleton entries 1, extend along arcs to unused w, add f(M,v) to f(M∪{w},w). All quantities fit exact binary64 integers since ≤13!<2^53. No spectral or random approximation.

Full census (H : number of named connection sets):
[
  {
    "n": 5,
    "CT": 15,
    "h": 15,
    "top": [
      {
        "S": [
          1,
          2
        ],
        "H": 15
      },
      {
        "S": [
          4,
          2
        ],
        "H": 15
      },
      {
        "S": [
          1,
          3
        ],
        "H": 15
      },
      {
        "S": [
          4,
          3
        ],
        "H": 15
      }
    ],
    "hist": {
      "15": 4
    }
  },
  {
    "n": 13,
    "CT": 3703011,
    "h": 3711175,
    "top": [
      {
        "S": [
          1,
          2,
          3,
          4,
          5,
          6
        ],
        "H": 3711175
      },
      {
        "S": [
          12,
          11,
          10,
          4,
          5,
          6
        ],
        "H": 3711175
      },
      {
        "S": [
          12,
          2,
          3,
          9,
          5,
          6
        ],
        "H": 3711175
      },
      {
        "S": [
          1,
          2,
          10,
          9,
          5,
          6
        ],
        "H": 3711175
      },
      {
        "S": [
          12,
          2,
          10,
          4,
          8,
          6
        ],
        "H": 3711175
      },
      {
        "S": [
          1,
          11,
          3,
          9,
          8,
          6
        ],
        "H": 3711175
      },
      {
        "S": [
          12,
          2,
          10,
          4,
          5,
          7
        ],
        "H": 3711175
      },
      {
        "S": [
          1,
          11,
          3,
          9,
          5,
          7
        ],
        "H": 3711175
      },
      {
        "S": [
          12,
          11,
          3,
          4,
          8,
          7
        ],
        "H": 3711175
      },
      {
        "S": [
          1,
          11,
          10,
          4,
          8,
          7
        ],
        "H": 3711175
      },
      {
        "S": [
          1,
          2,
          3,
          9,
          8,
          7
        ],
        "H": 3711175
      },
      {
        "S": [
          12,
          11,
          10,
          9,
          8,
          7
        ],
        "H": 3711175
      }
    ],
    "hist": {
      "3669497": 12,
      "3683797": 12,
      "3703011": 4,
      "3704857": 12,
      "3707483": 12,
      "3711175": 12
    }
  }
]

```javascript
function H(n,S){let mask=Array.from({length:n},(_,v)=>S.reduce((z,s)=>z|(1<<((v+s)%n)),0)),f=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)f[(1<<i)*n+i]=1;for(let m=1;m<(1<<n);m++)for(let i=0;i<n;i++)if(f[m*n+i]){let b=mask[i]&~m;while(b){let bit=b&-b,j=31-Math.clz32(bit);f[(m|bit)*n+j]+=f[m*n+i];b-=bit}}return Array.from(f.slice(-n)).reduce((a,b)=>a+b,0)}
for(let n of [5,13]){let a=[];for(let m=0;m<2**((n-1)/2);m++){let S=Array.from({length:(n-1)/2},(_,i)=>m>>i&1?n-i-1:i+1);a.push({S,H:H(n,S)})}console.log(n,a)}
```

Other S55 corrections: the claim that all nontrivial Paley11 homology sits at character zero omits the ten nontrivial H6 constituents. See the independently certified rational and modular calculations https://github.com/eliottcassidy2000/each-problem/commit/d11085480cdd829ca3e7937416459c48d9a5f87a and https://github.com/eliottcassidy2000/each-problem/commit/495a608ed8cfa26bd893d8cee7bf5ff577767e0e. Ren's path-independent sets are different from the path chains and odd-cycle conflict graph; in a tournament any two distinct vertices are joined by an arc, so an independence complex prohibiting directed paths between chosen vertices contains only singleton faces, and cannot capture higher Ω homology.

Structural crosswalk: S55's NDR spectrum tracks two levels of common-neighbor correlation; S54's exact DRT forbidden pivot (λ−u=1) uses named rows, not spectrum; S53's rank audit distinguishes locally matching readings from global results. The named odd-cycle overlap hierarchy from https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117 explains why Hamilton support constraints require more than a trace spectrum. The broader Paley extremality and Chan–Pak conjectures remain open.
