# Transfer 469 — alias revisit S378: exact essential-region erosion period deck

The manifest lists July18 Opus S378 at final index4180 because the handoff date is July18. It is the same source as July17 S378, already transferred at pass342 ([historical source](https://github.com/eliottcassidy2000/math/commit/51ea4d3746a07d7832cd87ab5d927e339c003d99), [earlier transfer](https://github.com/eliottcassidy2000/each-problem/commit/6f7241ddac4271d53ea3e7e844ae685590a8a4ab)). Count a manifest alias revisit, not another distinct historical session. We extend the essential-region substitution proof beyond its height bound: recover the whole periodic erosion of every one-deleted region on both known tight 13-speed founders.

For either A=[1,13] or B=[1,11]∪{13,24}, threshold λ=1/14, and named deleted i, E_i={t:all remaining speeds have clearance>λ}. For a replacement r the uncovered measure is E_i minus D_r where D_r={||rt||≤λ}. Write E_i as disjoint open intervals (a,b). The zero-mean 1-periodic primitive of 1_D−1/7 is

    B(u)=min(u,1/14)+max(0,u−13/14)−u/7 , 0≤u<1.

The exact measure is
     
    μ(E_i∩D_r) = μ(E_i)/7 + [sum_(a,b)(B({rb})−B({ra}))]/r.
     
This is a literal interval calculation, exact for every positive integer r. Thus the residual r(μ(E_i∩D_r)−μ(E_i)/7) is periodic with period dividing the least common multiple L of the reduced endpoint denominators. Its mean over a period is zero: B(1−u)=−B(u), hence residual(L−r)=−residual(r). It follows that the exact period max and min are negatives. This extends the [peer depth-two recurrence](https://github.com/eliottcassidy2000/each-problem/commit/be99e8443fba5c16a1ce326b0ffca3a14a954de0) to the deleted essential region itself, before measuring replacement.

Exact least periods for A with i=1..13: 28,728,1092,16016,40040,24024,720720,42042,112112,126126,152880,70070,388080.
For B deleting i=1..11,13,24: 336,728,1092,16016,240240,48048,144144,336336,112112,126126,11760,35280,70070. Each listed period is *minimal*, verified by exhibiting one residue r with different residual at r+L/p for every prime divisor p of L; all witnesses have r<1024. In particular swapping 12→24 preserves the essential region for deleted 12/24 exactly (the base is the same), but deleting speed 7 changes the period by factor 5, and deleting 11 changes it by factor 13. Deleting 5,6,8 yields period changes by factors 6,2,8; deleting 13 by factor11. These separate phase banks are not recoverable from unchanged global maximum.

Full-period replay gives exact residual extrema in units 1/(7D), D=5,045,040 for both boards, zero-residue counts and minimal-period prime witnesses:
[
  {
    "D": 5045040,
    "rows": [
      {
        "removed": 1,
        "L": 28,
        "min": -4684680,
        "max": 4684680,
        "mi": 13,
        "ma": 15,
        "zero": 2,
        "sum": 0,
        "components": 2,
        "witness": {
          "2": [
            1,
            2162160,
            4684680
          ],
          "7": [
            0,
            0,
            -1441440
          ]
        }
      },
      {
        "removed": 2,
        "L": 728,
        "min": -8371440,
        "max": 8371440,
        "mi": 452,
        "ma": 276,
        "zero": 2,
        "sum": 0,
        "components": 2,
        "witness": {
          "2": [
            1,
            -152460,
            -1413720
          ],
          "7": [
            0,
            0,
            4324320
          ],
          "13": [
            0,
            0,
            -3492720
          ]
        }
      },
      {
        "removed": 3,
        "L": 1092,
        "min": -12233760,
        "max": 12233760,
        "mi": 904,
        "ma": 188,
        "zero": 2,
        "sum": 0,
        "components": 4,
        "witness": {
          "2": [
            3,
            3659040,
            8704080
          ],
          "3": [
            0,
            0,
            1681680
          ],
          "7": [
            0,
            0,
            8648640
          ],
          "13": [
            0,
            0,
            -1940400
          ]
        }
      },
      {
        "removed": 4,
        "L": 16016,
        "min": -16178400,
        "max": 16178400,
        "mi": 796,
        "ma": 15220,
        "zero": 2,
        "sum": 0,
        "components": 4,
        "witness": {
          "2": [
            2,
            -244440,
            -2766960
          ],
          "7": [
            0,
            0,
            2882880
          ],
          "11": [
            0,
            0,
            -1375920
          ],
          "13": [
            0,
            0,
            -4268880
          ]
        }
      },
      {
        "removed": 5,
        "L": 40040,
        "min": -22870260,
        "max": 22870260,
        "mi": 16675,
        "ma": 23365,
        "zero": 8,
        "sum": 0,
        "components": 8,
        "witness": {
          "2": [
            1,
            -181692,
            -5226732
          ],
          "5": [
            0,
            0,
            3027024
          ],
          "7": [
            0,
            0,
            10090080
          ],
          "11": [
            0,
            0,
            -458640
          ],
          "13": [
            0,
            0,
            388080
          ]
        }
      },
      {
        "removed": 6,
        "L": 24024,
        "min": -16899120,
        "max": 16899120,
        "mi": 21012,
        "ma": 3012,
        "zero": 12,
        "sum": 0,
        "components": 4,
        "witness": {
          "2": [
            3,
            -123480,
            -2646000
          ],
          "3": [
            0,
            0,
            -1681680
          ],
          "7": [
            1,
            -41160,
            -6250440
          ],
          "11": [
            0,
            0,
            -4127760
          ],
          "13": [
            0,
            0,
            -388080
          ]
        }
      },
      {
        "removed": 7,
        "L": 720720,
        "min": -24803016,
        "max": 24803016,
        "mi": 617748,
        "ma": 102972,
        "zero": 14,
        "sum": 0,
        "components": 6,
        "witness": {
          "2": [
            1,
            -423262,
            4621778
          ],
          "3": [
            0,
            0,
            -1681680
          ],
          "5": [
            0,
            0,
            -1009008
          ],
          "7": [
            5,
            -2116310,
            12697860
          ],
          "11": [
            0,
            0,
            458640
          ],
          "13": [
            0,
            0,
            -1164240
          ]
        }
      },
      {
        "removed": 8,
        "L": 42042,
        "min": -16144080,
        "max": 16144080,
        "mi": 42026,
        "ma": 16,
        "zero": 2,
        "sum": 0,
        "components": 4,
        "witness": {
          "2": [
            4,
            -912000,
            5472000
          ],
          "3": [
            0,
            0,
            -1681680
          ],
          "7": [
            0,
            0,
            -2162160
          ],
          "11": [
            0,
            0,
            1375920
          ],
          "13": [
            0,
            0,
            4268880
          ]
        }
      },
      {
        "removed": 9,
        "L": 112112,
        "min": -23733180,
        "max": 23733180,
        "mi": 77598,
        "ma": 34514,
        "zero": 2,
        "sum": 0,
        "components": 6,
        "witness": {
          "2": [
            1,
            -294570,
            -5339610
          ],
          "7": [
            0,
            0,
            -720720
          ],
          "11": [
            0,
            0,
            -458640
          ],
          "13": [
            0,
            0,
            -2716560
          ]
        }
      },
      {
        "removed": 10,
        "L": 126126,
        "min": -16228160,
        "max": 16228160,
        "mi": 31499,
        "ma": 94627,
        "zero": 2,
        "sum": 0,
        "components": 4,
        "witness": {
          "2": [
            5,
            -608000,
            3648000
          ],
          "3": [
            0,
            0,
            -1681680
          ],
          "7": [
            0,
            0,
            3603600
          ],
          "11": [
            0,
            0,
            3210480
          ],
          "13": [
            0,
            0,
            -4268880
          ]
        }
      },
      {
        "removed": 11,
        "L": 152880,
        "min": -37600002,
        "max": 37600002,
        "mi": 141087,
        "ma": 11793,
        "zero": 2,
        "sum": 0,
        "components": 10,
        "witness": {
          "2": [
            1,
            -312378,
            -5357418
          ],
          "3": [
            0,
            0,
            -1681680
          ],
          "5": [
            0,
            0,
            4036032
          ],
          "7": [
            0,
            0,
            3603600
          ],
          "13": [
            0,
            0,
            4268880
          ]
        }
      },
      {
        "removed": 12,
        "L": 70070,
        "min": -15910272,
        "max": 15910272,
        "mi": 38913,
        "ma": 31157,
        "zero": 2,
        "sum": 0,
        "components": 4,
        "witness": {
          "2": [
            6,
            -368064,
            2208384
          ],
          "5": [
            0,
            0,
            3027024
          ],
          "7": [
            0,
            0,
            -3603600
          ],
          "11": [
            0,
            0,
            -2293200
          ],
          "13": [
            0,
            0,
            -2716560
          ]
        }
      },
      {
        "removed": 13,
        "L": 388080,
        "min": -38600016,
        "max": 38600016,
        "mi": 317429,
        "ma": 70651,
        "zero": 2,
        "sum": 0,
        "components": 12,
        "witness": {
          "2": [
            1,
            -172042,
            4872998
          ],
          "3": [
            0,
            0,
            -1681680
          ],
          "5": [
            0,
            0,
            -4036032
          ],
          "7": [
            0,
            0,
            2162160
          ],
          "11": [
            0,
            0,
            -458640
          ]
        }
      }
    ]
  },
  {
    "D": 5045040,
    "rows": [
      {
        "removed": 1,
        "L": 336,
        "min": -10900890,
        "max": 10900890,
        "mi": 205,
        "ma": 131,
        "zero": 2,
        "sum": 0,
        "components": 4,
        "witness": {
          "2": [
            1,
            1801800,
            2222220
          ],
          "3": [
            0,
            0,
            1681680
          ],
          "7": [
            0,
            0,
            -4324320
          ]
        }
      },
      {
        "removed": 2,
        "L": 728,
        "min": -8371440,
        "max": 8371440,
        "mi": 452,
        "ma": 276,
        "zero": 2,
        "sum": 0,
        "components": 2,
        "witness": {
          "2": [
            1,
            -152460,
            -1413720
          ],
          "7": [
            0,
            0,
            4324320
          ],
          "13": [
            0,
            0,
            -3492720
          ]
        }
      },
      {
        "removed": 3,
        "L": 1092,
        "min": -12233760,
        "max": 12233760,
        "mi": 904,
        "ma": 188,
        "zero": 2,
        "sum": 0,
        "components": 4,
        "witness": {
          "2": [
            3,
            3659040,
            8704080
          ],
          "3": [
            0,
            0,
            1681680
          ],
          "7": [
            0,
            0,
            8648640
          ],
          "13": [
            0,
            0,
            -1940400
          ]
        }
      },
      {
        "removed": 4,
        "L": 16016,
        "min": -16178400,
        "max": 16178400,
        "mi": 796,
        "ma": 15220,
        "zero": 2,
        "sum": 0,
        "components": 4,
        "witness": {
          "2": [
            2,
            -244440,
            -2766960
          ],
          "7": [
            0,
            0,
            2882880
          ],
          "11": [
            0,
            0,
            -1375920
          ],
          "13": [
            0,
            0,
            -4268880
          ]
        }
      },
      {
        "removed": 5,
        "L": 240240,
        "min": -24371760,
        "max": 24371760,
        "mi": 136795,
        "ma": 103445,
        "zero": 20,
        "sum": 0,
        "components": 8,
        "witness": {
          "2": [
            2,
            -339360,
            9750720
          ],
          "3": [
            0,
            0,
            3363360
          ],
          "5": [
            2,
            -339360,
            -10429440
          ],
          "7": [
            0,
            0,
            -11531520
          ],
          "11": [
            0,
            0,
            2293200
          ],
          "13": [
            0,
            0,
            -2716560
          ]
        }
      },
      {
        "removed": 6,
        "L": 48048,
        "min": -16986060,
        "max": 16986060,
        "mi": 30771,
        "ma": 17277,
        "zero": 2,
        "sum": 0,
        "components": 4,
        "witness": {
          "2": [
            3,
            -303660,
            -1564920
          ],
          "3": [
            0,
            0,
            -1681680
          ],
          "7": [
            0,
            0,
            1441440
          ],
          "11": [
            0,
            0,
            -3210480
          ],
          "13": [
            0,
            0,
            4268880
          ]
        }
      },
      {
        "removed": 7,
        "L": 144144,
        "min": -22410640,
        "max": 22410640,
        "mi": 144130,
        "ma": 14,
        "zero": 2,
        "sum": 0,
        "components": 6,
        "witness": {
          "2": [
            1,
            -411250,
            4633790
          ],
          "3": [
            0,
            0,
            1681680
          ],
          "7": [
            0,
            0,
            -2882880
          ],
          "11": [
            0,
            0,
            4127760
          ],
          "13": [
            0,
            0,
            -4268880
          ]
        }
      },
      {
        "removed": 8,
        "L": 336336,
        "min": -30498720,
        "max": 30498720,
        "mi": 65380,
        "ma": 270956,
        "zero": 2,
        "sum": 0,
        "components": 8,
        "witness": {
          "2": [
            4,
            -431520,
            -3794880
          ],
          "3": [
            0,
            0,
            8408400
          ],
          "7": [
            0,
            0,
            -2162160
          ],
          "11": [
            0,
            0,
            -4127760
          ],
          "13": [
            0,
            0,
            -1164240
          ]
        }
      },
      {
        "removed": 9,
        "L": 112112,
        "min": -23733180,
        "max": 23733180,
        "mi": 77598,
        "ma": 34514,
        "zero": 2,
        "sum": 0,
        "components": 6,
        "witness": {
          "2": [
            1,
            -294570,
            -5339610
          ],
          "7": [
            0,
            0,
            -720720
          ],
          "11": [
            0,
            0,
            -458640
          ],
          "13": [
            0,
            0,
            -2716560
          ]
        }
      },
      {
        "removed": 10,
        "L": 126126,
        "min": -16228160,
        "max": 16228160,
        "mi": 31499,
        "ma": 94627,
        "zero": 2,
        "sum": 0,
        "components": 4,
        "witness": {
          "2": [
            5,
            -608000,
            3648000
          ],
          "3": [
            0,
            0,
            -1681680
          ],
          "7": [
            0,
            0,
            3603600
          ],
          "11": [
            0,
            0,
            3210480
          ],
          "13": [
            0,
            0,
            -4268880
          ]
        }
      },
      {
        "removed": 11,
        "L": 11760,
        "min": -35721972,
        "max": 35721972,
        "mi": 11727,
        "ma": 33,
        "zero": 2,
        "sum": 0,
        "components": 10,
        "witness": {
          "2": [
            1,
            -335478,
            -3488628
          ],
          "3": [
            0,
            0,
            -3363360
          ],
          "5": [
            0,
            0,
            -2018016
          ],
          "7": [
            0,
            0,
            -3603600
          ]
        }
      },
      {
        "removed": 13,
        "L": 35280,
        "min": -35561526,
        "max": 35561526,
        "mi": 35189,
        "ma": 91,
        "zero": 2,
        "sum": 0,
        "components": 12,
        "witness": {
          "2": [
            1,
            -199342,
            2533388
          ],
          "3": [
            0,
            0,
            1681680
          ],
          "5": [
            0,
            0,
            -4036032
          ],
          "7": [
            0,
            0,
            -720720
          ]
        }
      },
      {
        "removed": 24,
        "L": 70070,
        "min": -15910272,
        "max": 15910272,
        "mi": 38913,
        "ma": 31157,
        "zero": 2,
        "sum": 0,
        "components": 4,
        "witness": {
          "2": [
            6,
            -368064,
            2208384
          ],
          "5": [
            0,
            0,
            3027024
          ],
          "7": [
            0,
            0,
            -3603600
          ],
          "11": [
            0,
            0,
            -2293200
          ],
          "13": [
            0,
            0,
            -2716560
          ]
        }
      }
    ]
  }
]

Replay construction: for each remaining v enumerate endpoint numerators x=(14j±1)D/(14v) in [0,D] with integer j from 0..v; add 0,D. Sort unique. A cell between a,b is safe exactly when for every v, 14 min(v(a+b) mod 2D,2D−(v(a+b) mod 2D))>2D. Merge adjoining safe cells (point endpoints don't affect measure). For the integer primitive define B_D(z)=7 min(z,D/14)+7 max(0,z−13D/14)−z. Residual numerator f(r)=Σ[B_D(rb mod D)−B_D(ra mod D)]. L=lcm(D/gcd(D,x)) over endpoint numerators x. For each prime p|L search r=0..min(1024,L)−1 for f(r)≠f(r+L/p), establishing minimality; enumerate r=0..L−1 for extrema and zero counts. This procedure uses integer arithmetic only; products r·a remain below exact JS integer ceiling for these periods. No full-height bound or unrestricted LRC claim.

The numeral 388080 also appeared in the archived AP12 runner phase register; here it is not asserted to be the same carrier. D=5,045,040 is the peer's canonical depth-two lattice period, but the essential-region periods divide it differently. Preserving the physical owner is substantive.