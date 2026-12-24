# S263 — exact cyclotomic rigidity of the seven-sector root charts

[Archived S263](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43323) introduced the De Moivre Laurent fold and crystallographic/Theta sidecars. De Moivre's construction is a true finite-order sheet rotation, whereas the preceding S262 approximated some PGF angles by seventh-root directions. This session tests the exact prerequisite for such a fold, and extends the bounded bank from 1716 to 4096 actual rows.

## The test

For E containing 0 and at least seven of {1,...,13}, define G_E as the missing-sector PGF. D=2522520 clears all denominators on the 406-cell common subdivision. Each P_E=D G_E has seven integer coefficients, nonzero leading and constant terms. There are exactly 4096 rows (complement symmetry on the 13 positive candidates). We prove on this entire bank:

**Every P_E has six distinct nonzero roots. No ratio of two distinct roots is a root of unity. In particular every nonreal root has argument an irrational multiple of pi.** This is not a statement about the decimal digits of pi or generic families of runners.

Proof method in two steps:

1. For degree d=6 polynomial with roots a_i≠0, the quotient-root polynomial R(X)=product_{i≠j}(X−a_i/a_j) is symmetric in the roots, rational, degree 30. If a ratio has exact order m then its cyclotomic minimal polynomial has degree phi(m)≤30. Also phi(m)^2/m=product_{p^e||m} p^{e−2}(p−1)^2≥1/2, since only p=2,e=1 has a factor <1. Therefore m≤1800, and by exact enumeration only 56 orders m≥2 qualify, the largest 90.
2. If P and P(zeta_m X) had a common root, their Sylvester resultant over Z[zeta_m] would vanish. Reduction at a rational prime p≡1 mod m, with chosen primitive m-th root z, must therefore have zero resultant. If leading terms remain nonzero, polynomial Euclidean algorithm over F_p can disprove this with degree-zero gcd. A zero constant or leading coefficient at a test prime is conservatively skipped. Every primitive root is a Galois conjugate of any other, so one successful modular certificate excludes the entire cyclotomic order, not just a chosen real ray. Repeated roots (m=1) are excluded separately by gcd with derivative.

Exact modulus computations are only performed after actual endpoint integration; no angle fitting or rounded roots. In particular at the old k=11 consecutive row the root near 102.9 degrees does NOT lie on the ray 4pi/7, since a nonreal root and its conjugate would have a primitive order-seven ratio. More generally no rational-angle nonreal root is present.

## Verified counts

Degree-six nonzero constant holds on every actual row. For each m we use the first splitting primes until every row has a nonzero certificate; the longest prime needed is 433. There are 284,684 (row, modulus, order) checks, counting skipped tests conservatively. Every row cleared all 56 orders. For m=7 the 1716 k8-only original bank cleared with p=29,43,71, leaving 92 after29 and 3 after43, then 0. For full 4096 rows the ledger is below. Squarefreeness clears all rows using 53,59,61 (154 remain, then4, then0). Distinct complex roots therefore have no rational phase ratios.

