# S243: Pell transport of a K33 physical local apex, with global escape

Source [S243 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44816-L44842) gives cannonball 24,70 and Pell neighbors 29,169. [S250 exact common interval](https://github.com/eliottcassidy2000/each-problem/commit/17013b38042f82e0e33c1666c05f8deafa3c8a4d) makes that bridge literal: its left endpoint is **29/70**, exactly the adjacent Pell ratio, not just a shared number. The peak 17/41 is its preceding semiconvergent. Its right endpoint 209/504 has determinant1 with 17/41, as does the left endpoint. Their joint endpoint determinant is 14.

## Exact Farey cone and Pell norm
All reduced strict rational times in I=(29/70,209/504) are the apex 17/41, or a primitive positive integer combination of the left pair (29,70),(17,41), or a primitive positive integer combination of the right pair (17,41),(209,504). This follows from the unimodular inverse and sign of the determinants. Consequently the next possible denominator after 41 is 111, not 42. The right part first reaches545.

The invariant Q(p,q)=p²+2pq−q² takes values 1,2,337 on these consecutive marked rationals. On the two cones it is a²+4ab+2b² and 2a²+52ab+337b². Thus no strict phase other than 17/41 has Q≤6. This is a local norm statement, not a general Diophantine-approximation equivalence.

## All-height transport of the named runner row
Let G=[[29,70],[70,169]], determinant1, G≡I mod14. Its entries use exactly the S243 Markov/Pell wall pair and cannonball radius; it is the cube of [[1,2],[2,5]], the Pell two-step action. It preserves Q.

For a speed v in the 15-speed common row U={1..11,13,20,26,36}, take nearest integer m to 17v/41 and sign σ of its nonzero residual r=17v−41m. Encode the named danger boundary E_v=(14m+σ,14v) and apex R=(17,41). At rung k, write G^k E_v=(14m_k+σ,14v_k), G^k R=(p_k,q_k). Integrality follows from the congruence. The identity
 14σ(v_k p_k−m_k q_k)−q_k = 14|r|−41
is just preservation of the 2×2 determinant. The right side is positive for every runner; its minimum is exactly1 for opposing binding speeds 5 and36. Since q_k≥41, the signed distance remains in [1/14,1/2] at the moved apex, and the actual distance to an integer equals the displayed expression divided by14q_k plus1/14. Thus each rung has a strict local maximum
 M_local = 1/14 + 1/(14 q_k)
at p_k/q_k, attaining both marked opposite slopes.

The speed order remains strict: write G^k entries C,D in the bottom row, C/14 integer; v_k=Cm+Dv+σ C/14. As v rises, m is nondecreasing, and the potential σ difference costs at most C/7<D. Binding speeds remain coprime by invariance of the joint boundary determinant14, so every moved whole row is primitive. The strict local component is exactly the fractional-linear image of I: the two binding boundaries move by G, and all one-sided signed danger endpoints of the other runners are outside it by monotonicity. At k≥1 every distance on this component remains below1/2 along its named linear branch: from peak to either endpoint the decrease/increase is at most v_k times the component width; this is O(1/q_k), or check explicitly using the determinants. More precisely for either boundary X=(p_X,q_X), the transformed signed residual at its time equals 1/14 plus the original signed determinant excess divided by14q_{X,k}; those excesses are fixed, nonnegative because the original whole interval lies in the chosen one-sided safe half-plane, and bounded by (13−1)q_X since original residual never exceeds 13/14 on I. At k≥1 q_{X,k} grows by over169-fold, hence every endpoint lies between threshold and1/2 in the same branch. By linearity so does the whole interval. At k=0 the actual interval was proved directly.

## The global obstruction: maxima approach 1/2!
Despite local peak excess tending to zero, these rows do not approach global LRC tightness. Set b=C/14 and D as above, gcd(b,D)=1; D is odd. Choose j modulo D with bj≡(D±1)/2 mod D. At phase j/D, every moved speed v_k=Dv+b(14m+σ) has residue fractional part congruent to
  (14m+σ)/2 ± (14m+σ)/(2D).
Since the numerator 14m+σ is odd, all distances are at least 1/2 − max_v|14m+σ|/(2D)=1/2−209/(2D). D tends to infinity. Hence global maximin tends to 1/2 while the same genuine local binding geometry approaches 1/14. This is an infinite explicit counterfamily to treating a transported Pell/Markov local apex as evidence of global tightness, and it demonstrates which mark is insufficient. The global 1/2 upper bound is automatic.

At k=1 the actual 15-speed row has global maximum 86/177 at 338/3363, verified by 188509 rational candidate phases (denominator sums of actual speeds); its local peak is only 1/14+1/113666.

Exact five-rung determinant replay:
```json
[
  {
    "k": 0,
    "apex": [
      "17",
      "41"
    ],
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
      20,
      26,
      36
    ],
    "E": [
      "197",
      "57",
      "99",
      "155",
      "1",
      "239",
      "15",
      "141",
      "113",
      "43",
      "211",
      "183",
      "127",
      "85",
      "1"
    ],
    "min": "1"
  },
  {
    "k": 1,
    "apex": [
      "3363",
      "8119"
    ],
    "V": [
      174,
      403,
      582,
      811,
      990,
      1159,
      1388,
      1567,
      1796,
      1975,
      2204,
      2552,
      3945,
      5159,
      7129
    ],
    "E": [
      "197",
      "57",
      "99",
      "155",
      "1",
      "239",
      "15",
      "141",
      "113",
      "43",
      "211",
      "183",
      "127",
      "85",
      "1"
    ],
    "min": "1"
  },
  {
    "k": 2,
    "apex": [
      "665857",
      "1607521"
    ],
    "V": [
      34451,
      79792,
      115233,
      160574,
      196015,
      229476,
      274817,
      310258,
      355599,
      391040,
      436381,
      505283,
      781090,
      1021456,
      1411506
    ],
    "E": [
      "197",
      "57",
      "99",
      "155",
      "1",
      "239",
      "15",
      "141",
      "113",
      "43",
      "211",
      "183",
      "127",
      "85",
      "1"
    ],
    "min": "1"
  },
  {
    "k": 3,
    "apex": [
      "131836323",
      "318281039"
    ],
    "V": [
      6821124,
      15798413,
      22815552,
      31792841,
      38809980,
      45435089,
      54412378,
      61429517,
      70406806,
      77423945,
      86401234,
      100043482,
      154651875,
      202243129,
      279471059
    ],
    "E": [
      "197",
      "57",
      "99",
      "155",
      "1",
      "239",
      "15",
      "141",
      "113",
      "43",
      "211",
      "183",
      "127",
      "85",
      "1"
    ],
    "min": "1"
  },
  {
    "k": 4,
    "apex": [
      "26102926097",
      "63018038201"
    ],
    "V": [
      1350548101,
      3128005982,
      4517364063,
      6294821944,
      7684180025,
      8995918146,
      10773376027,
      12162734108,
      13940191989,
      15329550070,
      17107007951,
      19808104153,
      30620290160,
      40043118086,
      55333858176
    ],
    "E": [
      "197",
      "57",
      "99",
      "155",
      "1",
      "239",
      "15",
      "141",
      "113",
      "43",
      "211",
      "183",
      "127",
      "85",
      "1"
    ],
    "min": "1"
  }
]
```

Roots: S32 Farey cusp width, S49 local apex versus global tightness, S57 winding realization with M=1/2. Peer [S326](https://github.com/eliottcassidy2000/each-problem/commit/e07b8d4aca3ad0435b0d487fdb6bf7c1e8fb601c) distinguishes first-order pair coherence from second-order spectral excess; our exact determinant marks similarly preserve local excess, yet a separate global phase escapes. This extends S243's caution with an explicit all-height proof, not a solution to LRC.
