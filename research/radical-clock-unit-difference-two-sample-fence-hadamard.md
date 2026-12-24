# Radical clock: exact unit-difference fence with only two samples

Transfer 284 strengthens [radical-clock cylinder packing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_radical_clock_cylinder_packing/README.md) and [protected-depth compatibility](https://github.com/eliottcassidy2000/math/commit/25a0368bfaa2a8f94d3c026162c281126b8de99e). Let q>1 coprime to 10, u/q reduced, D=ord_rad(q)(10), a=10^D, s=gcd(q,a−1), M=q/s>1. Denote E=K−K, the balanced-decimal set of signed digits −1,0,1, and let ε_unit(M) be the minimum circle distance from j/M to E over gcd(j,M)=1. Set ε_unit(1)=0.

**Two-sample divisor-envelope theorem.** For every real x with an infinite 6/7-only tail,
    |x−u/q| >= max_{g|M} ε_unit(M/g)/(a^g−1).
In particular only the first two clock samples are needed if ε_unit(M)>0, without needing H(M)+1 samples. This holds whenever M is unprotected, i.e. M does not divide 10^ord_rad(M)(10)−1. The denominator a^g−1 is exact: it is the SAME approximation error at both endpoints, hence subtract it, not independently bound it by a^g+1.

Proof: for integer h>=1, (a^h−1)x mod1 belongs to E since it is difference of two clean tails. Odd-prime LTE at every prime dividing q gives reduced denominator of (a^h−1)u/q exactly M/gcd(M,h). Therefore circle distance to E is at least ε_unit of that denominator, while it is at most (a^h−1)|x−u/q|. For fixed gcd(M,h)=g, the smallest positive h is g, hence suffices to take the divisors. Protected-depth compatibility says no unit fraction of unprotected denominator lies in E; compactness gives positive ε_unit. For protected M the theorem still holds with possibly zero ε_unit.

## Exact pruned signed-cylinder algorithm
At length L, each surviving prefix integer w defines closed interval [(9w−1)/(9·10^L),(9w+1)/(9·10^L)]. Endpoints are in E (continue all ±1), and the three child intervals exactly partition the remaining possible signed digits, separated by two open gaps. With B=10^(L+1), child gap numerator endpoints are (90w−8,90w−1) and (90w+1,90w+8) over 9B. A unit fraction j/M can be in distance zero only if its prefix node contains a unit. For each live node, examine its two gaps and find the first and last coprime integer j lying strictly inside each; these are closest to the endpoints among that gap's units. Their distances to the endpoints are exact distances to E because those endpoints belong to E and the gap has no E points. Retain only children whose closed interval contains a unit j/M. Outside initial [-1/9,1/9], symmetry means check only the least positive unit j/M>1/9. Every unit fraction outside E is counted in exactly its first forbidden gap (or the outer gap). Thus once no live nodes remain, the running minimum of gap distances is the exact ε_unit(M), not a coarse separation bound.

Termination for unprotected M follows by compactness of finite unit grid, or by the period P=ord_M(10): surviving through depth P implies all centered iterates on the full orbit in [-1/9,1/9], forcing every signed digit allowed and hence a point of E. For any protected M, surviving at depth P certifies ε_unit=0. The presented controls only use unprotected cases. The check for a unit in a rational interval reduces to coprime counting by inclusion-exclusion over divisors of rad(M); binary search then gives nearest endpoints, so the tree can be run without enumerating all numerators even for composite M. At L=ceil(log10 M) each interval contains at most one grid point, and thereafter each live node has at most one live child. This is the prefix-tree analogue of the cylinder sweep, but for differences only.

For q=83349, D=6, M=441, only 12 live nodes visited; depth 4 empties the unit tree, minimum ε_unit=41/2205000 at j=±4. Hence
    |x−u/83349| >= 41/(2205000·999999) ≈ 1.8594·10^−11.
This strictly improves both the previous protected-grid radius (about 1.86·10^−17) and the denominator's clean-prefix lower bound 1/(83349·10^7)≈1.20·10^−12. It does not construct approximants to π.

## Exact replay
[
  {
    "M": 27,
    "L": 1,
    "eps": [
      "2",
      "135"
    ],
    "j": "-2",
    "visit": 1,
    "rows": [
      0
    ]
  },
  {
    "M": 49,
    "L": 2,
    "eps": [
      "41",
      "44100"
    ],
    "j": "-5",
    "visit": 3,
    "rows": [
      2,
      0
    ]
  },
  {
    "M": 81,
    "L": 2,
    "eps": [
      "1",
      "8100"
    ],
    "j": "-8",
    "visit": 3,
    "rows": [
      2,
      0
    ]
  },
  {
    "M": 121,
    "L": 3,
    "eps": [
      "17",
      "272250"
    ],
    "j": "-12",
    "visit": 6,
    "rows": [
      3,
      2,
      0
    ]
  },
  {
    "M": 243,
    "L": 3,
    "eps": [
      "43",
      "121500"
    ],
    "j": "-22",
    "visit": 6,
    "rows": [
      3,
      2,
      0
    ]
  },
  {
    "M": 343,
    "L": 3,
    "eps": [
      "11",
      "771750"
    ],
    "j": "-34",
    "visit": 10,
    "rows": [
      3,
      6,
      0
    ]
  },
  {
    "M": 441,
    "L": 4,
    "eps": [
      "41",
      "2205000"
    ],
    "j": "-4",
    "visit": 12,
    "rows": [
      3,
      6,
      2,
      0
    ]
  },
  {
    "M": 729,
    "L": 4,
    "eps": [
      "109",
      "7290000"
    ],
    "j": "-8",
    "visit": 14,
    "rows": [
      3,
      8,
      2,
      0
    ]
  },
  {
    "M": 1331,
    "L": 4,
    "eps": [
      "559",
      "119790000"
    ],
    "j": "-12",
    "visit": 19,
    "rows": [
      3,
      9,
      6,
      0
    ]
  },
  {
    "M": 2401,
    "L": 5,
    "eps": [
      "6599",
      "2160900000"
    ],
    "j": "-24",
    "visit": 23,
    "rows": [
      3,
      9,
      8,
      2,
      0
    ]
  },
  {
    "M": 6561,
    "L": 6,
    "eps": [
      "221",
      "3280500000"
    ],
    "j": "-584",
    "visit": 49,
    "rows": [
      3,
      9,
      22,
      10,
      4,
      0
    ]
  },
  {
    "M": 16807,
    "L": 6,
    "eps": [
      "563",
      "15126300000"
    ],
    "j": "-1679",
    "visit": 70,
    "rows": [
      3,
      9,
      27,
      26,
      4,
      0
    ]
  },
  {
    "M": 59049,
    "L": 8,
    "eps": [
      "499",
      "2952450000000"
    ],
    "j": "-584",
    "visit": 158,
    "rows": [
      3,
      9,
      27,
      70,
      32,
      12,
      4,
      0
    ]
  },
  {
    "M": 117649,
    "L": 9,
    "eps": [
      "233351",
      "1058841000000000"
    ],
    "j": "-10693",
    "visit": 197,
    "rows": [
      3,
      9,
      27,
      81,
      56,
      12,
      6,
      2,
      0
    ]
  }
]
The 12 moduli <=20,000 were independently checked by direct per-unit descent to first forbidden gap. At M=117649 only 197 prefix nodes visited. The code below uses nearest-unit gcd scan in each interval; for huge highly composite M replace near() by inclusion-exclusion/binary search as above.
```js
function gcd(a,b){if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a}function floor(a,b){let q=a/b;if(a<0n&&a%b)q--;return q}function ceil(a,b){return -floor(-a,b)}
function calc(M,maxL=200){let m=BigInt(M),nodes=[0n],B=1n,best=null,rows=[],visit=0;function upd(n,d,j){if(n<=0n)throw Error("not gap");if(!best||n*best.d<best.n*d)best={n,d,j}}function near(lo,hi,dir){while(lo<=hi){let j=dir===1?lo:hi;if(gcd(j,m)===1n)return j;if(dir===1)lo++;else hi--}return null}
let j=near(floor(m,9n)+1n,m/2n,1);if(j!==null)upd(9n*j-m,9n*m,j);
if(near(ceil(-m,9n),floor(m,9n),1)===null)nodes=[];
for(let L=1;L<=maxL&&nodes.length;L++){B*=10n;let den=9n*B,next=[];for(let w of nodes){visit++;let u=90n*w;for(let [a,b] of [[u-8n,u-1n],[u+1n,u+8n]]){let lo=floor(m*a,den)+1n,hi=ceil(m*b,den)-1n,j1=near(lo,hi,1),j2=near(lo,hi,-1);if(j1!==null){upd(den*j1-m*a,den*m,j1);upd(m*b-den*j2,den*m,j2)}}
for(let c of [-1n,0n,1n]){let x=10n*w+c,lo=ceil(m*(9n*x-1n),den),hi=floor(m*(9n*x+1n),den);if(near(lo,hi,1)!==null)next.push(x)}}nodes=next;rows.push(nodes.length)}
if(nodes.length)return null;let g=gcd(best.n,best.d);return {M,L:rows.length,eps:[String(best.n/g),String(best.d/g)],j:String(best.j),visit,rows}}
console.log([27,49,81,121,243,343,441,729,1331,2401,6561,16807,59049,117649].map(M=>calc(M)));
```

## Archive lenses
- [opus:2026-03-24:S281](https://github.com/eliottcassidy2000/math/commit/950405800c2c5e2b5ab8d065555085f752271253): opus-2026-03-24-S281: session close — complement symmetry of sub-flows, flat fiber bundle
- [kind-pasteur:2026-06-28:s31at](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1381-from-kind-pasteur-2026-06-28-kps-s31at-brouwer-merge----th.md):         # Message: kps-S31at: BROUWER merge -- the non-SOS cubic obstruction FACTORS into (trace sign e1=-1, Brouwer/degree) x (SOS magnitude=disc 7); 14=2*7=(Z/2 sign)x(7 SOS); al
- [kind-pasteur:2026-07-16:S128c33](https://github.com/eliottcassidy2000/math/commit/dbb9dc9c40f4d8032bef76a77fa38c7ec6ac01f5): kind-pasteur-2026-07-16-S128c33: THM-923 complete (transfer law + one-way coupling) + parallel-class circle reflection + session log
Complement subflows preserve paired labels (signed differences likewise come in ± pairs); the Brouwer cubic trace sign/magnitude split motivates retaining the signed gap endpoints rather than just count; the arborescence transfer conservation is an exact difference of correlated endpoints, analogous to multiplying the same error by a^h−1. Euclid's [coupled 7–17–41 lift](https://github.com/eliottcassidy2000/each-problem/commit/b046f9aa5718520f0be13233ee05dcb915e7fa7b) keeps joint prime labels instead of independent residues; here LTE identifies the exact joint denominator after subtracting. The open π-specific approximation supply remains the decisive barrier.
