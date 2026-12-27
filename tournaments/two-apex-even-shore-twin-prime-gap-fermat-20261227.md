# Two independent apices break the even-shore ternary fence, including actual twin primes

For the transitive shore of length 8, label vertices 0..7, all arcs point from smaller to larger. Add apex 8 with arcs 8->i precisely when word bit i is 1. A second apex 9 beats the sites in the bitmask m over 0..8, otherwise loses. Reverse only the arc between 3 and 8. Exhaustive extension of the four positively oriented one-apex +2 charts (all 510 mixed masks for apex 9) gives 16 strong extensions retaining absolute gap 2 with both H values nonzero mod 3. Three are actual twin prime pairs: 881/883, 2999/3001, 2309/2311. All 2040 mixed extensions are strong on both sides. Trial division through 54 (or 55 for 3001) proves primality. Explicit witness lists below, masks encode out-neighbor sets.

[
  {
    "w": "11001110",
    "v": "11011110",
    "i": 3,
    "m": 180,
    "x": 883,
    "y": 881,
    "a": [
      766,
      764,
      504,
      1008,
      224,
      192,
      640,
      256,
      627,
      180
    ],
    "b": [
      766,
      764,
      504,
      752,
      224,
      192,
      640,
      256,
      635,
      180
    ],
    "twin": true
  },
  {
    "w": "11101010",
    "v": "11111010",
    "i": 3,
    "m": 159,
    "x": 2999,
    "y": 3001,
    "a": [
      254,
      252,
      248,
      496,
      224,
      960,
      640,
      256,
      599,
      159
    ],
    "b": [
      254,
      252,
      248,
      240,
      224,
      960,
      640,
      256,
      607,
      159
    ],
    "twin": true
  },
  {
    "w": "11101010",
    "v": "11111010",
    "i": 3,
    "m": 325,
    "x": 2309,
    "y": 2311,
    "a": [
      254,
      764,
      248,
      1008,
      736,
      960,
      128,
      768,
      87,
      325
    ],
    "b": [
      254,
      764,
      248,
      752,
      736,
      960,
      128,
      768,
      95,
      325
    ],
    "twin": true
  }
]

One-apex positive charts from the exact scan at L=8 are [["10101110","10111110",3,97,97,99],["11001110","11011110",3,115,115,117],["11100110","11110110",3,139,139,141],["11101010","11111010",3,157,157,159]]. The positive P,Z pairs at L=2t+2, X=2^t, t>=3 are (X-3,X),(X-2,X),(X-1,X+1),(X-1,X+2), by ceil(Z/2)-ceil(P/2)=1. In particular X-4 is not a solution. At L=8 the lower endpoints are 97,115,139,157, not 81. In general their lower counts are 2X^2-15X/4-1, 2X^2-3X/2-1, 2X^2+3X/2-1, 2X^2+15X/4-1 (evaluate the binary scan). All are 1 mod 3 and their upper partners are divisible by 3. Thus the original ternary obstruction stands, and the second apex really breaks it with the core, flipped contact, and gap preserved. This finite construction does not prove that infinitely many twin prime pairs exist or that all odd H are attained.

## Exact replay
Let dp[S,j] count Hamilton paths on mask S ending at j. Initialize dp[1<<j,j]=1, and for each j->k with k not in S, dp[S|1<<k,k]+=dp[S,j]. Sum full-mask ending counts. The explicit row masks in the witness are sufficient to reproduce the count and strong-connectivity test (reachable sets from vertex 0 in both directions).
