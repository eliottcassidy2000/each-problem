# Triangular factorials: constant-price cyclic-height deduction and exact sieve

**Status:** complete mathematical deduction from the published cyclic height theorem at the pinned OpenAI/math revision, with its local hypotheses checked below and the finite range independently replayed. This is a shortened re-derivation of the asserted classification in [Hotta, Theorem 1.4](https://hexagonmath.org/pdf/2612.02559v1), not a claim of priority or a new independent proof of the underlying spectral theorem. The pinned Lean source was inspected, not rebuilt or axiom-audited in this session. Keep this receipt in each-problem pending independent source replay.

## Statement

For positive integers n,u, n!=u(u+1)/2 has exactly (n,u)=(1,1),(3,3),(5,15). If 0! is permitted it repeats the value 1. The distinct triangular factorial values are 1,6,120.

## Height input and the local check

Use the hexagonal case of [Cyclic.Global](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Global.lean), obtained by [global_of_spectral](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Bridge.lean) with [Spectral.inequality](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/SpectralBound/Inequality.lean) and localBridge, as explicitly invoked by [Main.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Main.lean). Its local predicates are [Local.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Local.lean), with shape constants in [Cover.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Cover.lean) and approximate derivations in [Jets.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets.lean).

Put B=u,C=u+1,P=BC=2n!, H=log max(B,C). Let alpha=sqrt(C)+sqrt(B), beta=sqrt(C)-sqrt(B), t=alpha/beta. Every conjugate is t or t^-1, so R={t,t^-1} is inverse-stable even under the automorphisms moving a primitive cube root. Neither is 0 or +/-1. At all finite places alpha,beta are units (their product is 1 and they are algebraic integers); choose cap=0. At infinity log(|alpha|^(2/3)+|beta|^(2/3)) <= H/3+(5/3)log 2. Thus A=H/3+10 suffices for both the archimedean and 9+primeSum cap conditions. The singleton index set gives the global bound for a finite-support gain family.

For an approximate derivation D at p, write L(z)=max(0,v(z)-v(Dz)). Its defining sum and product inequalities imply D0=0, D1 and D(-1) integral, and Du integral for every rational integer u. By differentiating xy and x=(x/y)y, both L(xy),L(x/y) <= max(L(x),L(y)). For u=p^m u0, with u0 a p-unit, L(u)<=1; for z^2=u, L(z)<=L(u)+v(2), via the product inequality. In particular unit square roots have loss at most v(2). Both alpha and beta have derivative valuation at least -1-v(2), by the sum inequality. For p|P, put m=v_p(P); precisely one of B,C has that valuation. The identities t-1=2sqrt(B)/beta and t+1=2sqrt(C)/beta give ordinary valuation m/2+v(2) and derivative valuation >=m/2-1 on the corresponding sign: the numerator and beta loss are each <=1+v(2). This gives exactly the JBound demanded by Local.active and Local.light, uniformly under every embedding, since the identities and loss bounds survive conjugation. For p outside P, p is odd because P is even. Both roots are units, their derivatives integral, and t is a unit of loss zero; inactive gives 0 except at p=3, where -1/2 suffices.

Take q=13/4. Define r_+=(13/4)(3/4)^(1/4), r_-=(13/4)(1/12)^(1/4) and lambda_j=(sqrt(r_j)-1)/(q-1). Exact rational comparisons (raise 1+(9/4)lambda to the eighth power) give lambda_+>328/1000 and lambda_->142/1000. Their mean exceeds 235/1000=47/200. For primes p!=3, use the light flag at m=1 (gain -1/2), and choose c=d=m/2-1 for m>=2. The Local.active score is then lambda_j(m-2). Apply the global theorem twice, interchanging B and C (the product alpha beta becomes -1, still a unit); average the resulting full inequalities. Thus the mean at every p!=3 dividing P is at least (47/200)m-147/200. This single constant charge works even at m=1, unlike a high-multiplicity-only estimate.

For p=3, if m<=4 use the inactive gain -3/2 (t a unit with loss <=1). If m>=5 take c=d=(m-5)/2, eligible for both flags because the shorter flag has depth m/2-3/2 and d is one below it. Ignore the nonnegative 2vf term; the mean is at least (47/200)(m-5). In all cases subtracting an extra 3 from the ordinary charge is sufficient; if 3 does not divide P use inactive -1/2. All gain families have finite support.

Hence, writing theta(n)=sum_{p<=n} log p, averaging gives
```
(47/200) log P - (147/200) theta(n) - 3 log 3
 <= H/3 + 10 + (log 3)/2 + max(0, log 3 + budget(13/4)).
```
Here budget(q)=2log q+2(q log q/(q-1)-log(q-1))-4.83, as in Global. Consecutive B,C obey H<=log(P)/2+log(2)/2; the fixed constants sum to <20 (use log q<1.2, log(q-1)>0, log 3<1.1, log 2<0.7). Therefore
```
(41/600) log P < (147/200) theta(n) + 20.
```
This is a deliberately weaker constant-price variant of Hotta Proposition 4.2 and avoids its ten-level numerical table.

## Elementary cutoff

For every integer n>=1, theta(n)<=2n log 2. Induct using the primes above ceil(n/2) dividing the central binomial coefficient. For even n the coefficient is <=2^n, for odd n it is <=2^(n-1) because two equal central coefficients occur. The base n=1 is immediate. Also log(n!)>=n(log n-1) by the integral. For n>=10^7, log n>16 and log 2<0.694. For example these crude log bounds follow from the series 2 sum_{j>=0} z^(2j+1)/(2j+1), z=(x-1)/(x+1), for x=2 and 5/4, since log 10=3log 2+log(5/4).

Consequently the necessary height inequality would require
```
(41/600)*15 < (147/200)*1.388 + 20/10000000,
```
but the left side is 1.025 and the right side is 1.020182. Contradiction. No prime number theorem estimates or logarithmic rounding table are needed.

## Exact finite sieve (independently executed)

If 8n!+1 is a square, for any prime p>n its residue must be a quadratic residue or zero. Start with every index 1<=n<10^7. Apply these 27 prime tests in order. All arithmetic fits inside exact IEEE integer precision (p^2 < 2^53). The test uses actual modular multiplication and a square table, not a pseudorandom model.

```
10000019 4998914
10000079 2498258
10000103 1249141
10000121 624313
10000139 312119
10000141 155789
10000169 77771
10000189 38735
10000223 19442
10000229 9774
10000247 4918
10000253 2493
10000261 1269
10000271 649
10000303 332
10000339 175
10000349 93
10000357 47
10000363 25
10000379 15
10000439 8
10000451 7
10000453 6
10000457 5
10000481 4
10000511 4
10000537 3
```
The final survivors are exactly 1,3,5. Their discriminants are 9,49,961; the roots certify u=1,3,15.

Replay (JavaScript, no dependencies):
```js
const N=9999999, primes=[10000019,10000079,10000103,10000121,10000139,10000141,10000169,10000189,10000223,10000229,10000247,10000253,10000261,10000271,10000303,10000339,10000349,10000357,10000363,10000379,10000439,10000451,10000453,10000457,10000481,10000511,10000537];
let alive=new Uint32Array(N);
for(let i=0;i<N;i++)alive[i]=i+1;
let len=N;
function prime(n){if(n<2)return false;for(let k=2;k*k<=n;k++)if(n%k===0)return false;return true;}
for(const p of primes){
  if(!prime(p))throw Error("not prime");
  let sq=new Uint8Array(p);
  for(let x=0;x<=(p-1)/2;x++)sq[x*x%p]=1;
  let f=1,j=0,w=0;
  for(let n=1;n<=N&&j<len;n++){
    f=f*n%p;
    if(n===alive[j]){if(sq[(8*f+1)%p])alive[w++]=n;j++;}
  }
  len=w;console.log(p,len);
}
if(len!==3||alive[0]!==1||alive[1]!==3||alive[2]!==5)throw Error("unexpected survivors");
```
This is a derived proof using a named published formal theorem, not an elementary standalone proof. Independent reconstruction of the full formal source and its axiom dependencies is the remaining validation task before labeling it as fully verified in proven-conjectures.

## Structural links

- The two signed flags are a whole-point orientation, not independent per-prime choices: the *two global readings* average away the ownership information. This is the same distinction as the [P-separated realization's slow-block guard](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20431-L20439).
- [Median-center closure with separate conjunctive guards](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45231-L45239): the global model must include the valuation feasibility checks, not just aggregate gain.
- [Small-q LRC scalar energy nonmonotonicity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69731-L69739): the coarse constant-price lower bound suffices for cutoff but need not distinguish exact fine structure.
- The adjacent-swap gate in [our earlier Collatz–Chan–Pak receipt](https://github.com/eliottcassidy2000/each-problem/commit/ae7ed50960c26ac2a07379e85744d2f2ed3f125e) and Shannon's subsequent compensated ternary join illustrate why a whole-word modular ownership test cannot be replaced by independent local choices. Here global cyclic height is the extra theorem that overcomes that difference; no Collatz convergence theorem follows.
