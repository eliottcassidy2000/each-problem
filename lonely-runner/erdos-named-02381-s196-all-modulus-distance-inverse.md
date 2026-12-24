# S196: all-modulus folded-distance inverse, uniformly stable despite squarefree blindness

Source [S196 analytic sieve-clock audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_analytic_sieve_clock_bridge_codex_s196.out). Its mu²/phi scalar vanishes on q27,q25, while the q23 mixed pair has equal 1/22. Replace the scalar by a full actual phase response. No assumption on squarefree q or primitive units.

## Theorem (all q>=2, not only prime powers)

For any finite real weighted speed multiset on residues mod q, the folded residue weights H_b at b=min(w mod q,q−(w mod q)), 1<=b<=floor(q/2), are uniquely determined by the named sum-of-distances deck
D(a)=sum_b H_b ||ab/q||, a=1,...,floor(q/2).
The zero class is invisible unless total weight is supplied. The square rational matrix M_ab=min(ab mod q,q−(ab mod q)) is invertible over Q for every q. The deck of dimension floor(q/2) is optimal among unconstrained real-linear measurements.

More strongly, an explicit contraction reconstructs the whole deck, uniformly over q, with error bound in Fourier coordinates <= [4/pi²−1/4]^{-1} ||error in normalized D||_infinity. Integer folded weights can be recovered by rounding if every normalized distance-sum error is < (4/pi²−1/4)/4 (about .0388), assuming the known total for the zero bin.

Proof: put even weights h(b)=H_b/2 at each non-self-opposite pair b,−b; at b=q/2 when q even put H_b itself. Choose h(0) so sum of h is zero, without changing D. Let F(a)=sum_{b mod q} h(b)e^{2pi i ab/q}. F is real/even and F(0)=0. The absolutely convergent Fourier series of d(x)=||x|| is
d(x)=1/4−(1/pi²)sum_{n odd nonzero}e^{2pi i nx}/n².
On the q-grid its discrete coefficients are the aliases c_l=sum_{n≡l mod q} d_hat(n). Every c_l<=0 for l≠0; sum of their absolute values is c_0 because d(0)=0. The mean c_0<=1/4 is (q²−1)/(4q²) for odd q and 1/4 for even q. The absolute sum A of the coefficients for l=1 and l=−1 (count the residue just once if q=2) is >=2/pi² by the two original n=±1 harmonics. Thus A>c_0−A.

Substitution yields D(a)=sum_l c_l F(la), with c_0 F(0)=0. Combine the two dominant modes using evenness:
D(a)=−A F(a)+sum_{l not in {0,±1}} c_l F(la).
For a maximizing |F(a)|, A||F||∞<=||D||∞+(c_0−A)||F||∞. Hence
||F||∞ <= ||D||∞/(2A−c_0) <= ||D||∞/(4/pi²−1/4).
Injective, including over rational weights. Since the matrix is square, invertible. No arithmetic of q was assumed.

The rearranged equation is a Neumann contraction F_new(a)=−D(a)/A + sum_{other l}(c_l/A)F_old(la), contraction constant <= pi²/8−1 < .234. Starting at F=0 gives uniform geometric convergence. Apply inverse discrete Fourier transform to recover h, then fold. Bounds above also apply to any difference of decks; inverse DFT bounds each h error by the Fourier sup error, and folding costs at most a factor2. Inverting an exact rational deck therefore gives exact folded weights. A total-mass read then recovers the previously invisible zero bin.

Crucially, this recovers the full **folded modular speed inventory** and hence all rational-grid minima and blocker counts, but not signed individual speeds, actual integer heights or the envelope at irrational phases. No global LRC implication.

## Prime-power exact primitive sector and its residual ambiguity

