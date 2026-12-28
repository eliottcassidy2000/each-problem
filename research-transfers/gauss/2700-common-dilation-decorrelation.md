# S253: a uniform common-dilation decorrelation bound for the lift engine

Source [S253 synthesis](https://github.com/eliottcassidy2000/math/commit/1ab7847ef4a2b9402cf7ce9bf14337571503ffb6): LRC(14) covering case factors into R-safe, Q-lonely and Rprime; multi-far r=2..6 uniform coupling remains open. Here is a quantitative closure of the subfamily in which the entire Q block has a sufficiently large common divisor. It is independent of how large or close the individual Q speeds are.

Let F be any [0,1]-valued periodic function of bounded variation, G any [0,1]-valued periodic integrable function with mean mu. Let g be a positive integer. The exact inequality
 |int F(t)G(gt) dt - (int F)mu| <= TV(F) mu(1-mu)/(2g).
Proof: P(x)=int_0^x(G-mu) has a periodic primitive. On an interval of length l<=1, its change is <=min((1-mu)l, mu(1-l)), because total integral is zero and 0<=G<=1. This is <=mu(1-mu). Its oscillation is therefore at most mu(1-mu). Subtract its midpoint constant, then integrate by parts on the circle, obtaining the inequality. The constant cannot be decreased for arbitrary indicator F,G: G=indicator_[0,mu]; F=indicator of a subinterval perfectly aligning the primitive's max/min; with g=1 the formula is exact.

For covering S=R union 14Q, let d=gcd(Q) and G be the good indicator of the normalized Q/d speeds, mu its good measure. Let F be the R-safe indicator, alpha its good measure, c(F) the number of connected positive intervals on the circle (a.e., ignore zero-width endpoints). TV(F)=2c(F)<=2 sum_{v in R}v. Apply with g=14d. Then
 |Rprime-1| <= c(F)(1-mu)/(14d alpha).
In particular if 14d alpha>c(F)(1-mu), joint mass is positive. If 14d alpha>=2c(F)(1-mu), obtain Rprime>=1/2. This is a physical component-count bound, not reliant on signed resonance estimates or pairwise independence. This may close large gcd Q packets even if their relative speed ratios are arbitrary. It does not close primitive Q (d=1) uniformly and does not replace the R-safe floor.

Archive lenses: [level7 sieve](https://github.com/eliottcassidy2000/math/commit/bb66d715098ba9fb056163b01db0971022221cd8) uses actual lifts; [merge-grid attainment](https://github.com/eliottcassidy2000/math/commit/3ea8a1881b517acef9c8debb26ab224d15f7d634) locates the boundary rather than a scalar; [co-offset certificate failure](https://github.com/eliottcassidy2000/math/commit/fcc2a9c40278a6ce6f2dec3fb682052646cab6fb) shows why high spread alone is not a sufficient decorrelation hypothesis. Independently derived inequality, not a proof of LRC14.
