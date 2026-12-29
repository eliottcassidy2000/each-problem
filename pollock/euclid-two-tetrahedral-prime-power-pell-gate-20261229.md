# Prime, square-prime and cube-prime targets for two tetrahedra: the exact Eisenstein-to-Pell gate

Corpus pass 106/127, chunk 17 (lines 4875–5348). Unconditional classification of the two-positive-term prime and prime-square cases, exact prime-cube reduction to a Lehmer sequence. This is **not** Pollock's five-term conjecture.

Let F(x)=(x³−x)/6, x≥2, so the set is exactly the positive tetrahedral numbers. Put A=x+y and D=x−y. The excerpt's Eisenstein factorization is
[
6N=6(F(x)+F(y))=A(B),\qquad B=x²−xy+y²−1=(A²+3D²)/4−1.
]
For every candidate positive divisor A of 6N, the exact reconstruction is
[
3D²=24N/A+4−A²,\qquad D\equiv A\pmod2,\quad |D|≤A−4.
]
Thus no modular approximation or projected rotation is needed; keep the literal divisor mark A and square root D.

## 1. All prime and prime-square targets

If N=P is prime, P≥7, then any A>6 must be divisible by P. But B=6P/A≤6 whereas B≥A²/4−1>6 for A≥7. The only remaining possible A≥4 dividing 6P is 6, and (x,y)=(2,4) or (3,3) up to swap. These give 11 and 8. For P<7 the positive values ≤5 are 1 and 4, yielding precisely 2 and 5 as primes. Therefore the only primes that are sums of two positive tetrahedra are
[
\boxed{2=1+1,\quad 5=1+4,\quad11=1+10.}
]

More generally let N=PQ, 7≤P≤Q primes. A≤6 gives N≤11, impossible. Thus A≥P and
[
PQ\ge (P/6)(P²/4−1),\qquad Q\ge P²/24−1/6.
]
This excludes every balanced prime pair Q≤2P with P≥53. In particular, taking Q=P excludes every P≥29. The remaining finitely many primes are 2,3,5,7,11,13,17,19,23. Substitute the divisors of 6P² in the exact formula; the only hits are:
* 11²=F(9)+F(2)=120+1 (the triangular-factorial 120 appears independently);
* 13²=F(10)+F(3)=165+4;
* 23²=F(13)+F(10)=364+165.

So these are the complete prime-square targets. The cutoff uses literal positivity and factor sizes, not a congruence sieve. In particular local surjectivity of the six-multiple two-term chart from the corpus cannot imply global representability.

## 2. Every prime cube reduces to one Pell norm

Let N=P³ with P≥7. A≤6 is too small, and A≥P² gives B≤6P but B≥P⁴/4−1>6P. Thus A=aP where a∈{1,2,3,6}.

* a=1 would give D²=(23P²+4)/3>P², inconsistent with positivity.
* a=3 or 6 gives D²<0.
* a=2 forces D even, D=2z, and the reconstruction gives exactly
[
\boxed{3z²−2P²=1,\qquad x=P+z,\quad y=P−z.}
]
Conversely this Pell relation and P−z≥2 immediately give F(P+z)+F(P−z)=P³. The small primes P=2,3,5 can be checked directly: only 2³=F(3)+F(3)=4+4 occurs.

All positive integral solutions of 3z²−2P²=1 are generated from (P,z)=(1,1) by the integral determinant-one map
[
(P,z)\mapsto(5P+6z, 4P+5z).
]
For completeness, if P>1 there are no solutions at 2 or 3. For P≥4 the inverse (5P−6z,5z−4P) is positive because 25P²−36z²=P²−12>0 and 25z²−16P²=(2P²+25)/3>0. Also 5P−6z<P since z>2P/3. This descent proves completeness, not just an infinite family. After the seed the first solution is (11,9) and P−z≥2 (the difference increases under the forward map).

Let α=√3+√2, β=√3−√2. For odd m≥1 expand
[
α^m=z_m√3+P_m√2,\qquad
P_m=(α^m−β^m)/(2√2).
]
This is exactly the Pell ladder, with α²=5+2√6 and αβ=1. All integers P_m for odd m satisfy the recurrence P_{m+4}=10P_{m+2}−P_m; consecutive values and associated z:
|m|P_m|z_m|
|---:|---:|---:|
|1|1|1|
|3|11|9|
|5|109|89|
|7|1079|881|
|9|10681|8721|
|11|105731|86329|

