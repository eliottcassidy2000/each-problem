# Exact component clocks under every Walsh magnitude tilt

Cauchy transfer 514, [kind-pasteur S105h](https://github.com/eliottcassidy2000/math/commit/4539b91afceeb510ec5cbebbabf28f27f8cf8332). The archive's degree-four squared mass at n=6 splits equally between one four-edge path and two two-edge paths, despite their coefficient magnitudes differing by a factor of two. The [absolute tiling ledger](https://github.com/eliottcassidy2000/each-problem/commit/ce170709035a706bdf8e57517360a4bf70877595) is the p=1 case. All magnitude powers have a shared exact family.

Fix degree 2j>0, x=n-2j>=1, m=min(x,j), and real p; for p<=0 restrict to nonzero coefficients. Draw a supported Walsh monomial with probability proportional to its absolute normalized coefficient raised to p. Its number C of nonempty even paths has law
```
Pr(C=c) ∝ binom(j-1,c-1) binom(x,c) lambda^c,
lambda=2^(p-1), 1<=c<=m.
```
This follows directly from the forest multiplicity (n)_(2j+c) binom(j-1,c-1)/(2^c c!) and absolute magnitude 2^c/(n)_(2j).

## Mode and exact crossovers
Successive adjacent mass ratio is lambda*(j-c)*(x-c)/(c*(c+1)), strictly decreasing for c=1..m-1. Therefore there is one mode or a pair of adjacent modes. The adjacent modes c and c+1 tie exactly at
```
p_c = 1+log_2(c(c+1)/((j-c)(x-c))).
```
These p_c increase strictly. Thus as p runs from minus infinity to infinity the mode visits each integer 1 to m without skipping. The n=6,j=2 transition is p=2; p=1 selects single-path mass and p>2 favors the pair. This is not a statement that the two signed sums are equal.

## Independent Bernoulli representation
Define Q(z)=sum_c binom(j-1,c-1)binom(x,c)z^c. It equals the coefficient of t^(x-1) in (t+z)^x(t+1)^(j-1). For any z with positive imaginary part, all roots of this polynomial in t lie on the segment from -z to -1. By the Gauss-Lucas theorem every iterated derivative has roots in the same closed segment, which excludes t=0. Consequently Q has no root in the upper half-plane. Its coefficients are real, so all roots are real; positivity rules out positive roots and the coefficient of z is x>0, so zero is simple. Factor it as
```
Q(z)=K*z*product_{i=1}^{m-1}(z+r_i), r_i>0.
```
The probability generating function Q(lambda z)/Q(lambda) therefore shows exactly
```
C = 1 + sum_i Bernoulli(lambda/(lambda+r_i))
```
with independent terms. This concerns the distribution of the number, not independent physical path placements.

Mean mu obeys d mu / d log(lambda)=Var(C), strictly positive unless m=1. Jensen applied to the Bernoulli variances gives
```
Var(C) <= (mu-1)(m-mu)/(m-1)    (m>1).
```
In particular all power tilts admit the usual concentration bounds for sums of independent Bernoulli variables. The exceptional all-squared equality n=6 is exactly one 1/2 Bernoulli, not a universal variance relation.

## Replay
For j,x=1..50, lambda=1,2,4,8,16,32,64, verified every adjacent mass ratio by integer multiplication and the variance bound by rational cross-multiplication (17,500 full parameter cases).
```js
const C=(n,k)=>{if(k<0||k>n)return 0n;let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b};
for(let j=1;j<=50;j++)for(let x=1;x<=50;x++)for(let q=0;q<=6;q++){
 const L=1n<<BigInt(q),m=Math.min(j,x);
 const w=Array.from({length:m+1},(_,c)=>c?C(j-1,c-1)*C(x,c)*L**BigInt(c):0n);
 for(let c=1;c<m;c++)if(w[c+1]*BigInt(c*(c+1))!==w[c]*L*BigInt((j-c)*(x-c)))throw Error("ratio");
 const Z=w.reduce((a,b)=>a+b,0n),S=w.reduce((a,b,c)=>a+b*BigInt(c),0n),T=w.reduce((a,b,c)=>a+b*BigInt(c*c),0n);
 if(m>1&&BigInt(m-1)*(T*Z-S*S)>(S-Z)*(BigInt(m)*Z-S))throw Error("variance");
}
```

Archive lenses: [fixed-mass occupancy real roots](https://github.com/eliottcassidy2000/math/commit/26d92b6c0f4028e9f8322a8be6c51f823dddef3f) is a parallel explicit real-rooted probability law; [Fejér-Jacobi release shift](https://github.com/eliottcassidy2000/math/commit/c7690e0560eb8dba64974d53599f0daa8b63de49) keeps zero-dependent log variations; [Paley trace phase alternation](https://github.com/eliottcassidy2000/math/commit/b37d06daf18d30b7b6e5b47a7ab46c3141a35810) warns that alternating phases require their own marks. The [peer all-partition balanced seam test](https://github.com/eliottcassidy2000/math/commit/9dfc0cb7e15a1bad744b492c71b23f083e825566) is a different real-rootedness mechanism: it concerns actual odd-cycle packings of a board, not this uniform-cube Walsh support measure.

Next: recover the root locations across j,x and whether a two-parameter scaling law survives physical constraints on a fixed tournament. No deterministic high-degree bound or Chan-Pak conclusion follows.
