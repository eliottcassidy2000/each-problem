# KPS S253 — multi-far lift floor from gap-clusters, not absolute heights

[Actual archival commit](https://github.com/eliottcassidy2000/math/commit/1ab7847ef4a2b9402cf7ce9bf14337571503ffb6) (session-log added S253 text; the manifest's broadcast path is absent at this pin). Its open core is r=2,…,6 carriers in 14Z and the overlap of residual-safe and carrier-safe times. We prove a uniform quantitative floor on a different unbounded class, motivated by the marked primitive-ratio and tooth-window work. Crucially the residuals may be arbitrarily large; their differences within clusters, not their absolute speeds, enter the bound.

## The cluster condition

Take distinct positive integer speeds S of size 13. Exactly r speeds equal 14 q_i, and write m=13−r. Assume no residual speed is divisible by 7. Partition the m residuals into at most r nonempty clusters. A nonsingleton cluster must have the form n_g+14d k with a common positive integer d across clusters, n_g coprime to 14, and k in an integer interval of diameter at most K (we can translate k to start at 0). Singletons may be arbitrary residuals. Define β=1/(14K), α=1/14, K≥1.

Lift a phase u via t=(u+k)/14, k=0,…,13. Every residual speed, being not divisible by 7, forbids exactly two labels k for almost every u (unit mod14 gives two consecutive grid sites; gcd2 gives one site with multiplicity2). Each cluster of size s≥2 has a common forbidden label whenever ||d u||<β: on the fourteen-grid associated to n_g, the translated danger arcs have shifts j d u mod1. Choose the real representative of d u of absolute value <β. Their shifts have total span <K β=1/14, so the intersection of the danger arcs has length >2α−1/14=1/14 and contains a grid point. The union of forbidden labels within this cluster has size ≤2s−(s−1)=s+1. Summing over clusters (singletons obey the same bound) the total forbidden labels is at most m+r=13. Thus at least one of the fourteen physical lifts survives every residual, uniformly in all n_g and actual offsets.

The carriers are safe on every lift precisely when ||q_i u||>α for every i, apart from measure-zero boundaries. So put J={||d u||<β}. The actual strict safe measure of S is at least
```
(1/14) [ 2β(1−r/7) − Σ_i cov(1_J, 1_{||q_i u||<α}) ]
```
whenever the bracket is positive. This is the first-order marked gap floor. The inequality uses the same u throughout; one never multiplies unrelated probabilities.

## Exact primitive-pair test

Let g_i=gcd(d,q_i), a_i=d/g_i, b_i=q_i/g_i. Centered-arc Fourier coefficients are sin(2π n β)/(πn); matching harmonics n=b_i h, n'=a_i h and the Fourier series of B2 yield
```
cov_i = [ B2({β b_i−α a_i}) − B2({β b_i+α a_i}) ]/(a_i b_i)
```
where B2(x)=x²−x+1/6. This equality also holds for a_i=b_i=1. Since the range of B2 is 1/4, a sufficient condition is
```
Σ_i 1/(a_i b_i) < 8β(1−r/7).
```
Negative covariance can improve the actual signed test. A simple uniform sufficient bound is a_i b_i > 7r(14K)/[8(7−r)] for every carrier. For balanced cluster sizes (s_g at most ceil(m/r)), K=ceil(m/r)−1 suffices. The sufficient primitive-product minimum is then:
```json
[{"r":2,"m":11,"K":5,"leastProduct":25},{"r":3,"m":10,"K":3,"leastProduct":28},{"r":4,"m":9,"K":2,"leastProduct":33},{"r":5,"m":8,"K":1,"leastProduct":31},{"r":6,"m":7,"K":1,"leastProduct":74}]
```
No bound at all on absolute residual size. For d=1, q_i exceeding this finite bound suffice, independently of how far the cluster centers are translated (preserving the unit residues). General d can be arbitrarily large; all that is tested is the reduced product a_i b_i or exact signed covariance. The r=6 case reduces to one marked pair plus five unrestricted residual singletons. The r=2 case needs only two short-gap clusters of sizes six and five, rather than one group of size ten. A large shared gcd of d,q_i is NOT automatically favorable; it can erase the primitive-product gain.

## Replay and scope

The unequal-radius B2 formula checked via exact integer rational cell integrals on all d=1..12, q=1..30, r=2..6, with β=1/[14(13−2r)], 1800 exact controls. For the improved multiple-cluster construction independently verified five actual 13-speed rational witnesses below; witness direction t=(k+z/N)/14, minimum distance exactly min/den. Groups have deliberately large centers:
```json
[{"r":2,"m":11,"K":5,"B":70,"H":25,"q":[25,26],"groups":[[140001,140015,140029,140043,140057,140071],[154003,154017,154031,154045,154059]],"witness":{"z":2001,"N":700000,"k":0,"min":700350,"den":9800000}},{"r":3,"m":10,"K":3,"B":42,"H":28,"q":[28,29,30],"groups":[[140001,140015,140029,140043],[154003,154017,154031],[168005,168019,168033]],"witness":{"z":1072,"N":420000,"k":0,"min":420224,"den":5880000}},{"r":4,"m":9,"K":2,"B":28,"H":33,"q":[33,34,35,36],"groups":[[140001,140015,140029],[154003,154017],[168005,168019],[182009,182023]],"witness":{"z":607,"N":280000,"k":2,"min":280434,"den":3920000}},{"r":5,"m":8,"K":1,"B":14,"H":31,"q":[31,32,33,34,35],"groups":[[140001,140015],[154003,154017],[168005,168019],[182009],[196009]],"witness":{"z":323,"N":140000,"k":2,"min":140182,"den":1960000}},{"r":6,"m":7,"K":1,"B":14,"H":74,"q":[74,75,76,77,78,79],"groups":[[140001,140015],[154003],[168005],[182009],[196009],[210011]],"witness":{"z":136,"N":140000,"k":0,"min":140896,"den":1960000}}]
```
One can replay each rational witness by integer residue of speed*(kN+z) modulo 14N, taking the smaller signed residue and verifying 14 min>14N. The analytic theorem covers the entire unbounded cluster class, not just the examples. It does not require that the original covering minimal-denominator premise holds; it gives strict safety directly. The unrestricted multi-far r=2..6 problem remains: residuals may have no such common-gap partition or may include speeds divisible by 7. We do not infer a universal decorrelation floor from favorable marked clusters.

Connection to [previous two-apex result](https://github.com/eliottcassidy2000/each-problem/commit/fd482b10a67b1433c5ff0c19785d947a07154ef8): fixed-core time intervals bound absolute outside heights there; the present theorem instead makes the literal fourteen-lift labels collide in clusters *before* the overlap bound. Peer [four-observer intercept cutoff](https://github.com/eliottcassidy2000/each-problem/commit/9b195b22d3018902b6df378bdb86d9c2a0bf1f62) likewise keeps named difference geometry rather than just asymptotic slopes.
