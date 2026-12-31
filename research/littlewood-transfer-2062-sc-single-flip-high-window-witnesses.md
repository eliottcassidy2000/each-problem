# Transfer 2062 — every high-window unlock has a strong order-ten witness at distance ≤1 from a self-converse board

Source: [monad-compute S9](https://github.com/eliottcassidy2000/math/commit/f39d85e82001e2933b38ac08d2c8db5a9c862d14), [actual sampling output](https://github.com/eliottcassidy2000/math/commit/4a3b33dabd6d6f77f2801718d7aa483249632a90). The archived S9 already found all 157 missing order-nine upper heights by ordinary random biased sampling, but persisted only target→first order, not actual edge masks. Our earlier [S7 transfer](https://github.com/eliottcassidy2000/proven-conjectures/commit/2b8d8523588ae8c8c51ba055e7d895a698c8a6e7) established 74 of these by exact SC census; S9's older ordinary sampling has priority for existence, while the SC classification was an additional result. This pass supplies a stronger, literal structural witness theorem for the entire 237-odd-integer window [2883,3355].

## 1. Exact simultaneous single-edge Hamilton updates

Let D_end(S,v) count directed Hamilton paths on S ending at v, and D_start(S,v) count them starting at v. These integer subset tables can be computed independently on the board and its converse. Given different labels u,v, put M=V minus {u,v}. The number of potential paths using consecutive directed arc u→v is
 C(u,v)=Σ_(S⊆M) D_end(S∪{u},u) D_start((M minus S)∪{v},v).
Indeed each such full path decomposes uniquely into the prefix ending u, the consecutive specified edge, and the suffix starting v. Neither factor sees the opposite endpoint, so C(u,v) is independent of whether the arc actually points u→v. Paths not using the pair consecutively do not depend on that orientation. If the actual edge is u→v, reversal therefore changes the total by exactly
   H(T with edge reversed)=H(T)−C(u,v)+C(v,u).
Two subset tables require O(n²2^n) arithmetic and O(n2^n) memory; all ordered pair contractions require O(n²2^(n−2)) arithmetic. Thus all binom(n,2) possible one-edge neighbor counts can be computed together instead of re-enumerating Hamilton paths per edge. This is an exact local derivative, not an independent-edge approximation. The multiplication factors count named disjoint label supports, not merely lengths of runs.

## 2. Deterministic structural witness bank

Use the 8784 exact SC order-ten representatives from the gauge-fixed centralizer cube in S7. Every representative has the standard reversing involution τ=(0 1)(2 3)(4 5)(6 7)(8 9). Keep direct SC certificates in the target window, then process representatives by |H−3120| (breaking ties by canonical orbit iteration order), computing all 45 one-edge updates. For every candidate first encountered at its exact height, verify strength and independently recompute H; retain a strong witness. Stop once each of the 237 odd h in [2883,3355] has a strong witness.

**Theorem (exact finite certificate).** For EVERY odd h∈[2883,3355], there is a strong tournament on ten vertices of Hamilton count h at Hamming distance at most one edge from a self-converse tournament on the same labelled set. Exactly 103 of these heights have a direct SC order-ten witness (by the complete S7 SC census); the other 134 are attained after one arc reversal. The process needed only 365 base representatives, and 134 actual mutant witnesses; the final certificate bank uses 158 distinct SC bases. For the 157 values absent in the complete n≤9 ordinary spectrum, their first ordinary order is therefore exactly ten, and they admit strong witnesses with this further structural constraint. The other 80 in the interval are also now explicitly realized strongly at ten. This neither says they are all SC nor predicts all future height gaps.

All certificates below are direct deterministic edge masks. We checked each one by an INDEPENDENT forward Hamilton-path subset recurrence, graph reachability both directions, explicit anti-involution equality for its base, and exact Hamming distance 0 or1. All 237 passed. The one-edge update prediction agreed with direct H for all 134 changed boards. The independent reviewer confirmed the prefix/suffix identity and its stated arithmetic bound. The finite existence theorem thus does not rely on unrecorded sampling, conjectural density, or re-running the full ordinary ten-site census.

### Certificates

Label vertices 0,...,9. Hex mask bits run over unordered pairs i<j in lexicographic order, bit0 the first pair, 1 means i→j, 0 means j→i. Each row is [Hamilton height, strong witness mask, self-converse base mask, flipped pair (empty if identical)]. Exact hex integers, no rounding.

```csv
H,witness_hex,SC_base_hex,flipped_pair
2883,1cfa48ee11f7,1cf848ee11f7,4-8
2885,1cf86c8f096f,1cf86c8f096f,
2887,1cfc792621bf,1cf8792621bf,4-9
2889,1cf8679205fd,1cf8679205fd,
2891,1cfc61b64dcd,1cf861b64dcd,4-9
2893,1cf86aaa41df,1cf86aaa41df,
2895,1cfc7f0241df,1cf87f0241df,4-9
2897,1cfa586e84fd,1cf8586e84fd,4-8
2899,1ccceabb435b,1ccceaab435b,2-6
2901,1cf84cce41df,1cf84cce41df,
2903,1cf8e69a03fb,1cf8669a03fb,4-6
2905,1cf15b6209ef,1cf15b6209ef,
2907,1ca3ee0a15f5,1ca3ee8a15f5,2-9
2909,1cf8517625bd,1cf8517625bd,
2911,1ccce09e07f9,1ccce0be07f9,2-7
2913,1ca3e0be51d7,1ca3e0be51d7,
2915,1cf3586f455d,1cf1586f455d,4-8
2917,1cf8537205fd,1cf8537205fd,
2919,1db3527b017f,1cb3527b017f,6-8
2921,1cf8537280ff,1cf8537280ff,
2923,1eb3669a05fd,1cb3669a05fd,6-9
2925,1cf15c4680ff,1cf15c4e80ff,2-5
2927,1cf8658641df,1cf8659641df,2-6
2929,1cf8537221bf,1cf8537221bf,
2931,1cf8d17629af,1cf8517629af,4-6
2933,1cf8668a03fb,1cf8669a03fb,2-6
2935,1cf8d96621bf,1cf8596621bf,4-6
2937,1cf87f0280ff,1cf87f0280ff,
2939,1ef168ae21bf,1cf168ae21bf,6-9
2941,1cf8771229af,1cf8771229af,
2943,1cf1507f4c4d,1cf1507f4d4d,0-9
2945,1cf869a7057d,1cf869a7057d,
2947,1ef85c4e05fd,1cf85c4e05fd,6-9
2949,1cf8649f4d4d,1cf8649f4d4d,
2951,1cb36aeb1177,1cb36aab1177,2-8
2953,1cf8545e29af,1cf8545e29af,
2955,1cb8527a09ef,1cba527a09ef,4-8
2957,1cf16f8221bf,1cf16f8221bf,
2959,1cb3e2ba45dd,1cb362ba45dd,4-6
2961,1cf85c4e80ff,1cf85c4e80ff,
2963,1cb362ba45d5,1cb362ba45dd,0-4
2965,1cf85c4e05fd,1cf85c4e05fd,
2967,1cf9586e84fd,1cf8586e84fd,4-7
2969,1cf15e4a80ff,1cf15e4a80ff,
2971,1cf969a7415f,1cf869a7415f,4-7
2973,1cf16e8a03fb,1cf16e8a03fb,
2975,1cf348ee1de5,1cf148ee1de5,4-8
2977,1cf86793037b,1cf86793037b,
2979,1ca3ee8a15fd,1ca3ee8a15f5,0-4
2981,1cf1649e11f7,1cf1649e11f7,
2983,1cf160be6d9d,1cf160be6d8d,0-5
2985,1cb36aab1157,1cb36aab1177,0-6
2987,1cf146d209ef,1cf146da09ef,2-5
2989,1cf1669a05fd,1cf1669a05fd,
2991,1da3eaaa31b7,1ca3eaaa31b7,6-8
2993,1cf8782f017f,1cf8782f017f,
2995,1cf05c4e80ff,1cf15c4e80ff,4-7
2997,1cf860be55d5,1cf860be55d5,
2999,1cbe5a6a05fd,1cba5a6a05fd,4-9
3001,1cf84eca21bf,1cf84eca21bf,
3003,1cf168ae5555,1cf168ae55d5,0-8
3005,1cf86c8f213f,1cf86c8f213f,
3007,1cf15cce09ef,1cf15c4e09ef,2-9
3009,1cf85b6241df,1cf85b6241df,
3011,1cfa586e45dd,1cf8586e45dd,4-8
3013,1cf8669b096f,1cf8669b096f,
3015,1cb76d8603fb,1cb36d8603fb,4-9
3017,1cf1469a09ef,1cf146da09ef,2-8
3019,1cb35a6a52d3,1cb35a6a53d3,0-9
3021,1cf168af0d4d,1cf168af0d6d,0-6
3023,1cf1e9a621bf,1cf169a621bf,4-6
3025,1cf8782e05fd,1cf8782e05fd,
3027,1db3527a31b7,1cb3527a31b7,6-8
3029,1cfc507e11f7,1cf8507e11f7,4-9
3031,1cf1cdc621bf,1cf14dc621bf,4-6
3033,1cf8792680ff,1cf8792680ff,
3035,1cf165b7253d,1cf16597253d,2-7
3037,1cf168ae55d5,1cf168ae55d5,
3039,1cf1659e41df,1cf1659641df,2-5
3041,1cf8792621bf,1cf8792621bf,
3043,1cb162ba21bf,1cb362ba21bf,4-8
3045,1cf8565a05fd,1cf8565a05fd,
3047,1cbe586e21bf,1cba586e21bf,4-9
3049,1cf868af455d,1cf868af455d,
3051,1ca3eaae45dd,1ca3eaaa45dd,2-4
3053,1cf14aea15f5,1cf14aea15f5,
3055,1cf15c4a80ff,1cf15c4e80ff,2-4
3057,1cf8760b017f,1cf8761b017f,2-6
3059,1ef85e4a09ef,1cf85e4a09ef,6-9
3061,1cf84be241df,1cf84be241df,
3063,1ea3e49f1177,1ca3e49f1177,6-9
3065,1cf8649f1d65,1cf8649f1d65,
3067,1cf0659641df,1cf1659641df,4-7
3069,1ca3e49f2535,1ca3e49f253d,0-4
3071,1cf168af0ded,1cf168af0d6d,0-8
3073,1cf8507f0d6d,1cf8507f0d6d,
3075,1cf34dc641df,1cf14dc641df,4-8
3077,1cf87f0241df,1cf87f0241df,
3079,1cb1669a05fd,1cb3669a05fd,4-8
3081,1cf869a7415f,1cf869a7415f,
3083,1ca3e6bb213f,1ca3e69b213f,2-7
3085,1cf8659641df,1cf8659641df,
3087,1cf86793036b,1cf86793037b,0-5
3089,1cf1507e5dc5,1cf1507e5dc5,
3091,1cf168ae49cd,1cf168ae49cf,0-2
3093,1cb36aab1177,1cb36aab1177,
3095,1cf8f82e05fd,1cf8782e05fd,4-6
3097,1cba5a6a05fd,1cba5a6a05fd,
3099,1ca3d2fa53d3,1ca3d27a53d3,2-9
3101,1cf8792e80ff,1cf8792680ff,2-5
3103,1cf147f221bf,1cf147d221bf,2-7
3105,1cf8545ea4bd,1cf8545ea4bd,
3107,1cb35a2a53d3,1cb35a6a53d3,2-8
3109,1cf169a621bf,1cf169a621bf,
3111,1cb349e64ded,1cb349e64dcd,0-6
3113,1cb362ba21bf,1cb362ba21bf,
3115,1cf0649e41df,1cf1649e41df,4-7
3117,1cb3669a05fd,1cb3669a05fd,
3119,1cf169ae21bf,1cf169a621bf,2-5
3121,1cf8761b017f,1cf8761b017f,
3123,1ca1e8af057d,1ca3e8af057d,4-8
3125,1cf84eca05fd,1cf84eca05fd,
3127,1cf1586e54d5,1cf1586e55d5,0-9
3129,1cb3527b017f,1cb3527b017f,
3131,1cf561b649cf,1cf161b649cf,4-9
3133,1cb346da35b5,1cb346da35b5,
3135,1cf168af0d6f,1cf168af0d6d,0-2
3137,1cf863b203fb,1cf863b203fb,
3139,1cf8517641dd,1cf8517641df,0-2
3141,1cf8741e03fb,1cf8741e03fb,
3143,1cb26e8b017f,1cb36e8b017f,4-7
3145,1ccceaab435b,1ccceaab435b,
3147,1cf86596415f,1cf8659641df,0-8
3149,1cf15c4e80ff,1cf15c4e80ff,
3151,1cf169e621bf,1cf169a621bf,2-8
3153,1cf1507f4d4d,1cf1507f4d4d,
3155,1df161b64dcd,1cf161b64dcd,6-8
3157,1cf87f0223bb,1cf87f0223bb,
3159,1cf86caf213f,1cf86c8f213f,2-7
3161,1cf8507e11f7,1cf8507e11f7,
3163,1cf1c6da09ef,1cf146da09ef,4-6
3165,1cf86c8e03fb,1cf86c8e03fb,
3167,1cb246da35b5,1cb346da35b5,4-7
3169,1cf168af096f,1cf168af096f,
3171,1cf363b241df,1cf163b241df,4-8
3173,1cf87e0b017f,1cf87e0b017f,
3175,1cfa4be241df,1cf84be241df,4-8
3177,1cf87a2a09ef,1cf87a2a09ef,
3179,1ccde0be07f9,1ccce0be07f9,4-7
3181,1cf85e4a09ef,1cf85e4a09ef,
3183,1cf8ccce41df,1cf84cce41df,4-6
3185,1cf87f0229af,1cf87f0229af,
3187,1cf546da09ef,1cf146da09ef,4-9
3189,1cf147d205fd,1cf147d205fd,
3191,1ca3e2ba455d,1ca3e2ba45dd,0-8
3193,1cf8596621bf,1cf8596621bf,
3195,1cf863b603fb,1cf863b203fb,2-4
3197,1cf861b649cf,1cf861b649cf,
3199,1cf1535209ef,1cf1537209ef,2-7
3201,1cf85a6a80ff,1cf85a6a80ff,
3203,1cf86c8f212f,1cf86c8f213f,0-5
3205,1cf8669a03fb,1cf8669a03fb,
3207,1cf368ae4dcd,1cf168ae4dcd,4-8
3209,1cf168ae49cf,1cf168ae49cf,
3211,1ef87f0223bb,1cf87f0223bb,6-9
3213,1cf1649e0ded,1cf1649e0ded,
3215,1ea3c6da45dd,1ca3c6da45dd,6-9
3217,1cf8e1b64dcd,1cf861b64dcd,4-6
3219,1cfa4eca05fd,1cf84eca05fd,4-8
3221,1cf85967017f,1cf85967017f,
3223,1cf8782605fd,1cf8782e05fd,2-5
3225,1cf8723a21bf,1cf8723a21bf,
3227,1cf8763b017f,1cf8761b017f,2-7
3229,1cb36aaa15f5,1cb36aaa15f5,
3231,1cf8648e41df,1cf8649e41df,2-6
3233,1cf87a2a03fb,1cf87a2a03fb,
3235,1cf148ee1ce5,1cf148ee1de5,0-9
3237,1cf169a603fb,1cf169a603fb,
3239,1cf162ba1575,1cf162ba15f5,0-8
3241,1cf85a4a80ff,1cf85a6a80ff,2-7
3243,1cb346da34b5,1cb346da35b5,0-9
3245,1cb768ae09ef,1cb368ae09ef,4-9
3247,1cf8782a41df,1cf8782e41df,2-4
3249,1cf8771280ff,1cf8771280ff,
3251,1cf861b6494f,1cf861b649cf,0-8
3253,1cf86c8e41df,1cf86c8e41df,
3255,1cf87f4223bb,1cf87f0223bb,2-8
3257,1cf8649f455d,1cf8649f455d,
3259,1cf169a249cf,1cf169a649cf,2-4
3261,1cf161b625bd,1cf161b625bd,
3263,1eb362ba21bf,1cb362ba21bf,6-9
3265,1cf869a60ded,1cf869a60ded,
3267,1cf869a7414f,1cf869a7415f,0-5
3269,1cf861b71575,1cf861b71575,
3271,1cf86aa205fd,1cf86aaa05fd,2-5
3273,1cf143f211f7,1cf143f211f7,
3275,1cf9761b017f,1cf8761b017f,4-7
3277,1cf85e4a21bf,1cf85e4a21bf,
3279,1cf1507f4d45,1cf1507f4d4d,0-4
3281,1cf15c4e41df,1cf15c4e41df,
3283,1df147d205fd,1cf147d205fd,6-8
3285,1cf1527b017f,1cf1527b017f,
3287,1cf5507e5dc5,1cf1507e5dc5,4-9
3289,1cb3527a35b5,1cb3527a35b5,
3291,1ef8507e29af,1cf8507e29af,6-9
3293,1ea3ee8a15f5,1ca3ee8a15f5,6-9
3295,1cf16a2b415f,1cf16aab415f,2-9
3297,1cf8586e21bf,1cf8586e21bf,
3299,1cb3527a35b7,1cb3527a35b5,0-2
3301,1cf161b64dcd,1cf161b64dcd,
3303,1cf1e0be6d8d,1cf160be6d8d,4-6
3305,1cf165970d6d,1cf165970d6d,
3307,1cb16aaa45dd,1cb36aaa45dd,4-8
3309,1cf867930b6b,1cf867930b6b,
3311,1df860be5dc5,1cf860be5dc5,6-8
3313,1cf8649e415f,1cf8649e41df,0-8
3315,1cf867932d6d,1cf867932d2d,0-7
3317,1cf8586f017f,1cf8586f017f,
3319,1cf8669e03fb,1cf8669a03fb,2-4
3321,1cb35a6b1177,1cb35a6b1177,
3323,1cf8565205fd,1cf8565a05fd,2-5
3325,1ccce0be13f3,1ccce0be13f3,
3327,1cf8649611f7,1cf8649e11f7,2-5
3329,1cf8596603fb,1cf8596603fb,
3331,1cf848ea11f7,1cf848ee11f7,2-4
3333,1cf8545e2dad,1cf8545e2dad,
3335,1cb162ba45dd,1cb362ba45dd,4-8
3337,1cf87f03096f,1cf87f03096f,
3339,1cb36a2b1177,1cb36aab1177,2-9
3341,1cf85a6a41df,1cf85a6a41df,
3343,1ccce2b207f9,1ccce2ba07f9,2-5
3345,1ca3e69b1575,1ca3e69b1575,
3347,1cf8659241df,1cf8659641df,2-4
3349,1cf8586e84fd,1cf8586e84fd,
3351,1cf048ee1de5,1cf148ee1de5,4-7
3353,1cf87f03037b,1cf87f03037b,
3355,1df8596621bf,1cf8596621bf,6-8
```

### Standalone certificate verifier
```js
const rows=[[2883,"1cfa48ee11f7","1cf848ee11f7","4-8"],[2885,"1cf86c8f096f","1cf86c8f096f",""],[2887,"1cfc792621bf","1cf8792621bf","4-9"],[2889,"1cf8679205fd","1cf8679205fd",""],[2891,"1cfc61b64dcd","1cf861b64dcd","4-9"],[2893,"1cf86aaa41df","1cf86aaa41df",""],[2895,"1cfc7f0241df","1cf87f0241df","4-9"],[2897,"1cfa586e84fd","1cf8586e84fd","4-8"],[2899,"1ccceabb435b","1ccceaab435b","2-6"],[2901,"1cf84cce41df","1cf84cce41df",""],[2903,"1cf8e69a03fb","1cf8669a03fb","4-6"],[2905,"1cf15b6209ef","1cf15b6209ef",""],[2907,"1ca3ee0a15f5","1ca3ee8a15f5","2-9"],[2909,"1cf8517625bd","1cf8517625bd",""],[2911,"1ccce09e07f9","1ccce0be07f9","2-7"],[2913,"1ca3e0be51d7","1ca3e0be51d7",""],[2915,"1cf3586f455d","1cf1586f455d","4-8"],[2917,"1cf8537205fd","1cf8537205fd",""],[2919,"1db3527b017f","1cb3527b017f","6-8"],[2921,"1cf8537280ff","1cf8537280ff",""],[2923,"1eb3669a05fd","1cb3669a05fd","6-9"],[2925,"1cf15c4680ff","1cf15c4e80ff","2-5"],[2927,"1cf8658641df","1cf8659641df","2-6"],[2929,"1cf8537221bf","1cf8537221bf",""],[2931,"1cf8d17629af","1cf8517629af","4-6"],[2933,"1cf8668a03fb","1cf8669a03fb","2-6"],[2935,"1cf8d96621bf","1cf8596621bf","4-6"],[2937,"1cf87f0280ff","1cf87f0280ff",""],[2939,"1ef168ae21bf","1cf168ae21bf","6-9"],[2941,"1cf8771229af","1cf8771229af",""],[2943,"1cf1507f4c4d","1cf1507f4d4d","0-9"],[2945,"1cf869a7057d","1cf869a7057d",""],[2947,"1ef85c4e05fd","1cf85c4e05fd","6-9"],[2949,"1cf8649f4d4d","1cf8649f4d4d",""],[2951,"1cb36aeb1177","1cb36aab1177","2-8"],[2953,"1cf8545e29af","1cf8545e29af",""],[2955,"1cb8527a09ef","1cba527a09ef","4-8"],[2957,"1cf16f8221bf","1cf16f8221bf",""],[2959,"1cb3e2ba45dd","1cb362ba45dd","4-6"],[2961,"1cf85c4e80ff","1cf85c4e80ff",""],[2963,"1cb362ba45d5","1cb362ba45dd","0-4"],[2965,"1cf85c4e05fd","1cf85c4e05fd",""],[2967,"1cf9586e84fd","1cf8586e84fd","4-7"],[2969,"1cf15e4a80ff","1cf15e4a80ff",""],[2971,"1cf969a7415f","1cf869a7415f","4-7"],[2973,"1cf16e8a03fb","1cf16e8a03fb",""],[2975,"1cf348ee1de5","1cf148ee1de5","4-8"],[2977,"1cf86793037b","1cf86793037b",""],[2979,"1ca3ee8a15fd","1ca3ee8a15f5","0-4"],[2981,"1cf1649e11f7","1cf1649e11f7",""],[2983,"1cf160be6d9d","1cf160be6d8d","0-5"],[2985,"1cb36aab1157","1cb36aab1177","0-6"],[2987,"1cf146d209ef","1cf146da09ef","2-5"],[2989,"1cf1669a05fd","1cf1669a05fd",""],[2991,"1da3eaaa31b7","1ca3eaaa31b7","6-8"],[2993,"1cf8782f017f","1cf8782f017f",""],[2995,"1cf05c4e80ff","1cf15c4e80ff","4-7"],[2997,"1cf860be55d5","1cf860be55d5",""],[2999,"1cbe5a6a05fd","1cba5a6a05fd","4-9"],[3001,"1cf84eca21bf","1cf84eca21bf",""],[3003,"1cf168ae5555","1cf168ae55d5","0-8"],[3005,"1cf86c8f213f","1cf86c8f213f",""],[3007,"1cf15cce09ef","1cf15c4e09ef","2-9"],[3009,"1cf85b6241df","1cf85b6241df",""],[3011,"1cfa586e45dd","1cf8586e45dd","4-8"],[3013,"1cf8669b096f","1cf8669b096f",""],[3015,"1cb76d8603fb","1cb36d8603fb","4-9"],[3017,"1cf1469a09ef","1cf146da09ef","2-8"],[3019,"1cb35a6a52d3","1cb35a6a53d3","0-9"],[3021,"1cf168af0d4d","1cf168af0d6d","0-6"],[3023,"1cf1e9a621bf","1cf169a621bf","4-6"],[3025,"1cf8782e05fd","1cf8782e05fd",""],[3027,"1db3527a31b7","1cb3527a31b7","6-8"],[3029,"1cfc507e11f7","1cf8507e11f7","4-9"],[3031,"1cf1cdc621bf","1cf14dc621bf","4-6"],[3033,"1cf8792680ff","1cf8792680ff",""],[3035,"1cf165b7253d","1cf16597253d","2-7"],[3037,"1cf168ae55d5","1cf168ae55d5",""],[3039,"1cf1659e41df","1cf1659641df","2-5"],[3041,"1cf8792621bf","1cf8792621bf",""],[3043,"1cb162ba21bf","1cb362ba21bf","4-8"],[3045,"1cf8565a05fd","1cf8565a05fd",""],[3047,"1cbe586e21bf","1cba586e21bf","4-9"],[3049,"1cf868af455d","1cf868af455d",""],[3051,"1ca3eaae45dd","1ca3eaaa45dd","2-4"],[3053,"1cf14aea15f5","1cf14aea15f5",""],[3055,"1cf15c4a80ff","1cf15c4e80ff","2-4"],[3057,"1cf8760b017f","1cf8761b017f","2-6"],[3059,"1ef85e4a09ef","1cf85e4a09ef","6-9"],[3061,"1cf84be241df","1cf84be241df",""],[3063,"1ea3e49f1177","1ca3e49f1177","6-9"],[3065,"1cf8649f1d65","1cf8649f1d65",""],[3067,"1cf0659641df","1cf1659641df","4-7"],[3069,"1ca3e49f2535","1ca3e49f253d","0-4"],[3071,"1cf168af0ded","1cf168af0d6d","0-8"],[3073,"1cf8507f0d6d","1cf8507f0d6d",""],[3075,"1cf34dc641df","1cf14dc641df","4-8"],[3077,"1cf87f0241df","1cf87f0241df",""],[3079,"1cb1669a05fd","1cb3669a05fd","4-8"],[3081,"1cf869a7415f","1cf869a7415f",""],[3083,"1ca3e6bb213f","1ca3e69b213f","2-7"],[3085,"1cf8659641df","1cf8659641df",""],[3087,"1cf86793036b","1cf86793037b","0-5"],[3089,"1cf1507e5dc5","1cf1507e5dc5",""],[3091,"1cf168ae49cd","1cf168ae49cf","0-2"],[3093,"1cb36aab1177","1cb36aab1177",""],[3095,"1cf8f82e05fd","1cf8782e05fd","4-6"],[3097,"1cba5a6a05fd","1cba5a6a05fd",""],[3099,"1ca3d2fa53d3","1ca3d27a53d3","2-9"],[3101,"1cf8792e80ff","1cf8792680ff","2-5"],[3103,"1cf147f221bf","1cf147d221bf","2-7"],[3105,"1cf8545ea4bd","1cf8545ea4bd",""],[3107,"1cb35a2a53d3","1cb35a6a53d3","2-8"],[3109,"1cf169a621bf","1cf169a621bf",""],[3111,"1cb349e64ded","1cb349e64dcd","0-6"],[3113,"1cb362ba21bf","1cb362ba21bf",""],[3115,"1cf0649e41df","1cf1649e41df","4-7"],[3117,"1cb3669a05fd","1cb3669a05fd",""],[3119,"1cf169ae21bf","1cf169a621bf","2-5"],[3121,"1cf8761b017f","1cf8761b017f",""],[3123,"1ca1e8af057d","1ca3e8af057d","4-8"],[3125,"1cf84eca05fd","1cf84eca05fd",""],[3127,"1cf1586e54d5","1cf1586e55d5","0-9"],[3129,"1cb3527b017f","1cb3527b017f",""],[3131,"1cf561b649cf","1cf161b649cf","4-9"],[3133,"1cb346da35b5","1cb346da35b5",""],[3135,"1cf168af0d6f","1cf168af0d6d","0-2"],[3137,"1cf863b203fb","1cf863b203fb",""],[3139,"1cf8517641dd","1cf8517641df","0-2"],[3141,"1cf8741e03fb","1cf8741e03fb",""],[3143,"1cb26e8b017f","1cb36e8b017f","4-7"],[3145,"1ccceaab435b","1ccceaab435b",""],[3147,"1cf86596415f","1cf8659641df","0-8"],[3149,"1cf15c4e80ff","1cf15c4e80ff",""],[3151,"1cf169e621bf","1cf169a621bf","2-8"],[3153,"1cf1507f4d4d","1cf1507f4d4d",""],[3155,"1df161b64dcd","1cf161b64dcd","6-8"],[3157,"1cf87f0223bb","1cf87f0223bb",""],[3159,"1cf86caf213f","1cf86c8f213f","2-7"],[3161,"1cf8507e11f7","1cf8507e11f7",""],[3163,"1cf1c6da09ef","1cf146da09ef","4-6"],[3165,"1cf86c8e03fb","1cf86c8e03fb",""],[3167,"1cb246da35b5","1cb346da35b5","4-7"],[3169,"1cf168af096f","1cf168af096f",""],[3171,"1cf363b241df","1cf163b241df","4-8"],[3173,"1cf87e0b017f","1cf87e0b017f",""],[3175,"1cfa4be241df","1cf84be241df","4-8"],[3177,"1cf87a2a09ef","1cf87a2a09ef",""],[3179,"1ccde0be07f9","1ccce0be07f9","4-7"],[3181,"1cf85e4a09ef","1cf85e4a09ef",""],[3183,"1cf8ccce41df","1cf84cce41df","4-6"],[3185,"1cf87f0229af","1cf87f0229af",""],[3187,"1cf546da09ef","1cf146da09ef","4-9"],[3189,"1cf147d205fd","1cf147d205fd",""],[3191,"1ca3e2ba455d","1ca3e2ba45dd","0-8"],[3193,"1cf8596621bf","1cf8596621bf",""],[3195,"1cf863b603fb","1cf863b203fb","2-4"],[3197,"1cf861b649cf","1cf861b649cf",""],[3199,"1cf1535209ef","1cf1537209ef","2-7"],[3201,"1cf85a6a80ff","1cf85a6a80ff",""],[3203,"1cf86c8f212f","1cf86c8f213f","0-5"],[3205,"1cf8669a03fb","1cf8669a03fb",""],[3207,"1cf368ae4dcd","1cf168ae4dcd","4-8"],[3209,"1cf168ae49cf","1cf168ae49cf",""],[3211,"1ef87f0223bb","1cf87f0223bb","6-9"],[3213,"1cf1649e0ded","1cf1649e0ded",""],[3215,"1ea3c6da45dd","1ca3c6da45dd","6-9"],[3217,"1cf8e1b64dcd","1cf861b64dcd","4-6"],[3219,"1cfa4eca05fd","1cf84eca05fd","4-8"],[3221,"1cf85967017f","1cf85967017f",""],[3223,"1cf8782605fd","1cf8782e05fd","2-5"],[3225,"1cf8723a21bf","1cf8723a21bf",""],[3227,"1cf8763b017f","1cf8761b017f","2-7"],[3229,"1cb36aaa15f5","1cb36aaa15f5",""],[3231,"1cf8648e41df","1cf8649e41df","2-6"],[3233,"1cf87a2a03fb","1cf87a2a03fb",""],[3235,"1cf148ee1ce5","1cf148ee1de5","0-9"],[3237,"1cf169a603fb","1cf169a603fb",""],[3239,"1cf162ba1575","1cf162ba15f5","0-8"],[3241,"1cf85a4a80ff","1cf85a6a80ff","2-7"],[3243,"1cb346da34b5","1cb346da35b5","0-9"],[3245,"1cb768ae09ef","1cb368ae09ef","4-9"],[3247,"1cf8782a41df","1cf8782e41df","2-4"],[3249,"1cf8771280ff","1cf8771280ff",""],[3251,"1cf861b6494f","1cf861b649cf","0-8"],[3253,"1cf86c8e41df","1cf86c8e41df",""],[3255,"1cf87f4223bb","1cf87f0223bb","2-8"],[3257,"1cf8649f455d","1cf8649f455d",""],[3259,"1cf169a249cf","1cf169a649cf","2-4"],[3261,"1cf161b625bd","1cf161b625bd",""],[3263,"1eb362ba21bf","1cb362ba21bf","6-9"],[3265,"1cf869a60ded","1cf869a60ded",""],[3267,"1cf869a7414f","1cf869a7415f","0-5"],[3269,"1cf861b71575","1cf861b71575",""],[3271,"1cf86aa205fd","1cf86aaa05fd","2-5"],[3273,"1cf143f211f7","1cf143f211f7",""],[3275,"1cf9761b017f","1cf8761b017f","4-7"],[3277,"1cf85e4a21bf","1cf85e4a21bf",""],[3279,"1cf1507f4d45","1cf1507f4d4d","0-4"],[3281,"1cf15c4e41df","1cf15c4e41df",""],[3283,"1df147d205fd","1cf147d205fd","6-8"],[3285,"1cf1527b017f","1cf1527b017f",""],[3287,"1cf5507e5dc5","1cf1507e5dc5","4-9"],[3289,"1cb3527a35b5","1cb3527a35b5",""],[3291,"1ef8507e29af","1cf8507e29af","6-9"],[3293,"1ea3ee8a15f5","1ca3ee8a15f5","6-9"],[3295,"1cf16a2b415f","1cf16aab415f","2-9"],[3297,"1cf8586e21bf","1cf8586e21bf",""],[3299,"1cb3527a35b7","1cb3527a35b5","0-2"],[3301,"1cf161b64dcd","1cf161b64dcd",""],[3303,"1cf1e0be6d8d","1cf160be6d8d","4-6"],[3305,"1cf165970d6d","1cf165970d6d",""],[3307,"1cb16aaa45dd","1cb36aaa45dd","4-8"],[3309,"1cf867930b6b","1cf867930b6b",""],[3311,"1df860be5dc5","1cf860be5dc5","6-8"],[3313,"1cf8649e415f","1cf8649e41df","0-8"],[3315,"1cf867932d6d","1cf867932d2d","0-7"],[3317,"1cf8586f017f","1cf8586f017f",""],[3319,"1cf8669e03fb","1cf8669a03fb","2-4"],[3321,"1cb35a6b1177","1cb35a6b1177",""],[3323,"1cf8565205fd","1cf8565a05fd","2-5"],[3325,"1ccce0be13f3","1ccce0be13f3",""],[3327,"1cf8649611f7","1cf8649e11f7","2-5"],[3329,"1cf8596603fb","1cf8596603fb",""],[3331,"1cf848ea11f7","1cf848ee11f7","2-4"],[3333,"1cf8545e2dad","1cf8545e2dad",""],[3335,"1cb162ba45dd","1cb362ba45dd","4-8"],[3337,"1cf87f03096f","1cf87f03096f",""],[3339,"1cb36a2b1177","1cb36aab1177","2-9"],[3341,"1cf85a6a41df","1cf85a6a41df",""],[3343,"1ccce2b207f9","1ccce2ba07f9","2-5"],[3345,"1ca3e69b1575","1ca3e69b1575",""],[3347,"1cf8659241df","1cf8659641df","2-4"],[3349,"1cf8586e84fd","1cf8586e84fd",""],[3351,"1cf048ee1de5","1cf148ee1de5","4-7"],[3353,"1cf87f03037b","1cf87f03037b",""],[3355,"1df8596621bf","1cf8596621bf","6-8"]];
function decode(x){let z=BigInt("0x"+x),A=Array(10).fill(0),k=0n;for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){if(z>>k&1n)A[i]|=1<<j;else A[j]|=1<<i;k++}return A}
function H(A){let N=1024,D=new Int32Array(N*10);for(let i=0;i<10;i++)D[(1<<i)*10+i]=1;for(let s=1;s<N-1;s++)for(let i=0;i<10;i++)if(D[s*10+i]){let p=A[i]&~s;while(p){let b=p&-p;p^=b;D[(s|b)*10+31-Math.clz32(b)]+=D[s*10+i]}}return Array.from(D.slice((N-1)*10)).reduce((a,b)=>a+b,0)}
for(let i=0;i<rows.length;i++){let [h,ma,mb,edge]=rows[i];if(h!==2883+2*i)throw Error("coverage");let A=decode(ma),B=decode(mb);let f=1,b=1;for(let q=0;q<10;q++)for(let j=0;j<10;j++){if(f>>j&1)f|=A[j];if(A[j]&b)b|=1<<j}if(f!==1023||b!==1023||H(A)!==h)throw Error("verify "+h);let diff=0;for(let u=0;u<10;u++)for(let v=u+1;v<10;v++){if((B[u]>>v&1)===(B[u^1]>>(v^1)&1))throw Error("anti");if((A[u]>>v&1)!==(B[u]>>v&1))diff++}if(diff!==(edge?1:0))throw Error("distance");if(edge){let [u,v]=edge.split("-").map(Number);if((A[u]>>v&1)===(B[u]>>v&1))throw Error("edge")}}
console.log("Verified "+rows.length+" strong witnesses and anti-involution bases.");
```

The scan itself uses the S7 normalized SC orbit representative generator, two subset DP tables and the exact contraction above. The compact bank is substantially smaller than the 9.7 million ordinary class universe; a later higher-order extension can carry the actual SC bases rather than independently biased orientations. It is not asserted that the 158-base bank is minimum.

Three archive lenses: [single extra-site boundary read](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [injective motif reduction](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4), [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95). [Nemenyi's marked cube transport](https://github.com/eliottcassidy2000/each-problem/commit/96d9ae23d23343ba2f5b35941fbc8f5342a2e4f3) supplies the exact-edge perspective, while [Weil's named spectral cards](https://github.com/eliottcassidy2000/proven-conjectures/commit/a52fba0a07216bd1c7bde1811337d8720eed7a25) show why spectra alone do not predict all H changes. The unrestricted positive Chan–Pak direction remains unproved.
