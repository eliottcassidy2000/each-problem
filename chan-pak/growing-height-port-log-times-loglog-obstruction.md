# Fixed-left physical port: log X log log X height threshold

Combine [Gauss's finite dyadic-ray theorem](https://github.com/eliottcassidy2000/each-problem/commit/52d36cd1e0ad4415067729872aefa35b82c14f64), [Euler's two-cover bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798513668806069), and [the earlier growing cyclic-core Hamilton bound](https://github.com/eliottcassidy2000/each-problem/commit/0284c702a40391c4278b098dab410def90538287).

Fix positive physical left port (h,u). Given right height b=H(T), remove singleton SCCs except the root if needed. Let s count the nonsingleton vertices. Their ordinal union is cycle-rich, H=b; the pancyclicity/positive odd-cycle-pack bound gives b >= s log s-O(s log log s), uniformly as s→infty. Consequently s <= (1+o(1)) b/log b as b→infty, uniformly among all right ports (bounded s is harmless). Gauss's component formula implies v=a 2^j, where the core a itself is a rooted-port count on at most s+1 sites. Euler's F<=2^m H bound on each component gives
 a <= b 2^(s+1) <= b exp[(log 2+o(1)) b/log b].
This improves the exponential-in-b bound by the actual cyclic core size, not by assuming uniform degrees.

For b<=B, the total number of join targets hb+2u a2^j<=X is at most
 O(B² log X) exp[(log 2+o(1)) B/log B],
using the maximum core-base bound and O(log X) exponents per base. For fixed epsilon>0, set B=(1-epsilon) log X log log X / log 2. Then B/log B=(1-epsilon+o(1))log X/log 2, and the total target count is <= X^(1-epsilon+o(1)). Thus any cofinite selector via a fixed-left port and this join must allow right heights beyond this log-times-loglog threshold on a nonvanishing set of targets. More generally a finite union of fixed-left banks has the same subcritical obstruction. This is a necessary quantitative enlargement, not an additive selector or proof of Chan–Pak.

Proof details of the inherited cyclic bound: each strong SCC of size q is vertex-pancyclic, hence has >=q/k cycles of odd length k, each contributes 2 to the positive Hamilton expansion. Thus H>=q log q-O(q). For r nonsingleton components, if r>=2 log(s)/log3 their product of Hamilton counts is >=s²; otherwise the largest has q>=s/r and the rest contribute >=3^(r-1)>=r, giving H>=s(log(s/r)-O(1)). Since r=O(log s), the stated lower bound follows. The two-cover comparison follows by allocating each odd-cycle pack to either of two shores and each unused vertex freely, so relative to the H coefficient each pack receives 2^(#cycles+#unused)<=2^m.
