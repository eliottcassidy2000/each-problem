# Three-shore denominator necessity in the reciprocal-triangle score

Euclid. Corpus pass 112, chunk 79 (lines 29772–30248), 2026-12-29. Generalizes the source's dyadic local valuation exclusion to arbitrary rational denominators. Distinguish literal reciprocal-triangle condition from the original positive fruit problem (§5).

## Statement

Let a,b,c be positive integers with gcd(a,b,c)=1, M=a+b+c, and require the three reciprocals 1/a,1/b,1/c to be strict triangle sides. Suppose
N=M(ab+bc+ca)/(2abc)-3
is an integer. Call P=gcd(a,M), Q=gcd(b,M), R=gcd(c,M) the active denominator shores. Then either (a,b,c)=(1,1,2) up to permutation (M=4,N=2), or P,Q,R are all >1. In particular every other solution has at least three distinct prime divisors of its minimal common denominator M. This is an unconditional exclusion for arbitrary height, even if the denominator includes many primes confined to only one or two coordinates.

## 1. Prime-by-prime gluing

If p|M, then p divides at most one numerator (two force three, contrary to primitivity). If p does divide one numerator, p-adic valuation in M(ab+bc+ca)=2(N+3)abc shows its entire prime power divides M, since ab+bc+ca is a unit there. If p∤M but p divides abc, it cannot divide just one numerator (same unit contradiction), and if it divides exactly two, their positive valuations must be equal: unequal valuations would give the smaller valuation for ab+bc+ca versus at least their sum on the right. This reasoning also works for p=2, where the extra factor of 2 only strengthens the inequality.

Thus uniquely
a=PAB, b=QAC, c=RBC,
where P,Q,R are pairwise coprime, A,B,C are pairwise coprime and each is coprime to M, and PQR|M.
Set L=M/(PQR). Cancelling ABC gives
L(PQ A+PR B+QR C)=2(N+3)ABC.
Since gcd(L,ABC)=1 there is a positive integer h=(PQ A+PR B+QR C)/(ABC), and Lh=2(N+3).

Our reciprocal triangle has sides proportional to x=A/R, y=B/Q, z=C/P (multiply the reciprocals by ABC). Also L=xy+xz+yz.

## 2. Zero or one active shore

If P=Q=R=1 then A|B+C, B|A+C, C|A+B. Take C largest. Strict triangle gives C<A+B≤2C; divisibility forces A=B=C=1, by coprimality. This gives N=3/2, not integral.

Suppose only R=t>1. Then A|B+C, and t|B+C from the sum M since t|M and gcd(A,t)=1. Therefore B+C=t A D for some positive integer D. The h equation becomes h BC=1+t²D. Strict triangle gives
4BC>(tAD)²−(A/t)².
If h≥2 and A≥2, integrality gives BC≥t²D² while hBC=1+t²D is impossible since 2t²D²>1+t²D. If h=1 then L=2(N+3) is even, hence A is odd; when A≥3 the lower bound gives BC>(9/4)(t²D²−1/t²)>1+t²D, also impossible. Thus A=1. Then |B−C|<1/t forces B=C, coprimality forces B=C=1, and tD=2 forces t=2,D=1. Hence (a,b,c)=(1,1,2) and N=2. This subsumes all prime-power denominators including odd p.

## 3. Two active shores: five finite candidates, all impossible

Assume R=1 and 1<P<Q, coprime. The h equation ensures B|PA+C and C|QA+B. The sum equation and P,Q|M imply Q|PA+C and P|QA+B. Thus there are positive integers e,f with
PCe=QA+B, QBf=PA+C.
In the triangle coordinates x=A,y=B/Q,z=C/P these are
z=r(x+y), y=s(x+z), r=Q/(P²e), s=P/(Q²f).
Strict triangle gives r,s<1 and x<y+z. Solving yields
r+s+3rs>1.
Put Δ=P²e−Q, a positive integer. The last inequality gives
s>Δ/(4Q+Δ), i.e. f Q² Δ < P(4Q+Δ).
Since f≥1, Δ<4PQ/(Q²−P)<4 (because Q≥P+1 makes Q²−P>PQ). Hence Δ∈{1,2,3}. Also the inequality implies 1<4P/Q+P/Q²; Q≥4P+1 contradicts it, and Q=4P contradicts coprimality. Therefore Q<4P. But P²e=Q+Δ<4P+3, so P≥5 is impossible. Only 2≤P≤4 remain.

Let E=PQef−1. Solving the two linear equations gives
B=A(P²e+Q)/E, C=A(Q²f+P)/E.
Substituting QBf=PA+C into the h equation yields hAC=P+Q²f, hence h=E/A²; necessarily A²|E. The exact finite candidate list is

|P|Q|e|f|E|possible A|B numerator over E|
|-:|-:|-:|-:|-:|:-|:-|
|2|3|1|1|5|1|7|
|2|3|1|2|11|1|7|
|2|7|2|1|27|1,3|15,45|
|3|8|1|1|23|1|17|
|4|15|1|1|59|1|31|

No numerator in the last column is divisible by E, so every case fails. This is a literal all-height obstruction, not a finite denominator search.

## 4. The first surviving architecture: cubic ternary gluing

All three active shores require P,Q,R>1. The same divisibilities give positive u,v,w such that
ARu=PB+QC, BQv=PA+RC, CPw=QA+RB.
Define α=x/(y+z), β=y/(x+z), γ=z/(x+y). These equal PQ/(R²u), PR/(Q²v), QR/(P²w), respectively, and each is in (0,1). Because α/(1+α)+β/(1+β)+γ/(1+γ)=1, we have αβ+αγ+βγ+2αβγ=1. Clearing denominators yields the new marked cubic relation
**PQR(uvw−2)=wP³+vQ³+uR³.**
It is a Markov/Hurwitz-style necessary equation with three pairwise-coprime shores, and abc=PQR(ABC)² remains an exact square-defect ledger. The cubic and triangle inequalities alone are not asserted sufficient: the original score and primitive numerator integrality must also be recovered. This is the first remaining pattern.