```json
{
  "n": 4096,
  "checks": 284684,
  "orders": [
    {
      "m": 2,
      "trace": [
        [
          3,
          2,
          4079
        ],
        [
          5,
          4,
          4005
        ],
        [
          7,
          6,
          4004
        ],
        [
          11,
          10,
          3730
        ],
        [
          13,
          12,
          1729
        ],
        [
          17,
          16,
          157
        ],
        [
          19,
          18,
          12
        ],
        [
          23,
          22,
          1
        ],
        [
          29,
          28,
          0
        ]
      ]
    },
    {
      "m": 3,
      "trace": [
        [
          7,
          4,
          4095
        ],
        [
          13,
          3,
          2245
        ],
        [
          19,
          7,
          223
        ],
        [
          31,
          25,
          7
        ],
        [
          37,
          26,
          0
        ]
      ]
    },
    {
      "m": 4,
      "trace": [
        [
          5,
          2,
          4031
        ],
        [
          13,
          8,
          2180
        ],
        [
          17,
          13,
          215
        ],
        [
          29,
          12,
          12
        ],
        [
          37,
          31,
          1
        ],
        [
          41,
          9,
          0
        ]
      ]
    },
    {
      "m": 5,
      "trace": [
        [
          11,
          4,
          3829
        ],
        [
          31,
          2,
          220
        ],
        [
          41,
          10,
          10
        ],
        [
          61,
          9,
          0
        ]
      ]
    },
    {
      "m": 6,
      "trace": [
        [
          7,
          3,
          4095
        ],
        [
          13,
          4,
          2222
        ],
        [
          19,
          8,
          234
        ],
        [
          31,
          26,
          7
        ],
        [
          37,
          27,
          1
        ],
        [
          43,
          37,
          0
        ]
      ]
    },
    {
      "m": 7,
      "trace": [
        [
          29,
          16,
          232
        ],
        [
          43,
          21,
          10
        ],
        [
          71,
          30,
          1
        ],
        [
          113,
          109,
          0
        ]
      ]
    },
    {
      "m": 8,
      "trace": [
        [
          17,
          9,
          419
        ],
        [
          41,
          38,
          16
        ],
        [
          73,
          10,
          0
        ]
      ]
    },
    {
      "m": 9,
      "trace": [
        [
          19,
          4,
          403
        ],
        [
          37,
          16,
          24
        ],
        [
          73,
          37,
          1
        ],
        [
          109,
          66,
          0
        ]
      ]
    },
    {
      "m": 10,
      "trace": [
        [
          11,
          2,
          3825
        ],
        [
          31,
          27,
          230
        ],
        [
          41,
          25,
          9
        ],
        [
          61,
          3,
          0
        ]
      ]
    },
    {
      "m": 11,
      "trace": [
        [
          23,
          4,
          320
        ],
        [
          67,
          64,
          10
        ],
        [
          89,
          78,
          1
        ],
        [
          199,
          61,
          0
        ]
      ]
    },
    {
      "m": 12,
      "trace": [
        [
          13,
          2,
          2245
        ],
        [
          37,
          8,
          145
        ],
        [
          61,
          32,
          5
        ],
        [
          73,
          3,
          0
        ]
      ]
    },
    {
      "m": 13,
      "trace": [
        [
          53,
          16,
          141
        ],
        [
          79,
          64,
          3
        ],
        [
          131,
          107,
          0
        ]
      ]
    },
    {
      "m": 14,
      "trace": [
        [
          29,
          4,
          227
        ],
        [
          43,
          8,
          14
        ],
        [
          71,
          51,
          0
        ]
      ]
    },
    {
      "m": 15,
      "trace": [
        [
          31,
          9,
          245
        ],
        [
          61,
          16,
          8
        ],
        [
          151,
          2,
          0
        ]
      ]
    },
    {
      "m": 16,
      "trace": [
        [
          17,
          3,
          411
        ],
        [
          97,
          8,
          6
        ],
        [
          113,
          40,
          0
        ]
      ]
    },
    {
      "m": 17,
      "trace": [
        [
          103,
          64,
          68
        ],
        [
          137,
          119,
          1
        ],
        [
          239,
          132,
          0
        ]
      ]
    },
    {
      "m": 18,
      "trace": [
        [
          19,
          2,
          399
        ],
        [
          37,
          4,
          18
        ],
        [
          73,
          41,
          1
        ],
        [
          109,
          4,
          0
        ]
      ]
    },
    {
      "m": 19,
      "trace": [
        [
          191,
          69,
          42
        ],
        [
          229,
          203,
          0
        ]
      ]
    },
    {
      "m": 20,
      "trace": [
        [
          41,
          36,
          187
        ],
        [
          61,
          8,
          6
        ],
        [
          101,
          32,
          0
        ]
      ]
    },
    {
      "m": 21,
      "trace": [
        [
          43,
          9,
          172
        ],
        [
          127,
          94,
          3
        ],
        [
          211,
          180,
          0
        ]
      ]
    },
    {
      "m": 22,
      "trace": [
        [
          23,
          5,
          322
        ],
        [
          67,
          8,
          11
        ],
        [
          89,
          81,
          0
        ]
      ]
    },
    {
      "m": 23,
      "trace": [
        [
          47,
          4,
          161
        ],
        [
          139,
          64,
          3
        ],
        [
          277,
          218,
          0
        ]
      ]
    },
    {
      "m": 24,
      "trace": [
        [
          73,
          52,
          96
        ],
        [
          97,
          43,
          2
        ],
        [
          193,
          186,
          0
        ]
      ]
    },
    {
      "m": 25,
      "trace": [
        [
          101,
          16,
          78
        ],
        [
          151,
          125,
          0
        ]
      ]
    },
    {
      "m": 26,
      "trace": [
        [
          53,
          4,
          154
        ],
        [
          79,
          27,
          5
        ],
        [
          131,
          32,
          0
        ]
      ]
    },
    {
      "m": 27,
      "trace": [
        [
          109,
          81,
          75
        ],
        [
          163,
          64,
          0
        ]
      ]
    },
    {
      "m": 28,
      "trace": [
        [
          29,
          2,
          235
        ],
        [
          113,
          81,
          6
        ],
        [
          197,
          128,
          0
        ]
      ]
    },
    {
      "m": 29,
      "trace": [
        [
          59,
          4,
          108
        ],
        [
          233,
          23,
          0
        ]
      ]
    },
    {
      "m": 30,
      "trace": [
        [
          31,
          3,
          249
        ],
        [
          61,
          4,
          8
        ],
        [
          151,
          75,
          0
        ]
      ]
    },
    {
      "m": 31,
      "trace": [
        [
          311,
          91,
          26
        ],
        [
          373,
          366,
          0
        ]
      ]
    },
    {
      "m": 32,
      "trace": [
        [
          97,
          28,
          78
        ],
        [
          193,
          185,
          1
        ],
        [
          257,
          136,
          0
        ]
      ]
    },
    {
      "m": 33,
      "trace": [
        [
          67,
          4,
          116
        ],
        [
          199,
          64,
          1
        ],
        [
          331,
          131,
          0
        ]
      ]
    },
    {
      "m": 34,
      "trace": [
        [
          103,
          27,
          78
        ],
        [
          137,
          81,
          0
        ]
      ]
    },
    {
      "m": 35,
      "trace": [
        [
          71,
          4,
          97
        ],
        [
          211,
          64,
          0
        ]
      ]
    },
    {
      "m": 36,
      "trace": [
        [
          37,
          2,
          211
        ],
        [
          73,
          25,
          2
        ],
        [
          109,
          107,
          0
        ]
      ]
    },
    {
      "m": 38,
      "trace": [
        [
          191,
          38,
          44
        ],
        [
          229,
          64,
          0
        ]
      ]
    },
    {
      "m": 39,
      "trace": [
        [
          79,
          4,
          96
        ],
        [
          157,
          81,
          0
        ]
      ]
    },
    {
      "m": 40,
      "trace": [
        [
          41,
          6,
          172
        ],
        [
          241,
          41,
          0
        ]
      ]
    },
    {
      "m": 42,
      "trace": [
        [
          43,
          3,
          169
        ],
        [
          127,
          27,
          2
        ],
        [
          211,
          32,
          0
        ]
      ]
    },
    {
      "m": 44,
      "trace": [
        [
          89,
          9,
          89
        ],
        [
          353,
          207,
          1
        ],
        [
          397,
          115,
          0
        ]
      ]
    },
    {
      "m": 45,
      "trace": [
        [
          181,
          16,
          37
        ],
        [
          271,
          64,
          0
        ]
      ]
    },
    {
      "m": 46,
      "trace": [
        [
          47,
          5,
          175
        ],
        [
          139,
          8,
          7
        ],
        [
          277,
          64,
          0
        ]
      ]
    },
    {
      "m": 48,
      "trace": [
        [
          97,
          25,
          75
        ],
        [
          193,
          46,
          2
        ],
        [
          241,
          178,
          0
        ]
      ]
    },
    {
      "m": 50,
      "trace": [
        [
          101,
          4,
          78
        ],
        [
          151,
          27,
          0
        ]
      ]
    },
    {
      "m": 52,
      "trace": [
        [
          53,
          2,
          150
        ],
        [
          157,
          8,
          1
        ],
        [
          313,
          274,
          0
        ]
      ]
    },
    {
      "m": 54,
      "trace": [
        [
          109,
          36,
          72
        ],
        [
          163,
          8,
          0
        ]
      ]
    },
    {
      "m": 56,
      "trace": [
        [
          113,
          9,
          80
        ],
        [
          281,
          243,
          3
        ],
        [
          337,
          123,
          0
        ]
      ]
    },
    {
      "m": 58,
      "trace": [
        [
          59,
          2,
          123
        ],
        [
          233,
          81,
          0
        ]
      ]
    },
    {
      "m": 60,
      "trace": [
        [
          61,
          2,
          121
        ],
        [
          181,
          8,
          0
        ]
      ]
    },
    {
      "m": 62,
      "trace": [
        [
          311,
          264,
          23
        ],
        [
          373,
          64,
          0
        ]
      ]
    },
    {
      "m": 66,
      "trace": [
        [
          67,
          2,
          113
        ],
        [
          199,
          27,
          0
        ]
      ]
    },
    {
      "m": 70,
      "trace": [
        [
          71,
          7,
          101
        ],
        [
          211,
          8,
          1
        ],
        [
          281,
          81,
          0
        ]
      ]
    },
    {
      "m": 72,
      "trace": [
        [
          73,
          5,
          99
        ],
        [
          433,
          37,
          0
        ]
      ]
    },
    {
      "m": 78,
      "trace": [
        [
          79,
          3,
          101
        ],
        [
          157,
          25,
          0
        ]
      ]
    },
    {
      "m": 84,
      "trace": [
        [
          337,
          227,
          25
        ],
        [
          421,
          32,
          0
        ]
      ]
    },
    {
      "m": 90,
      "trace": [
        [
          181,
          4,
          33
        ],
        [
          271,
          216,
          0
        ]
      ]
    }
  ],
  "squarefree": [
    [
      53,
      154
    ],
    [
      59,
      4
    ],
    [
      61,
      0
    ]
  ]
}
```

