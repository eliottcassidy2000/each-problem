# Transfer 1144 — score symmetry is not the dominant residual rule
Source https://github.com/eliottcassidy2000/math/commit/fa1855dab253bfda4d023b57c84a676033585490 (S107).

For uniform labeled boards, conditional residual contributions at sorted score s are R_s=Σ_{T:score=s} w_T H(T)^2−(Σ w_T H(T))²/(Σ w_T), w_T=n!/aut(T). Sum over score lists gives unnormalized residual. Reversing every arc gives a bijection between s and reverse(n−1−s), preserving all H values and weights; non-self-complementary scores therefore have identical paired residuals. This exact symmetry does not imply a fixed self-complementary fraction.

Census through n8 using 56/456/6880 class banks and subset DP for H (same certified masks as transfer 1140):
{
  "6": {
    "top": [
      {
        "key": "1,2,2,3,3,4",
        "w": 8640,
        "distinct": 6,
        "res": 137280,
        "self": true,
        "share": 0.6996263915010409
      },
      {
        "key": "1,2,2,2,4,4",
        "w": 1680,
        "distinct": 3,
        "res": 13165.714285714319,
        "self": false,
        "share": 0.06709703654755254
      },
      {
        "key": "1,1,3,3,3,4",
        "w": 1680,
        "distinct": 3,
        "res": 13165.714285714319,
        "self": false,
        "share": 0.06709703654755254
      },
      {
        "key": "2,2,2,2,3,4",
        "w": 2400,
        "distinct": 2,
        "res": 9216,
        "self": false,
        "share": 0.046967925583286656
      },
      {
        "key": "1,2,3,3,3,3",
        "w": 2400,
        "distinct": 2,
        "res": 9216,
        "self": false,
        "share": 0.046967925583286656
      }
    ],
    "selfShare": 0.7383215574645453,
    "ambiguous": 9
  },
  "7": {
    "top": [
      {
        "key": "1,2,3,3,3,4,5",
        "w": 223440,
        "distinct": 16,
        "res": 35180867.36842108,
        "self": true,
        "share": 0.2484230885779192
      },
      {
        "key": "1,2,2,3,4,4,5",
        "w": 206640,
        "distinct": 15,
        "res": 27691972.682926774,
        "self": true,
        "share": 0.19554166503816878
      },
      {
        "key": "2,2,2,3,3,4,5",
        "w": 183120,
        "distinct": 15,
        "res": 17406402.93577981,
        "self": false,
        "share": 0.1229120457166332
      },
      {
        "key": "1,2,3,3,4,4,4",
        "w": 183120,
        "distinct": 15,
        "res": 17406402.93577981,
        "self": false,
        "share": 0.1229120457166332
      },
      {
        "key": "2,2,3,3,3,4,4",
        "w": 233520,
        "distinct": 12,
        "res": 7619319.712230206,
        "self": true,
        "share": 0.053802395374534503
      }
    ],
    "selfShare": 0.5677932464972125,
    "regular": {
      "key": "3,3,3,3,3,3,3",
      "w": 2640,
      "distinct": 3,
      "res": 69643.63636364043,
      "self": true
    },
    "ambiguous": 38
  },
  "8": {
    "top": [
      {
        "key": "1,2,3,3,4,4,5,6",
        "w": 14515200,
        "distinct": 70,
        "res": 25283562752,
        "self": true,
        "share": 0.10370680732202563
      },
      {
        "key": "2,2,3,3,4,4,5,5",
        "w": 22780800,
        "distinct": 70,
        "res": 20965636132.24756,
        "self": true,
        "share": 0.08599575969880686
      },
      {
        "key": "2,2,3,3,3,4,5,6",
        "w": 12230400,
        "distinct": 80,
        "res": 16888390892.30774,
        "self": false,
        "share": 0.06927192648548185
      },
      {
        "key": "1,2,3,4,4,4,5,5",
        "w": 12230400,
        "distinct": 80,
        "res": 16888390892.30774,
        "self": false,
        "share": 0.06927192648548185
      },
      {
        "key": "2,2,3,3,4,4,4,6",
        "w": 9461760,
        "distinct": 76,
        "res": 13754065614.54541,
        "self": false,
        "share": 0.05641571350419463
      }
    ],
    "selfShare": 0.30930534556167594,
    "ambiguous": 130
  }
}
Shares are displayed decimal approximations, computed from exact integer first and second moments. At n6 the archive's principal (1,2,2,3,3,4) contributes 69.96%. At n7 the predicted nearest-regular score is not the largest contributor: (1,2,3,3,3,4,5) contributes 24.84%, (1,2,2,3,4,4,5) 19.55%. Even the completely regular n7 score has three distinct H values. At n8 the largest score contribution is only 10.37%, and all self-complementary score lists together account for about 30.93% (versus 73.83% at n6, 56.78% at n7). Nearest-regular n8 (3,3,3,3,4,4,4,4) has 16 H values and label weight 3,230,080, but contributes only about 0.113% of total residual.

This refutes the claimed point-of-symmetry dominance as a general finite rule at n8: the most probable or nearest-regular score is not enough, and most residual mass lies outside self-complementary score charts. It leaves open asymptotic concentration in a quantitatively defined score window. The correct observer must multiply the frequency of a score fiber by its actual conditional variance. No independence between these two factors is assumed, and no per-board predictive guarantee follows.