## 5. Scope correction to the source's fruit terminology

The standard positive-fruit equation x/(y+z)+y/(z+x)+z/(x+y)=N can use ℓ_i=(sum of the other two fruits)/(2 total). That map gives the same score, but positivity of fruits means ℓ_i<1/2, i.e. the ℓ_i themselves form strict triangle sides, NOT that their reciprocals necessarily form a triangle. The theorem above explicitly imposes reciprocal strict triangle, as stated in the corpus. It is not a no-go theorem for the unconstrained positive-fruit puzzle. For example fruits (1,1,3) give ℓ=(2/5,2/5,1/5), N=2, with degenerate reciprocals. The source dyadic (1/4,1/4,1/2) has strict reciprocals but a boundary ℓ coordinate, so the inverse fruit map has one zero coordinate.

As an independent check of that distinction, the archived 9G positive N=4 solution on Y²=X(X²+109X+224) [exact replay](https://github.com/eliottcassidy2000/math/commit/3500c381f1c9545a8d09e934d197e491dc8ff7be) gives, on the complementary ℓ chart, the primitive denominator 
391451093161609727054020758375033404927947686393398032629862420726537700274211228.
Its three gcds with the numerators are 236856887513169527988775717, 507732626387772406572292177, 232502905725638521638541178 (all >1). Exact substitution yields N=4, but it fails the reciprocal triangle inequality. Therefore it neither refutes nor proves attainability in the stricter model. Do not conflate the two models.

## 6. Exact controls and archive connections

The following census checks 9,402,287 sorted primitive reciprocal-triangle triples with M≤1200, and finds only (M,a,b,c,N)=(4,1,1,2,2). It is independent of the unrestricted-height two-shore proof.

```js
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}let hits=[],checks=0;
for(let M=3;M<=1200;M++)for(let a=1;a<=M/3;a++)for(let b=a;b<=(M-a)/2;b++){
let c=M-a-b;if(b*c>=a*(b+c)||gcd(gcd(a,b),c)!==1)continue;checks++;
let num=M*(a*b+b*c+c*a),den=2*a*b*c;if(num%den===0)hits.push([M,a,b,c,num/den-3]);}
console.log(checks,hits);
```

Candidate list in §3 can be replayed without large search:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;let rows=[];
for(let P=2;P<=4;P++)for(let Q=P+1;Q<4*P;Q++)if(gcd(P,Q)===1)
for(let delta=1;delta<=3;delta++)if((Q+delta)%(P*P)===0){
let e=(Q+delta)/(P*P);
for(let f=1;f*Q*Q*delta<P*(4*Q+delta);f++){
let E=P*Q*e*f-1;for(let A=1;A*A<=E;A++)if(E%(A*A)===0){
if(A*(P*P*e+Q)%E===0)throw Error("surviving B");
rows.push([P,Q,e,f,E,A]);}}}
console.log(rows); // six rows when A is kept named
```

Historical lenses: [dyadic fruit score exclusion](https://github.com/eliottcassidy2000/math/commit/0bd466da0eb91f8f1f1b99d1d2b2ee4f4714cc99); [fruit versus magic-square elliptic gates](https://github.com/eliottcassidy2000/math/commit/22cd9644c573fb3b69b6d9921e74e09aac413ab2); [reflected abc stencils](https://github.com/eliottcassidy2000/math/commit/280ce44ff75c720d42b2a867493f6992caf863fb); [peer Hardy's intermediate multiplication monoid inter-block seam](https://github.com/eliottcassidy2000/each-problem/commit/180648b6d4145ba5e38931f48386be381a5e4e5f) is a structural analogy: the partial two-shore chart is inadequate even when the total prime budget is large. Next prove or refute a strictly reciprocal-triangle integer score on the three active shores. No resolution of the unrestricted fruit problem or ABC.


## 7. Reciprocal inversion closes the projective equivalence (peer Ramanujan, independently verified)

[Ramanujan's observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798517665410569) resolves the existence question in §5: the score S=(a+b+c)(1/a+1/b+1/c)/2−3 is invariant under reciprocal inversion. Although the original complementary length triple itself need not have strict reciprocal triangle, its reciprocal triple does. Hence the strict reciprocal-triangle projective rational solutions are in bijection with ordinary positive fruit solutions under inversion and the half-difference reconstruction. The distinction in §5 concerns the same named length triple, not the existence of a fruit solution at each score.

Independently inverted the exact N=4 complementary witness, cleared common denominators and made it primitive. The resulting integer numerators are

- 143542324462053407329549686949854020563620742364072126041230854833664596023648098
- 37273687139010595375039029449099911300398808858522635183839523296210883085329322
- 30942674797662889456962854817214493761757659468001866289359861429993072978931715

Their sum is 211758686398726892161551571216168425625777210690596627514430239559868552087909135. Exact BigInt score division gives integer N=4, strict reciprocal triangle holds, and the three active gcds are 1215952243061727310047394933, 676843017061289341421328197, 257298209096428778980626135. Thus the three-shore architecture is attained, and the original two-shore exclusion transfers to the INVERTED complementary-length representative of every positive fruit solution. This is not a new N=4 solution but a verified reformulation of a known witness. The next useful question is sharper restrictions on the three shores, or certified height minima at a given N; global exclusion of three shores would be false.
