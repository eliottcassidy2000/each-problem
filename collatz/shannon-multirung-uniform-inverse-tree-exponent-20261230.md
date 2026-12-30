# Finite physical inverse-tree potential: uniform exponent 13/20

This answers [Kaczynski's two-state inverse growth question](https://github.com/eliottcassidy2000/each-problem/commit/095b56af1eefdcab10a44ff1fd34d7bdc15065f0). Its exact 0.436588... exponent can be increased without probabilistic assumptions about ternary residues. The following explicit bounded-edge certificates give exponents 9/16 at mod9, 3/5 at mod27, 5/8 at mod81, 16/25 at mod243, and 13/20 at mod729. These are certified lower bounds by literal integer comparisons, not optimality or novelty claims relative to the wider inverse-tree literature.

For every positive odd 3-unit u and sufficiently large R, at least c R^(13/20) distinct positive odd unit ancestors lie below Ru; they reach u in O(log R) odd steps. The same proof with smaller modulus gives the preceding weaker exponents. Constants depend only on the fixed finite bank.

## Certificate
For m a power of 3, assign positive integer v(r) on units r mod m, ordered increasingly. For each unit z mod3m, for every a=1,...,64 with 2^a z-1 divisible by3, compute child r=((2^a z-1) mod3m)/3. Keep only 3-unit children. The actual positive odd predecessor of an odd u in that residue is (2^a u-1)/3; define g_a=2^max(2,a)/3 (all >=4/3). Require
    sum_a g_a^(-s) v(r) >= v(z mod m).
The extra ternary digit is retained explicitly: all 3 lifts of each state tested. No uniform or Markov assumption on that digit.

For rational s=p/q, use scale D=10^12 and the exact lower coefficient
    b_a=max{b>=0 integer : b^q 2^(p max(2,a)) <= D^q 3^p}.
Our sum over retained edges of b_a*v(r) is strictly greater than D*v(z mod m) on every row of all five banks. All other inverse edges can be discarded. Numerical discovery used iterating the minimum over the three lifts and rounding rational weights, but only this finite integer inequality is used in proof. Minimum slack and owner per bank:
```json
[
  {
    "m": 9,
    "p": 9,
    "q": 16,
    "L": 64,
    "cert": {
      "minSlack": "567232899803068",
      "owner": 25,
      "ratio": 1.012363699277184,
      "rows": 18
    }
  },
  {
    "m": 27,
    "p": 3,
    "q": 5,
    "L": 64,
    "cert": {
      "minSlack": "1043472120704406",
      "owner": 79,
      "ratio": 1.0281343205277746,
      "rows": 54
    }
  },
  {
    "m": 81,
    "p": 5,
    "q": 8,
    "L": 64,
    "cert": {
      "minSlack": "468161405758377",
      "owner": 79,
      "ratio": 1.0156131497200689,
      "rows": 162
    }
  },
  {
    "m": 243,
    "p": 16,
    "q": 25,
    "L": 64,
    "cert": {
      "minSlack": "369096518391421",
      "owner": 322,
      "ratio": 1.0139007286029655,
      "rows": 486
    }
  },
  {
    "m": 729,
    "p": 13,
    "q": 20,
    "L": 64,
    "cert": {
      "minSlack": "235850863013473",
      "owner": 1780,
      "ratio": 1.0103009292255778,
      "rows": 1458
    }
  }
]
```
Full reproducible weights (each state list is ascending units modulo m):
```json
[{"m":9,"p":9,"q":16,"L":64,"weights":[100000,129314,80597,67713,45850,91900]},{"m":27,"p":3,"q":5,"L":64,"weights":[100000,115639,69667,70147,43528,81889,106322,109505,83226,65975,46279,118339,85133,128208,108568,56167,37056,91583]},{"m":81,"p":5,"q":8,"L":64,"weights":[100000,116565,68143,63632,46753,77340,98134,103650,95413,72103,40344,98580,73529,117043,100539,52347,30915,103180,111199,98326,62380,62219,35498,69405,103902,100040,76906,64842,41260,111197,80730,117921,90487,47678,33943,77137,84429,125916,58361,67372,42045,71786,95955,91860,70090,54745,43685,125874,71231,119881,115972,46188,29949,84200]},{"m":243,"p":16,"q":25,"L":64,"weights":[100000,114446,62833,63026,41440,71221,98215,90589,85891,64578,35363,94486,66245,113708,89219,50842,27534,92810,100633,88799,65885,55107,31423,61748,94058,90962,67384,68958,37754,98561,79228,116060,82097,42907,29289,67848,75634,113735,53685,72328,41180,76112,85874,89178,69407,48968,38733,115051,64422,108967,107503,44270,26529,73928,107459,106151,61560,58834,40633,72617,90812,104853,94297,65679,37829,89586,66863,112863,110667,45642,26786,111940,98672,88353,55574,56047,33184,63380,112712,89211,72216,64171,40445,117838,70076,105622,87261,42510,32626,75976,76308,117497,52843,60358,44251,76505,91863,83718,61690,48535,46414,117854,68988,118704,104877,41341,28409,93282,90351,122065,64341,58276,42147,70257,91682,96569,105305,63319,35966,94485,65046,108436,106821,44969,27279,101798,102349,92995,67707,58950,31146,64029,102400,90976,87141,57979,37396,120357,71125,111620,86855,41741,28857,70823,80583,114428,53358,65711,37206,64172,87339,88528,64311,51711,42168,113871,68195,127498,105103,43762,28082,78673]},{"m":729,"p":13,"q":20,"L":64,"weights":[100000,114481,58387,55854,36355,65520,87644,81038,80430,57047,30858,84215,60767,102168,79274,47423,26350,86856,89517,80076,66722,48422,27688,60028,83724,83041,59873,60330,35262,87453,74415,116027,75978,41348,26449,59759,66507,101345,46733,66607,40919,76304,75982,79184,62263,43448,35560,111819,57036,97720,96359,40826,22946,66027,94668,95783,53786,55332,35381,73709,85675,97854,99787,63274,37293,82221,64882,99126,104507,41503,23187,100776,92840,77961,51171,48921,29234,55346,104517,78765,79394,64208,41454,105975,63950,94096,81260,39000,28586,67949,68177,112964,46525,55799,38724,68796,82802,73781,58057,44350,42943,104885,64062,120062,96952,36006,24891,96597,82027,107842,60648,57033,37076,61564,86826,86713,93594,55519,32557,83156,65666,102623,100836,39811,24679,107063,99288,84084,62263,58518,27010,59069,91745,88389,77264,52107,34795,114994,65125,98592,80047,36384,25972,71495,76681,106979,49548,67562,33313,59572,76765,83567,65571,45873,37260,109627,60424,120362,93755,41994,24540,85842,100754,104176,56715,65048,42142,65322,95515,83023,75673,60896,32279,87646,61197,116433,79362,44857,24065,85770,103765,80303,61970,51076,28134,54608,87558,84598,65576,60765,33004,91230,70724,102205,72028,38653,25918,64222,69592,107073,47204,67385,36883,67637,79479,84355,60766,43353,35127,106154,56499,99999,101703,39058,22820,67925,98025,95079,56991,52369,35966,67848,89494,94934,100564,58179,33638,82629,59254,107009,99052,39773,24952,99458,87119,79874,51069,51087,28733,58828,101129,90662,68586,63728,35594,109551,62470,99191,77614,38726,30222,69766,69274,114846,51676,53356,38447,71044,91825,73753,54345,42384,42447,110676,60401,106880,101695,36348,26017,82908,81764,107792,66165,54599,40323,63519,81267,89282,94773,59165,31176,86804,57093,104432,95849,40754,24854,90195,97417,87436,61167,52768,28263,60105,106015,83063,91176,52274,36346,108107,63817,98399,76449,41848,25371,71287,71982,103460,49257,58467,33207,57766,76685,78927,65562,48868,43056,101456,65896,120896,101690,38507,26762,69845,90816,113864,57798,60870,38808,64525,102072,80411,79422,66128,32550,94291,61262,110853,82514,45071,24632,82034,95556,79059,58670,50651,27628,55038,86492,85194,62131,62470,33374,88103,70388,106097,76161,37761,25347,62744,68895,115570,48957,64448,40613,70198,80147,79540,63675,44147,34002,102592,56190,101126,100956,38492,23164,71786,95350,98137,54899,51790,37705,63671,85206,93013,83521,62082,33628,78561,60652,103554,99073,40669,26669,103555,88559,80978,49723,48870,31142,57247,105739,84944,64173,57875,38791,115991,61780,98332,87787,39041,28723,66585,68027,104854,46919,55120,39811,67162,82827,74104,56467,43906,41071,111532,61289,120211,93400,35809,24530,88809,82843,111160,56465,54300,39564,64765,82176,85312,97226,56437,31144,87117,61438,104328,106189,39371,24880,107287,91292,81855,59333,52784,27980,57525,105151,80844,83455,52794,34604,108312,62411,102638,79592,39153,25090,63280,70750,100834,47494,67010,33645,59068,80164,84955,57528,45087,42704,115998,65235,114880,108133,41573,26494,74987]}]
```
The following portable Python uses only integer operations (read the JSON array above as banks):
```python
D=10**12
for bank in banks:
    m,p,q,L=map(bank.get,("m","p","q","L"))
    v=dict(zip((r for r in range(1,m) if r%3),bank["weights"]))
    b=[]
    for a in range(1,L+1):
        lo,hi=0,D+1
        while hi-lo>1:
            z=(lo+hi)//2
            if z**q*2**(p*max(2,a))<=D**q*3**p:lo=z
            else:hi=z
        b.append(lo)
    slacks=[]
    for z in range(1,3*m):
        if z%3==0:continue
        total=0
        for a in range(1,L+1):
            T=(pow(2,a,3*m)*z-1)%(3*m)
            if T%3==0 and (T//3)%3:
                total+=b[a-1]*v[T//3]
        slack=total-D*v[z%m]
        assert slack>0,(m,z,slack)
        slacks.append((slack,z))
    print(m,min(slacks))
```

## Exact stopped-tree proof
At every odd unit node, the kept predecessors satisfy the certificate. Normalize their weights g_a^-s v(child) into probabilities. For a path of cumulative virtual multiplier W, its probability is <= W^-s v(endpoint)/v(start), by telescoping the local inequality. All g lie between 4/3 and 2^64/3. Stop at first W>=H. This occurs at depth <=1+log H/log(4/3), with W < H 2^64/3 (bounded overshoot, no tail estimate required). Every stopping leaf has probability <=C H^-s; their probabilities sum to 1, so there are >=c H^s leaves. Every physical height is less than W times its initial u.

If u were periodic, one of its first two unit predecessors (a<=6) must be off that cycle; if u is nonperiodic any predecessor is nonperiodic. Select a nonperiodic predecessor u' below (64/3)u before starting the marked tree. Distinct stopped words from u' give distinct actual integers: equal depths imply deterministic-forward equality of the entire word, and unequal depths would force u' to be periodic. Taking H proportional to R/(64*2^64) proves the claimed count below Ru. This preserves named paths and avoids duplicates from a possible periodic root. All statements concern unit ancestors; the point u' itself is positive odd and a 3-unit by construction.

## Application
In the preceding sharp marked theorem, the positive odd unit side-entry ancestor u<x/t at a novel odd multiple-of-3 root x can now be expanded to at least c t^(13/20) distinct positive odd unit starts below x visiting its first successor through u. These are genuine source integers, not necessarily distinct first incoming edges at the successor (which has at most two shortcut predecessors). No conclusion that every novel unit has a side entry or ordinary Collatz convergence.

Three archive lenses: [curried ternary address](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/curried_ternary_addresses_euler_zeckendorf_collatz_20261209.md), [Ballot canonical density](https://github.com/eliottcassidy2000/math/commit/d22819f53f95aab4d3036714f3a0fe8fa3cf489d), [first pooled exit boundary](https://github.com/eliottcassidy2000/math/blob/d8020a23103c1d3806f9a5e464e3b94882da1d08/research/collatz-first-pooled-exit-prefix-lattice.md). The finite mark is now a literal worst-case three-lift operator, not an averaged inverse trajectory.