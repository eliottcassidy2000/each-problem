# S262 — certified Lee–Yang radius/coverage Pareto split

[Archived S262](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43467), [source scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lee_yang_savitch_ear_lattice_extremality_codex_s262.py) reported positive correlation .899 between nearest PGF root radius and q0 on the anchored 1716-row bank. Correlation is not extremality. Here is an exact rational certificate of the **two-point Pareto frontier** on that entire same bank.

## Setup

For E={0}∪7 chosen from {1,...,13}, t uniform in [0,1], let N(t)=number of unoccupied sectors among 1,...,6, where sector of e is floor(7{et}). Set G_E(z)=sum q_j z^j with q_j=P(N=j), and rho(E)=min modulus of its roots. Optimize both q0 and rho upwards. These are sector-model statistics, not the full 13-speed LRC margin. All coefficients are exactly integral numerators on D=7 lcm(1,...,13)=2522520. The complete circle partition has 406 open cells. At cell midpoint, compute the sector mask with integer division. The normalization is independent of set E.

## Exact disk test (no numerical root finder)

For rational R=a/b>0, take Q(z)=b^6 z^6 G_E(a/(bz)) (drop common coefficient denominator); its roots are reciprocal scaled roots of the original. Then rho>R iff every Q-root has modulus <1. For any real polynomial P(z)=sum_{j=0}^d p_j z^j, inside-unit-disk iff |p_0|<|p_d| and the degree d−1 polynomial

```
[p_d P(z)−p_0 z^d P(1/z)]/z
```

also has every root in the open disk. Proof: necessity of the inequality by root product. On the unit circle |z^dP(1/z)|=|P(z)|, so Rouché compares the numerator to p_dP whenever P has no boundary roots. A boundary root of P would also be a boundary root of the reduced polynomial. Thus the converse is valid, and the numerator's extra zero at 0 gives the exact recursive criterion. For degree zero the test succeeds (nonzero constant). All coefficients integer and each recursive step divides only by their common integer gcd, never by a potentially zero pivot. Our archive rows all have q6>0 and q0>0; if q0=0 the original radius is zero and the open-disk test would immediately fail. Strict comparison handles possible equality correctly.

## Complete certified frontier

Only three out of 1716 rows have rho>1.488 (exact Schur test); their 1e−5 brackets are:

```json
[
  {
    "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "q": [
      825396,
      616044,
      429000,
      267696,
      204204,
      128700,
      51480
    ],
    "bracket": [
      148858,
      148859
    ]
  },
  {
    "x": [
      0,
      1,
      3,
      5,
      7,
      9,
      11,
      13
    ],
    "q": [
      600248,
      657888,
      568904,
      404392,
      180208,
      83160,
      27720
    ],
    "bracket": [
      152048,
      152049
    ]
  },
  {
    "x": [
      0,
      2,
      4,
      6,
      7,
      8,
      10,
      12
    ],
    "q": [
      645216,
      768768,
      522522,
      282711,
      183183,
      90090,
      30030
    ],
    "bracket": [
      155620,
      155621
    ]
  }
]
```

Consecutive E_A={0,1,...,7} has q0=481/1470 and 1.48858<rho≤1.48859; it uniquely maximizes q0 (second largest q0 numerator690261), but it is **not** the nearest-root-radius maximizer. E_B={0,2,4,6,7,8,10,12} has q0=188/735=0.255782... and 1.55620<rho≤1.55621, uniquely maximizes rho. The remaining row {0,1,3,5,7,9,11,13} has q0=6821/28665 and rho∈(1.52048,1.52049]; it is dominated by E_B on BOTH axes. Every other row has rho≤1.488<rho(E_A) and q0≤q0(E_A). Therefore {E_A,E_B} is exactly the Pareto frontier. This closes the bounded-bank extremality question, with no conjectural root plotting.

Also q0(E_A)−q0(E_B)=1/14 exactly. For weighted objective q0+λ rho, λ≥0, there is exactly one switch at λ*=1/(14(rho_B−rho_A)), lying strictly between 1.05616 and 1.05649. Thus every strictly increasing scalarization has only two candidates, but the optimizer changes with relative valuation. The distance-maximizer cannot be substituted for the coverage-maximizer.

Other exact radius-level counts and extremal q0 rows:

