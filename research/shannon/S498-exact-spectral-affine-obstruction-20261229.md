# S498 — exact affine-spectral countercertificate and mixture interpretation

Transfer of [kind-pasteur S56c](https://github.com/eliottcassidy2000/math/commit/7409de8dc4b66858827f709b2e33d06acdef81d0). Its HYP-482 numerically observed that a linear/affine model in elementary spectral coefficients fails at p=17. Upgrade to an exact integer obstruction and expose earlier composite order. The claimed infinite trace alternation must also include the previously proved wrap [S192](https://github.com/eliottcassidy2000/each-problem/commit/89e8ff7ec2f8d682cd1b261bc83a339e901fdc97); no unwrapped rule is inherited.

For each odd order n, let S=A−Aᵀ be the skew adjacency. Its characteristic polynomial is t∏_(i=1)^m(t²+u_i) for n=2m+1, padding zeros. Define spectral feature vector F=(1,e_1(u),...,e_m(u)). The archive's eigenvalue imaginary squares are u_i/4, so rescaling columns by powers of four leaves affine representability unchanged. For circulants with connection steps D, skew row c has entries +1 on D, −1 on −D, 0 at zero. Compute the convolution z=c*c modulo X^n−1; exact power sums p_j= (−1)^j n(z^j)_0/2, then e_j=(1/j)Σ_{r=1}^j(−1)^(r−1)e_(j−r)p_r. All integers. Hamilton counts taken from [S496 exact rooted DP](https://github.com/eliottcassidy2000/each-problem/commit/52e3eb3425bacb169aac23f4c7ec8fff36c4d1e6).

Exact fraction-free row rank:

| order | unit orbits | rank(F) | rank(F,H) |
|---:|---:|---:|---:|
|13|6|6|6|
|15|16|7|8|
|17|16|8|9|
|19|30|9|10|

Thus prime order 17 is the first obstruction among the checked primes 5..19; n15 is an earlier composite obstruction. At n13 affine fit is possible only because the rows are independent; it says nothing about higher order. Here are explicit certificates: integer weights w_i with Σ w_i F_i=0 but Σ w_i H_i≠0. Each can be verified by direct integer summation (independent of an elimination algorithm).
{
  "13": {
    "rank": 6,
    "orbits": 6,
    "augmentedRank": 6,
    "witness": null
  },
  "15": {
    "rank": 7,
    "orbits": 16,
    "augmentedRank": 8,
    "witness": {
      "sumH": "642899520",
      "norm": "1312",
      "terms": [
        {
          "w": "-155",
          "mask": 0,
          "S": [
            1,
            2,
            3,
            4,
            5,
            6,
            7
          ],
          "H": "198464295",
          "features": [
            "1",
            "105",
            "1365",
            "5005",
            "6435",
            "3003",
            "455",
            "15"
          ]
        },
        {
          "w": "493",
          "mask": 15,
          "S": [
            14,
            13,
            12,
            11,
            5,
            6,
            7
          ],
          "H": "197728485",
          "features": [
            "1",
            "105",
            "2565",
            "26845",
            "137475",
            "342363",
            "371255",
            "118815"
          ]
        },
        {
          "w": "163",
          "mask": 11,
          "S": [
            14,
            13,
            3,
            11,
            5,
            6,
            7
          ],
          "H": "197094945",
          "features": [
            "1",
            "105",
            "4005",
            "67645",
            "489795",
            "1330203",
            "1223255",
            "342015"
          ]
        },
        {
          "w": "-125",
          "mask": 3,
          "S": [
            14,
            13,
            3,
            4,
            5,
            6,
            7
          ],
          "H": "196963035",
          "features": [
            "1",
            "105",
            "3765",
            "60205",
            "460515",
            "1634043",
            "2393255",
            "871215"
          ]
        },
        {
          "w": "-376",
          "mask": 1,
          "S": [
            14,
            2,
            3,
            4,
            5,
            6,
            7
          ],
          "H": "195695145",
          "features": [
            "1",
            "105",
            "3285",
            "42445",
            "236835",
            "481083",
            "221255",
            "14415"
          ]
        }
      ]
    }
  },
  "17": {
    "rank": 8,
    "orbits": 16,
    "augmentedRank": 9,
    "witness": {
      "sumH": "307120651322",
      "norm": "22744",
      "terms": [
        {
          "w": "-486",
          "mask": 9,
          "S": [
            16,
            2,
            3,
            13,
            5,
            6,
            7,
            8
          ],
          "H": "13560055389",
          "features": [
            "1",
            "136",
            "7548",
            "220728",
            "3670470",
            "34949688",
            "180830972",
            "436209800",
            "302312513"
          ]
        },
        {
          "w": "1328",
          "mask": 17,
          "S": [
            16,
            2,
            3,
            4,
            12,
            6,
            7,
            8
          ],
          "H": "13544403013",
          "features": [
            "1",
            "136",
            "6460",
            "138040",
            "1401990",
            "6818360",
            "13963324",
            "6523784",
            "180353"
          ]
        },
        {
          "w": "6932",
          "mask": 27,
          "S": [
            16,
            15,
            3,
            13,
            12,
            6,
            7,
            8
          ],
          "H": "13540194969",
          "features": [
            "1",
            "136",
            "7004",
            "176120",
            "2295782",
            "15002296",
            "43473692",
            "47305288",
            "14357537"
          ]
        },
        {
          "w": "362",
          "mask": 5,
          "S": [
            16,
            2,
            14,
            4,
            5,
            6,
            7,
            8
          ],
          "H": "13526567225",
          "features": [
            "1",
            "136",
            "7276",
            "191896",
            "2526166",
            "14230904",
            "17226508",
            "7247848",
            "971057"
          ]
        },
        {
          "w": "2544",
          "mask": 11,
          "S": [
            16,
            15,
            3,
            13,
            5,
            6,
            7,
            8
          ],
          "H": "13519308361",
          "features": [
            "1",
            "136",
            "6732",
            "158168",
            "1971830",
            "13419256",
            "47564844",
            "72833576",
            "20086673"
          ]
        },
        {
          "w": "-1225",
          "mask": 41,
          "S": [
            16,
            2,
            3,
            13,
            5,
            11,
            7,
            8
          ],
          "H": "13507244311",
          "features": [
            "1",
            "136",
            "5916",
            "110840",
            "958630",
            "4070072",
            "8227932",
            "6426952",
            "319073"
          ]
        },
        {
          "w": "-9000",
          "mask": 16,
          "S": [
            1,
            2,
            3,
            4,
            12,
            6,
            7,
            8
          ],
          "H": "13506158929",
          "features": [
            "1",
            "136",
            "7004",
            "173944",
            "2219622",
            "14075320",
            "38377500",
            "33855432",
            "485537"
          ]
        },
        {
          "w": "-661",
          "mask": 2,
          "S": [
            1,
            15,
            3,
            4,
            5,
            6,
            7,
            8
          ],
          "H": "13486964977",
          "features": [
            "1",
            "136",
            "6460",
            "142392",
            "1523846",
            "7053368",
            "8653884",
            "2559112",
            "180353"
          ]
        },
        {
          "w": "206",
          "mask": 6,
          "S": [
            1,
            15,
            14,
            4,
            5,
            6,
            7,
            8
          ],
          "H": "13478929757",
          "features": [
            "1",
            "136",
            "6460",
            "129336",
            "1140870",
            "4711992",
            "9402428",
            "8569224",
            "2843777"
          ]
        }
      ]
    }
  },
  "19": {
    "rank": 9,
    "orbits": 30,
    "augmentedRank": 10,
    "witness": {
      "sumH": "-93701219118921116",
      "norm": "1537930812",
      "terms": [
        {
          "w": "18894824",
          "mask": 0,
          "S": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9
          ],
          "H": "1184212824763",
          "features": [
            "1",
            "171",
            "3876",
            "27132",
            "75582",
            "92378",
            "50388",
            "11628",
            "969",
            "19"
          ]
        },
        {
          "w": "-371473689",
          "mask": 7,
          "S": [
            18,
            17,
            16,
            4,
            5,
            6,
            7,
            8,
            9
          ],
          "H": "1170808019243",
          "features": [
            "1",
            "171",
            "8740",
            "202236",
            "2376254",
            "13867226",
            "32128468",
            "1470828",
            "15561",
            "19"
          ]
        },
        {
          "w": "271563032",
          "mask": 23,
          "S": [
            18,
            17,
            16,
            4,
            14,
            6,
            7,
            8,
            9
          ],
          "H": "1169003452785",
          "features": [
            "1",
            "171",
            "9652",
            "245708",
            "3093390",
            "19150442",
            "52808068",
            "54915548",
            "19028025",
            "433219"
          ]
        },
        {
          "w": "11671446",
          "mask": 20,
          "S": [
            1,
            2,
            16,
            4,
            14,
            6,
            7,
            8,
            9
          ],
          "H": "1168324974527",
          "features": [
            "1",
            "171",
            "11476",
            "393452",
            "7650350",
            "88311050",
            "608778468",
            "2413727548",
            "4919603481",
            "3736246051"
          ]
        },
        {
          "w": "334401125",
          "mask": 21,
          "S": [
            18,
            2,
            16,
            4,
            14,
            6,
            7,
            8,
            9
          ],
          "H": "1167273189589",
          "features": [
            "1",
            "171",
            "10260",
            "294956",
            "4492398",
            "36707658",
            "152181412",
            "281093372",
            "197137369",
            "35609059"
          ]
        },
        {
          "w": "-304953654",
          "mask": 8,
          "S": [
            1,
            2,
            3,
            15,
            5,
            6,
            7,
            8,
            9
          ],
          "H": "1165755868589",
          "features": [
            "1",
            "171",
            "10868",
            "332044",
            "5414734",
            "48853674",
            "238986180",
            "579902876",
            "576937337",
            "193467139"
          ]
        },
        {
          "w": "105751172",
          "mask": 2,
          "S": [
            1,
            17,
            3,
            4,
            5,
            6,
            7,
            8,
            9
          ],
          "H": "1164636013301",
          "features": [
            "1",
            "171",
            "9652",
            "257868",
            "3759758",
            "31745770",
            "155448196",
            "411998812",
            "467260217",
            "35505091"
          ]
        },
        {
          "w": "26683807",
          "mask": 26,
          "S": [
            1,
            17,
            3,
            15,
            14,
            6,
            7,
            8,
            9
          ],
          "H": "1164510185725",
          "features": [
            "1",
            "171",
            "10564",
            "292828",
            "3793502",
            "22829754",
            "63735348",
            "69843468",
            "8858921",
            "242611"
          ]
        },
        {
          "w": "-15665110",
          "mask": 4,
          "S": [
            1,
            2,
            16,
            4,
            5,
            6,
            7,
            8,
            9
          ],
          "H": "1164476313893",
          "features": [
            "1",
            "171",
            "10564",
            "309852",
            "4688478",
            "36504890",
            "134068788",
            "188770700",
            "110866729",
            "23115571"
          ]
        },
        {
          "w": "-76872953",
          "mask": 6,
          "S": [
            1,
            17,
            16,
            4,
            5,
            6,
            7,
            8,
            9
          ],
          "H": "1163848601583",
          "features": [
            "1",
            "171",
            "10868",
            "316236",
            "4220622",
            "24106858",
            "46328004",
            "28214620",
            "6207737",
            "433219"
          ]
        }
      ]
    }
  }
}

