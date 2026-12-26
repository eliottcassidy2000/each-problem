# Three-path betweenness: the complete named pair law does not determine the third moment

This answers the question following the [two-path named overlap chart](https://github.com/eliottcassidy2000/each-problem/commit/5a85adb4dfdec677afbb0273b1f73c9c87ef661c). Give all sites a common uniform random rank order. For each two-edge path write \(Y=X^2\), the indicator that its middle site lies between its two endpoints. Use three private middle sites \(m_1,m_2,m_3\) in both banks. Compare:

- **Sunflower:** \((a,m_1,b),(a,m_2,c),(a,m_3,d)\).
- **Triangle:** \((a,m_1,b),(b,m_2,c),(c,m_3,a)\), with \(d\) an unused site if equal total ground-set size is desired.

Every individual \(Y_i\) has probability \(1/3\). Every named pair of paths shares exactly one endpoint and no other sites. Thus every pair has the same full Bernoulli law, with joint success \(7/60\). Nevertheless their triple success probabilities are **\(3/70\)** and **\(1/30\)**, respectively.

Proof: take independent uniform real labels on \([0,1]\), inducing the same random rank order. Given both endpoint labels \(x,y\), the private middle succeeds with probability \(|x-y|\), independently of the other middles. For a shared endpoint \(x\), averaging its other endpoint gives \(g(x)=x^2-x+1/2\). The pair probability is \(\int_0^1g^2=7/60\); the sunflower's triple probability is \(\int_0^1g^3=3/70\). For the triangle, sort the three endpoint labels and write consecutive gaps \(u,v\). The probability is
\[
6\int_{u,v\ge0,\ u+v\le1}(1-u-v)uv(u+v)\,du\,dv
=6\int_0^1(1-s)s^4\,ds\int_0^1t(1-t)\,dt
=1/30,
\]
where \(s=u+v,t=u/s\). The third cumulants also differ by exactly \(1/105\), since lower marginal moments agree.

More generally, with private middles the joint success law is the integral of \(\prod_{ab\in E}|x_a-x_b|\) on the actual endpoint graph; the pair law sees only edge adjacency. The example distinguishes a common physical junction from three separate pairwise junctions even when the edge-intersection graph is a triangle in both cases. It need not preserve signed covariances of the unsquared ascent counts, which read endpoint orientations as well. This is a finite named-observer separation, not Collatz convergence.
