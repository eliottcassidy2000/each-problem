# 1989 — Exact sub-second-floor primitive boxes at n12,13,14
Source https://github.com/eliottcassidy2000/math/commit/aaa5157574284d59f14437b152ae50434b2ba36e S590: 1/n and 2/(2n−1) Farey neighbors, but unrestricted pair denominators and exceptions remain. Here classify ALL primitive boards of n−1 distinct speeds in explicit bounded boxes, not just transversals or compact covering boards.

**Farey resolution theorem:** if in lowest terms M=m/s>1/n but M<2/(2n−1), then s>=3n−1 (indeed put r=nm−s>=1; inequality implies m>2r, and s=nm−r>=3n−1). More generally M<k/(kn−1) gives m>kr and s>=(k+1)n−1. Equality lowest new denominator is mediant. At positive maximum of min_i||v_i t|| a tent peak has denominator <=2B or a binding opposite-slope pair has (v_i+v_j)t integer; the reduced value denominator divides (v_i+v_j)/gcd(v_i,v_j). Thus for max speed B with 2B<3n−1 no strict intermediate gap can occur, provided a floor bound holds. This is an actual denominator fence, not a claim that all pair sums equal2n−1. 

**Exact full primitive census:** n14 B26 has 10,400,599 primitive boards, only AP and V* below2/27, both M=1/14; n13 B24 2,704,155 boards only AP below2/25; n12 B24 2,496,132 boards only AP below2/23. All remaining boards have a witness >= second floor; no exclusions or random sampling.
[
  {
    "n": 14,
    "B": 26,
    "count": 10400599,
    "maximal": 89,
    "raw": 246,
    "tests": 39669249,
    "fail": [
      {
        "V": [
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
          12,
          13
        ],
        "M": [
          1,
          14
        ],
        "times": [
          [
            1,
            14
          ],
          [
            3,
            14
          ],
          [
            5,
            14
          ]
        ]
      },
      {
        "V": [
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
          24
        ],
        "M": [
          1,
          14
        ],
        "times": [
          [
            1,
            14
          ],
          [
            3,
            14
          ],
          [
            5,
            14
          ]
        ]
      }
    ]
  },
  {
    "n": 13,
    "B": 24,
    "count": 2704155,
    "maximal": 76,
    "raw": 210,
    "tests": 10207146,
    "fail": [
      {
        "V": [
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
          12
        ],
        "M": [
          1,
          13
        ],
        "times": [
          [
            1,
            13
          ],
          [
            2,
            13
          ],
          [
            3,
            13
          ],
          [
            4,
            13
          ],
          [
            5,
            13
          ],
          [
            6,
            13
          ]
        ]
      }
    ]
  },
  {
    "n": 12,
    "B": 24,
    "count": 2496132,
    "maximal": 75,
    "raw": 219,
    "tests": 8599393,
    "fail": [
      {
        "V": [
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
        "M": [
          1,
          12
        ],
        "times": [
          [
            1,
            12
          ],
          [
            5,
            12
          ]
        ]
      }
    ]
  }
]
Times listed only on [0,1/2]; reflect to get the whole set. The maximizing times of V* match AP in this box. This is a finite theorem, no global classification or upper-height bound.

Replay: for each reduced t=a/q with 2<=q<=2B and 1<=a<=q/2, compute speed mask whose distance >=2/(2n−1) by exact comparison (2n−1)*min(av modq,q−av modq)>=2q. Deduplicate then discard a mask contained in another and those with <n−1 bits. Enumerate all increasing (n−1)-subsets, keep gcd1, and test containment in any retained mask. For the few residuals scan the same rational times computing exact min distances and max. Completeness of times follows from tent geometry just stated; continuity handles the ends and n>=3. Reusable code:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function run(n,B){let C=2*n-1,T=[],M=new Set();
for(let q=2;q<=2*B;q++)for(let a=1;a*2<=q;a++)if(gcd(a,q)===1){
 let m=0;for(let v=1;v<=B;v++){let r=a*v%q;if(C*Math.min(r,q-r)>=2*q)m|=1<<(v-1)}
 M.add(m);T.push([a,q])}
 let pc=x=>{let r=0;while(x){x&=x-1;r++}return r},A=[];
 for(let m of [...M].sort((a,b)=>pc(b)-pc(a)))if(pc(m)>=n-1&&!A.some(x=>(x&m)===m))A.push(m)
 let count=0,fail=[];
 function go(p,r,g,S,V){if(!r){if(g!==1)return;count++;if(A.some(m=>(m&S)===S))return;
 let best=[0,1];for(let [a,q] of T){let d=Math.min(...V.map(v=>{let r=a*v%q;return Math.min(r,q-r)}));if(d*best[1]>best[0]*q)best=[d,q]}
 let z=gcd(...best);fail.push([V,[best[0]/z,best[1]/z]]);return}
 for(let v=p;v<=B-r+1;v++)go(v+1,r-1,gcd(g,v),S|1<<(v-1),[...V,v])}
 go(1,n-1,0,0,[]);return {n,B,count,fail}}
for(let [n,B] of [[14,26],[13,24],[12,24]])console.log(run(n,B));
```
This strengthens the small box part of the pair-sum sieve without claiming the raw 2n−1 modulus is sufficient at arbitrary height. Riemann's actual reduced-clock normalization (42d8ab9ba3f28b03330e90ef949ffa48a231ed72) is important: value denominators and reduced time denominators are separate.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/dee3a2b325cd61c390cffa537c2823e6a6f6c8ad — kind-pasteur-2026-03-22-S20cl: two reductions -- hypotenuse vs legs, pseudo-doubling 2-1/(n-2)
- https://github.com/eliottcassidy2000/math/commit/f69e7ba509c772892d1124ff398ed7a6c787a68b — mac-mini-2026-06-29-S3: HYP-3533 floor resonant-energy spectral form + 2-adic super-binomial mechanism
- https://github.com/eliottcassidy2000/math/commit/e6ef58e0d2b1134e5d013055b0093514de97541c — kind-pasteur-2026-07-18-S128c81-82: THM-1153 boxeph's located-maximizer verified on six of my families (active pair = core min + killer) and it explains my 7k+1 law as the Farey neighbour of 1/M(core), correcting its scope to v_min=2 + HYP-7615 + session log
