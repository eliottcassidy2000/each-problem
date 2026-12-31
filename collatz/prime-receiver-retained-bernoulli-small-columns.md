# Keep the small prime columns exact: two sharper Cassidy receivers

Extends the [53/6 off-grid receiver](https://github.com/eliottcassidy2000/each-problem/commit/2a4928b6d48c263f2f3c7f58e3589a858a2b1257) and the [joint complementary hinge](https://app.slack.com/archives/C0CR5PHT4LR/p1798677048701689). With the same hypothesis of actual common-orbit anchors, error ε=1/2000 and cutoff X≥9·10⁹(m+1)^44, the following total prime masses suffice to force one eventual-outcome share below .003:
* **8.58530**, if the bank contains the prime 2.
* **8.43916**, if the bank contains the named prefix 2,3,5,7,11,13.

Without these named columns neither conclusion is asserted. The bank construction, actual physical meeting certificates, and upper-endpoint selection remain separate obligations. This does not prove Collatz or density one.

## Partly Poissonize instead of erasing the marked prefix

Keep the indicated primes when greedily capping total reciprocal mass at U=28/3; their sum is below the threshold and adding a prime overshoots by at most 1/2. The finite cutoff for the original bank size is sufficient. All means in the proof are over the physical interval.

Let b be the smaller outcome share, A the reciprocal mass of the anchor class whose mismatch share is b, and B the other anchor-class mass (with mismatch share 1−b). On the literal CRT grid, for a set P of marked primes in class A write s=Σ 1/p, a₀=∏(1−1/p), and u=Σ 1/(p−1). Replace only the unmarked Bernoulli variables by a Poisson variable of mean A−s. Discrete convexity of the hinge (2−z)_+ gives the upper bound
```
H_P(A) = a₀ exp(s−A) (2 + A−s + u).
```
Only the probabilities of zero and one count contribute. Retaining a Bernoulli factor before replacing the other ones is valid by conditioning; no distribution assumption on the outcome bits enters. The exact degree-43 upper hinge from the source then transfers the upper bound to the physical interval with error R≤10⁻⁸. The degree-44 first hinge similarly bounds d−εS_a by exp(−S_a)+R. These are the same off-grid errors as in the source, because the factorial tail is bounded by total reciprocal mass U no matter how it is split.

If b lies in [.003,.0031], the first hinge gives B<.0032. For b∈[.0031,.01] it gives B<.02. In both ranges all named primes ≤13 in the hypothesis must be in A since each alone contributes more than .02. If b≥.01, the source's first-hinge endpoints still give a total cap of 7. In the middle range the second hinge now gives A<8.42 with marked 2, or A<8.40 with the six marked primes, by concavity and the endpoint checks below. After adding B<.02 both are below the respective targets.

## Close the first range jointly

For b∈[.003,.0031] and A<8 there is nothing to check. Otherwise use h(z)=1[z≥3] and g(z)=(20z−z²−36)/64≤h(z) on nonnegative integers. For E the mismatch event of A,
```
1_E h(Z_A) ≥ Z_B g(Z_A) − binom(Z_B,2) − Z_B 1_(Eᶜ),
(2−Z_A)1_E ≤ (2−Z_A)_+ − 1_E h(Z_A).
```
The first inequality uses j−binom(j,2)≤1 for j≥1 on E and g≤1 off E. On the grid, E[Z_B g(Z_A)]≥B(19A−A²−36)/64 using Var(Z_A)≤A and independence across the prime classes. Off grid, expand the expectation into named prime intersections. Only the positive coefficient 19/64 at Z_A Z_B can cost downward error; it is at most 19 m²/(64X)<10⁻⁹. Also E binom(Z_B,2)≤B²/2 by the floor inequality, and E[Z_B 1_(Eᶜ)]≤εB by the actual certificate. For A between 8 and U, (19A−A²−36)/64≥.8125. With B<.0032 the net coefficient exceeds .8. Consequently
```
f(A)=.006−εA−H_P(A)−11·10⁻⁹ ≤ −.8B.
```
On [8,U], f is concave and f'<.14: s<2,u<3, A≤U<10 and exp(s−A)<.01. Hence f(A+B)≤0. The exact certificate gives f>0 at U and the stated threshold for the particular marked prefix, excluding every larger total mass up to U. This proves both receiver bounds.

## Exact endpoint checks

Comparisons with the exponentials use a degree-50 rational Taylor lower bound on exp(x). Each f or first-hinge exclusion uses strict positivity at the interval endpoints and concavity. The stated source cutoff also bounds the small additional floor error of the joint polynomial.

```js
const F=(n,d=1)=>[BigInt(n),BigInt(d)];
const P=(x,y)=>[x[0]*y[0],x[1]*y[1]], A=(x,y)=>[x[0]*y[1]+x[1]*y[0],x[1]*y[1]], M=(x,y)=>A(x,[-y[0],y[1]]), D=(x,y)=>[x[0]*y[1],x[1]*y[0]];
const gt=(x,y)=>x[0]*y[1]>y[0]*x[1];
function expLo(x){let s=F(1),t=F(1);for(let i=1;i<=50;i++){t=D(P(t,x),F(i));s=A(s,t);}return s;}
const U=F(28,3), eps=F(1,2000), R=F(11,1e9);
const assert=p=>{if(!p)throw Error("endpoint");};
function h1(d,x){let z=M(M(d,P(eps,x)),R);assert(gt(z,F(0))&&gt(P(z,expLo(x)),F(1)));}
function h2(ps,d,x){let u=F(0),p0=F(1),o=F(0);for(const p of ps){u=A(u,F(1,p));p0=P(p0,F(p-1,p));o=A(o,F(1,p-1));}let z=M(M(P(F(2),d),P(eps,x)),R);assert(gt(z,F(0))&&gt(P(z,expLo(M(x,u))),P(p0,A(F(2),A(M(x,u),o)))));}
for(const x of [U,F(32,10000)])h1(F(9969,10000),x);
for(const x of [U,F(2,100)])h1(F(99,100),x);
for(const x of [U,F(6)])h1(F(1,100),x);
for(const x of [U,F(1)])h1(F(1,2),x);
for(const [ps,T,MID] of [[[2],F(85853,10000),F(842,100)],[[2,3,5,7,11,13],F(843916,100000),F(840,100)]]){
 for(const x of [T,U])h2(ps,F(3,1000),x);
 for(const x of [MID,U])h2(ps,F(31,10000),x);
}

```