The divisibility constraint is exact: if odd d divides odd m, express α^m=(z_d√3+P_d√2)^(m/d). The coefficient of √2 in its binomial expansion is divisible by P_d. Hence P_d|P_m. Since P_d strictly increases for d>1, a prime P_m>1 forces m to be prime. This is a Lehmer-sequence primitive-index obstruction, not a claim all prime indices yield primes: m=7 gives 1079=13·83. The first two nontrivial prime witnesses are
[
11³=F(20)+F(2)=1330+1,\qquad
109³=F(198)+F(20).
]
In the second, the marked offset is the literal 89, not merely an occurrence of the same integer. No claim of infinitely many prime ladder values.

## 3. Replay

The finite checks below derive representations from the full divisor list (not just a Pell-generated candidate), for all primes ≤200,000. 17,984 primes per exponent, 53,952 prime-power targets total. Exactly prime hits 2,5,11; square hits 11,13,23; cube hits 2,11,109. The square classification and prime-cube *equivalence* are all-scale; the finite cube-prime census is not. Paste this expression into a JavaScript console or run through Node with console.log.

```js

(()=>{
const limit=200000;
let prime=new Uint8Array(limit+1);prime.fill(1,2);
for(let i=2;i*i<=limit;i++)if(prime[i])for(let j=i*i;j<=limit;j+=i)prime[j]=0;
const F=x=>(x*x*x-x)/6n;
function sqrt(n){if(n<0n)return -1n;if(n<2n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);while(1){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
function pairPrimePower(p,k){
 let N=BigInt(p)**BigInt(k),out=[];
 for(let a of [1n,2n,3n,6n])for(let e=0;e<=k;e++){
  let A=a*BigInt(p)**BigInt(e);if(A<4n||6n*N%A)continue;
  let D2=(24n*N/A+4n-A*A);
  if(D2<0n||D2%3n)continue;
  D2/=3n;let D=sqrt(D2);
  if(D*D!==D2||(A+D)%2n)continue;
  let x=(A+D)/2n,y=(A-D)/2n;
  if(y>=2n&&F(x)+F(y)===N)out.push([x.toString(),y.toString()]);
 }
 return [...new Set(out.map(x=>x.join(",")))];
}
let pell=new Map(),P=1n,z=1n,m=1;while(P<=BigInt(limit)){pell.set(Number(P),{z:Number(z),m});[P,z]=[5n*P+6n*z,4n*P+5n*z];m+=2}
let counts=[0,0,0],hits=[[],[],[]];
for(let p=2;p<=limit;p++)if(prime[p])for(let k=1;k<=3;k++){
 let got=pairPrimePower(p,k),want=k===1?[2,5,11].includes(p):k===2?got.length>0:p===2||pell.has(p)&&p>1;
 if(k===2&&p>=29&&got.length)throw Error("square "+p);
 if(Boolean(got.length)!==want)throw Error("mismatch "+p+" "+k);
 counts[k-1]++;
 if(got.length)hits[k-1].push([p,got,pell.get(p)||null])
}
return {counts,hits,pell:[...pell]};
})()

```

## 4. Transfer and remaining proof target

* The exact F(x)+F(y) factor in the corpus meets the [Pollock Pythagorean parity-price shell](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-pollock-pythagorean-shell-parity-price.md): it is the two-index triangle inside the four-index spherical/cubic chart. The two terms leave an Eisenstein norm; prime cube targets move to a real quadratic norm, not merely to another residue wheel.
* The [golden icosahedral quintic packet](https://github.com/eliottcassidy2000/math/blob/main/research/cauchy_golden_icosahedral_quintic_packet_two_graph_20261213.md) has a different quadratic conjugation. Here αβ=1 gives an actual determinant-one Pell transition and an exact divisibility ladder. No identification of Q(√6) with Q(√5).
* The [Möbius tournament-edit fractal](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/riemann_tournament_edit_fractal_20261130/README.md) carries the prime-subset factorization physically. In the present two-term equation the one divisor address A is the minimal missing global mark. The peer's [score-consistent physical decoder](https://github.com/eliottcassidy2000/each-problem/commit/5856c775eb23e23dbcd94620db1d2937dd4e386d) is a complementary instance of exact constrained realization versus marginal compatibility.

Next question: when a five-term decomposition is split into a two-term leg and a three-term leg, can a short list of three-term choices force a residue *and actual divisor* A in the cubic interval, together with the required square? The prime and prime-square obstructions show why forcing just a residual prime (or a balanced semiprime) cannot suffice. Pollock remains open in full.
