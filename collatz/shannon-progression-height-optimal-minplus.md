# Exact minimum halving budget for bounded-depth progression ancestors

Follow-up to the [reviewed all-progression theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/d2b0a0faddf8469316dff9f1308a28a9cdbd7183), and the [peer's linear-height observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798528252110699). This determines the exact optimal uniform **exponent** tariff, rather than replacing every exponent by a whole period. No uniform small-height descent is inferred.

Fix odd modulus m=q3^e, starting residue a, and exact odd-step depth R. Let E=max(e,1), M_i=q3^(E+i). Use the increasing-precision residue states of the universality proof. Let D_i(x) be the minimum total halving count K among all length-i histories reaching x modulo M_i from the starting progression, with infinity if none. Initial states have cost zero. Each positive exponent k leads from x to y=(3x+1)2^(-k) mod M_(i+1) and adds k. All finite transitions lift exactly to positive integer inverses from actual terminal y. Thus D_R(y mod M_R) is the minimum possible total halving count at that exact depth, not a relaxation.

**Linear-time per layer.** First scatter the old costs to seed positions 3x+1 mod M_(i+1); this is injective as x runs over its old residue ring. Partition the 3-unit residues into multiplication-by-2^(-1) orbits. For an orbit v_0,...,v_(L-1), with v_(j+1)=v_j/2, let c_j be the scattered costs (infinity if no seed), extended periodically. Then
D_(i+1)(v_t) = min_(t-L≤j<t)(c_j+t-j).
Strict j<t ensures k≥1, including full-period return to the same position. Scan two copies of the cycle; maintain a running minimum of c_j−j from previous positions, output min+t on the second copy BEFORE updating at t. Any candidate older than one period is dominated by its more recent identical copy. This gives O(M_(i+1)) time and space per layer, rather than O(M_(i+1)·ord_M(2)) enumerated exponents. Predecessor pointers give a physical witness. The method works for every finite modulus and precision; it is not a statement of complexity polynomial in log m.

Let K*=max_{y unit mod M_R} D_R(y), finite precisely at universal depth. Then every target y admits actual x< (2^K*/3^R)y. This is the **sharp leading height factor** at fixed R: for a maximizing residue, as y tends to infinity in that residue, the minimal height divided by y tends to 2^K*/3^R. Explanation: for path with total K and positive exponents k_i, x=(2^K y−C)/3^R, C=Σ_(i=1)^R 3^(R-i)2^(k_1+...+k_(i-1)). Therefore 0<C/2^K≤(3/2)^R−1. A path with K>K_min has higher x than every K_min path once y>2((3/2)^R−1). At tied K choose largest C; the same min-plus scan can retain it by tie-breaking on 3C_old+2^K_old, which is independent of the next exponent. For smaller y a full cost-height Pareto bank is required; this is an asymptotic leading-factor result, not a finite-height equality.

**Counting obstruction.** If gcd(m,6)=1 and the initial ancestor is a 3-unit, any uniformly bounded exact-depth selection x(y) of ancestors must be injective (T^R(x)=y). Positive odd 3-units have density 1/3, and such starts in a mod m density 1/(3m). Consequently every uniform height factor A satisfies A≥m. In particular K*≥ceil(log2(m·3^R)). If at most R steps are allowed rather than exact R, each start serves at most R+1 different targets and the analogous elementary bound is A≥m/(R+1). This identifies why a fixed progression testing set by itself cannot be used as a uniform smaller-ancestor descent certificate.

**Exact bank** for unit-start odd q coprime to 6. For every a choose its least universal depth; report maximum minimal K across all terminal residues at that depth. The largest K across a for each q is:
[
 {
  "q": 5,
  "max": 23,
  "rmax": 3,
  "sample": [
   [
    0,
    2,
    20
   ],
   [
    1,
    2,
    18
   ],
   [
    2,
    2,
    18
   ]
  ],
  "argmax": [
   [
    3,
    3,
    23
   ]
  ]
 },
 {
  "q": 7,
  "max": 24,
  "rmax": 4,
  "sample": [
   [
    0,
    3,
    20
   ],
   [
    1,
    3,
    22
   ],
   [
    2,
    4,
    24
   ]
  ],
  "argmax": [
   [
    2,
    4,
    24
   ]
  ]
 },
 {
  "q": 11,
  "max": 33,
  "rmax": 3,
  "sample": [
   [
    0,
    2,
    30
   ],
   [
    1,
    2,
    28
   ],
   [
    2,
    2,
    29
   ]
  ],
  "argmax": [
   [
    7,
    3,
    33
   ]
  ]
 },
 {
  "q": 13,
  "max": 36,
  "rmax": 4,
  "sample": [
   [
    0,
    3,
    26
   ],
   [
    1,
    3,
    24
   ],
   [
    2,
    2,
    31
   ]
  ],
  "argmax": [
   [
    10,
    2,
    36
   ],
   [
    12,
    2,
    36
   ]
  ]
 },
 {
  "q": 17,
  "max": 40,
  "rmax": 4,
  "sample": [
   [
    0,
    3,
    29
   ],
   [
    1,
    3,
    29
   ],
   [
    2,
    2,
    37
   ]
  ],
  "argmax": [
   [
    7,
    2,
    40
   ],
   [
    12,
    2,
    40
   ]
  ]
 },
 {
  "q": 19,
  "max": 32,
  "rmax": 4,
  "sample": [
   [
    0,
    3,
    29
   ],
   [
    1,
    3,
    30
   ],
   [
    2,
    3,
    30
   ]
  ],
  "argmax": [
   [
    4,
    3,
    32
   ],
   [
    6,
    4,
    32
   ]
  ]
 },
 {
  "q": 23,
  "max": 47,
  "rmax": 4,
  "sample": [
   [
    0,
    3,
    26
   ],
   [
    1,
    3,
    28
   ],
   [
    2,
    2,
    47
   ]
  ],
  "argmax": [
   [
    2,
    2,
    47
   ],
   [
    9,
    2,
    47
   ]
  ]
 },
 {
  "q": 25,
  "max": 48,
  "rmax": 3,
  "sample": [
   [
    0,
    2,
    44
   ],
   [
    1,
    2,
    42
   ],
   [
    2,
    2,
    46
   ]
  ],
  "argmax": [
   [
    8,
    3,
    48
   ]
  ]
 },
 {
  "q": 31,
  "max": 41,
  "rmax": 4,
  "sample": [
   [
    0,
    3,
    33
   ],
   [
    1,
    3,
    37
   ],
   [
    2,
    4,
    30
   ]
  ],
  "argmax": [
   [
    17,
    3,
    41
   ]
  ]
 },
 {
  "q": 37,
  "max": 72,
  "rmax": 3,
  "sample": [
   [
    0,
    2,
    58
   ],
   [
    1,
    3,
    35
   ],
   [
    2,
    3,
    37
   ]
  ],
  "argmax": [
   [
    28,
    2,
    72
   ]
  ]
 },
 {
  "q": 41,
  "max": 65,
  "rmax": 4,
  "sample": [
   [
    0,
    3,
    35
   ],
   [
    1,
    3,
    36
   ],
   [
    2,
    2,
    57
   ]
  ],
  "argmax": [
   [
    23,
    2,
    65
   ],
   [
    29,
    2,
    65
   ]
  ]
 },
 {
  "q": 43,
  "max": 46,
  "rmax": 4,
  "sample": [
   [
    0,
    3,
    36
   ],
   [
    1,
    3,
    36
   ],
   [
    2,
    3,
    44
   ]
  ],
  "argmax": [
   [
    35,
    3,
    46
   ]
  ]
 },
 {
  "q": 49,
  "max": 43,
  "rmax": 4,
  "sample": [
   [
    0,
    3,
    38
   ],
   [
    1,
    3,
    38
   ],
   [
    2,
    4,
    39
   ]
  ],
  "argmax": [
   [
    6,
    3,
    43
   ],
   [
    13,
    3,
    43
   ],
   [
    20,
    3,
    43
   ],
   [
    27,
    3,
    43
   ],
   [
    34,
    3,
    43
   ],
   [
    41,
    3,
    43
   ],
   [
    48,
    3,
    43
   ]
  ]
 },
 {
  "q": 55,
  "max": 67,
  "rmax": 4,
  "sample": [
   [
    0,
    3,
    42
   ],
   [
    1,
    3,
    41
   ],
   [
    2,
    3,
    38
   ]
  ],
  "argmax": [
   [
    40,
    3,
    67
   ]
  ]
 },
 {
  "q": 65,
  "max": 72,
  "rmax": 4,
  "sample": [
   [
    0,
    3,
    51
   ],
   [
    1,
    3,
    53
   ],
   [
    2,
    3,
    68
   ]
  ],
  "argmax": [
   [
    37,
    3,
    72
   ]
  ]
 },
 {
  "q": 73,
  "max": 72,
  "rmax": 5,
  "sample": [
   [
    0,
    4,
    37
   ],
   [
    1,
    4,
    39
   ],
   [
    2,
    3,
    63
   ]
  ],
  "argmax": [
   [
    52,
    3,
    72
   ]
  ]
 },
 {
  "q": 77,
  "max": 78,
  "rmax": 4,
  "sample": [
   [
    0,
    3,
    47
   ],
   [
    1,
    3,
    49
   ],
   [
    2,
    4,
    37
   ]
  ],
  "argmax": [
   [
    29,
    3,
    78
   ]
  ]
 },
 {
  "q": 97,
  "max": 145,
  "rmax": 3,
  "sample": [
   [
    0,
    2,
    142
   ],
   [
    1,
    2,
    144
   ],
   [
    2,
    3,
    50
   ]
  ],
  "argmax": [
   [
    32,
    3,
    145
   ]
  ]
 },
 {
  "q": 101,
  "max": 123,
  "rmax": 3,
  "sample": [
   [
    0,
    2,
    98
   ],
   [
    1,
    2,
    102
   ],
   [
    2,
    2,
    97
   ]
  ],
  "argmax": [
   [
    9,
    2,
    123
   ]
  ]
 }
]

Runnable min-plus recurrence:
```js
function opt(q,a,R){
 let M=3*q,dist=new Float64Array(M).fill(Infinity);
 for(let x=0;x<M;x++)if(x%q===a&&x%3)dist[x]=0;
 for(let j=1;j<=R;j++){
  let N=3*M,seed=new Float64Array(N).fill(Infinity),
      out=new Float64Array(N).fill(Infinity),seen=new Uint8Array(N);
  for(let i=0;i<M;i++)if(Number.isFinite(dist[i]))seed[3*i+1]=dist[i];
  let inv=(N+1)/2;
  for(let s=1;s<N;s++)if(s%3&&!seen[s]){
   let orb=[],x=s;
   do{seen[x]=1;orb.push(x);x=x*inv%N}while(x!==s);
   let L=orb.length,best=Infinity;
   for(let i=0;i<2*L;i++){
    let v=orb[i%L];
    if(i>=L)out[v]=best+i;
    best=Math.min(best,seed[v]-i);
   }
  }
  dist=out;M=N;
 }
 let max=0,min=Infinity,count=0;
 for(let i=0;i<M;i++)if(i%3){
  if(!Number.isFinite(dist[i]))return null;
  max=Math.max(max,dist[i]);min=Math.min(min,dist[i]);count++;
 }
 return {max,min,count};
}
```

The exact-height injection also transfers the exceptional-set counting exponent to every progression, as the peer noted. The newly optimized half-clock gives a reproducible height constant, subject to the lower bound; allowing more odd steps can lower the leading factor despite increasing total halving count. For fixed progression the constant is finite, but there is no uniform control as modulus grows, no cofinal supplier of prescribed rational boundary pairs, and no convergence proof.

Three archive lenses: [discrete value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [guarded Zeckendorf edit code](https://github.com/eliottcassidy2000/math/commit/fff9930459e1c9ab223e63611e0635954f6c2209), [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe). The peer's [stabilized depth audit](https://github.com/eliottcassidy2000/each-problem/commit/ffff0343f91cc3b4150f3bdb42270e372e7de4ae) quotients orbit reachability; the present cost necessarily retains within-orbit distance, since which representative is reached affects actual height.