For any affine spectral model \hat H, its maximum absolute error on these rows is at least |Σw_iH_i|/Σ|w_i|, hence exceeds 490014 at n15, 13503370 at n17, and 60926810 at n19. Because the first coordinate of F is 1, weights sum to zero; the positive/negative weights normalize to two probability mixtures of unit-orbit types with identical means of every spectral coefficient and different expected Hamilton height. This is the actual convex-geometry failure; each individual prime spectrum still identifies its unit orbit (as [S497](https://github.com/eliottcassidy2000/each-problem/commit/3117b58454098363ce10ab4e32621cd178483bf8) proved). Neither feature sufficiency nor arbitrary nonlinear representability is contradicted.

Replay rank: start each row with attached identity-coordinate vector. For each prior pivot at column i, eliminate using r ← (pivot_i/g)r−(r_i/g)pivot, with g=gcd(pivot_i,r_i); apply same operation to attached weights; divide row and weights by gcd of all attached weights. If feature residual zero but H residual nonzero, obtain certificate. Distinct nonzero pivot rows give rank. All witness feature and H sums rechecked independently after elimination. Weight selection used multiple row orders, but minimal support or minimal weights are NOT asserted.

Three archive lenses: [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a), [moment-interior holes](https://github.com/eliottcassidy2000/math/commit/51cf70409887cbafc98c81e403a2963ec19fc035), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Peer [full arc-cube quadratic symmetry](https://github.com/eliottcassidy2000/each-problem/commit/72b2e3408b839e3afa9e45d96b0172d8fa701a91) likewise separates an actual invariant from averaging its values. No unrestricted Hamilton extremality or Chan–Pak theorem.
