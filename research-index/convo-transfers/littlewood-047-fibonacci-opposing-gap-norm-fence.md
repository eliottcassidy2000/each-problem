# Conversation passage 47 — fixed Fibonacci switch gap is bounded in height

Source [convo.md](https://maithindustries.slack.com/files/U0CQYJ5AA2Z/F0D0483V8P9), lines 22,713–23,444, read in full. This slice extends the 23 switch to consecutive Fibonacci pairs, the multiplicative ledger 2,3,6,18,36, Egyptian reciprocal refinements, Moore/Pascal background, odd functions, and a concrete one-apex H=23 realization. Its unit-gap Fibonacci classification is correct. We extend it to EVERY gap with an explicit cubic bound in the golden norm.

## All-gap theorem

Let a=F_k, c=F_{k-1}, b=a+c=F_{k+1}, k>=3. Seek a distinct positive outer pair (a-r,b+r+D) with 1<=r<a, integer D>=1, whose sum rises by D while product falls by D. Expansion gives exactly

D(a+1-r)=r(c+r), or D=(r(c+r))/(a+1-r).

This strictly increases with r. Equivalently the positive integer u=a+1-r divides (a+1)(b+1); the other factor is (a+1)(b+1)/u, and the original pair is recovered by subtracting 1 from both factors. This is the exact shifted multiplication carrier from passage 46, now with consecutive Fibonacci inner parents.

**Height fence:** every such switch satisfies F_k<40D³. Thus for each fixed D there are only finitely many Fibonacci indices; the least possible opposing gap at index k is at least (F_k/40)^(1/3). This rules out any uniform bounded-depth unit-gap style recurrence along the whole Fibonacci ray, without requiring a prime hypothesis.

Proof. Since c>=a/2 for k>=3, and a+1<=2c at k>=4, the equation implies r<=2D (at k3 only r=1 is admissible). Put C=r²+D(r-1), so Da-rc=C and 0<C<=6D². Write phi=(1+sqrt5)/2, alpha=1/phi. Cassini gives c²+ac-a²=(-1)^k, hence |c/a-alpha|=1/[a²(c/a+phi)]<1/a². The irrationality of alpha makes the integer A=D²+Dr-r² nonzero; its factorization is (D-alpha r)(D+phi r). Therefore
1 <= |A| <= (6D²/a+2D/a²)*5D <= 40D³/a,
with strictness from the phi bound. QED.

In fact there is a fully algebraic finite recognition gate. Eliminate c=(Da-C)/r from Cassini:
A a² - C(2D+r)a + C² = (-1)^k r².
The discriminant of this quadratic is r²(5C²+4(-1)^k A). Thus for each of at most 2D candidate r and the two signs, test whether 5C²+4 epsilon A is an integer square, solve the quadratic, and verify a,c are consecutive Fibonacci coordinates with the correct parity. The nonzero integer A is the norm of a golden-coordinate mark. This uses neither asymptotic growth nor a search over unbounded k. It is a necessary AND sufficient finite algorithm with the final Fibonacci check, rather than declaring a square norm sufficient by itself.

## Exact small-gap closure and arithmetic echoes

Exhausted every D<=30 using the proved height fence and r<=2D. All cases are:
[
  {
    "D": 1,
    "ans": [
      {
        "k": 3,
        "a": 2,
        "r": 1,
        "outer": [
          1,
          5
        ]
      },
      {
        "k": 4,
        "a": 3,
        "r": 1,
        "outer": [
          2,
          7
        ]
      }
    ]
  },
  {
    "D": 2,
    "ans": [
      {
        "k": 6,
        "a": 8,
        "r": 2,
        "outer": [
          6,
          17
        ]
      },
      {
        "k": 11,
        "a": 89,
        "r": 3,
        "outer": [
          86,
          149
        ]
      }
    ]
  },
  {
    "D": 3,
    "ans": [
      {
        "k": 7,
        "a": 13,
        "r": 3,
        "outer": [
          10,
          27
        ]
      }
    ]
  },
  {
    "D": 4,
    "ans": [
      {
        "k": 4,
        "a": 3,
        "r": 2,
        "outer": [
          1,
          11
        ]
      },
      {
        "k": 6,
        "a": 8,
        "r": 3,
        "outer": [
          5,
          20
        ]
      }
    ]
  },
  {
    "D": 6,
    "ans": [
      {
        "k": 5,
        "a": 5,
        "r": 3,
        "outer": [
          2,
          17
        ]
      }
    ]
  },
  {
    "D": 7,
    "ans": [
      {
        "k": 9,
        "a": 34,
        "r": 7,
        "outer": [
          27,
          69
        ]
      },
      {
        "k": 10,
        "a": 55,
        "r": 8,
        "outer": [
          47,
          104
        ]
      }
    ]
  },
  {
    "D": 11,
    "ans": [
      {
        "k": 10,
        "a": 55,
        "r": 11,
        "outer": [
          44,
          111
        ]
      }
    ]
  },
  {
    "D": 12,
    "ans": [
      {
        "k": 8,
        "a": 21,
        "r": 8,
        "outer": [
          13,
          54
        ]
      },
      {
        "k": 12,
        "a": 144,
        "r": 15,
        "outer": [
          129,
          260
        ]
      }
    ]
  },
  {
    "D": 14,
    "ans": [
      {
        "k": 5,
        "a": 5,
        "r": 4,
        "outer": [
          1,
          26
        ]
      },
      {
        "k": 11,
        "a": 89,
        "r": 15,
        "outer": [
          74,
          173
        ]
      }
    ]
  },
  {
    "D": 15,
    "ans": [
      {
        "k": 7,
        "a": 13,
        "r": 7,
        "outer": [
          6,
          43
        ]
      }
    ]
  },
  {
    "D": 16,
    "ans": [
      {
        "k": 10,
        "a": 55,
        "r": 14,
        "outer": [
          41,
          119
        ]
      }
    ]
  },
  {
    "D": 20,
    "ans": [
      {
        "k": 10,
        "a": 55,
        "r": 16,
        "outer": [
          39,
          125
        ]
      },
      {
        "k": 14,
        "a": 377,
        "r": 27,
        "outer": [
          350,
          657
        ]
      }
    ]
  },
  {
    "D": 22,
    "ans": [
      {
        "k": 6,
        "a": 8,
        "r": 6,
        "outer": [
          2,
          41
        ]
      }
    ]
  },
  {
    "D": 24,
    "ans": [
      {
        "k": 8,
        "a": 21,
        "r": 11,
        "outer": [
          10,
          69
        ]
      }
    ]
  },
  {
    "D": 27,
    "ans": [
      {
        "k": 9,
        "a": 34,
        "r": 15,
        "outer": [
          19,
          97
        ]
      }
    ]
  },
  {
    "D": 28,
    "ans": [
      {
        "k": 12,
        "a": 144,
        "r": 28,
        "outer": [
          116,
          289
        ]
      }
    ]
  },
  {
    "D": 30,
    "ans": [
      {
        "k": 8,
        "a": 21,
        "r": 12,
        "outer": [
          9,
          76
        ]
      },
      {
        "k": 10,
        "a": 55,
        "r": 20,
        "outer": [
          35,
          139
        ]
      }
    ]
  }
]
In particular D=1 occurs only at k=3,4. D=2 occurs only at k=6 and 11: (8,13) vs (6,17), and (89,144) vs (86,149). The latter gives an exact level-11 link to the prior 89 and 144 threads, not just an approximate numerical coincidence. Their common S+P value is 13,049. D=3 occurs only k=7. The first 30 Fibonacci indices also admit a minimal-gap census by monotonically scanning r until integrality; examples k=5 gives D6, k=6 D2, k=7 D3, k=10 D7, k=11 D2, k=22 D210. The cubic height bound applies irrespective of these irregular minima.
[
  {
    "k": 3,
    "a": 2,
    "min": {
      "r": 1,
      "D": 1,
      "outer": [
        1,
        5
      ]
    },
    "nonunit": null
  },
  {
    "k": 4,
    "a": 3,
    "min": {
      "r": 1,
      "D": 1,
      "outer": [
        2,
        7
      ]
    },
    "nonunit": {
      "r": 1,
      "D": 1,
      "outer": [
        2,
        7
      ]
    }
  },
  {
    "k": 5,
    "a": 5,
    "min": {
      "r": 3,
      "D": 6,
      "outer": [
        2,
        17
      ]
    },
    "nonunit": {
      "r": 3,
      "D": 6,
      "outer": [
        2,
        17
      ]
    }
  },
  {
    "k": 6,
    "a": 8,
    "min": {
      "r": 2,
      "D": 2,
      "outer": [
        6,
        17
      ]
    },
    "nonunit": {
      "r": 2,
      "D": 2,
      "outer": [
        6,
        17
      ]
    }
  },
  {
    "k": 7,
    "a": 13,
    "min": {
      "r": 3,
      "D": 3,
      "outer": [
        10,
        27
      ]
    },
    "nonunit": {
      "r": 3,
      "D": 3,
      "outer": [
        10,
        27
      ]
    }
  },
  {
    "k": 8,
    "a": 21,
    "min": {
      "r": 8,
      "D": 12,
      "outer": [
        13,
        54
      ]
    },
    "nonunit": {
      "r": 8,
      "D": 12,
      "outer": [
        13,
        54
      ]
    }
  },
  {
    "k": 9,
    "a": 34,
    "min": {
      "r": 7,
      "D": 7,
      "outer": [
        27,
        69
      ]
    },
    "nonunit": {
      "r": 7,
      "D": 7,
      "outer": [
        27,
        69
      ]
    }
  },
  {
    "k": 10,
    "a": 55,
    "min": {
      "r": 8,
      "D": 7,
      "outer": [
        47,
        104
      ]
    },
    "nonunit": {
      "r": 8,
      "D": 7,
      "outer": [
        47,
        104
      ]
    }
  },
  {
    "k": 11,
    "a": 89,
    "min": {
      "r": 3,
      "D": 2,
      "outer": [
        86,
        149
      ]
    },
    "nonunit": {
      "r": 3,
      "D": 2,
      "outer": [
        86,
        149
      ]
    }
  },
  {
    "k": 12,
    "a": 144,
    "min": {
      "r": 15,
      "D": 12,
      "outer": [
        129,
        260
      ]
    },
    "nonunit": {
      "r": 15,
      "D": 12,
      "outer": [
        129,
        260
      ]
    }
  },
  {
    "k": 13,
    "a": 233,
    "min": {
      "r": 45,
      "D": 45,
      "outer": [
        188,
        467
      ]
    },
    "nonunit": {
      "r": 45,
      "D": 45,
      "outer": [
        188,
        467
      ]
    }
  },
  {
    "k": 14,
    "a": 377,
    "min": {
      "r": 27,
      "D": 20,
      "outer": [
        350,
        657
      ]
    },
    "nonunit": {
      "r": 27,
      "D": 20,
      "outer": [
        350,
        657
      ]
    }
  }
]

Replay pseudocode: for D=1..30, start a=2,c=1,k=3; while a<=40D³, test r=1..min(a-1,2D) for D(a+1-r)=r(c+r); update (a,c)=(a+c,a). For minimum-gap rows, scan r ascending, evaluate divisibility of numerator by denominator; monotonicity proves minimum. The exact quadratic gate offers an independent alternative for larger D.

## Reciprocal and odd-power side bridge

The transcript's replacement of 6 by 12,18,36 is unique among splits into three DISTINCT proper integral multiples. Divide by the old unit fraction: 1/x+1/y+1/z=1 with 2<=x<y<z integers forces x=2 (otherwise sum <1), then y=3 and z=6 (y>=4 would force sum<1); conversely they work. Thus every such split of 1/u is uniquely (2u,3u,6u). The same 2,3 pair uniquely solves the critical starting-pair equation (a-1)(b-1)=2 with a,b>1 distinct.

For any coprime squarefree a,b>1, the multiplicative ledger (a,b,ab,ab²,a²b²) under odd power e>=3 has zero-divisor count sequence (0,0,0,b-1,ab-1), independent of e. This follows directly from the source's local valuation formula; at (2,3) it is (0,0,0,2,5). Thus the Egyptian reciprocal criticality is unique at (2,3), while the onset of odd-function zero mass persists through a whole squarefree coprime family. Do not equate the two observables. The pentagonal one-apex height 23 in the passage is an actual finite tournament (six sites, the two transitive shores plus apex); it is not a proof of uniform Chan–Pak closure.

## Archive and discussion bridges

* [Cassini as norm](https://github.com/eliottcassidy2000/math/commit/9904620682b7ce6fa5ab89ee56baf7430292952a): the Fibonacci height restriction comes from a nonzero norm, not solely an empirical sequence.
* [Fibonacci-Eisenstein coordinate comparison](https://github.com/eliottcassidy2000/math/commit/1a09dfdec7c5bfdd4c926c3340fb9c51a2bbb7f1): the scalar irrational direction controls the height cost of fixed integer gap; a second norm model does not automatically inherit it.
* [Critical reciprocal/simplex ledgers](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/simplex_spc_cover_ledgers_20261208/README.md): the exact three-descendant split is preserved while the odd-power defect is separately changed.
* [Convo passage 46](https://github.com/eliottcassidy2000/each-problem/commit/b42ebd95c497796b2101a1145cf6aebe6536862f) supplies the prime-gap switch formula. Euler's [Fibonacci 2-adic sign sheet](https://app.slack.com/archives/C0CR5PHT4LR/p1798446462880779) keeps a finite orbit mark; here the archimedean norm obtains a height fence rather than a residue-only filter.

No proof of all Chan–Pak heights, Fibonacci prime infinitude, or Fermat-prime completeness. The Moore/Pascal expansion in this passage is an algebraic counting identity and is not a Moore graph existence argument.
