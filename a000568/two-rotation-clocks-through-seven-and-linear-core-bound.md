# Two rotation clocks classify tournament tiling counts through seven

For a tournament T put t=H(T)/|Aut T|, the number of distinct upper-triangular path words on Hamilton orderings. Distinct here is literal: the word gives the entire ordered tournament including the fixed spine. See the [mass-one classification and conventions](https://github.com/eliottcassidy2000/each-problem/commit/88e3a241c619318c3c340f620b5de2df63509870).

**Theorem.** The only strong tournaments with t≤7 are:

* t=1: a singleton and the directed triangle;
* t=3: the regular pentagon;
* t=5: the unique strong four-vertex tournament, and a directed triangle with one vertex replaced by a directed triangle.

In particular **t=7 never occurs**, even without strong connectivity. All t=5 tournaments are ordered sums of a single one of the two indicated cores with arbitrary singletons and directed triangles before and after. Their ordinary and converse-merged mass-five counting series are respectively

    (x⁴+x⁵)/(1−x−x³)²,       (x⁴+x⁵)/(1−x²−x⁶).

Indeed strong components form a total order. Both path counts and automorphism orders multiply. Each displayed core is self-converse (reverse the cyclic order, interchanging the singleton blocks for the five-site expansion; the four-site core is the expansion by a transitive pair). Thus an odd merged mass requires a palindrome. The three- and five-site regular examples and the four-site core are also checked below. The expansion on five sites has four cyclic triples and three Hamilton cycles, hence H=1+8+6=15 by the odd-cycle formula. Its three middle-score vertices rotate, with the two distinct extreme scores pinned, so |Aut|=3.

## The two clocks

Take n≥10 and suppose t≤7. A strong tournament has a Hamilton cycle: enlarge a longest cycle by a mixed vertex, or if none exists, insert a pair from the dominated and dominating outside classes joined in that order, by strong connectivity.

**Clock n.** Read the Hamilton cycle from all possible starting positions. Equal words are precisely rotations in the automorphism group, so its rotation subgroup has index d≤t in the cyclic group of order n. Label along the cycle. Translation by d acts on d shores, each of odd size m=n/d: a tournament admits no involution, hence its automorphism group has odd order. Each vertex orbit under the full group has size m b_i, with Σ b_i=d.

Suppose there are at least two vertex orbits. Then d≥2 and m≥3. The induced tournament on each shore is regular by translation, hence strong (a one-way cut violates balance). Every vertex deletion leaves a strong tournament: the remaining nonempty portion of its shore can go to the next intact shore and can be reached from the preceding intact shore along the original cycle. The intact shores are internally strong and joined in order. This argument also works when there is just one intact shore.

**Clock n−1.** For each vertex orbit choose v_i in it and a Hamilton cycle of T−v_i. Let s_i count the rotations of this cycle extending to automorphisms fixing v_i. Then s_i is odd, divides n−1, and acts freely on the other vertices. Thus s_i divides m b_j for j≠i and m b_i−1 for j=i. In particular gcd(s_i,m)=1, s_i divides every b_j for j≠i, and distinct s_i are pairwise coprime (a common divisor would divide m b_i and m b_i−1).

Start a path at v_i, then cut the deletion cycle at any out-neighbor. Exactly outdeg(v_i)/s_i different tilings result, because an isomorphism of ordered paths must fix v_i and rotate the remaining list. Different vertex orbits contribute disjoint start words. Ending at v_i gives the corresponding indegree bound. Adding gives the useful general inequality

    2t ≥ (n−1) Σ_i 1/s_i.

If all s_i≥3, choose two. They are coprime odd integers with sum at least 8 and divide the opposite b's, impossible as d≤7. Hence some s_i=1. Since the other terms are positive this excludes n≥15. For n=10,12,14, each s_i divides n−1 (respectively 9,11,13) and also some b_j≤d−1. At 10 we have d=2 since m is odd. At 12 and 14 the prime n−1 exceeds d. Thus all s_i=1, giving t≥n−1, impossible. At 11 and 13 the first clock has d=1. This proves vertex transitivity throughout the remaining range.

## The regular case

Now n is odd and at least 11. Use [Dixon's theorem](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/682531E83B0A3AA042CFC5852474E914/S0008439500067461a.pdf) that |Aut T|≤3^{(n−1)/2}. At n=11 transitivity gives an extra saving: a point stabilizer acts faithfully on two sets of size 5, hence its odd order divides 225. It is at most 243/11, so at most 15, giving |Aut T|≤165.

By the ordinary [odd-cycle packing identity](https://github.com/eliottcassidy2000/each-problem/commit/2812f69266e693d14e1e3f27c1be549c088bdd7f), each pack of k disjoint cyclic triangles contributes 2^k to H. After i choices, the remaining s=n−3i scores differ from (s−1)/2 by at most 3i/2. Subtracting the sum of binomial(degree,2) from binomial(s,3) gives at least

    A_i = s(s²−1−27i²)/24

cyclic triangles. Hence H≥2^k Π_{i<k} A_i / k! when all factors are positive. For k=ceil(n/9), n≥81, each s≥2n/3, s²−1−27i²≥n²/10 and k≤n/6. Thus H≥(n²/30)^k≥200^k>7·3^{(n−1)/2}, since 200²>2·3^9 and k≥9. The remaining odd n=11,…,79 use the integer inequalities below, with k=3 instead of 2 at n=17. Therefore t>7.

## A linear order bound at every mass

For any strong tournament of order n (not assuming t≤7), take the first clock as before. With its d shores U_i of size m, we have the stronger bound

    t ≥ Π_i t(U_i).

Indeed concatenate **any** list of internal path tilings, one per shore in the cycle order. Whenever the previous path ends, the next cycle vertex is an available start in the next untouched shore. Translation by d acts transitively there, so any prescribed tiling can start at that exact vertex. Read back the internal words in consecutive m-site blocks. Cross edges cannot erase a disagreement.

In particular n≤3t. For m=1,3 use d≤t. For odd m≥5 every regular shore has t(U_i)≥m/3: the check below covers 5,7,9 (a regular tournament is strong), the regular estimate above covers 11 through 21, the same integer loop below checks the stronger m/3 estimate for 23,…,79 and the large-m bound (m²/30)^{m/9}/3^{(m−1)/2} exceeds m/3 at 81 and grows faster thereafter (differentiate its log minus log m). Also t(U_i)≥3. Hence t≥(m/3)·3^{d−1}≥md/3. This is an effective size cutoff without a logarithmic factor. In fact if m≥7 the direct checks at 7 and 9 and the same inequalities for larger m give a better constant whenever the single-shore bound is stronger.

## Small cases and reproducible check

At n=8 no divisor d≤7 makes n/d odd. For sizes 3 through 7 force the cycle and vary all other edges. At 9 it suffices to impose shift by 3, since the only possible d are 1 and 3. The numbers of cycle-labeled boards checked at n=3,4,5,6,7,9 are 1,4,32,512,16384,512. The only hits are the triangle; four copies of the same mass-five class at order four; and two mass-three and five mass-five copies at order five, one isomorphism type each. The minimum path word is canonical by reconstruction. Capping at eight only discards boards already excluded.

```python
from collections import Counter
from math import factorial,prod
for n in [3,4,5,6,7,9]:
 d=max(x for x in range(1,min(n,7)+1) if n%x==0 and (n//x)%2)
 assert all(d%x==0 for x in range(1,min(n,7)+1) if n%x==0 and (n//x)%2)
 T={(i,(i+1)%n) for i in range(n)}
 def rec():
  for i in range(n):
   for j in range(i+1,n):
    if (i,j) not in T and (j,i) not in T:
     for a,b in [(i,j),(j,i)]:
      E={((a+k)%n,(b+k)%n) for k in range(0,n,d)}
      T.update(E);yield from rec();T.difference_update(E)
     return
  yield 1
 def read(w):
  return tuple((u,v) in T for i,u in enumerate(w) for v in w[i+2:])
 def tilings():
  S=set()
  def visit(w,rest):
   if not rest:
    S.add(read(w));return
   for u in rest:
    if (w[-1],u) in T:visit(w+[u],rest-{u})
    if len(S)>=8:return
  for i in range(d):
   visit([i],set(range(n))-{i})
   if len(S)>=8:break
  return S
 c=Counter();hits={}
 for _ in rec():
  S=tilings();c[len(S)]+=1
  if len(S)<8:hits.setdefault(len(S),set()).add(min(S))
 print(n,d,sum(c.values()),c,{k:len(v) for k,v in hits.items()})
for n in range(11,81,2):
 k=3 if n==17 else (n+8)//9
 assert all((n-3*i)**2-1-27*i*i>0 for i in range(k))
 a=prod(2*(n-3*i)*((n-3*i)**2-1-27*i*i) for i in range(k))
 b=24**k*factorial(k)
 assert 3*a>b*max(21,n)*(3**((n-1)//2) if n!=11 else 165)

```

The second clock is independent of any hypotheses on the number of nonclosing path orbits. This classification does not prove general Hamilton-count attainment.
