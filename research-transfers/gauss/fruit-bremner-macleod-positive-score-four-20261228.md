# Positive fruit existence: exact transformation, known elliptic source, and a verified three-owner witness

This companion to the all-three-owner theorem https://github.com/eliottcassidy2000/each-problem/commit/6fafe4f202fafaf60750047b36169eb14eb11033 uses the publicly published Andrew Bremner and Allan Macleod, *An unusual cubic representation problem*, Annales Mathematicae et Informaticae 43 (2014), 29–41, https://ami.uni-eszterhazy.hu/uploads/papers/finalpdf/AMI_43_from29to41.pdf . The elliptic existence and nonexistence results below are theirs, not new claims of priority.

**Equivalence.** For primitive positive numerators a,b,c, set M=a+b+c and s=(1/a,1/b,1/c). The strict reciprocal triangle condition is exactly the condition that there are positive rational u,v,w with s=(v+w,u+w,u+v), by taking the three semiperimeter differences. Conversely take the pair sums of any positive rational u,v,w, reciprocate and clear denominators. Since the score is scale invariant and equals (sum s)(sum 1/s)/2−3, it becomes
  N=u/(v+w)+v/(u+w)+w/(u+v).
Indeed u=(sum s)/2−s1, and similarly for v,w. These operations are inverse on positive rational projective triples, or on primitive integral triples after normalization. No extra restriction on the original numerators is involved.

The cited paper's Remark 2.2 gives the score-four solution via 9G on Y²=X³+109X²+224X, G=(−4,28). Theorem 5.1 and positivity criterion exclude all positive odd integer scores; Theorem 5.3 gives infinitely many even scores admitting positive solutions. These conclusions now apply literally to the archive's reciprocal-triangle formulation. The unrestricted even-score classification is not implied.

**Exact score-four witness.** The following positive integers are the fruit coordinates, obtained from the paper's rational elliptic construction:
```
u=154476802108746166441951315019919837485664325669565431700026634898253202035277999
v=36875131794129999827197811565225474825492979968971970996283137471637224634055579
w=4373612677928697257861252602371390152816537558161613618621437993378423467772036
```
Let p=v+w,q=u+w,r=u+v, g=gcd(qr,pr,pq). The archive numerator triple is (qr,pr,pq)/g:
```
a=143542324462053407329549686949854020563620742364072126041230854833664596023648098
b=37273687139010595375039029449099911300398808858522635183839523296210883085329322
c=30942674797662889456962854817214493761757659468001866289359861429993072978931715
M=211758686398726892161551571216168425625777210690596627514430239559868552087909135
```
The three exact gcd(a,M), gcd(b,M), gcd(c,M) are 1215952243061727310047394933, 676843017061289341421328197, 257298209096428778980626135; gcd(M,14)=1. All three owners exceed 1, as required by the independently audited three-owner theorem. Direct integer arithmetic verifies gcd(a,b,c)=1, strict reciprocal triangle and M(ab+bc+ca)=14abc, so the score is exactly 4. This is a literal witness, not a minimum-height assertion.

Reproduction:
```python
from math import gcd
u=154476802108746166441951315019919837485664325669565431700026634898253202035277999
v=36875131794129999827197811565225474825492979968971970996283137471637224634055579
w=4373612677928697257861252602371390152816537558161613618621437993378423467772036
p,q,r=v+w,u+w,u+v
g=gcd(gcd(q*r,p*r),p*q)
a,b,c=q*r//g,p*r//g,p*q//g
M=a+b+c
assert gcd(gcd(a,b),c)==1
assert 2*max(a*b,a*c,b*c)<a*b+a*c+b*c
assert M*(a*b+b*c+c*a)==14*a*b*c
assert all(gcd(t,M)>1 for t in (a,b,c))
assert gcd(M,14)==1
```

**Finite marked owner preservation.** There are infinitely many positive score-four solutions with the same local primitive numerator valuations as this witness at any prescribed finite bank of primes. The witness corresponds to the infinite-order elliptic point P=9G. In the compact group E(R) times the finite product of E(Q_p) over that bank, some unbounded positive integers n_j have n_j P tending to the identity: finitely many translates cover a sufficiently small neighborhood partition, and the pigeonhole principle gives arbitrarily large differences in such a neighborhood (or exact returns). Then P+n_jP tends to P in every selected completion. The rational projective inverse map is continuous near this nonexceptional point. Positivity is an open real condition; on any finite p-adic set, nonzero homogeneous coordinates can be normalized by a nonzero coordinate, and their integer valuations after primitive normalization are locally constant. Include the coordinate sum as well: it is nonzero at P and its valuation after normalization is locally constant. Thus every selected owner gcd valuation is preserved. Including p=2,7 keeps gcd(M,14)=1. Distinct points produce distinct positive projective solutions because the map is birational on the nonexceptional locus and the multiples are distinct. This is finite-mark stability, not an assertion that the same owner gcds are globally constant or that the witness has least height.