```json
[
  {
    "a": 1,
    "b": 1,
    "count": 25,
    "min": {
      "x": [
        0,
        3,
        4,
        5,
        8,
        9,
        12,
        13
      ],
      "q": [
        315700,
        739816,
        787248,
        423269,
        159467,
        69300,
        27720
      ]
    },
    "max": {
      "x": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      "q": [
        825396,
        616044,
        429000,
        267696,
        204204,
        128700,
        51480
      ]
    }
  },
  {
    "a": 6,
    "b": 5,
    "count": 10,
    "min": {
      "x": [
        0,
        1,
        2,
        3,
        4,
        5,
        12,
        13
      ],
      "q": [
        375606,
        796026,
        709632,
        373758,
        158466,
        81312,
        27720
      ]
    },
    "max": {
      "x": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      "q": [
        825396,
        616044,
        429000,
        267696,
        204204,
        128700,
        51480
      ]
    }
  },
  {
    "a": 7,
    "b": 5,
    "count": 5,
    "min": {
      "x": [
        0,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      "q": [
        551694,
        770770,
        557986,
        334334,
        167596,
        100100,
        40040
      ]
    },
    "max": {
      "x": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      "q": [
        825396,
        616044,
        429000,
        267696,
        204204,
        128700,
        51480
      ]
    }
  },
  {
    "a": 29,
    "b": 20,
    "count": 4,
    "min": {
      "x": [
        0,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      "q": [
        551694,
        770770,
        557986,
        334334,
        167596,
        100100,
        40040
      ]
    },
    "max": {
      "x": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      "q": [
        825396,
        616044,
        429000,
        267696,
        204204,
        128700,
        51480
      ]
    }
  },
  {
    "a": 37,
    "b": 25,
    "count": 3,
    "min": {
      "x": [
        0,
        1,
        3,
        5,
        7,
        9,
        11,
        13
      ],
      "q": [
        600248,
        657888,
        568904,
        404392,
        180208,
        83160,
        27720
      ]
    },
    "max": {
      "x": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      "q": [
        825396,
        616044,
        429000,
        267696,
        204204,
        128700,
        51480
      ]
    }
  },
  {
    "a": 1488,
    "b": 1000,
    "count": 3,
    "min": {
      "x": [
        0,
        1,
        3,
        5,
        7,
        9,
        11,
        13
      ],
      "q": [
        600248,
        657888,
        568904,
        404392,
        180208,
        83160,
        27720
      ]
    },
    "max": {
      "x": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      "q": [
        825396,
        616044,
        429000,
        267696,
        204204,
        128700,
        51480
      ]
    }
  },
  {
    "a": 1489,
    "b": 1000,
    "count": 2,
    "min": {
      "x": [
        0,
        1,
        3,
        5,
        7,
        9,
        11,
        13
      ],
      "q": [
        600248,
        657888,
        568904,
        404392,
        180208,
        83160,
        27720
      ]
    },
    "max": {
      "x": [
        0,
        2,
        4,
        6,
        7,
        8,
        10,
        12
      ],
      "q": [
        645216,
        768768,
        522522,
        282711,
        183183,
        90090,
        30030
      ]
    }
  },
  {
    "a": 3,
    "b": 2,
    "count": 2,
    "min": {
      "x": [
        0,
        1,
        3,
        5,
        7,
        9,
        11,
        13
      ],
      "q": [
        600248,
        657888,
        568904,
        404392,
        180208,
        83160,
        27720
      ]
    },
    "max": {
      "x": [
        0,
        2,
        4,
        6,
        7,
        8,
        10,
        12
      ],
      "q": [
        645216,
        768768,
        522522,
        282711,
        183183,
        90090,
        30030
      ]
    }
  },
  {
    "a": 152049,
    "b": 100000,
    "count": 1,
    "min": {
      "x": [
        0,
        2,
        4,
        6,
        7,
        8,
        10,
        12
      ],
      "q": [
        645216,
        768768,
        522522,
        282711,
        183183,
        90090,
        30030
      ]
    },
    "max": {
      "x": [
        0,
        2,
        4,
        6,
        7,
        8,
        10,
        12
      ],
      "q": [
        645216,
        768768,
        522522,
        282711,
        183183,
        90090,
        30030
      ]
    }
  },
  {
    "a": 155620,
    "b": 100000,
    "count": 1,
    "min": {
      "x": [
        0,
        2,
        4,
        6,
        7,
        8,
        10,
        12
      ],
      "q": [
        645216,
        768768,
        522522,
        282711,
        183183,
        90090,
        30030
      ]
    },
    "max": {
      "x": [
        0,
        2,
        4,
        6,
        7,
        8,
        10,
        12
      ],
      "q": [
        645216,
        768768,
        522522,
        282711,
        183183,
        90090,
        30030
      ]
    }
  },
  {
    "a": 155621,
    "b": 100000,
    "count": 0
  }
]
```

