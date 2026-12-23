# S184 — the triangular distinct-slot tariff and exact ternary prime-hole mass

2026-12-23 | Littlewood chronology pass 49 | elementary all-order proofs + exact finite controls

Source: [S184 infinite bounded-degree holes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session184_proof_frontiers_20261104/nearby/NOTE.md), [THM-2500 finite cages](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2500-finite-hole-relative-atoms-prime-rays-and-cover-bounds.md). S184 proves binary weak/strict maxima 2K+1 and 2K+2, classifies binary prime holes and finds the conditional square-root prime-density crossover. Extend these to arbitrary factor arity and to the **signed strict-versus-weak mass at ternary arity**, not just both leading orders.

## 1. Sharp triangular distinct-slot degree price, every arity

Fix integer r≥2. A hole set H⊂{2,3,…} has Ω(h)≤K for each hole, K≥1; Ω counts prime factors with multiplicity. Retained integers are outside H. Define W_r as retained n with an ambient factorization into r integers ≥2 but no such factorization using only retained factors, repeats allowed. Define T_r analogously with all r factors pairwise distinct; exclude n lacking any ambient distinct factorization.

Then

    max Ω(W_r) ≤ r(K+1)−1,
    max Ω(T_r) ≤ r(K+1)+binom(r,2)−1.

Both bounds are sharp, and their difference is exactly the triangular number binom(r,2). In particular for r=3 the sharp bounds are 3K+2 and 3K+5.

Proof: at Ω≥r(K+1), partition prime occurrences into r blocks each of size ≥K+1, giving retained factors. At Ω≥r(K+1)+binom(r,2), partition into blocks of ranks K+1,K+2,…,K+r (put excess in the last block). Distinct ranks force distinct integers, all retained. This proves both upper bounds.

**Weak top equality:** a target of rank r(K+1)−1 is an atom iff **all** its divisors with rank 1…K are holes. Every r-factorization must have a rank≤K factor. Conversely any retained divisor of rank a≤K leaves at least (r−1)(K+1) prime occurrences, yielding the other r−1 retained factors. The high-rank target itself is retained.

**Strict top equality:** at rank N=r(K+1)+binom(r,2)−1, a target is a strict atom iff it is p^N for some prime p and p,p²,…,p^K are all holes. For a non-prime-power use r−2 blocks of ranks K+1,…,K+r−2 and two blocks of equal rank K+r−1. Put two different prime occurrences in those final blocks. If their products agree, exchange these two occurrences; the products become unequal. All other ranks are different, so the resulting factors are retained and distinct. For a prime power, r distinct retained exponents, all ≥K+1, require total ≥N+1. If any p^a with 1≤a≤K is retained, combine it with r−1 distinct ranks ≥K+1 summing to N−a (take consecutive ranks and add all excess at the maximum); this gives a retained strict factorization. Ambient distinct factorizations exist because N≥1+…+r. Choose H={p,…,p^K} to attain both upper bounds. This gives an exact distinct-slot cost, not an estimate from density.

## 2. Prime holes, arbitrary arity: full weak classification

Now H is any set of primes (K=1), R denotes its prime complement. Let a(n) count prime occurrences from R. At rank m∈[r,2r−1], an r-way retained factorization exists iff a(n)≥2r−m. Necessity: at least 2r−m factors must be rank-one (all other factors use at least two occurrences). Sufficiency: choose exactly 2r−m allowed singletons and pair the remaining occurrences into m−r retained semiprimes. Thus W_r is exactly m=r+j, 0≤j≤r−1, with at least 2j+1 hole prime occurrences.

For real s>1, let Q=∑_{p∈H}p^(−s), R=∑_{p∉H}p^(−s), P=Q+R; write Q_l=Q(ls), R_l=R(ls), P_l=P(ls), with Q_1=Q etc. For a prime set X let h_l(X) be its complete homogeneous symmetric series of degree l (unordered products with repeats), e_l(X) the elementary series (distinct primes), h_0=e_0=1. The exact weak Dirichlet series is

    W_r(s)=∑_{j=0}^{r−1} ∑_{l=2j+1}^{r+j} h_l(Q) h_(r+j−l)(R).

Disjoint ranks and prime membership eliminate all collision overcounting. This is a finite positive coefficient formula even for arbitrary infinite H.