## Structural consequence

The pure pth-power fold and finite cyclic sheet decomposition cannot be imposed on these *actual* PGF roots in their native z coordinate. The test does NOT exclude a nonlinear or affine transformation producing a different polynomial with a folding symmetry, e.g. the S263 De Moivre Laurent identity (u−a/u)^5+5a(u−a/u)^3+5a²(u−a/u)=u^5−a^5/u^5. It excludes treating the numerical near-angle itself as an exact root-of-unity action on the observed chart. This gives an explicit no-false-sheet guard to precede the archived Lean frontier. It is a static finite-bank obstruction, not a uniform theorem for all positive integer speeds.

Three archive lenses:
* [S31 cyclotomic off-resonance test](https://github.com/eliottcassidy2000/each-problem/commit/f08453a47508d0f7729eacf06b76365833df78ee): actual active divisor compatibility, now exact via polynomial resultant rather than frequency support.
* [S246 finite q-log degree/Smith](https://github.com/eliottcassidy2000/each-problem/blob/33e958eb692b02d09cf6179fe936191ac0b94716/modular-forms/erdos-named-02435-s246-divisor-eta-deep-cusp-smith.md): modular denominator collapse does not say rational rank; here a nonzero modular resultant CERTIFIES the characteristic-zero nonvanishing (the reverse direction is not used).
* [S262b periodic endpoint law](https://github.com/eliottcassidy2000/each-problem/commit/79a44caf065f6d1870fb23072568c58b8a7d7e7c): a physical ear correction is indexed by exact residue; the present modular shadow is an algebraic certificate and does not assert correspondence to one such physical speed.
* Peer [prime-power seam](https://github.com/eliottcassidy2000/each-problem/commit/6a9299b5f9abc649dd2ea88acbd2403b711243d5): cannot infer integral gluing from separate Fourier ranks. This test uses the safe direction (one nonzero specialization disproves an integral identity); unlike the peer's inclusion theorem it asks only whether a resultant vanishes.

## Reproducible integer-only replay

```js
function primes(N){let a=Array(N+1).fill(true),r=[];a[0]=a[1]=false;for(let i=2;i<=N;i++)if(a[i]){r.push(i);for(let j=i*i;j<=N;j+=i)a[j]=false}return r}
function phi(m){let n=m,x=m;for(let p=2;p*p<=n;p++)if(n%p===0){x=x/p*(p-1);while(n%p===0)n/=p}if(n>1)x=x/n*(n-1);return x}
function pow(a,k,p){let z=1;while(k){if(k&1)z=z*a%p;a=a*a%p;k>>=1}return z}
function unity(p,m){let ps=[];for(let k=2;k<=m;k++)if(m%k===0&&phi(k)===k-1)ps.push(k);for(let g=2;g<p;g++){let z=pow(g,(p-1)/m,p);if(z!==1&&ps.every(k=>pow(z,m/k,p)!==1))return z}throw Error("none")}
function gcddeg(a,b,p){let trim=x=>{while(x.length&&x.at(-1)===0)x.pop();return x};a=trim(a.slice());b=trim(b.slice());while(b.length){let y=a.slice(),iv=pow(b.at(-1),p-2,p);for(let j=y.length-b.length;j>=0;j--){let z=y[j+b.length-1]*iv%p;for(let i=0;i<b.length;i++)y[i+j]=(y[i+j]-z*b[i]+p*p)%p}a=b;b=trim(y)}return a.length-1}
const D=2522520;let cuts=[0,D];for(let e=1;e<=13;e++)for(let i=0;i<=7*e;i++)cuts.push(i*D/(7*e));cuts=[...new Set(cuts)].sort((a,b)=>a-b);let cells=cuts.slice(1).map((hi,i)=>({w:hi-cuts[i],bits:Array.from({length:14},(_,e)=>1<<(Math.floor(7*e*(hi+cuts[i])/(2*D))%7))}));
let rows=[];for(let mask=0;mask<8192;mask++){let x=[0];for(let j=0;j<13;j++)if(mask>>j&1)x.push(j+1);if(x.length<8)continue;let q=Array(7).fill(0);for(let cell of cells){let s=0;for(let e of x)s|=cell.bits[e];q[7-s.toString(2).replace(/0/g,"").length]+=cell.w}if(!q[0]||!q[6])throw Error("degree");rows.push({x,q})}
let ps=primes(10000),res=[],checks=0;for(let m=2;m<=1800;m++)if(phi(m)<=30){let rem=rows,trace=[];for(let p of ps.filter(p=>(p-1)%m===0).slice(0,16)){let z=unity(p,m);checks+=rem.length;rem=rem.filter(r=>{let a=r.q.map(x=>x%p);if(!a[0]||!a[6])return true;let w=1,b=a.map(x=>{let y=x*w%p;w=w*z%p;return y});return gcddeg(a,b,p)>0});trace.push([p,z,rem.length]);if(!rem.length)break}if(rem.length)throw Error("unclosed order "+m);res.push({m,trace})}
let sq=rows;let sTrace=[];for(let p of [53,59,61]){sq=sq.filter(r=>{let a=r.q.map(x=>x%p);if(!a[0]||!a[6])return true;return gcddeg(a,a.slice(1).map((v,i)=>v*(i+1)%p),p)>0});sTrace.push([p,sq.length])}if(sq.length)throw Error("squarefree");
console.log({n:rows.length,checks,res,sTrace});
```

Future route: a genuine root-angle separation bound, via integer resultant size/root bounds when near a rational ray, not a conjecture that the proximity is equality.
