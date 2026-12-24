# S190: exact common-clock repair, and unbounded Čech obstruction rank

Source: [S190 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc14-sidechannel-repair-ladder-codex-s190.md), [21,913-packet output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_sidechannel_repair_ladder_codex_s190.out). Named rotation index 2375, source-log line 46591.

## The two remaining mixed pairs are genuinely different

Write G(W)={t in R/Z: ||wt||>1/14 for every w in W}, M(W)=max_t min_w||wt||. The route label is not a geometric invariant. To repair a fiber, distinguish certification of its separate rows from certification at one shared clock.

Let A and B be the two-drop rows (10,13)->(20,26) and (8,12)->(16,24), C and D the rows (12,13)->(26,36) and 12->72. The following is exact, including the first denominator of a strict *rational* witness (not the archive's q_threshold field).

|Row|M|Maximizer in [0,1/2]|First strict rational|G half-circle length list|
|---|---|---|---|---|
|A|2/23|7/23|7/23|1/364,1/1960,1/728|
|B|2/23|3/23|3/23|1/672,5/1568,1/2464|
|C|3/37|3/37|2/25|1/364,11/6552,1/2520|
|D|6/77|32/77|17/41|1/11088,1/720,5/7056|
|A union B|1/14|1/14,3/14,5/14|none|empty|
|C union D|3/41|17/41|17/41|1/2520|

Thus the first mixed pair cannot possibly have a common strict witness: its union already contains [1,13]. The second has one common reflected pair of intervals, (29/70,209/504) and its reflection, and t=17/41 works for both. All four individual rows are strictly safe. This is a noncircular local repair of the two specific proof obligations, not a route classifier.

Proof of exactness: every positive local maximum of the lower envelope of the triangular distance waves is at t=a/(u+v) or a/|u-v|, allowing u=v to include single-wave cusp maxima. Evaluate all such rational points in [0,1/2]; endpoints also have value zero for these rows. At fixed threshold, sort the rational danger-arc endpoints (14k±1)/(14w); a midpoint determines each open cell, and neighboring cells join iff their shared endpoint is strict. The appended integer-comparison replay enumerates these candidates; minimal strict denominator follows by scanning all reduced p/q through the first witness. In the empty case the AP pigeonhole proof is independent of the enumeration.

## All-order exact hole-nerve compiler

Let N>=4, P=[1,N-1], R a nonempty subset of {floor(N/2)+1,...,N-1}; let L=lcm(N, R). Choose distinct tails T={1+jL: 1<=j<=h}, with all tails >N-1 (use larger j if necessary). For any family of h-element hole sets H_i contained in R define W_i=(P minus H_i) union T. Each row has exactly N-1 speeds. For every nonempty subfamily J:

**intersection of strict safe sets G_N(W_i), i in J, is nonempty iff intersection of H_i, i in J, is nonempty.**

Proof: intersection of safe sets is precisely G_N(union W_i). If a common missing r exists, t=1/r works: the only multiple of r among P is r (2r>=N+1), and every tail is 1 mod r. All nonzero residues give distances at least 1/r>1/N. Conversely if there is no common missing speed the union contains P. The N points 0,t,...,(N-1)t on the unit circle have a cyclic gap <=1/N; their difference corresponds to a speed in P. No strict witness is possible. Moreover t=1/N works at the closed threshold for every union since all tails are 1 mod N. Hence empty hole intersection implies joint max exactly 1/N.

This realizes any uniform hole-set intersection complex on R as a nerve of actual open safe sets, without replacing positions by anonymous endpoint counts. In particular take k=|R| and holes H_i=R minus {r_i}, h=k-1. Every proper subfamily admits a common strict witness, all k together do not. The minimal nonface has size k. For N=14 choose R={8,9,10,11,12,13}, L=360360, five tails 360361,720721,1081081,1441441,1801801. All 62 nonempty proper subfamilies of six rows are strict; full union is boundary. Across N the minimal nonface rank grows at least ceil(N/2)-1, so no fixed triangle, tetrahedron, or pentagon check can establish common-clock compatibility uniformly. Within this compiler, minimal nonfaces at fixed h have size at most h+1: start with one h-element hole set, then for each of its elements choose a row whose hole set omits it. The construction attains this bound whenever h+1<=|R|. This is sharp *for the compiler*, not an upper bound for arbitrary safe sets.

A nonempty hole intersection is only a sufficient condition under the explicit tail congruences; arbitrary tails may block that r. General LRC still open.

## Three historical mechanisms and peer bridge

* [S45 divisor-cover height budget](https://github.com/eliottcassidy2000/math/commit/aef5e13a85dbc08c37b144baef651b64ca239ff3): keeping the common LCM as a named carrier produces actual simultaneous congruences; here 360360 serves both clock and high-hole denominators.
* [S47 translated consecutive-block denominator classifier](https://github.com/eliottcassidy2000/math/commit/d0a5264c09dfb5e1f95dcfa2a7e6784cc22e7f36): a finite denominator bank can hide a strict real margin. Here the surviving hole supplies an explicit first-class rational test rather than a proxy q label.
* [S175 Farey/Cech mandatory-center ledger](https://github.com/eliottcassidy2000/each-problem/commit/14b839bbefdacdd6347b44597cb06d9f28a73323): dualize literal union-of-danger arcs to intersection-of-safe sets; the AP common cover is a global obstruction even when all proper subfamilies are strict.
* Peer [S239 exact non-iid radix spread](https://github.com/eliottcassidy2000/each-problem/commit/beed78cd6fbfded1bd04fbad60210f0a14e71d82): identical CRT bank data may conceal different mass; the hole compiler makes a complementary construction where the same congruence tail aligns literal witnesses but named hole intersections, not marginal profiles, determine feasibility. Also [S233 two-end selector](https://github.com/eliottcassidy2000/each-problem/commit/d8ab44b5a53bb483f6175537bc0da81a8c8029d4) retains one shared residue mark despite separate limiting independence.

## Replay

Pair data (half-circle gaps, including exact endpoints):
```json
[
  {
    "W": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      11,
      12,
      20,
      26
    ],
    "M": "2/23",
    "Ts": [
      "7/23"
    ],
    "witness": {
      "q": 23,
      "a": [
        7
      ]
    },
    "G": [
      [
        "1/14",
        "27/364"
      ],
      [
        "29/98",
        "83/280"
      ],
      [
        "17/56",
        "111/364"
      ]
    ],
    "mu": "118/12740",
    "lengths": [
      "1/364",
      "1/1960",
      "1/728"
    ]
  },
  {
    "W": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      9,
      10,
      11,
      13,
      16,
      24
    ],
    "M": "2/23",
    "Ts": [
      "3/23"
    ],
    "witness": {
      "q": 23,
      "a": [
        3
      ]
    },
    "G": [
      [
        "5/42",
        "27/224"
      ],
      [
        "29/224",
        "13/98"
      ],
      [
        "57/154",
        "83/224"
      ]
    ],
    "mu": "526/51744",
    "lengths": [
      "1/672",
      "5/1568",
      "1/2464"
    ]
  },
  {
    "W": [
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
      11,
      26,
      36
    ],
    "M": "3/37",
    "Ts": [
      "3/37"
    ],
    "witness": {
      "q": 25,
      "a": [
        2
      ]
    },
    "G": [
      [
        "1/14",
        "27/364"
      ],
      [
        "29/364",
        "41/504"
      ],
      [
        "29/70",
        "209/504"
      ]
    ],
    "mu": "158/16380",
    "lengths": [
      "1/364",
      "11/6552",
      "1/2520"
    ]
  },
  {
    "W": [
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
      11,
      13,
      72
    ],
    "M": "6/77",
    "Ts": [
      "32/77"
    ],
    "witness": {
      "q": 41,
      "a": [
        17
      ]
    },
    "G": [
      [
        "85/1008",
        "13/154"
      ],
      [
        "29/70",
        "419/1008"
      ],
      [
        "421/1008",
        "41/98"
      ]
    ],
    "mu": "566/129360",
    "lengths": [
      "1/11088",
      "1/720",
      "5/7056"
    ]
  },
  {
    "W": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      11,
      12,
      20,
      26,
      10,
      13,
      16,
      24
    ],
    "M": "1/14",
    "Ts": [
      "1/14",
      "3/14",
      "5/14"
    ],
    "witness": null,
    "G": [],
    "mu": "0/1",
    "lengths": []
  },
  {
    "W": [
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
      11,
      26,
      36,
      13,
      72
    ],
    "M": "3/41",
    "Ts": [
      "17/41"
    ],
    "witness": {
      "q": 41,
      "a": [
        17
      ]
    },
    "G": [
      [
        "29/70",
        "209/504"
      ]
    ],
    "mu": "2/2520",
    "lengths": [
      "1/2520"
    ]
  }
]
```
JavaScript (all pair inputs small, exact safe-integer products):
```js

const g=(a,b)=>b?g(b,a%b):a,R=(a,b=1)=>{if(b<0){a=-a;b=-b}let d=g(Math.abs(a),b);return [a/d,b/d]},cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],dist=(w,[a,b])=>R(Math.min(w*a%b,b-w*a%b),b),key=a=>a.join('/'),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
function measure(W){let E=new Map([['0/1',[0,1]],['1/2',[1,2]]]);for(let w of W)for(let k=0;k<=w/2;k++)for(let s of [-1,1]){let a=R(14*k+s,14*w);if(cmp(a,[0,1])>=0&&cmp(a,[1,2])<=0)E.set(key(a),a)}let X=[...E.values()].sort(cmp),G=[];for(let i=1;i<X.length;i++){let l=X[i-1],r=X[i],m=R(l[0]*r[1]+r[0]*l[1],2*l[1]*r[1]);if(W.every(w=>cmp(dist(w,m),[1,14])>0)){let last=G.at(-1);if(last&&cmp(last[1],l)===0&&W.every(w=>cmp(dist(w,l),[1,14])>0))last[1]=r;else G.push([l,r]);}}return G}
function peak(W){let Q=new Map();for(let u of W)for(let v of W)for(let d of [u+v,Math.abs(u-v)])if(d)for(let a=1;a*2<=d;a++){let t=R(a,d);Q.set(key(t),t)}let M=[0,1],Ts=[];for(let t of Q.values()){let m=W.map(w=>dist(w,t)).sort(cmp)[0];if(cmp(m,M)>0){M=m;Ts=[]}if(cmp(m,M)===0)Ts.push(t)}return {M:key(M),Ts:Ts.sort(cmp).map(key)}}
function witness(W){for(let q=2;q<=2000;q++){let a=[];for(let p=1;p*2<=q;p++)if(g(p,q)===1&&W.every(w=>cmp(dist(w,[p,q]),[1,14])>0))a.push(p);if(a.length)return {q,a}}return null}
function row(del,ins){return [...Array(13)].map((_,i)=>i+1).filter(x=>!del.includes(x)).concat(ins).sort((a,b)=>a-b)}
let A=row([10,13],[20,26]),B=row([8,12],[16,24]),C=row([12,13],[26,36]),D=row([12],[72]); let rows=[A,B,C,D,[...new Set([...A,...B])],[...new Set([...C,...D])]];let out=rows.map(W=>{let G=measure(W),M=peak(W);return {W,...M,witness:witness(W),G:G.map(z=>z.map(key)),mu:key(G.map(([l,r])=>sub(r,l)).reduce(add,[0,1]).map((x,i)=>i===0?2*x:x)),lengths:G.map(([l,r])=>key(sub(r,l)))}});

console.log(out);
```

Independent hole-nerve check: 8,144 nonempty proper subfamilies for N=4..24. For each use R maximal, L=lcm(N,R), holes R minus each r_i and common tails 1+jL. Verify for a missing r exactly N*min(w%r,r-w%r)>r for every w in the subfamily union. Full union has nonzero residues modulo N and contains P, giving exact boundary. This is a proof for all N; finite checks are controls only.

Next: S191 and the outstanding six-free twelve-defect gap inventory search. No global LRC proof claimed.