Independently, for S a Boolean strict-safe set of unit numerators modulo q=p^k, k>=2, and zeta_q primitive, one value P_S(zeta_q) is equal for two sets iff their coefficient difference is constant on each of the p-lift fibers r mod p^(k−1). This follows from the exact rational relation ideal (Phi_{p^k}), where Phi=1+X^(p^(k−1))+...+X^((p−1)p^(k−1)). Degree<q implies the quotient has degree<p^(k−1), giving precisely one constant per fiber. Binary mixed fibers are reconstructed uniquely, constant fibers are all-zero or all-one ambiguities. With total cardinality given, z such constant fibers of which k0 are full produce exactly binom(z,k0) possibilities (before optional reflection constraints). In particular if both candidate sets have <p points, equality forces identical sets. For q prime the same argument uses the single full residue fiber; unit sets force residue0=0.

Primitive-sector energy is exactly
sum_{(m,q)=1} |P_S(zeta^m)|² = p^k |S|−p^(k−1)sum_r n_r²
= p^(k−1)sum_r n_r(p−n_r),
where n_r is the occupancy of the p-fiber. This follows by summing the Ramanujan character over unit m: c_q(d)=p^k [q|d]−p^(k−1)[p^(k−1)|d]. Thus the squarefree scalar blind at q27 is replaced by an exact local collision ledger. Primitive energy vanishes exactly for unions of full p-fibers; it does not identify their locations. All q folded-distance receiver above bypasses the residual ambiguity using the full actual phase bank.

## Archived q27,25,23 data

[
  {
    "name": "AP",
    "q": 14,
    "S": [],
    "read": [
      [
        1,
        49
      ],
      [
        3,
        49
      ],
      [
        9,
        49
      ]
    ]
  },
  {
    "name": "GW",
    "q": 14,
    "S": [],
    "read": [
      [
        1,
        51
      ],
      [
        3,
        45
      ],
      [
        9,
        51
      ]
    ]
  },
  {
    "name": "q27-P10",
    "q": 27,
    "S": [
      8,
      19
    ],
    "read": [
      [
        1,
        88
      ],
      [
        3,
        93
      ],
      [
        9,
        81
      ]
    ]
  },
  {
    "name": "q27-P13",
    "q": 27,
    "S": [
      2,
      25
    ],
    "read": [
      [
        1,
        79
      ],
      [
        3,
        81
      ],
      [
        9,
        81
      ]
    ]
  },
  {
    "name": "q27-P10GW",
    "q": 27,
    "S": [
      8,
      19
    ],
    "read": [
      [
        1,
        79
      ],
      [
        3,
        93
      ],
      [
        9,
        81
      ]
    ]
  },
  {
    "name": "q27-P10K33",
    "q": 27,
    "S": [
      8,
      19
    ],
    "read": [
      [
        1,
        85
      ],
      [
        3,
        84
      ],
      [
        9,
        81
      ]
    ]
  },
  {
    "name": "q23A",
    "q": 23,
    "S": [
      7,
      16
    ],
    "read": [
      [
        1,
        73
      ],
      [
        3,
        87
      ],
      [
        9,
        79
      ]
    ]
  },
  {
    "name": "q23B",
    "q": 23,
    "S": [
      3,
      20
    ],
    "read": [
      [
        1,
        76
      ],
      [
        3,
        77
      ],
      [
        9,
        80
      ]
    ]
  },
  {
    "name": "q37C",
    "q": 37,
    "S": [
      3,
      34
    ],
    "read": [
      [
        1,
        78
      ],
      [
        3,
        120
      ],
      [
        9,
        132
      ]
    ]
  },
  {
    "name": "q77D",
    "q": 77,
    "S": [
      32,
      45
    ],
    "read": [
      [
        1,
        84
      ],
      [
        3,
        251
      ],
      [
        9,
        272
      ]
    ]
  },
  {
    "name": "q25Fib",
    "q": 25,
    "S": [
      2,
      4,
      8,
      9,
      16,
      17,
      21,
      23
    ],
    "read": [
      [
        1,
        79
      ],
      [
        3,
        72
      ],
      [
        9,
        100
      ]
    ]
  }
]