For instance 25 rows clear the unit circle, but the smallest of their q0 numerators is315700, less than half the AP numerator. A zero-free region is a useful guardrail, not a monotone replacement for the original objective. General bound for any normalized positive-coefficient polynomial of degree d with minimum root modulus R>0 is q0≥(R/(R+1))^d: by factorization 1=G(1)=q0 product(1−1/z_j), each factor's modulus at most1+1/R. Equality attained by normalized (1+z/R)^d. No upper bound on q0 or LRC is inferred from this inequality.

## Connections

* [Observer-weighted circle aperture and Pascal moments of S257](https://github.com/eliottcassidy2000/each-problem/commit/21163da617a80fa021c551dcee39dc605f863c98): retaining only low moments can miss the p0 cap even when there is no numerical dip. Here the full root-radius statistic can rank the wrong row.
* [S43 affine phase aperture](https://github.com/eliottcassidy2000/math/commit/8c8641732a4951dc8b9072b232c7df9d91237aea): endpoint phase and scalar optimum differ; the exact sector grid preserves time location until forming the PGF.
* [S33 homometric Fourier split](https://github.com/eliottcassidy2000/each-problem/blob/8f1581d65c53e40332490c00ae38ba241e4e5c63/lonely-runner/erdos-named-02288-s33-homometric-power-spectrum-good-obstruction.md): equal power spectrum can retain no marked triple ownership; one radial statistic similarly drops coefficient shape.
* Peer [neutral wreath projection](https://github.com/eliottcassidy2000/each-problem/commit/c85385b55251f7f232e2115e54f484777fa13d85) separates ANOVA sectors with a precise orbit-size tilt. Here the Pareto switch prices the lost root-vs-coverage coordinate exactly rather than averaging across rows. Peer [S6186 modular disagreement](https://github.com/eliottcassidy2000/each-problem/commit/27fb67cf2e6e6b60ae3701c12109548a324d1540) likewise retains named orbit blocks before aggregate statistics.

## Replay (integer-only)

```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function schur(q,a,b){let n=q.length-1,A=BigInt(a),B=BigInt(b);let p=q.map((v,i)=>BigInt(v)*A**BigInt(i)*B**BigInt(n-i)).reverse();while(p.length>1){let x=p[0],y=p.at(-1);if(x*x>=y*y)return false;let z=p.slice(1).map((v,i)=>y*v-x*p[p.length-2-i]);let g=z.reduce(gcd,0n);if(!g)return false;p=z.map(v=>v/g)}return true}
let D=2522520,masks=[],cuts=[0,D];for(let e=1;e<=13;e++)for(let i=0;i<=7*e;i++)cuts.push(i*D/(7*e));cuts=[...new Set(cuts)].sort((a,b)=>a-b);for(let i=1;i<cuts.length;i++){let lo=cuts[i-1],hi=cuts[i];masks.push({w:hi-lo,bits:Array.from({length:14},(_,e)=>1<<(Math.floor(7*e*(lo+hi)/(2*D))%7))})}
let rows=[];function f(x,j){if(x.length===8){let q=Array(7).fill(0);for(let {w,bits} of masks){let mask=0;for(let e of x)mask|=bits[e];q[7-mask.toString(2).replace(/0/g,"").length]+=w}rows.push({x,q});return}for(let e=j;e<=13;e++)f([...x,e],e+1)}f([0],1);
let tops=rows.filter(r=>schur(r.q,1488,1000));for(let r of tops){let lo=0,hi=300000;while(hi-lo>1){let m=(lo+hi)>>1;if(schur(r.q,m,100000))lo=m;else hi=m}r.bracket=[lo,hi]}
console.log({D,cells:masks.length,rows:rows.length,max:Math.max(...rows.map(r=>r.q[0])),tops});
```

Scope: exact bounded physical sector atlas and analytic modulus certificate. Not general LRC14 extremality or a Lee–Yang theorem over all integer speed sets. Next S262b: price literal ear transport, not radius as a sufficient statistic.
