# S31ag — finite moment dual is exactly a consecutive-root tiling

[Archived coverage and degree-order ladder](https://github.com/eliottcassidy2000/math/commit/f44ff2822e018727179ccc1b0f6d8a5da6a94bac) reports degree-2/3/4 tests built from finite moments and random row samples. We give the entire exact dual catalogue for any finite nonnegative integer count, a closed two-moment formula, and exhaustively certify the four binding sizes in the span-20 physical library. This compares with the archived cap constants, not a proof they are the global sharp cap or the unrestricted coverage conjecture.

## Universal optimal moment bound

Let X take values 0,…,m. Given the moments through degree d (0≤d≤m), the optimal upper bound on Pr(X=0) is the minimum expected value of a degree≤d polynomial p with p(0)≥1 and p(i)≥0 for i=1,…,m. This is ordinary finite linear-programming duality. Since Ep≥0, scaling by p(0) fixes p(0)=1 without raising the objective. The remaining polyhedron of d coefficients is pointed (the evaluation matrix has no kernel), feasible, and has a finite attained minimum; a vertex minimizes. At a vertex exactly d independent evaluations at positive integers must vanish. The Vandermonde determinant makes them independent and uniquely gives
```
p_S(x)=Π_(j∈S)(1−x/j), |S|=d.
```
The sign alternates between consecutive roots. Therefore the allowed root subsets are **disjoint adjacent integer pairs, plus the terminal label m if d is odd**. Explicitly d=2s gives binom(m−s,s) extreme duals; d=2s+1 gives binom(m−1−s,s). These are literal domino packings of a line, not a generic LP search. At m=6 the catalogue sizes in degrees 1..6 are 1,5,4,6,3,1. Degree0 has one constant.

Degree two has a simpler sharp size-biased formula: let μ=EX>0, r=EX²/μ, a=floor(r), clipping a to m−1 if r=m. The size-biased measure on positive integers has mean r; the convex sequence 1/j is minimized at the adjacent indices a,a+1 under that mean constraint. Thus
```
q0 ≤ 1 − μ(2a+1−r)/(a(a+1)).
```
This equals the adjacent-root dual at {a,a+1}, with sharpness attained by masses on {0,a,a+1}; minimizing over every positive support reduces to that one marked pair. Feasibility guarantees nonnegative remaining mass since the original distribution already has the specified moments. μ=0 gives q0=1.

## Complete seven-sector physical library

For E anchored at zero with k−1 other sites from 1..20, compute X=number of missing sectors among the seven equal cells under t uniform on the circle, so X∈{0..6}. D=1629547920, and the common phase grid has 896 cells. The archived cap thresholds for k=8,9,10,11 are respectively 2243/5880,1979/4004,55/91,66/91. Enumerate all 556,206 physical rows at those four sizes. The exact optimal LP degrees needed to prove each cap inequality **through span20** are 4,3,3,2, matching the earlier random-sample ladder but now exhaustively.

Here are the maximum optimal LP bounds by degree:
```
 k    degree2        degree3       degree4       actual max q0
 8    2189/4410      2729/6615     2633/7350     481/1470
 9    1333/2352      26083/52920   3259/7350     2447/5880
10    66757/105840   45253/79380   37/70         8899/17640
11    508/735        14377/22680   26603/44100   3419/5880
```
The exact cap slacks at first passing degree are 683/29400,10441/7567560,35411/1031940,326/9555. At all four sizes actual q0 is maximized only by the two AP dilates. But the degree-2 maximum at k=11 is **not an AP**: the row E={0,2,3,4,5,6,7,8,10,12,14} has bound 508/735>the AP bound, even though the actual coverage maximum remains AP. This separates extremality of the moment relaxation from actual coverage and corrects any argument assuming they coincide. At k8 degree3 exactly two rows fail (the AP pair), and degree2 fails on 58,51,21,0 rows across the four sizes.

Exact data (mask bit i−1 names positive site i; q_j are integer masses summing to D, each dual maximum numerator divided by 720D):
```json
[{"K":8,"cnt":77520,"qmax":533205816,"qa":[127,10922],"dMax":[861232703760,582380472960,484031159040,420303641472,390133725696,383908187520],"maskMax":[2794,127,127,127,127,127],"qAt":[[416809536,496624128,337549212,182631306,118336218,58198140,19399380],[533205816,397964424,277134000,172931616,131915784,83140200,33256080],[533205816,397964424,277134000,172931616,131915784,83140200,33256080],[533205816,397964424,277134000,172931616,131915784,83140200,33256080],[533205816,397964424,277134000,172931616,131915784,83140200,33256080],[533205816,397964424,277134000,172931616,131915784,83140200,33256080]],"viol":[77520,58,2,0,0,0],"threshold":447560324640},{"K":9,"cnt":125970,"qmax":678146898,"qa":[255,43690],"dMax":[920162477520,664955319600,578278889760,520231510656,493772973408,488265766560],"maskMax":[10986,255,255,255,255,255],"qAt":[[658470384,391313208,267434310,149375226,96442632,49884120,16628040],[678146898,361937004,224478540,152977968,108082260,74826180,29099070],[678146898,361937004,224478540,152977968,108082260,74826180,29099070],[678146898,361937004,224478540,152977968,108082260,74826180,29099070],[678146898,361937004,224478540,152977968,108082260,74826180,29099070],[678146898,361937004,224478540,152977968,108082260,74826180,29099070]],"viol":[125970,51,0,0,0,0],"threshold":579897662400},{"K":10,"cnt":167960,"qmax":822071822,"qa":[511,174762],"dMax":[962198162640,740025377520,668861061440,620159379840,596713843440,591891711840],"maskMax":[535274,511,511,511,511,511],"qAt":[[764889840,388541868,237503838,117227682,74826180,34918884,11639628],[822071822,305401668,175980090,133948100,101615800,64664600,25865840],[822071822,305401668,175980090,133948100,101615800,64664600,25865840],[822071822,305401668,175980090,133948100,101615800,64664600,25865840],[822071822,305401668,175980090,133948100,101615800,64664600,25865840],[822071822,305401668,175980090,133948100,101615800,64664600,25865840]],"viol":[167960,21,0,0,0,0],"threshold":709121952000},{"K":11,"cnt":184756,"qmax":947521146,"qa":[1023,699050],"dMax":[998347521600,810916254720,743746363360,707769196992,686611678896,682215225120],"maskMax":[535290,11006,1023,1023,1023,1023],"qAt":[[877683378,393530280,167111802,93117024,51546924,34918884,11639628],[922856220,323969646,148820958,104202384,63186552,49884120,16628040],[947521146,237041948,152793212,122123716,87297210,59491432,23279256],[947521146,237041948,152793212,122123716,87297210,59491432,23279256],[947521146,237041948,152793212,122123716,87297210,59491432,23279256],[947521146,237041948,152793212,122123716,87297210,59491432,23279256]],"viol":[184756,0,0,0,0,0],"threshold":850946342400}]
```
Dual bank:
```json
[[{"S":[6],"v":[720,600,480,360,240,120,0]}],[{"S":[1,2],"v":[720,0,0,720,2160,4320,7200]},{"S":[2,3],"v":[720,240,0,0,240,720,1440]},{"S":[3,4],"v":[720,360,120,0,0,120,360]},{"S":[4,5],"v":[720,432,216,72,0,0,72]},{"S":[5,6],"v":[720,480,288,144,48,0,0]}],[{"S":[1,2,6],"v":[720,0,0,360,720,720,0]},{"S":[2,3,6],"v":[720,200,0,0,80,120,0]},{"S":[3,4,6],"v":[720,300,80,0,0,20,0]},{"S":[4,5,6],"v":[720,360,144,36,0,0,0]}],[{"S":[1,2,3,4],"v":[720,0,0,0,0,720,3600]},{"S":[1,2,4,5],"v":[720,0,0,72,0,0,720]},{"S":[2,3,4,5],"v":[720,144,0,0,0,0,144]},{"S":[1,2,5,6],"v":[720,0,0,144,144,0,0]},{"S":[2,3,5,6],"v":[720,160,0,0,16,0,0]},{"S":[3,4,5,6],"v":[720,240,48,0,0,0,0]}],[{"S":[1,2,3,4,6],"v":[720,0,0,0,0,120,0]},{"S":[1,2,4,5,6],"v":[720,0,0,36,0,0,0]},{"S":[2,3,4,5,6],"v":[720,120,0,0,0,0,0]}],[{"S":[1,2,3,4,5,6],"v":[720,0,0,0,0,0,0]}]]
```
Replay: endpoints jD/(7e) for 1≤e≤20. For consecutive endpoints a,b, sector at midpoint is floor(7((e(a+b)) mod2D)/(2D)); OR the selected sites' seven-bit occupancy masks. Increment q_(7-popcount(mask)) by b−a. For each degree evaluate every admissible dual p_S and take the minimum; since each root product divides 720, integer multiply p_S by 720 and compare to floor(720D·cap). All comparisons are integer, no rational LP numerical tolerance. 
The dual catalogue is all-order in m and d; the physical coverage certificate is bounded in span and size. It does not assert the composite-denominator induction or unrestricted LRC. 
