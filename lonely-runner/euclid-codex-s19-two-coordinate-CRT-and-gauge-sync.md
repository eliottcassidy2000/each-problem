# Codex S19: all-multiplier synchronized-wall palette, gauge dependence, and two-coordinate CRT noncommon compiler

Rotation 130, candidate record 3841. [Pinned S19 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2338-from-monad-explorer-2026-07-16-codex-s19-parallel-class-owne.md) and [HYP-7084](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-7084-owner-packet-parallel-class-current.md) close synchronized doubling walls but leave the noncommon gcd sheets. Use [pass129's exact all-a primitive](https://github.com/eliottcassidy2000/each-problem/commit/9099dd8f2c82477ac61753d70da336fff0f6bac2) and [S44 shared-prime-power phase separator](https://github.com/eliottcassidy2000/each-problem/commit/b8c63f61cbdd66fb01692d976f8a7525a1e4f323) as inputs. Two principal results: exact synchronized envelopes for ALL integer resonance multipliers and exact noncommon extrema over a two-dimensional periodic bank without a full lcm² scan.

## 1. Gauge-aware synchronized palette

Use q=7, a mod7=r. Let H_(a,M)(y)=a times the periodic zero-anchored primitive of the centered owner waveform in pass129. Then at y=j/7
H_(a,M)(j/7)=(7 sum_(c<j) J_r(c,s(c,M))−j K_r(M))/343.
This is independent of the quotient of a by seven, because both primitive endpoint evaluations inside the partial-cell formula have the same phase at a cell boundary. At synchronized p=k/7, all five moving slow speeds cross; missed-before set is determined by residues e_i k−1 and stationary sector0, after by e_i k and0. For z=t mod7 the phase is j=z k mod7. Thus all synchronized contributions for any (a,t) depend exactly on 5-residue multiset, r,z and scaling 1/(at).

Important gauge point: the actual S19 verifier uses the primitive anchored at zero (not a mean-zero primitive). Adding a pattern-specific constant changes the split between synchronized and noncommon walls though the total telescopes unchanged. This is not a contradiction; a partial owner sum is gauge dependent.

For the alternative mean-zero gauge use G_s(y) centered Bernoulli primitive of g_s. Its knot values g_s(j)=49G_s(j/7) are integers, and 686 times its own primitive at j/7 is the cumulative trapezoid sum Z_s(j)=sum_(i<j)(g_s(i)+g_s(i+1)). Let s_c=s(c,M), inactive as zero, P_c=sum_(j<c)J_r(j,s_j), and K=sum J. Then
686 mean(H_(a,M)) = A_r(M)+B_r(M)/a,
A_r=2 sum_c(P_c−g_(s_c)(rc mod7))−7K,
B_r=sum_c [Z_(s_c)(r(c+1) mod7)−Z_(s_c)(rc mod7)].
Proof: integrate the partial-cell primitive from pass129, using the above periodic primitive Z for the G_s(ay) term and linear mean of y. Thus the synchronized mean-zero coefficient has the form (U+V/a)/(686 a t); U,V integers from the finite palette. 3,584 independent cell-primitive integrations for a1..28 confirm this formula exactly.

## 2. Sharp all-multiplier synchronized bounds (both gauges)

For each of 461 primitive residue multisets, enumerate 5 distinct speeds in [1,35] to find the minimum feasible diameter D, as in S19; every nonzero multiset has a primitive realization. This finite enumeration really does find the global minimum diameter because each minimum <=35. For r,z choose minimal t>D with t=z mod7. In zero-anchored gauge the coefficient has fixed sign and falls as 1/a, so choose least positive a=r mod7. In centered gauge optimize U/a+V/a²: its only stationary point is a=−2V/U if U≠0; compare first positive representative, nearest two admissible lattice points around a positive critical point, and zero limit. Every row here has both positive and negative attainable values except zero-anchored r0, so the zero limit cannot improve the listed nonzero extrema. Exact comparisons by cross multiplication.

All normalized extrema G_sync (not tG_sync):

| a mod7 | zero-anchored lower | upper | mean-zero lower | upper |
|---|---:|---:|---:|---:|
|0|0|0|-2/2401|5/4802|
|1|-5/392|25/2058|-27/2744|5/686|
|2|-23/784|229/5488|-3/196|99/2744|
|3|-47/4116|16/1029|-29/3528|473/24696|
|4|-9/784|137/10976|-61/6272|11/896|
|5|-13/980|41/3430|-17/2450|809/68600|
|6|-4/1029|109/16464|-5/1176|709/98784|

S19's doubled bounds and extremizers reproduced exactly in its anchored gauge, and unexpectedly are the global extrema even when all positive a are allowed. In the mean-zero gauge the all-a envelope narrows (global lower -3/196, upper99/2744), but this does NOT automatically sharpen the total error because noncommon walls receive the compensating constants. In residue zero the total remainder at synchronized boundaries is zero in the anchor convention but can be nonzero in the centered convention, another explicit witness of the split's gauge dependence.

## 3. Exact noncommon maximum/minimum via 2D CRT

For fixed E, write local periods M_e=7e,L=lcm M_e. At each physical wall p assign any one actual owner e (one with denominator dividing M_e). Its remainder contribution H_(a,M^-)(tp)−H_(a,M^+)(tp) is a table in (a mod M_e,t mod M_e) by pass129. Sum assigned walls to make f_e(a,t), with synchronized walls excluded if studying only the noncommon component. Then S= sum f_e. Shared cuts assigned exactly once; the sum is assignment-independent.

Put C=lcm_{e<f} gcd(M_e,M_f), d_e=gcd(C,M_e). Condition on the TWO shared coordinates (r,s) modulo C. Each possible local a,t is constrained only by a=r mod d_e and t=s mod d_e. Independent local minimizers glue into one global pair (a,t) by applying the generalized CRT separately in each coordinate, since every pair overlap divides C. Hence
min S=min_(r,s mod C) sum_e min_{a≡r,t≡s mod d_e} f_e(a,t),
and exactly similarly for max. Every extremum is attained (residue zero gets a positive representative L). The separator remains universally minimal, since arbitrary local tables can depend on one coordinate only and inherit S44's necessity argument. The phase search after local table construction costs O(sum_e M_e² + C² count(E)) rather than O(L²). Physical wall tables use direct integer Bernoulli evaluation with O(sum_e M_e² times owner-wall count) work, no lcm-grid storage.

For E={0,5,7,11,13,17}, L595595, naive double phase bank 354,733,404,025. Exact construction needs 31,997 local table entries and 49 shared rows. The exact noncommon S min/max -102675179/29184155 and 94557430/29184155, reached at (a,t) residues(585259,302261) and(32868,303395); sync and total separately evaluated. For general core this gives rigorous |a t times error remainder| envelopes including actual signed noncommon interactions, not merely sums of local absolute sheet caps. It is not a universal bound over unbounded cores or a proof of global LRC.

## 4. Replay and exact controls

22,589 synchronized residue rows (461×49), checked in each gauge. Exact minimum-diameter census; all anchored a2 extrema match historical S19. 3,584 literal primitive-integral checks. Five core CRT tables each for full/sync/noncommon, with reconstructed witnesses and complete L² sweeps on the first three small cores for all three components. The full small-core extrema agree with pass129.

```json
{
 "anchored": [
  {
   "lo": {
    "R": [
     1,
     2,
     3,
     4,
     5
    ],
    "E": [
     1,
     2,
     3,
     4,
     5
    ],
    "D": 5,
    "r": 0,
    "z": 0,
    "a": 7,
    "t": 7,
    "U": 0,
    "V": 0,
    "num": 0,
    "den": 235298
   },
   "hi": {
    "R": [
     1,
     2,
     3,
     4,
     5
    ],
    "E": [
     1,
     2,
     3,
     4,
     5
    ],
    "D": 5,
    "r": 0,
    "z": 0,
    "a": 7,
    "t": 7,
    "U": 0,
    "V": 0,
    "num": 0,
    "den": 235298
   }
  },
  {
   "lo": {
    "R": [
     0,
     2,
     3,
     4,
     5
    ],
    "E": [
     2,
     3,
     4,
     5,
     7
    ],
    "D": 7,
    "r": 1,
    "z": 1,
    "a": 1,
    "t": 8,
    "U": -70,
    "V": 0,
    "num": -70,
    "den": 5488
   },
   "hi": {
    "R": [
     1,
     2,
     3,
     4,
     5
    ],
    "E": [
     1,
     2,
     3,
     4,
     5
    ],
    "D": 5,
    "r": 1,
    "z": 6,
    "a": 1,
    "t": 6,
    "U": 50,
    "V": 0,
    "num": 50,
    "den": 4116
   }
  },
  {
   "lo": {
    "R": [
     0,
     1,
     2,
     5,
     6
    ],
    "E": [
     1,
     2,
     5,
     6,
     7
    ],
    "D": 7,
    "r": 2,
    "z": 1,
    "a": 2,
    "t": 8,
    "U": -322,
    "V": 0,
    "num": -644,
    "den": 21952
   },
   "hi": {
    "R": [
     0,
     3,
     4,
     5,
     6
    ],
    "E": [
     3,
     4,
     5,
     6,
     7
    ],
    "D": 7,
    "r": 2,
    "z": 1,
    "a": 2,
    "t": 8,
    "U": 458,
    "V": 0,
    "num": 916,
    "den": 21952
   }
  },
  {
   "lo": {
    "R": [
     0,
     1,
     2,
     3,
     6
    ],
    "E": [
     1,
     2,
     3,
     6,
     7
    ],
    "D": 7,
    "r": 3,
    "z": 1,
    "a": 3,
    "t": 8,
    "U": -188,
    "V": 0,
    "num": -564,
    "den": 49392
   },
   "hi": {
    "R": [
     0,
     2,
     4,
     5,
     6
    ],
    "E": [
     2,
     4,
     5,
     6,
     7
    ],
    "D": 7,
    "r": 3,
    "z": 1,
    "a": 3,
    "t": 8,
    "U": 256,
    "V": 0,
    "num": 768,
    "den": 49392
   }
  },
  {
   "lo": {
    "R": [
     0,
     1,
     3,
     4,
     6
    ],
    "E": [
     1,
     3,
     4,
     6,
     7
    ],
    "D": 7,
    "r": 4,
    "z": 1,
    "a": 4,
    "t": 8,
    "U": -252,
    "V": 0,
    "num": -1008,
    "den": 87808
   },
   "hi": {
    "R": [
     1,
     2,
     3,
     5,
     6
    ],
    "E": [
     1,
     2,
     3,
     5,
     6
    ],
    "D": 6,
    "r": 4,
    "z": 1,
    "a": 4,
    "t": 8,
    "U": 274,
    "V": 0,
    "num": 1096,
    "den": 87808
   }
  },
  {
   "lo": {
    "R": [
     0,
     1,
     2,
     5,
     6
    ],
    "E": [
     1,
     2,
     5,
     6,
     7
    ],
    "D": 7,
    "r": 5,
    "z": 1,
    "a": 5,
    "t": 8,
    "U": -364,
    "V": 0,
    "num": -1820,
    "den": 137200
   },
   "hi": {
    "R": [
     0,
     2,
     3,
     4,
     6
    ],
    "E": [
     2,
     3,
     4,
     6,
     7
    ],
    "D": 7,
    "r": 5,
    "z": 1,
    "a": 5,
    "t": 8,
    "U": 328,
    "V": 0,
    "num": 1640,
    "den": 137200
   }
  },
  {
   "lo": {
    "R": [
     1,
     2,
     3,
     5,
     6
    ],
    "E": [
     1,
     2,
     3,
     5,
     6
    ],
    "D": 6,
    "r": 6,
    "z": 1,
    "a": 6,
    "t": 8,
    "U": -128,
    "V": 0,
    "num": -768,
    "den": 197568
   },
   "hi": {
    "R": [
     1,
     2,
     3,
     4,
     5
    ],
    "E": [
     1,
     2,
     3,
     4,
     5
    ],
    "D": 5,
    "r": 6,
    "z": 1,
    "a": 6,
    "t": 8,
    "U": 218,
    "V": 0,
    "num": 1308,
    "den": 197568
   }
  }
 ],
 "centered": [
  {
   "lo": {
    "R": [
     0,
     1,
     2,
     3,
     4
    ],
    "E": [
     1,
     2,
     3,
     4,
     7
    ],
    "D": 7,
    "r": 0,
    "z": 1,
    "a": 7,
    "t": 8,
    "U": -32,
    "V": 0,
    "num": -224,
    "den": 268912
   },
   "hi": {
    "R": [
     1,
     2,
     3,
     4,
     5
    ],
    "E": [
     1,
     2,
     3,
     4,
     5
    ],
    "D": 5,
    "r": 0,
    "z": 6,
    "a": 7,
    "t": 6,
    "U": 30,
    "V": 0,
    "num": 210,
    "den": 201684
   }
  },
  {
   "lo": {
    "R": [
     0,
     3,
     4,
     5,
     6
    ],
    "E": [
     3,
     4,
     5,
     6,
     7
    ],
    "D": 7,
    "r": 1,
    "z": 1,
    "a": 1,
    "t": 8,
    "U": -54,
    "V": 0,
    "num": -54,
    "den": 5488
   },
   "hi": {
    "R": [
     0,
     1,
     2,
     4,
     6
    ],
    "E": [
     1,
     2,
     4,
     6,
     7
    ],
    "D": 7,
    "r": 1,
    "z": 1,
    "a": 1,
    "t": 8,
    "U": 40,
    "V": 0,
    "num": 40,
    "den": 5488
   }
  },
  {
   "lo": {
    "R": [
     0,
     1,
     2,
     5,
     6
    ],
    "E": [
     1,
     2,
     5,
     6,
     7
    ],
    "D": 7,
    "r": 2,
    "z": 1,
    "a": 2,
    "t": 8,
    "U": -154,
    "V": -28,
    "num": -336,
    "den": 21952
   },
   "hi": {
    "R": [
     0,
     3,
     4,
     5,
     6
    ],
    "E": [
     3,
     4,
     5,
     6,
     7
    ],
    "D": 7,
    "r": 2,
    "z": 1,
    "a": 2,
    "t": 8,
    "U": 372,
    "V": 48,
    "num": 792,
    "den": 21952
   }
  },
  {
   "lo": {
    "R": [
     1,
     2,
     3,
     5,
     6
    ],
    "E": [
     1,
     2,
     3,
     5,
     6
    ],
    "D": 6,
    "r": 3,
    "z": 1,
    "a": 3,
    "t": 8,
    "U": -130,
    "V": -16,
    "num": -406,
    "den": 49392
   },
   "hi": {
    "R": [
     0,
     2,
     4,
     5,
     6
    ],
    "E": [
     2,
     4,
     5,
     6,
     7
    ],
    "D": 7,
    "r": 3,
    "z": 1,
    "a": 3,
    "t": 8,
    "U": 295,
    "V": 61,
    "num": 946,
    "den": 49392
   }
  },
  {
   "lo": {
    "R": [
     0,
     1,
     3,
     4,
     6
    ],
    "E": [
     1,
     3,
     4,
     6,
     7
    ],
    "D": 7,
    "r": 4,
    "z": 1,
    "a": 4,
    "t": 8,
    "U": -210,
    "V": -14,
    "num": -854,
    "den": 87808
   },
   "hi": {
    "R": [
     1,
     2,
     3,
     5,
     6
    ],
    "E": [
     1,
     2,
     3,
     5,
     6
    ],
    "D": 6,
    "r": 4,
    "z": 1,
    "a": 4,
    "t": 8,
    "U": 274,
    "V": -18,
    "num": 1078,
    "den": 87808
   }
  },
  {
   "lo": {
    "R": [
     0,
     1,
     2,
     5,
     6
    ],
    "E": [
     1,
     2,
     5,
     6,
     7
    ],
    "D": 7,
    "r": 5,
    "z": 1,
    "a": 5,
    "t": 8,
    "U": -182,
    "V": -42,
    "num": -952,
    "den": 137200
   },
   "hi": {
    "R": [
     0,
     2,
     3,
     4,
     6
    ],
    "E": [
     2,
     3,
     4,
     6,
     7
    ],
    "D": 7,
    "r": 5,
    "z": 1,
    "a": 5,
    "t": 8,
    "U": 310,
    "V": 68,
    "num": 1618,
    "den": 137200
   }
  },
  {
   "lo": {
    "R": [
     0,
     1,
     4,
     5,
     6
    ],
    "E": [
     1,
     4,
     5,
     6,
     7
    ],
    "D": 7,
    "r": 6,
    "z": 1,
    "a": 6,
    "t": 8,
    "U": -136,
    "V": -24,
    "num": -840,
    "den": 197568
   },
   "hi": {
    "R": [
     1,
     2,
     3,
     4,
     5
    ],
    "E": [
     1,
     2,
     3,
     4,
     5
    ],
    "D": 5,
    "r": 6,
    "z": 1,
    "a": 6,
    "t": 8,
    "U": 238,
    "V": -10,
    "num": 1418,
    "den": 197568
   }
  }
 ],
 "crtExamples": [
  {
   "E": [
    0,
    2,
    3,
    5,
    7,
    11
   ],
   "kind": "all",
   "L": 16170,
   "C": 7,
   "phaseRows": 49,
   "localSlots": 10192,
   "walls": 122,
   "lo": -1543297,
   "hi": 1742279,
   "den": 792330,
   "lw": [
    8173,
    13637
   ],
   "hw": [
    6481,
    12629
   ]
  },
  {
   "E": [
    0,
    2,
    3,
    5,
    7,
    11
   ],
   "kind": "noncommon",
   "L": 16170,
   "C": 7,
   "phaseRows": 49,
   "localSlots": 10192,
   "walls": 115,
   "lo": -1559467,
   "hi": 1745289,
   "den": 792330,
   "lw": [
    8173,
    13637
   ],
   "hw": [
    15454,
    12587
   ]
  },
  {
   "E": [
    0,
    2,
    3,
    5,
    7,
    11
   ],
   "kind": "sync",
   "L": 16170,
   "C": 7,
   "phaseRows": 49,
   "localSlots": 10192,
   "walls": 7,
   "lo": -420420,
   "hi": 177870,
   "den": 792330,
   "lw": [
    5,
    2
   ],
   "hw": [
    3,
    2
   ]
  },
  {
   "E": [
    0,
    5,
    7,
    11,
    13,
    17
   ],
   "kind": "all",
   "L": 595595,
   "C": 7,
   "phaseRows": 49,
   "localSlots": 31997,
   "walls": 262,
   "lo": -104956371,
   "hi": 103285430,
   "den": 29184155,
   "lw": [
    308319,
    416326
   ],
   "hw": [
    336732,
    57248
   ]
  },
  {
   "E": [
    0,
    5,
    7,
    11,
    13,
    17
   ],
   "kind": "noncommon",
   "L": 595595,
   "C": 7,
   "phaseRows": 49,
   "localSlots": 31997,
   "walls": 255,
   "lo": -102675179,
   "hi": 94557430,
   "den": 29184155,
   "lw": [
    585259,
    302261
   ],
   "hw": [
    32868,
    303395
   ]
  },
  {
   "E": [
    0,
    5,
    7,
    11,
    13,
    17
   ],
   "kind": "sync",
   "L": 595595,
   "C": 7,
   "phaseRows": 49,
   "localSlots": 31997,
   "walls": 7,
   "lo": -3403400,
   "hi": 19484465,
   "den": 29184155,
   "lw": [
    3,
    4
   ],
   "hw": [
    2,
    1
   ]
  }
 ]
}
```

```js
// centered gauge:

const q=7,DEN=686,gcd=(a,b)=>b?gcd(b,a%b):a,mod=(a,m)=>(a%m+m)%m;
const G=Array.from({length:8},(_,s)=>Array.from({length:7},(_,k)=>{let u=mod(k-s,7);return s===7?0:u===0?-3:4-u;}));
const Z=G.map(row=>{let z=[0];for(let i=0;i<7;i++)z.push(z.at(-1)+row[i]+row[(i+1)%7]);if(z[7]!==0)throw Error("primitive");return z;});
const pal=Array.from({length:7},(_,r)=>Array.from({length:128},(_,m)=>{let A=0,B=0,K=0,p=[0],miss=Array.from({length:7},(_,s)=>s).filter(s=>m>>s&1),t=[];
for(let c=0;c<7;c++){let s=miss.length===1&&c!==miss[0]?miss[0]:miss.length===2&&miss.includes(c)?miss.find(x=>x!==c):7;t.push(s);K+=s===7?0:7*(mod(s-c*r,7)<r)-r;p.push(K);}
for(let c=0;c<7;c++){let s=t[c];A+=2*p[c]-2*G[s][r*c%7];B+=Z[s][r*(c+1)%7]-Z[s][r*c%7];}A-=7*K;
return {U:Array.from({length:7},(_,z)=>14*p[z]-2*z*K-A),V:-B};}));
function coeff(R,r,z){let U=0,V=0;for(let k=1;k<7;k++){let a=1,b=1;for(let e of R){a|=1<<mod(e*k-1,7);b|=1<<(e*k%7);}let x=pal[r][127^a],y=pal[r][127^b];U+=x.U[z*k%7]-y.U[z*k%7];V+=x.V-y.V;}return {U,V};}
let minDia=new Map();function rec(E,last){if(E.length===5){if(E.reduce(gcd,0)!==1)return;let key=E.map(x=>x%7).sort((a,b)=>a-b).join(),D=E.at(-1);if(!minDia.has(key)||minDia.get(key).D>D)minDia.set(key,{D,E:E.slice()});return;}for(let x=last+1;x<=35-(4-E.length);x++)rec([...E,x],x);}rec([],0);
function cmp(a,b){let x=BigInt(a.num)*BigInt(b.den)-BigInt(b.num)*BigInt(a.den);return x<0n?-1:x>0n?1:0;}
let ext=Array.from({length:7},()=>({lo:null,hi:null})),a2={lo:null,hi:null},coeff2={lo:null,hi:null},total=0;
for(let [key,{D,E}]of minDia){let R=key.split(',').map(Number);
 for(let r=0;r<7;r++)for(let z=0;z<7;z++){let {U,V}=coeff(R,r,z),t=D+1+mod(z-(D+1),7),a0=r||7,C=[a0];let crit=U!==0?-2*V/U:0;
 if(crit>=a0){let k=Math.floor((crit-a0)/7);C.push(a0+7*k,a0+7*(k+1));}
 for(let a of new Set(C)){let x={R,E,D,r,z,a,t,U,V,num:U*a+V,den:DEN*a*a*t};let arow=ext[r];if(!arow.lo||cmp(x,arow.lo)<0)arow.lo=x;if(!arow.hi||cmp(x,arow.hi)>0)arow.hi=x;}
 if(r===2){let x={R,E,D,t,U,V,num:2*U+V,den:DEN*4*t};if(!a2.lo||cmp(x,a2.lo)<0)a2.lo=x;if(!a2.hi||cmp(x,a2.hi)>0)a2.hi=x;let y={...x,den:DEN*4};if(!coeff2.lo||cmp(y,coeff2.lo)<0)coeff2.lo=y;if(!coeff2.hi||cmp(y,coeff2.hi)>0)coeff2.hi=y;}
 total++;}
}


let checks=0;
for(let a=1;a<=28;a++)for(let m=0;m<128;m++){let miss=Array.from({length:7},(_,i)=>i).filter(i=>m>>i&1),values=[];for(let j=0;j<7*a;j++){let c=Math.floor(j/a),s=miss.length===1&&c!==miss[0]?miss[0]:miss.length===2&&miss.includes(c)?miss.find(x=>x!==c):7;values.push(s===7?0:7*(j%7===s)-1)}
let K=values.reduce((a,b)=>a+b,0),H=0,sum=0;
for(let v of values){let old=H;H+=14*a*v-2*K;sum+=old+H;}if(H!==0||sum%(14*a)!==0)throw Error("integral");
let r=a%7,anch=pal[r][m].U[0],W=pal[r][m].V;if(sum/(14*a)!==-anch*a-W)throw Error("mean gauge");checks++;
}

console.log(ext,checks);
// anchored gauge: in palette construction replace return by
// return {U:Array.from({length:7},(_,z)=>14*p[z]-2*z*K),V:0};
// and re-run same extrema compiler.
```
Separate CRT replay:
```js

const q=7,gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,mod=(a,m)=>(a%m+m)%m;
function compile(E,kind="all"){
 let es=E.filter(e=>e),ms=es.map(e=>q*e),L=ms.reduce(lcm,q),C=ms.flatMap((m,i)=>ms.slice(i+1).map(n=>gcd(m,n))).reduce(lcm,1),P=[...new Set(ms.flatMap(m=>Array.from({length:m},(_,j)=>j*(L/m))))].sort((a,b)=>a-b);
 let M=P.map((p,i)=>{let z=p+(P[i+1]??L),mask=0;for(let e of E)mask|=1<<Math.floor(e*z%(2*L)*q/(2*L));return 127^mask});
 let walls=P.map((p,i)=>[p,M[(i+P.length-1)%P.length],M[i]]).filter(([p,a,b])=>a!==b&&(kind==="all"||(kind==="noncommon"?p%(L/q)!==0:p%(L/q)===0)));
 let masks=[...new Set(M)],idx=new Map(masks.map((m,i)=>[m,i])),target=masks.map(m=>{let a=Array.from({length:q},(_,s)=>s).filter(s=>m>>s&1);return Array.from({length:q},(_,c)=>a.length===1?(c===a[0]?-1:a[0]):a.length===2?(c===a[0]?a[1]:c===a[1]?a[0]:-1):-1)});
 let F=Array.from({length:q},(_,r)=>target.map(t=>{let p=[0];for(let c=0;c<q;c++){let s=t[c];p.push(p.at(-1)+(s<0?0:q*(mod(s-c*r,q)<r)-r));}return p;}));
 const G=(s,u)=>s===q?0:q*q*Math.max(0,Math.min(u-s*L/q,L/q))-q*u;
 const tab=Array.from({length:q},(_,r)=>target.map((t,m)=>Array.from({length:q},(_,c)=>{let s=t[c]<0?q:t[c];return {s,b:F[r][m][c]*L-G(s,mod(r*c,q)*L/q),K:F[r][m][q]}})));
 const arrays=ms.map(m=>new Float64Array(m*m));
 for(let [p,old,nu]of walls){let j=ms.findIndex(m=>p%(L/m)===0),m=ms[j],arr=arrays[j],u=idx.get(old),v=idx.get(nu);for(let a=0;a<m;a++)for(let t=0;t<m;t++){
  let y=t*p%L,c=Math.floor(q*y/L),z=a*y%L,x=tab[a%q][u][c],h=tab[a%q][v][c];arr[a*m+t]+=x.b-h.b+G(x.s,z)-G(h.s,z)-y*(x.K-h.K);if(!Number.isSafeInteger(arr[a*m+t]))throw Error('scale');
 }}
 let locals=ms.map((m,i)=>{let d=gcd(m,C),lo=Array(d*d).fill(Infinity),hi=Array(d*d).fill(-Infinity),wlo=[],whi=[];for(let a=0;a<m;a++)for(let t=0;t<m;t++){let j=(a%d)*d+t%d,z=arrays[i][a*m+t];if(z<lo[j]){lo[j]=z;wlo[j]=[a,t]}if(z>hi[j]){hi[j]=z;whi[j]=[a,t]}}return {d,lo,hi,wlo,whi};});
 let lo=Infinity,hi=-Infinity,lr,hr;
 for(let a=0;a<C;a++)for(let t=0;t<C;t++){let x=0,y=0;for(let v of locals){let j=(a%v.d)*v.d+t%v.d;x+=v.lo[j];y+=v.hi[j];}if(x<lo){lo=x;lr=[a,t]}if(y>hi){hi=y;hr=[a,t]}}
 function reconstruct([a,t],name){let A=a,T=t,M=C;for(let i=0;i<ms.length;i++){let v=locals[i],m=ms[i],[aa,tt]=v[name][(a%v.d)*v.d+t%v.d];while(A%m!==aa)A+=M;while(T%m!==tt)T+=M;M=lcm(M,m);A%=M;T%=M;}return [A,T];}
 const S=(a,t)=>ms.reduce((z,m,j)=>z+arrays[j][(a%m)*m+t%m],0);
 let lw=reconstruct(lr,"wlo"),hw=reconstruct(hr,"whi");if(S(...lw)!==lo||S(...hw)!==hi)throw Error('witness');
 if(L<=420){let x=Infinity,y=-Infinity;for(let a=0;a<L;a++)for(let t=0;t<L;t++){let s=S(a,t);x=Math.min(x,s);y=Math.max(y,s)}if(x!==lo||y!==hi)throw Error('full check');}
 return {E,kind,L,C,phaseRows:C*C,localSlots:ms.reduce((z,m)=>z+m*m,0),walls:walls.length,lo,hi,den:q*q*L,lw,hw};
}

for(let E of [[0,1,2,3,4,5],[0,1,2,3,4,6],[0,1,2,3,5,6],[0,2,3,5,7,11],[0,5,7,11,13,17]])for(let kind of ["all","noncommon","sync"])console.log(compile(E,kind));
```

Archive roots: HYP-7084 current/owner doubling, HYP-7085 gcd-sheet words, THM-913 parallel-class circle, S44 shared phase separator. Peer S312 actual fixed-anchor chart removes exponential switch search; here a similar choice of named shared residues removes the lcm-square search, while gauge-dependent partial sums still require explicit convention. Neither is a universal positivity or LRC theorem.