The q27 P10/P10GW/P10K33 safe-unit deck and even their minimum-distance/danger-count profiles at every unit phase coincide; yet the raw sum-of-folded-distance reads at a=1 are 88,79,85. P13 has 79 but at a=3 its sum is81 vs93 for P10GW. Thus two named reads split the four q27 fixtures, including the nonunit phase a=3. q23 A/B safe decks {7,16} versus {3,20}, raw distance at a=1 is73 versus76. q25 fibbinary has eight safe units and is not a squarefree zero-information case. This is a noncircular read of actual speed residues, not a route label.

## Controls

Exactly 159 matrices q2..160, summed rank6400, zero modular rank defects mod 1,000,003 (prime); the all-q Fourier contraction is the proof. Selected q14,21,23,25,27,37,63,77,84,112,150,160:
```json
[{"q":14,"dim":7,"rank":7,"det":838790},{"q":21,"dim":10,"rank":10,"det":496424},{"q":23,"dim":11,"rank":11,"det":752010},{"q":25,"dim":12,"rank":12,"det":113136},{"q":27,"dim":13,"rank":13,"det":768332},{"q":37,"dim":18,"rank":18,"det":382948},{"q":63,"dim":31,"rank":31,"det":60529},{"q":77,"dim":38,"rank":38,"det":591003},{"q":84,"dim":42,"rank":42,"det":301650},{"q":112,"dim":56,"rank":56,"det":59129},{"q":150,"dim":75,"rank":75,"det":487870},{"q":160,"dim":80,"rank":80,"det":49085}]
```
Exact modular replay:
```js
const mod=1000003,m=x=>(x%mod+mod)%mod;function pow(a,n){let r=1;while(n){if(n&1)r=m(r*a);a=m(a*a);n>>=1}return r}
function rank(q){let s=Math.floor(q/2),A=Array.from({length:s},(_,i)=>Array.from({length:s},(_,j)=>{let r=(i+1)*(j+1)%q;return Math.min(r,q-r)}));let r=0,det=1;for(let j=0;j<s;j++){let k=r;while(k<s&&!A[k][j])k++;if(k===s)continue;if(k!==r){[A[k],A[r]]=[A[r],A[k]];det=m(-det)}let a=A[r][j],f=pow(a,mod-2);det=m(det*a);for(let i=r+1;i<s;i++){let z=m(A[i][j]*f);if(z)for(let c=j;c<s;c++)A[i][c]=m(A[i][c]-z*A[r][c]);}r++}return{q,dim:s,rank:r,det:det}}
let R=[];for(let q=2;q<=160;q++)R.push(rank(q));R

```

## Three historical mechanisms and current peer connection

* [S31 rational mask phases](https://github.com/eliottcassidy2000/math/commit/a659d8b2e75c9be66ef26538e00acdd0d6333039) retains exact common-phase frequency modes; aliasing here is exact rather than sampled.
* [S57 timed observer inverse](https://github.com/eliottcassidy2000/math/commit/2abdc12efadcd7641c802bb176c608ae13e54de0) recovered integer speeds from signed divisor inversion. This bounded folded-distance receiver is a distinct, uniformly stable cyclic inverse, with no height recovery claim.
* [S184 folded-unit composite capacity](https://github.com/eliottcassidy2000/each-problem/commit/ad01b1fc92274ed631616014f530e3d44e1b0c7f) is the literal unit-blocker quantity obtained after restoring the histogram.
* Peer [Riemann all-prime-power section elimination](https://github.com/eliottcassidy2000/each-problem/commit/e51aeb86ecff55e2f5ae08885dd61c6dab33f253) keeps restricted subset masks via Lucas digits; the primitive cyclotomic kernel here exactly specifies what one primitive coefficient forgets. The full distance deck instead gives a stable all-modulus inverse without prime-power restrictions. [Gauss all composite capacities](https://github.com/eliottcassidy2000/each-problem/commit/4426fcce6a05c0dce9e8d04fcaade9cab1d5a256) gives complementary full physical blocker feasibility beyond scalar capacity.

Next S196b; fourteen-defect frontier r<=4 completed separately. No LRC conjecture proof.