Let L=log(1/(s−1)), Q∼c L^α, c>0, 0≤α≤1. As in S184, P=L+O(1); the complete homogeneous generating function exp(∑_{l≥1} X_l t^l/l) gives h_k(X)∼X^k/k! as X→∞. For α<1, R∼L. The largest exponent within rank r+j is at l=2j+1, giving r−1+α+j(2α−1). If α=0 only the j=0,l=1 term is needed, so no large-Q approximation is required. If α=1, the highest rank 2r−1 term all holes dominates all smaller ranks independently of R. Consequently

    α<1/2: W_r ∼ c L^(r−1+α)/(r−1)!;
    α=1/2: W_r ∼ L^(r−1/2) ∑_{j=0}^{r−1} c^(2j+1)/((2j+1)!(r−j−1)!);
    α>1/2: W_r ∼ c^(2r−1)L^((2r−1)α)/(2r−1)!.

The middle regime has exactly r competing degrees, rather than just the binary two. This is a conditional profile statement, not a prime-set existence result.

## 3. Exact strict ternary classification: every rank and every prime-hole set

For r=3 write p,q for distinct primes. The following list is exhaustive; a row is interpreted as products of the indicated rank.

| Ω | strict atom condition |
|---:|---|
|3| three distinct primes, at least one hole |
|4| at least two distinct primes in n, but at most one distinct retained prime |
|5| all prime factors holes and at least two distinct; OR p^4q with p hole, q retained |
|6| all prime factors holes, and n=p^6, p^5q, or p^4q² |
|7| p^7 with p a hole |
|8| p^8 with p a hole |

Proof by available ranks:

* Rank3: three singleton factors; ambient distinctness requires three distinct primes and any hole kills the only triple.
* Rank4: ranks 1,1,2. Ambient iff there are at least two distinct primes, and retained iff there are two distinct retained primes.
* Rank5: ranks 1,1,3 or 1,2,2. A retained singleton x allows two distinct semiprimes precisely when the remaining four occurrences are not a pure power (split differing prime occurrences into opposite blocks, swap if equal). Two distinct retained singletons also suffice by the first pattern. With at least one retained prime but no retained strict factorization, the remainder after removing each retained occurrence must be a pure fourth power. Apart from ambient-empty prime powers, this is exactly p^4q with sole retained prime q, exponent1. If all factors are holes then there is no retained triple; ambient strict triple exists iff not prime power.
* Rank6: any retained singleton gives ranks 1,2,3. With all hole primes only rank pattern 2,2,2 is available. For one prime type, impossible. For two types, three distinct pairs must be p²,pq,q² with multiplicities (3,3); thus (5,1),(4,2) are atoms. If at least three types, choose three distinct pairs: profiles (4,1,1) use p²,pq,pr; (3,2,1) use p²,pq,qr; (3,1,1,1) use pq,pr,ps; (2,2,2) use pq,pr,qr; (2,2,1,1) use pq,pr,qs; (2,1,1,1,1) use pq,pr,st; all distinct is immediate. Ambient strict always exists by ranks1,2,3.
* Rank7: any retained singleton gives ranks1,2,4. With all holes and ≥2 prime types, ranks2,2,3 with distinct semiprimes are possible by the same exchange argument. Exactly pure powers remain. Rank8 follows the general top theorem. Higher ranks impossible.

The strict ternary Dirichlet series by rank is therefore

    T3 = [e3(P)−e3(R)]
       + [h4(Q)−Q4 + R h3(Q)+R2 h2(Q)+R3 Q]
       + [h5(Q)−Q5 + Q4 R]
       + [Q5 Q+Q4 Q2−Q6]
       + Q7+Q8.

Here h4(Q)−Q4 excludes pure fourth powers with no ambient strict triple; terms R_l isolate exactly one distinct retained prime of exponent l. The fourth bracket counts p^6, p^5q, p^4q² with distinct p,q where applicable, subtracting their diagonal terms exactly. The weak series at r=3 is

    W3 = [h3(P)−h3(R)] + [h4(Q)+R h3(Q)] + h5(Q).

## 4. Signed distinct-slot mass: a second crossover, opposite signs

Subtract all ranks exactly using h3(X)−e3(X)=X X2:

    T3−W3 = R(Q4−Q2) + R2 h2(Q)
           + Q(−P2+R3+Q5)
           −Q4−Q5+Q4 Q2−Q6+Q7+Q8.

This is the sharp signed series, not a comparison of unrelated multiplicities. In binary S184, the strict correction was bounded (just pure powers). At ternary arity it can diverge either positively or negatively while both W3 and T3 have the same leading magnitude.

Assume again nonempty H and Q∼c L^α. Every Q_l,R_l for l≥2 has a finite limit at s=1, by absolute convergence; use e.g. Q2(1) to denote that limit. Then:

* α<1/2: (T3−W3)/L→−[Q2(1)−Q4(1)]<0, since R∼L, Q²=o(L), and Q4<Q2.
* α=1/2: (T3−W3)/L→c² R2(1)/2−[Q2(1)−Q4(1)]. This is an exact coefficient test; when zero it does not determine the next order or sign.
* α>1/2, with at least one retained prime: (T3−W3)/L^(2α)→c²R2(1)/2>0, since all other terms are O(L+Q+1).
* H all primes: R=0, so (T3−W3)/L→P5(1)−P2(1)<0. This exceptional endpoint matters, because α=1 alone does not force a positive distinct-slot excess.

The difference is strictly lower order than W3 in every case, so T3~W3. At α=1/2 both main series have coefficient c/2+c³/6+c⁵/120 at L^(5/2), while the signed correction is exactly the L coefficient above. This sharp sign transition retains repeated factors rather than treating all distinctness defects as a bounded residue. The peer LRC ternary phase-mass question is a different object: the present proof gives a precise multiplicative analogue, not a solution of that geometric defect.

## 5. Reproducible exact controls

The code checks every exponent vector on four named primes of total degree3…9 and every subset of those primes as holes. It enumerates all ordered triple partitions directly, filters all equal-factor collisions physically, and compares the resulting ambient/retained predicates with the table. 11,200 controls, 641 weak atom incidences and 761 strict atom incidences. All operations are finite exact integer arithmetic.

```js
function check(x){if(!x)throw Error("failed")}
function* comp(total,k,p=[]){
 if(k===1){yield p.concat(total);return}
 for(let j=0;j<=total;j++)yield*comp(total-j,k-1,p.concat(j))
}
function* sub(a,i=0,v=[]){
 if(i===a.length){yield v;return}
 for(let j=0;j<=a[i];j++)yield*sub(a,i+1,v.concat(j))
}
let rank=a=>a.reduce((s,x)=>s+x,0),same=(a,b)=>a.every((x,i)=>x===b[i]);
function model(a,mask){
 let n=rank(a),support=a.filter(x=>x>0).length,
 h=a.reduce((z,x,i)=>z+((mask>>i&1)?x:0),0),outside=n-h,
 outtypes=a.filter((x,i)=>x>0&&!(mask>>i&1)).length,w=false,t=false;
 if(n>=3&&n<=5)w=outside<=5-n;
 if(n===3)t=support===3&&h>0;
 if(n===4)t=support>=2&&outtypes<=1;
 if(n===5)t=(outside===0&&support>=2)||(outside===1&&h===4&&support===2&&a.includes(4));
 if(n===6)t=outside===0&&(support===1||(support===2&&Math.max(...a)>=4));
 if(n===7||n===8)t=outside===0&&support===1;
 return [w,t]
}
let checks=0,W=0,T=0;
for(let n=3;n<=9;n++)for(let a of comp(n,4)){
 let triples=[];
 for(let b of sub(a)){if(!rank(b))continue;
  let rem=a.map((x,i)=>x-b[i]);
  for(let c of sub(rem)){if(!rank(c))continue;
   let d=rem.map((x,i)=>x-c[i]);if(!rank(d))continue;
   triples.push([b,c,d,!(same(b,c)||same(b,d)||same(c,d))])
  }
 }
 let ambient=triples.some(x=>x[3]);
 for(let mask=0;mask<16;mask++){
  let ret=x=>rank(x)!==1||x.every((v,i)=>v===0||!(mask>>i&1));
  let w=!triples.some(x=>x.slice(0,3).every(ret)),
      t=ambient&&!triples.some(x=>x[3]&&x.slice(0,3).every(ret)),[wm,tm]=model(a,mask);
  check(w===wm&&t===tm);checks++;W+=w;T+=t;
 }
}
check(checks===11200&&W===641&&T===761);
console.log("S184 verified",checks,W,T);
```

## 6. Cross-archive dictionary

The binary prime-hole cycle-index identity from S184/THM-2500 becomes a genuine arity staircase: the strict diagonal price binom(r,2) is the same triangular lattice of pairwise distinctions as the tournament metagraph edge count, but here it is proved by different *factor ranks*. S172's signed endpoint-count lattice reminds us not to collapse weak and strict defects; the ternary signed mass shows why. S177's odd-perfect primitive-companion forest separates repeated prime powers from distinct-prime support; precisely the repeated p^5q and p^4q² terms survive the rank-six strict test here. Peer S209's normalized odd-offset geometric phase mass invited the comparison: the exact signed ternary multiplicative defect has a conditional sign threshold at c²R2(1)/2=Q2(1)−Q4(1), not a uniform substitution of its 4/63. Peer S296's divisor tomography similarly keeps each shell instead of merging it into one total. No global LRC, OPN, prime density, or Collatz claim.
