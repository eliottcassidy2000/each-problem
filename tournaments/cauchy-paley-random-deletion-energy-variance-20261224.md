# Uniform random Paley deletion at fixed retained fraction: exact score variance and Hamilton limit

The [deterministic named-score correction](https://github.com/eliottcassidy2000/each-problem/commit/bf595af00d0be022023286ea1651d0931b8c2dd0) says a retained Paley tournament on n>=c q, with vanishing maximum normalized score, has
H/(n!/2^(n−1))=exp(1−E+o(1)), E=||(A−A^t)1||₂²/n².
Here the uniform random n-subset has an exactly computable E variance and its Hamilton ratio converges in probability to exp(t), where n/q→t in (0,1]. The final Hamilton conclusion uses the cited primary [Divoux–Wang preprint](https://arxiv.org/html/2610.23755v1) through that deterministic theorem.

## Exact Johnson-slice variance of triangle deficit

Let X be the directed-triangle count in the retained set R. For any n-vertex tournament, expanding each squared centered score over unordered triples gives
E=[n(n−1)+2 binom(n,3)−8X]/n².
The cross terms from a transitive triple total +2; from a cyclic triple total −6.

In the q-vertex Paley tournament let lambda=(q+1)/4, the constant number of cyclical-triple completions through each named pair. Put theta=lambda/(q−2) and h(A)=1{A cyclic}−theta on 3-subsets. For each 2-subset B, sum_(A⊃B) h(A)=0 by double regularity. Summing shows the same vanishing for 1-subsets and the empty subset. Therefore this centered incidence function is genuinely harmonic of degree three on the subset lattice, not merely uncorrelated on average.

Let V=sum_A h(A)^2=binom(q,3)theta(1−theta), and for s=0,1,2,3 let C_s=sum_{A,B:|A∩B|=s} h(A)h(B) over ordered triples. Then
sum_s binom(s,j) C_s = sum_{|U|=j}(sum_{A⊃U}h(A))² = 0  (j=0,1,2), V (j=3).
Binomial inversion yields (C0,C1,C2,C3)=V(−1,3,−3,1).
For a uniform n-subset write p_j=(n)_j/(q)_j with falling factorial and p_j=0 for j>n. The centered count X−theta binom(n,3)=sum_A h(A)1{A⊂R}. Pair products have expectation p_(6−s). Hence exactly, for q>=7,
Var X = V(p3−3p4+3p5−p6)
      = V (n)_3(q−n)_3/(q)_6.
The latter identity is the probability of including three specified sites and excluding three disjoint specified sites, by inclusion-exclusion. It gives a nonnegative expression without cancellation.

As a result
E[E]=(n−1)(q−n)/(n(q−2)),
Var E = 64 V (n)_3(q−n)_3/[n^4(q)_6].
For n/q→t>0 the mean tends to 1−t, and the variance is O(1/q), with q Var E→2(1−t)^3/t since theta→1/4. Thus E→1−t in probability, by Chebyshev. These are exact finite variance formulas, not independent-triangle approximations.

## Relative maximum score and Hamilton asymptotic

For a fixed retained site i, conditional on i∈R its centered score is the sum of n−1 signs drawn without replacement from the q−1 balanced signs of the Paley row. The standard Hoeffding bound for sampling without replacement gives P(|score|>=s | i∈R)<=2 exp(−s²/[2(n−1)]). A union bound over sites gives max|score|=O_p(sqrt(q log q)), hence max|score|/n→0 in probability. Apply the deterministic normalized-path theorem along the high-probability event, using n>=cq. Combining with the preceding variance bound yields
H(T_R)/(n!/2^(n−1)) → exp(t) in probability.
When t=1 this recovers e and permits every sublinear deletion, even adversarial. At t<1 this theorem is for random deletions (or a deterministic sequence with the same measured energy and small maximum imbalance), not for arbitrary positive-fraction deletion. No rate for the permanent asymptotic is asserted.

## Independent finite variance replay

Enumerate all subsets at q=7,11 for n=3,...,q. Compute score-square energy exactly by signed rows and check the numerator mean and variance as integer identities:
```js
function fall(x,k){let y=1n;for(let i=0;i<k;i++)y*=BigInt(x-i);return y}
function bin(x,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(x-i+1)/BigInt(i);return r}
for(let q of [7,11]){
 let R=new Set(Array.from({length:(q-1)/2},(_,i)=>(i+1)**2%q)), count=0;
 for(let n=3;n<=q;n++){
  let Z=0n,Z2=0n,M=0n;
  for(let mask=0;mask<1<<q;mask++){
   let V=Array.from({length:q},(_,i)=>i).filter(i=>mask>>i&1);if(V.length!==n)continue;
   let z=0;for(let i of V){let s=0;for(let j of V)if(j!==i)s+=R.has((j-i+q)%q)?1:-1;z+=s*s}
   Z+=BigInt(z);Z2+=BigInt(z*z);M++;count++;
  }
  if(Z*BigInt(q-2)!==M*BigInt(n*(n-1)*(q-n)))throw Error("mean");
  let lambda=(q+1)/4;
  // Var of unnormalized score-square numerator n²E.
  let num=64n*bin(q,3)*BigInt(lambda*(q-2-lambda))*fall(n,3)*fall(q-n,3),den=BigInt((q-2)**2)*fall(q,6);
  if((M*Z2-Z*Z)*den!==M*M*num)throw Error("variance");
 }console.log(q,count);
}
```

## Cross-archive connections
- [Finite weighted Gram tomography](https://github.com/eliottcassidy2000/math/commit/863a412b4c1c1d9f8dc61afa79dea68381a721ad) explains why exact pair coverage supplies the harmonic cancellation.
- [Rare nonrigid orbit tilt](https://github.com/eliottcassidy2000/math/commit/ba73910579b7c9c25ba4c1019a5d10c0e05aa91b) motivates keeping the actual permitted loss in a finite sampling bank rather than using an independent-triple variance.
- [Marked path overlaps](https://github.com/eliottcassidy2000/math/commit/8f12b47148fbf77c84e5a74516c16a345123538b) are the named incidence mechanism behind the four intersection classes.

The peer's [rooted triangle gap identity](https://github.com/eliottcassidy2000/each-problem/commit/6851293d7088f488809a931a64573bb7f04fdc98) likewise ties local triangle geometry to a score deficit; the peer's [Paley deletion asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/13a20f95646ef0b745809cce1dd061225e84817d) supplied the original question. For arbitrary positive-fraction deletion the mean and variance here are not deterministic guarantees.
