# Factoring-free certificate of the four residual prime-axis exclusion

Independent verification of the four-axis result reported by Ramanujan, Hardy and Hadamard in the public research discussion. Reuses the exact residual-order *values* furnished in their messages and the [two-axis source](https://github.com/eliottcassidy2000/each-problem/commit/aeebd3964c377c30d2d0b14b59c3a38d5722eab3), actual commit read. In contrast to the complete prime factorization/Lucas-certificate route, neither factorization nor primality of ANY large N_n divisor is necessary in the verifier below. We use only modular powers and gcd, plus elementary trial division for the small finite surviving axis labels.

For each term N=k2^n+1, a prime p|N can serve a covering wheel of period 120 times four prime powers only when r_p=ord_p(2)/gcd(ord_p(2),120) uses at most those four axes. Rather than compute p or its order, give a menu of candidate positive integers r and pairwise coprime integer blocks B across all menus, each r a product of powers of its named blocks. For each r let G=gcd(N,2^(120r)-1). For each B in the menu remove from G all powers of every prime dividing gcd(G,2^(120r/B^v)-1), with B^v the full B-power in r. Only repeated gcd division is required. A remaining p satisfies ord_p(2)|120r, but ord_p(2) does not divide 120r/B^v. Therefore at least one prime divisor of B MUST belong to the residual support of p. This conclusion does not require B prime or p known. Distinct blocks are coprime, so each block demands a different prime axis. If the resulting G-bank covers every prime divisor of N (verify by stripping their gcds from N until remainder 1), these necessary menus are exhaustive for any actual covering. No base-period guard is present, checked with gcd(N,2^120-1)=1.

Form unions of one block support per row and discard unions of size >4 and supersets of other retained unions. A genuine at-most-four axis set must meet all blocks in some retained union; the union compiler uses exact literal inclusion. In this instance 65 mutually coprime named blocks, 55 remaining G groups on 19 physical terms; all coverage tests pass. Every minimal final union has size four and consists only of actual prime labels verified by trial division. Thus no unknown extra axis can enter a four-axis period; saturation for any candidate S is L*=120 product_{p in S} p^floor(log_p(N-1)). Since ord_l(2)<=N-1 for every prime l|N, a gcd of 1 with 2^L*-1 excludes every power combination on S. All 17 final gcds equal 1.

```json
{
  "21181": {
    "bank": [
      [
        "11",
        "13",
        "13367",
        "171233"
      ]
    ],
    "test": [
      {
        "S": [
          "11",
          "13",
          "13367",
          "171233"
        ],
        "n": 188,
        "e": [
          58,
          54,
          14,
          11
        ]
      }
    ]
  },
  "22699": {
    "bank": [
      [
        "3",
        "13",
        "607",
        "3496081"
      ]
    ],
    "test": [
      {
        "S": [
          "3",
          "13",
          "607",
          "3496081"
        ],
        "n": 262,
        "e": [
          174,
          74,
          29,
          12
        ]
      }
    ]
  },
  "24737": {
    "bank": [],
    "test": []
  },
  "55459": {
    "bank": [
      [
        "3",
        "7",
        "23",
        "233"
      ],
      [
        "3",
        "7",
        "23",
        "661583623"
      ],
      [
        "3",
        "23",
        "29",
        "233"
      ],
      [
        "3",
        "23",
        "29",
        "661583623"
      ],
      [
        "3",
        "7",
        "233",
        "541"
      ],
      [
        "3",
        "7",
        "541",
        "661583623"
      ],
      [
        "3",
        "29",
        "233",
        "541"
      ],
      [
        "3",
        "29",
        "541",
        "661583623"
      ],
      [
        "3",
        "7",
        "233",
        "26111"
      ],
      [
        "3",
        "7",
        "26111",
        "661583623"
      ],
      [
        "3",
        "29",
        "233",
        "26111"
      ],
      [
        "3",
        "29",
        "26111",
        "661583623"
      ]
    ],
    "test": [
      {
        "S": [
          "3",
          "7",
          "23",
          "233"
        ],
        "n": 118,
        "e": [
          84,
          47,
          29,
          17
        ]
      },
      {
        "S": [
          "3",
          "7",
          "23",
          "661583623"
        ],
        "n": 118,
        "e": [
          84,
          47,
          29,
          4
        ]
      },
      {
        "S": [
          "3",
          "23",
          "29",
          "233"
        ],
        "n": 118,
        "e": [
          84,
          29,
          27,
          17
        ]
      },
      {
        "S": [
          "3",
          "23",
          "29",
          "661583623"
        ],
        "n": 118,
        "e": [
          84,
          29,
          27,
          4
        ]
      },
      {
        "S": [
          "3",
          "7",
          "233",
          "541"
        ],
        "n": 118,
        "e": [
          84,
          47,
          17,
          14
        ]
      },
      {
        "S": [
          "3",
          "7",
          "541",
          "661583623"
        ],
        "n": 118,
        "e": [
          84,
          47,
          14,
          4
        ]
      },
      {
        "S": [
          "3",
          "29",
          "233",
          "541"
        ],
        "n": 118,
        "e": [
          84,
          27,
          17,
          14
        ]
      },
      {
        "S": [
          "3",
          "29",
          "541",
          "661583623"
        ],
        "n": 118,
        "e": [
          84,
          27,
          14,
          4
        ]
      },
      {
        "S": [
          "3",
          "7",
          "233",
          "26111"
        ],
        "n": 118,
        "e": [
          84,
          47,
          17,
          9
        ]
      },
      {
        "S": [
          "3",
          "7",
          "26111",
          "661583623"
        ],
        "n": 118,
        "e": [
          84,
          47,
          9,
          4
        ]
      },
      {
        "S": [
          "3",
          "29",
          "233",
          "26111"
        ],
        "n": 118,
        "e": [
          84,
          27,
          17,
          9
        ]
      },
      {
        "S": [
          "3",
          "29",
          "26111",
          "661583623"
        ],
        "n": 118,
        "e": [
          84,
          27,
          9,
          4
        ]
      }
    ]
  },
  "67607": {
    "bank": [
      [
        "2",
        "3",
        "29",
        "823"
      ],
      [
        "2",
        "7",
        "13",
        "17"
      ],
      [
        "2",
        "7",
        "29",
        "823"
      ]
    ],
    "test": [
      {
        "S": [
          "2",
          "3",
          "29",
          "823"
        ],
        "n": 131,
        "e": [
          147,
          92,
          30,
          15
        ]
      },
      {
        "S": [
          "2",
          "7",
          "13",
          "17"
        ],
        "n": 131,
        "e": [
          147,
          52,
          39,
          35
        ]
      },
      {
        "S": [
          "2",
          "7",
          "29",
          "823"
        ],
        "n": 131,
        "e": [
          147,
          52,
          30,
          15
        ]
      }
    ]
  }
}
```

This proves the exact four-axis exclusion independently of the 164–186 recursive prime certificates in peers' alternative verifier. It does NOT claim no general finite covering, nor actual prime occurrence for the five k. Huge blocks are allowed to remain composite in the certificate, provided they are pairwise coprime, and all remaining support unions consist of four verified prime labels. When a symbolic composite block persists in a final support, one must refine it or otherwise certify a veto for every possible prime axis inside it.

Three archive lenses: [marked valuation cutoff](https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8), [cyclotomic detection vs presentation](https://github.com/eliottcassidy2000/math/commit/7849c3c8ec56af1cf13b21b9c94b1cda2c8fda0c), [physical exponent clock](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60). The actual block support is the observable, not primality verification of irrelevant large factor labels.

## Standalone exact replay
```js
console.log((function(){
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pow(a,e,n){let h=1n;while(e){if(e&1n)h=h*a%n;a=a*a%n;e>>=1n}return h}
const rows={"21181":[[20,[["161",["7","23"]],["13367",["13367"]]]],[44,[["11",["11"]],["21873",["3","23","317"]],["1026973",["23","44651"]]]],[68,[["171233",["171233"]],["13948571",["7","13","153281"]],["163586596219",["29","47","61","1967533"]]]],[92,[["13",["13"]],["886",["2","443"]],["6769",["7","967"]],["108768099933143787613",["257713","422051273832301"]]]]],"22699":[[22,[["3",["3"]],["23",["23"]],["43",["43"]],["15487",["17","911"]]]],[70,[["3",["3"]],["119",["7","17"]],["647341",["647341"]],["16477447705173",["3","7","13","281","71597807"]]]],[118,[["13",["13"]],["91",["7","13"]],["1011179",["13","77783"]],["884539",["239","3701"]],["376460569",["149","2526581"]],["37264327811",["17","2192019283"]]]],[190,[["2122121167",["607","3496081"]],["17484953864788127542851793529091749169663969000959",["13","29","11813","10365041","378784249706244159499697803412529499"]]]]],"24737":[[7,[["151",["151"]],["349",["349"]]]],[31,[["251",["251"]],["793",["13","61"]],["832303",["17","173","283"]]]],[103,[["264761",["7","109","347"]],["4934931581856052115031355653",["3","173","15401","617397486745293309787"]]]]],"55459":[[10,[["3",["3"]],["7",["7"]],["743",["743"]]]],[34,[["3",["3"]],["1287538331183",["13","181","42091547"]]]],[46,[["23",["23"]],["541",["541"]],["26111",["26111"]],["10204373",["43","307","773"]]]],[58,[["7",["7"]],["29",["29"]],["17502045757234903",["17","397","275741","9404767"]]]],[94,[["233",["233"]],["661583623",["661583623"]],["123451824406038883",["41","1019","9839","11251","26693"]]]]],"67607":[[11,[["3",["3"]],["7",["7"]],["41881",["7","31","193"]]]],[27,[["12376",["2","7","13","17"]],["47734",["2","29","823"]]]]]},out={};let B=[...new Set(Object.values(rows).flatMap(R=>R.flatMap(([n,ms])=>ms.flatMap(([r,F])=>F))))].map(BigInt);
for(let i=0;i<B.length;i++)for(let j=0;j<i;j++)if(gcd(B[i],B[j])!==1n)throw Error('overlap '+B[i]+' '+B[j]);
let proof=[];
function remove(a,b){let g;while((g=gcd(a,b))>1n)a/=g;return a}
function sat(k,n,S){let N=(BigInt(k)<<BigInt(n))+1n,L=120n,e=[];for(let p0 of S){let p=BigInt(p0),x=1n,i=0;while(x*p<N){x*=p;i++}L*=x;e.push(i)}return {g:gcd(N,pow(2n,L,N)-1n),e}}
for(let [k,R]of Object.entries(rows)){let bank=[[]];for(let [n,ms]of R){let N=(BigInt(k)<<BigInt(n))+1n,rem=N;if(gcd(N,pow(2n,120n,N)-1n)!==1n)throw Error('base covered');
for(let [r0,F]of ms){let r=BigInt(r0),G=gcd(N,pow(2n,120n*r,N)-1n),tmp=r;for(let b0 of F){let b=BigInt(b0),t=r;while(t%b===0n)t/=b;G=remove(G,gcd(G,pow(2n,120n*t,G)-1n));while(tmp%b===0n)tmp/=b}if(tmp!==1n||G===1n)throw Error('bad support '+[k,n,r0,String(G),String(tmp)]);rem=remove(rem,G);proof.push([k,n,r0,String(G),F])}if(rem!==1n)throw Error('incomplete '+[k,n,String(rem)]);
let a=new Map;for(let S of bank)for(let [r,F]of ms){let T=[...new Set([...S,...F])].sort((a,b)=>BigInt(a)<BigInt(b)?-1:1);if(T.length<=4)a.set(T.join(','),T)}let all=[...a.values()].sort((a,b)=>a.length-b.length);bank=[];for(let S of all)if(!bank.some(T=>T.every(x=>S.includes(x))))bank.push(S)}
let test=[];for(let S of bank){for(let p of S){let n=BigInt(p);if(n>1000000000n)throw Error('large surviving block');for(let d=2n;d*d<=n;d+=d===2n?1n:2n)if(n%d===0n)throw Error('nonprime survivor')}let n=1;while(n<500&&sat(k,n,S).g!==1n)n++;if(sat(k,n,S).g!==1n)throw Error('no saturated veto');test.push({S,n,e:sat(k,n,S).e})}out[k]={bank,test};}
return {out,proof,blocks:B.length}
})());
```
