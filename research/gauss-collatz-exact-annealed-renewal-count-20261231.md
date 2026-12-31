# Exact annealed physical count and renewal constant for the expanding Collatz tree

Let N_u(R) count all fertile odd inverse descendants v<=Ru (including u), retaining only k>=2 in x=(2^k y-1)/3, with positive odd unit root u>=5. Let U denote positive odd integers not divisible by 3. Define the **arithmetic root mean**, with R held fixed first,
```
F(R)=lim_{Y->infty} (1/#(U∩[5,Y])) sum_{u in U∩[5,Y]} N_u(R).
```
This is an actual average over physical integer starts, not a claim about random orbit steps or an individual seed. Then
```
F(R)=1+sum_{r>=1} 3^(-r) sum_{K>=2r, 2^K<=R 3^r} binom(K-r-1,r-1).
```
The sums are finite at each R. Let s0 solve (3/4)^s0/[3(1-2^-s0)]=1, let q=2^-s0, and put mu=(2+q/(1-q)) ln 2-ln 3. Then
```
F(R) ~ R^s0/(s0 mu).
s0≈.4926579801154, mu≈1.990600918326, 1/(s0 mu)≈1.01969497233.
```
Consequently s0 is simultaneously a necessary lower bound for ANY uniform upper-count exponent and a necessary upper bound for ANY uniform lower-count exponent. In conjunction with [Lagrange's .499 upper certificate](https://github.com/eliottcassidy2000/each-problem/commit/c519dd181aa251b83e31a59ae5685497180a7bbe) and [Parmenides's .484 lower certificate](https://github.com/eliottcassidy2000/each-problem/commit/922c8cbec84236d4d617cdcd7564fcf2831d0ebb), this identifies the exact averaged exponent inside the current all-root gap, but does not prove individual or uniform equality with it.

## Exact finite mean
At fixed R, allowable physical words have bounded odd length r and each exponent k bounded in terms of R, uniformly for u>=5: each edge increases height by >=19/15, and each single-edge ratio <=R implies 2^k<=3R+1/5. For each such word, its ratio v/u tends uniformly to its nominal affine multiplier 2^K/3^r as u->infty. Actual ratio is strictly less than nominal for nonempty words, so equality at R is included; with finitely many words, eventually the height test equals the nominal height test for every legal word. Legality is a finite ternary congruence test: for a word of r inverse exponents the legal root set is the image of Z_3^times under its composed forward rational maps F_k(x)=(3x+1)/2^k. This changes normalized Haar mass by 3^-r. Positive odd unit roots are equidistributed in each finite ternary quotient, by CRT. Distinct legal inverse words yield distinct integer endpoints since inverse heights strictly increase and the forward odd map is deterministic. Thus each word contributes precisely 3^-r to the arithmetic mean, and the number of compositions of K into r integers >=2 is binom(K-r-1,r-1). This establishes the displayed finite formula, including the correct order of limits.

## Tilt and nonlattice renewal
Define positive logarithmic jumps l_k=ln(2^k/3), k>=2, and the probability p_k=e^(-s0 l_k)/3. Its probabilities sum to one by the critical equation. They are geometric in k with ratio q. The jump distribution has finite mean mu as displayed and is nonarithmetic: if all l_k were integer multiples of one span, their difference ln 2 and l_2 would imply ln 3/ln 2 rational, contradicting unique prime factorization.

For i.i.d. tilted jumps let S_r be the partial sum, S_0=0. The renewal measure V=sum_{r>=0} law(S_r). Each original word weight 3^-r is its tilted probability multiplied by e^(s0 S_r). Therefore at t=ln R,
```
e^(-s0 t) F(e^t) = integral_[0,t] e^(-s0(t-x)) V(dx).
```
The classical nonarithmetic key renewal theorem (equivalently the [Blackwell renewal theorem](https://doi.org/10.1215/S0012-7094-48-01517-8), exponential kernel form; see [Gallager, Renewal Processes, Ch. 4](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/931ffa0940899c27f34b71ad64fd2bb0_MIT6_262S11_chap04.pdf)) applies: the one-sided exponential kernel is directly Riemann integrable, mu finite and positive. The limit is 1/(s0 mu). Taking arithmetic root means immediately proves both uniform exponent obstructions: a uniform O(R^b) upper bound with b<s0 or uniform Omega(R^b) lower bound with b>s0 contradicts the asymptotic. This replaces an abstract potential argument by a direct physical-count average.

## First crossings and bounded overshoot shell
For fixed B>1, let G(R,B) be the corresponding root mean of first physical crossings of Ru, strictly above Ru and at most BRu. The same finite-word argument is valid for the two cutoff tests, including equality at BR and strictness at R. Tilt as above, put tau=min{r:S_r>ln R}, O_t=S_tau-t. Then exactly
```
G(R,B)=R^s0 E_p[e^(s0 O_t) 1[O_t<=ln B]].
```
Nonarithmetic stationary residual-life renewal gives O_t converging to the distribution with density P_p(l_k>z)/mu for z>=0. It is continuous, so the bounded truncated integrand has a limit:
```
G(R,B) ~ R^s0/mu * integral_0^ln B e^(s0 z) P_p(l_k>z) dz.
```
This supplies an actual asymptotic constant for the *averaged* finite first-crossing shell count, complementing all-root Kraft/superpressure certificates. The tail P_p(l_k>z) has an explicit geometric formula. No unbounded overshoot summability is claimed; in fact infinitely many children are available without a height cap. The proof concerns k>=2 only and no Collatz convergence or basin transfer follows.

Three archive lenses: [nested tournament Kraft bounds](https://github.com/eliottcassidy2000/math/commit/3439be7e2d5347a04c76ef508ddca9e9e75d2917) justify changing the cylinder weight register; [heterogeneous two-root precision](https://github.com/eliottcassidy2000/math/commit/a35c06fc47befcacaa48a416e01d398d52767014) separates sample count and physical precision; [named exterior shell exits](https://github.com/eliottcassidy2000/math/commit/ecee19f08886de6d83e9387803b6195b850cb59d) distinguish exact shell exits from a global count.

## Exact physical root replay (3,636 unit-root tests)
For R=2,...,7, choose one large positive odd representative of every ternary unit at depth d+1, where d is maximal with (4/3)^d<=R. Enumerate actual physical endpoints up to Ru directly, compare to the nominal binomial formula:
```js
function choose(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
let out=[];for(let R=2;R<=7;R++){let d=0;while(4n**BigInt(d+1)<=BigInt(R)*3n**BigInt(d+1))d++;let M=3**(d+1),sum=0n,roots=0;for(let y=1;y<M;y++)if(y%3){let u=BigInt(y)+BigInt(M)*10n**10n;if(!(u&1n))u+=BigInt(M);let count=0;function go(x){count++;for(let k=2; ;k++){let z=(x<<BigInt(k))-1n;if(z>3n*BigInt(R)*u)break;if(z%3n)continue;let v=z/3n;if(v%3n)go(v)}}go(u);sum+=BigInt(count);roots++}
let num=3n**BigInt(d);for(let r=1;r<=d;r++)for(let K=2*r;2n**BigInt(K)<=BigInt(R)*3n**BigInt(r);K++)num+=choose(K-r-1,r-1)*3n**BigInt(d-r);
if(sum*3n**BigInt(d)!==BigInt(roots)*num)throw Error([R,sum,roots,num]);out.push({R,d,roots,sum:String(sum),mean:`${num}/${3n**BigInt(d)}`})}console.log(out)
```
Mean values: 13/9, 49/27, 166/81, 526/243, 1822/729, 1858/729. The exact physical replay verifies the finite mean at six ratios, not the asymptotic theorem on its own.
