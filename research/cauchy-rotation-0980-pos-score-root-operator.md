# POS peeling as an exact score-root operator, and the first failure of pointwise Case1 extremality

Chronological transfer 980: [opus S111](https://github.com/eliottcassidy2000/math/commit/0c7dabfc05b4afa3e44471bb3128f967187a6ac3) proposes the exact size of each extreme score multiset and that the first case always gives maximal H. The following resolves the counts by a literal root-lattice operator and corrects the pointwise maximum claim.

Let n=m+2, fix distinct marked vertices ℓ,h of outdegree 1,n−2, and prescribe the remaining named scores t_i. Assume for an unmarked score class that the two extremes are unique. Put e=t−1, coordinatewise. Let

    P_m(x)=∏_{i<j}(x_i+x_j), F_m(e)=[x^e]P_m(x).

This is the exact number of labeled interior tournaments with named score vector e; coefficients outside valid interior vectors vanish.

By the [two-port compiler](https://github.com/eliottcassidy2000/each-problem/commit/3800ef88962c97343dfd2d38564ce8de2478631b), the case ℓ→h forces all interior contacts and yields F_m(e). In case h→ℓ, a is ℓ's unique outgoing interior contact, b is h's sole incoming interior contact; the vector required in the interior is e+e_a−e_b, including a=b. There is exactly one realization of the external contacts for each named pair. Consequently the combined count for fixed extremes and fixed named t is

    F_m(e)+Σ_{a,b} F_m(e+e_a−e_b)
    = [x^e] P_m(x) [1+(Σ_i x_i)(Σ_i x_i^−1)].

Thus the peeling operator is the full A_(m−1) root shell plus m+1 center copies, not merely the neighboring score partitions with unit weights. For a sorted multiset multiply this named count by m!/∏_r mult_r! to assign its middle scores and by n(n−1) to choose the unique extremes. If extremes are not unique, this product overcounts by their possible ordered choices and must be treated as a marked count. This formula yields all orders and all allowed middle score profiles.

## Regular interior: a second exact contact identity

For m odd and e constant (m−1)/2, let R_m=F_m(e), N_m=F_m(e+e_a−e_b) for distinct fixed a,b. Per marked extremes the two case counts are R_m and mR_m+m(m−1)N_m. By reversal of the single edge b→a in a regular board, exactly R_m/2 of the imbalanced boards have a→b. For the remainder N_m^− with b→a, define L_T=#{c:a→c→b}. Reversing the two-edge path gives an exact bijection between marked such paths in imbalanced boards and marked b→c→a two-step paths in regular boards with b→a. Summing over ordered endpoint pairs in all regular boards counts every transitive triple once. The regular triangle count is m(m²−1)/24, so the transitive triple count is m(m−1)(m−3)/8. Label symmetry gives

    Σ_{T in N_m^−} L_T = R_m(m−3)/8.

Moreover L_T−#{c:b→c→a}=d_a−d_b+1=3; L_T<=min(d_a,indeg b)=(m+1)/2. For m>=5,

    R_m(m−3)/(4(m+1)) <= N_m^− <= R_m(m−3)/24.

At m=3 the weighted sum is zero and N_3^−=0. At m5, R5=24 gives N5^−=2, N5=14, producing the exact central seven-site Case2 count 400 per extremes. At m7, R7=2640 and Case2 count 90720 give N7=1720, N7^−=400. The sum 1320 then forces 280 of those boards with L=3 and 120 with L=4. These are exact local path incidence identities, not an assumed maximum theorem.

A broader geometric relation: a Case2 board switches to Case1 while retaining every named score if the inner T has a directed path a→...→b (allow a=b with singleton), by reversing the directed cycle h→ℓ→a→...→b→h. Conversely reverse the cycle along the reversed interior path. Multiplicity is the named directed path bank, not generally one per board. If the required inner path is absent then b's strong component strictly precedes a's, so d_b>d_a; the outer t_b−t_a is at least 3. Hence any middle score range at most 2 guarantees this score-preserving conversion. It does NOT guarantee Hamilton-count monotonicity.

## First pointwise extremality failure

All tournament isomorphism classes of the inner board through m7, with all named port pairs and n!/Aut-style labeled weights, give:

- n5, unique-extreme central class: Case1 H15, Case2 H11..13.
- n6, central: Case1 H37, Case2 H23..33.
- n7, score (1,2,3,3,3,4,5): Case1 H111..123, Case2 H51..111. So Case1 no longer means the unique maximum, despite preserving the same named extreme architecture. Counts 280 and 5040 per ordered extremes.
- n8, score (1,2,3,3,4,4,5,6): Case1 H319..389, Case2 H107..357, overlapping the former interval. Thus even the strict pointwise comparison against Case2 fails. These two ranges need not contain every intermediate odd integer.

The maximizer *over the union* still lies in Case1 whenever it is available in all tested score profiles through nine (no contradiction to that weaker claim). The archive's "always" statement therefore needs a precise quantifier; the stronger pointwise assertion is disproved and the all-order weaker assertion is open here.

Exact census through nine:
```json
[
  {
    "n": 4,
    "numScores": 0,
    "bad": [],
    "badNum": 0,
    "nonconstant": []
  },
  {
    "n": 5,
    "numScores": 1,
    "bad": [],
    "badNum": 0,
    "nonconstant": [],
    "focus": [
      {
        "min": 15,
        "max": 15,
        "count": 2,
        "minWitness": {
          "T": [
            4,
            1,
            2
          ]
        },
        "maxWitness": {
          "T": [
            4,
            1,
            2
          ]
        }
      },
      {
        "min": 11,
        "max": 13,
        "count": 12,
        "minWitness": {
          "T": [
            4,
            1,
            2
          ],
          "a": 0,
          "b": 0
        },
        "maxWitness": {
          "T": [
            0,
            1,
            3
          ],
          "a": 2,
          "b": 0
        }
      }
    ],
    "canonicalCentral": [
      {
        "min": 15,
        "max": 15,
        "count": 2,
        "minWitness": {
          "T": [
            4,
            1,
            2
          ]
        },
        "maxWitness": {
          "T": [
            4,
            1,
            2
          ]
        }
      },
      {
        "min": 11,
        "max": 13,
        "count": 12,
        "minWitness": {
          "T": [
            4,
            1,
            2
          ],
          "a": 0,
          "b": 0
        },
        "maxWitness": {
          "T": [
            0,
            1,
            3
          ],
          "a": 2,
          "b": 0
        }
      }
    ]
  },
  {
    "n": 6,
    "numScores": 1,
    "bad": [],
    "badNum": 0,
    "nonconstant": [],
    "focus": [
      {
        "min": 37,
        "max": 37,
        "count": 24,
        "minWitness": {
          "T": [
            8,
            1,
            3,
            6
          ]
        },
        "maxWitness": {
          "T": [
            8,
            1,
            3,
            6
          ]
        }
      },
      {
        "min": 23,
        "max": 33,
        "count": 264,
        "minWitness": {
          "T": [
            8,
            1,
            3,
            6
          ],
          "a": 0,
          "b": 0
        },
        "maxWitness": {
          "T": [
            0,
            1,
            3,
            7
          ],
          "a": 3,
          "b": 0
        }
      }
    ],
    "canonicalCentral": [
      {
        "min": 37,
        "max": 37,
        "count": 24,
        "minWitness": {
          "T": [
            8,
            1,
            3,
            6
          ]
        },
        "maxWitness": {
          "T": [
            8,
            1,
            3,
            6
          ]
        }
      },
      {
        "min": 23,
        "max": 33,
        "count": 264,
        "minWitness": {
          "T": [
            8,
            1,
            3,
            6
          ],
          "a": 0,
          "b": 0
        },
        "maxWitness": {
          "T": [
            0,
            1,
            3,
            7
          ],
          "a": 3,
          "b": 0
        }
      }
    ]
  },
  {
    "n": 7,
    "numScores": 3,
    "bad": [],
    "badNum": 0,
    "nonconstant": [
      {
        "s": "1,2,3,3,3,4,5",
        "x": {
          "min": 111,
          "max": 123,
          "count": 280,
          "minWitness": {
            "T": [
              8,
              9,
              3,
              20,
              7
            ]
          },
          "maxWitness": {
            "T": [
              16,
              9,
              3,
              5,
              14
            ]
          }
        },
        "y": {
          "min": 51,
          "max": 111,
          "count": 5040,
          "minWitness": {
            "T": [
              8,
              9,
              3,
              20,
              7
            ],
            "a": 3,
            "b": 3
          },
          "maxWitness": {
            "T": [
              0,
              9,
              3,
              5,
              15
            ],
            "a": 4,
            "b": 0
          }
        }
      }
    ],
    "focus": [
      {
        "min": 111,
        "max": 123,
        "count": 280,
        "minWitness": {
          "T": [
            8,
            9,
            3,
            20,
            7
          ]
        },
        "maxWitness": {
          "T": [
            16,
            9,
            3,
            5,
            14
          ]
        }
      },
      {
        "min": 51,
        "max": 111,
        "count": 5040,
        "minWitness": {
          "T": [
            8,
            9,
            3,
            20,
            7
          ],
          "a": 3,
          "b": 3
        },
        "maxWitness": {
          "T": [
            0,
            9,
            3,
            5,
            15
          ],
          "a": 4,
          "b": 0
        }
      }
    ],
    "canonicalCentral": [
      {
        "min": 135,
        "max": 135,
        "count": 24,
        "minWitness": {
          "T": [
            24,
            17,
            3,
            6,
            12
          ]
        },
        "maxWitness": {
          "T": [
            24,
            17,
            3,
            6,
            12
          ]
        }
      },
      {
        "min": 83,
        "max": 99,
        "count": 400,
        "minWitness": {
          "T": [
            24,
            17,
            3,
            6,
            12
          ],
          "a": 0,
          "b": 0
        },
        "maxWitness": {
          "T": [
            16,
            9,
            3,
            5,
            14
          ],
          "a": 4,
          "b": 0
        }
      }
    ]
  },
  {
    "n": 8,
    "numScores": 8,
    "bad": [],
    "badNum": 0,
    "nonconstant": [
      {
        "s": "1,2,2,3,4,5,5,6",
        "x": {
          "min": 231,
          "max": 241,
          "count": 2880,
          "minWitness": {
            "T": [
              4,
              1,
              34,
              7,
              15,
              27
            ]
          },
          "maxWitness": {
            "T": [
              32,
              1,
              3,
              7,
              15,
              30
            ]
          }
        },
        "y": {
          "min": 87,
          "max": 225,
          "count": 97920,
          "minWitness": {
            "T": [
              4,
              1,
              34,
              7,
              15,
              27
            ],
            "a": 2,
            "b": 2
          },
          "maxWitness": {
            "T": [
              0,
              1,
              3,
              7,
              15,
              31
            ],
            "a": 5,
            "b": 0
          }
        }
      },
      {
        "s": "1,2,3,3,3,5,5,6",
        "x": {
          "min": 275,
          "max": 315,
          "count": 1680,
          "minWitness": {
            "T": [
              8,
              9,
              3,
              36,
              15,
              23
            ]
          },
          "maxWitness": {
            "T": [
              32,
              9,
              3,
              5,
              15,
              30
            ]
          }
        },
        "y": {
          "min": 97,
          "max": 291,
          "count": 52560,
          "minWitness": {
            "T": [
              8,
              9,
              3,
              36,
              15,
              23
            ],
            "a": 3,
            "b": 3
          },
          "maxWitness": {
            "T": [
              0,
              9,
              3,
              5,
              15,
              31
            ],
            "a": 5,
            "b": 0
          }
        }
      }
    ],
    "focus": [
      {
        "min": 319,
        "max": 389,
        "count": 8640,
        "minWitness": {
          "T": [
            4,
            5,
            48,
            7,
            11,
            27
          ]
        },
        "maxWitness": {
          "T": [
            32,
            17,
            3,
            7,
            13,
            30
          ]
        }
      },
      {
        "min": 107,
        "max": 357,
        "count": 250560,
        "minWitness": {
          "T": [
            4,
            5,
            48,
            7,
            11,
            27
          ],
          "a": 2,
          "b": 2
        },
        "maxWitness": {
          "T": [
            0,
            17,
            3,
            7,
            13,
            31
          ],
          "a": 5,
          "b": 0
        }
      }
    ],
    "canonicalCentral": [
      {
        "min": 457,
        "max": 477,
        "count": 2640,
        "minWitness": {
          "T": [
            48,
            33,
            3,
            7,
            14,
            28
          ]
        },
        "maxWitness": {
          "T": [
            36,
            17,
            10,
            19,
            37,
            14
          ]
        }
      },
      {
        "min": 227,
        "max": 341,
        "count": 67440,
        "minWitness": {
          "T": [
            48,
            33,
            3,
            7,
            14,
            28
          ],
          "a": 0,
          "b": 0
        },
        "maxWitness": {
          "T": [
            4,
            17,
            10,
            19,
            37,
            15
          ],
          "a": 5,
          "b": 0
        }
      }
    ]
  },
  {
    "n": 9,
    "numScores": 24,
    "bad": [],
    "badNum": 0,
    "nonconstant": [
      {
        "s": "1,2,2,3,4,5,6,6,7",
        "x": {
          "min": 573,
          "max": 645,
          "count": 40320,
          "minWitness": {
            "T": [
              8,
              1,
              3,
              70,
              15,
              31,
              55
            ]
          },
          "maxWitness": {
            "T": [
              64,
              1,
              3,
              7,
              15,
              31,
              62
            ]
          }
        },
        "y": {
          "min": 165,
          "max": 613,
          "count": 2368800,
          "minWitness": {
            "T": [
              8,
              1,
              3,
              70,
              15,
              31,
              55
            ],
            "a": 3,
            "b": 3
          },
          "maxWitness": {
            "T": [
              0,
              1,
              3,
              7,
              15,
              31,
              63
            ],
            "a": 6,
            "b": 0
          }
        }
      },
      {
        "s": "1,2,3,3,3,5,6,6,7",
        "x": {
          "min": 693,
          "max": 831,
          "count": 23520,
          "minWitness": {
            "T": [
              8,
              9,
              3,
              68,
              15,
              31,
              55
            ]
          },
          "maxWitness": {
            "T": [
              64,
              9,
              3,
              5,
              15,
              31,
              62
            ]
          }
        },
        "y": {
          "min": 187,
          "max": 783,
          "count": 1271760,
          "minWitness": {
            "T": [
              8,
              9,
              3,
              68,
              15,
              31,
              55
            ],
            "a": 3,
            "b": 3
          },
          "maxWitness": {
            "T": [
              0,
              9,
              3,
              5,
              15,
              31,
              63
            ],
            "a": 6,
            "b": 0
          }
        }
      }
    ],
    "focus": [
      {
        "min": 1923,
        "max": 1995,
        "count": 72240,
        "minWitness": {
          "T": [
            48,
            41,
            35,
            21,
            70,
            88,
            15
          ]
        },
        "maxWitness": {
          "T": [
            96,
            97,
            19,
            7,
            11,
            28,
            60
          ]
        }
      },
      {
        "min": 821,
        "max": 1455,
        "count": 2579808,
        "minWitness": {
          "T": [
            48,
            49,
            35,
            7,
            76,
            88,
            15
          ],
          "a": 4,
          "b": 4
        },
        "maxWitness": {
          "T": [
            64,
            49,
            35,
            7,
            13,
            25,
            62
          ],
          "a": 6,
          "b": 0
        }
      }
    ],
    "canonicalCentral": [
      {
        "min": 2151,
        "max": 2205,
        "count": 2640,
        "minWitness": {
          "T": [
            112,
            97,
            19,
            7,
            74,
            28,
            44
          ]
        },
        "maxWitness": {
          "T": [
            112,
            73,
            35,
            21,
            70,
            26,
            44
          ]
        }
      },
      {
        "min": 1059,
        "max": 1267,
        "count": 90720,
        "minWitness": {
          "T": [
            112,
            97,
            67,
            7,
            14,
            28,
            56
          ],
          "a": 0,
          "b": 0
        },
        "maxWitness": {
          "T": [
            96,
            49,
            35,
            7,
            13,
            88,
            30
          ],
          "a": 6,
          "b": 0
        }
      }
    ]
  }
]
```

Standalone replay (JS):
```js

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function frac(a,b=1n){let g=gcd(a,b);return [a/g,b/g]}
function plus(x,y){return frac(x[0]*y[1]+x[1]*y[0],x[1]*y[1])}
function minus(x,y){return plus(x,[-y[0],y[1]])}
function ratio(x,y){return frac(x[0]*y[1],x[1]*y[0])}
function fmt(x){return x.map(String).join("/")}
function factorial(n){let a=1;for(let j=2;j<=n;j++)a*=j;return a}
function pop(x){let a=0;while(x){x&=x-1;a++}return a}
function canon(A,n){let by=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)by[pop(A[i])].push(i);let groups=by.filter(x=>x.length);let p=[],best=Infinity,aut=0;function recurse(g,k){if(g===groups.length){let w=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)w=2*w+((A[p[i]]>>p[j])&1);if(w<best){best=w;aut=1}else if(w===best)aut++;return}let h=groups[g];if(k===h.length){recurse(g+1,0);return}for(let j=k;j<h.length;j++){[h[k],h[j]]=[h[j],h[k]];p.push(h[k]);recurse(g,k+1);p.pop();[h[k],h[j]]=[h[j],h[k]]}}
recurse(0,0);return [best,aut]}
function decode(w,n){let A=Array(n).fill(0);for(let i=n-2;i>=0;i--)for(let j=n-1;j>i;j--){if(w%2)A[i]|=1<<j;else A[j]|=1<<i;w=Math.floor(w/2)}return A}
function hamilton(A,n){let dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<1<<n;m++)for(let t=m;t;t&=t-1){let e=t&-t,i=31-Math.clz32(e),h=dp[m*n+i];if(h)for(let r=A[i]&~m;r;r&=r-1){let b=r&-r,j=31-Math.clz32(b);dp[(m|b)*n+j]+=h}}let H=0;for(let j=0;j<n;j++)H+=dp[((1<<n)-1)*n+j];return H}

let reps=new Map([[0,1]]),out=[];for(let m=2;m<=7;m++){let next=new Map;for(let w of reps.keys()){let A=decode(w,m-1);for(let s=0;s<1<<(m-1);s++){let B=A.slice();B.push(s);for(let i=0;i<m-1;i++)if(!(s>>i&1))B[i]|=1<<(m-1);let [z,aut]=canon(B,m);next.set(z,aut)}}reps=next;let n=m+2,L=m,K=m+1,groups=new Map();function add(A,case1,info,weight){let d=A.map(pop).sort((a,b)=>a-b);if(d[0]!==1||d[1]===1||d[n-1]!==n-2||d[n-2]===n-2)return;let key=d.join(","),h=hamilton(A,n),v=groups.get(key)||[{min:Infinity,max:-Infinity,count:0},{min:Infinity,max:-Infinity,count:0}],t=v[case1?0:1];if(h<t.min){t.min=h;t.minWitness=info}if(h>t.max){t.max=h;t.maxWitness=info}t.count+=weight;groups.set(key,v)}for(let [w,aut] of reps){let T=decode(w,m),weight=factorial(m)/aut;let A=T.map((r,i)=>r|1<<L);A.push(1<<K);A.push((1<<m)-1);add(A,true,{T},weight);for(let a=0;a<m;a++)for(let b=0;b<m;b++){let A=T.map((r,i)=>r|((i!==a)?1<<L:0)|((i===b)?1<<K:0));A.push(1<<a);A.push((1<<L)|(((1<<m)-1)^(1<<b)));add(A,false,{T,a,b},weight)}}
let bad=[],nonconstant=[];for(let [s,[x,y]] of groups){if(x.count&&y.count&&x.max<y.max)bad.push({s,x,y});if(x.count&&x.min!==x.max)nonconstant.push({s,x,y})}let focus=n===5?"1,2,2,2,3":n===6?"1,2,2,3,3,4":n===7?"1,2,3,3,3,4,5":n===8?"1,2,3,3,4,4,5,6":n===9?"1,3,4,4,4,4,4,5,7":"";let row={n,numScores:groups.size,bad:bad.slice(0,3),badNum:bad.length,nonconstant:nonconstant.slice(0,2),focus:groups.get(focus),canonicalCentral:groups.get([1,...Array.from({length:m},(_,i)=>Math.floor((m-1)/2)+1+(m%2===0&&i>=m/2?1:0)),n-2].join(","))};out.push(row);console.log(row)}

```

## Archive lenses
- [E8 score-lattice bridge](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-868-e8-bridge-score-lattice.md) separates the realizable root slice from the ambient lattice. The operator above uses actual score coefficients, which vanish off the realizable domain.
- [Flat-forest named score coordinates](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/named-lattice-score-coordinate-flat-forest-slice.md) preserves a named lattice direction before quotienting; here the root direction a−b carries a physical port pair.
- [Rooted score sequence code](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/rooted_tournament_sequence.py) keeps the basepoint when counting slope configurations, analogous to the multiplier for unique extremes.
- [Peer Hadamard score-fiber triangle metric](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hadamard-rotation-219-tournament-score-fiber-exact-triangle-metric.md) keeps actual directed-cycle support in a score-preserving edit, here a particular cycle that exchanges the port geometry.

No unrestricted proof of Collatz, Chan-Pak, or Hamilton maximization claimed.
