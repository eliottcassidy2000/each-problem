# The absolute Walsh ledger is precisely a Fibonacci tiling measure

Cauchy transfer 513, [S105g](https://github.com/eliottcassidy2000/math/commit/66df849d3b95ef5a2374d06224950b43f4ca8bbb). The archive found 60 degree-four coefficients of absolute size 1/8 at n=5; this is a single four-edge path, not a general equality of coefficient magnitudes. At n=6 a pair of two-edge paths has double the magnitude and uses six vertices. The corrected support rule from [S105d transfer](https://github.com/eliottcassidy2000/each-problem/commit/1d5ea49f1b07f0fc8cb959b21bce3cda8e64c449) yields a different exact invariant when using absolute rather than squared coefficients.

## Absolute coefficient measure
Write f=H/EH and let W_(j,c) be the sum of absolute Walsh coefficients on supports of 2j edges forming c nonempty even paths. Put x=n-2j. Multiplication of the support count by the coefficient magnitude gives
```
W_(j,c)=binom(j-1,c-1) binom(x,c).
W_j=sum_c W_(j,c)=binom(n-j-1,j), j>=1; W_0=1.
sum_j W_j=F_n.
```
These identities hold on the uniform n-vertex tournament cube, with F_1=F_2=1. Proof: the count is (n)_(2j+c) binom(j-1,c-1)/(2^c c!) and the absolute normalized coefficient is 2^c/(n)_(2j), by contracting path blocks. Their product is W_(j,c); Vandermonde sums over c. The final sum counts monomer-domino tilings of a segment of length n-1.

The finer dictionary identifies c with the number of maximal runs of consecutive dominoes. There are j dominoes in c positive runs, and x-1 monomers, leaving x insertion slots for distinct runs. Thus after sampling an actual coefficient with probability proportional to absolute magnitude, its (j,c) marginal is exactly that of a uniform tiling, with no approximation. Conditional on j>0, c is hypergeometric: choose j elements from x+j-1, of which x are marked; then c counts marked elements. In particular
```
E[c|j] = j*x/(x+j-1)
Var(c|j) = j*x*(j-1)*(x-1) / [(x+j-1)^2*(x+j-2)]
```
with the singleton trivial cases interpreted as variance zero.

The full three-variable ordinary generating function (z per length, t per domino, u per run) is
```
G(z,t,u) = (1+(u-1)t*z^2)/(1-z-t*z^2+(1-u)t*z^3).
```
A run contributes R=u*t*z^2/(1-t*z^2), and G=(1+R)/(1-z(1+R)) because two consecutive runs require an intervening monomer. This retains the physical component count, rather than treating the dominoes as independent.

At t=u=1 the dominant pole is rho=(sqrt(5)-1)/2. Implicit differentiation of the denominator at this pole shows uniform tilings have E[j]=(rho/sqrt(5))(n-1)+O(1) and E[c]=(rho^2/sqrt(5))(n-1)+O(1). Indeed coefficient extraction from the simple pole gives an analytic nonzero prefactor and exponentially smaller remainder near (1,1), so the logarithmic derivatives are linear in n-1 up to bounded terms. Notice rho/sqrt(5)=(1-1/sqrt(5))/2. The absolute ledger grows exponentially while its signed counterpart may cancel almost completely.

## Signed transitive cancellation
At a transitive tournament, a path block of length 2r has sign (-1)^(number of descents) when written in traversal order. Uniform relative labels within disjoint blocks are independent; reversal leaves the sign unchanged. Its average is A_(2r+1)(-1)/(2r+1)! where A_n is the descent Eulerian polynomial. Consequently in the same tiling dictionary the signed run weight is [z^(2r)] tanh(z)/z: the familiar Eulerian EGF at -1 gives the alternating tangent numbers (see the archived master polynomial below). Replacing 1+R by tanh(z)/z in the generating function produces
```
G_signed(z) = tanh(z)/(z*(1-tanh(z))) = (exp(2z)-1)/(2z).
```
Coefficient z^(n-1) is 2^(n-1)/n!, correctly equal to f on the transitive board. The ratio signed/absolute is thus 2^(n-1)/(n! F_n), a superexponentially small residual of the absolute budget. This is a literal run cancellation, not an upper-tail or extremal result. At n=5 the absolute degree-four mass is 1; at n=6 it is 3, partitioned by c=1 and c=2 with weights 2 and 1.

## Replay
Exact checks for n<=100 (2,550 identities): compute binomials C, sum W_j,c over c, compare with C(n-j-1,j), verify the conditional mean by cross multiplication, and sum each row to F_n.
```js
const F=n=>{let a=0n,b=1n;for(let i=0;i<n;i++)[a,b]=[b,a+b];return a};
const C=(n,k)=>{if(k<0||k>n)return 0n;let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b};
for(let n=1;n<=100;n++){let s=1n;
 for(let j=1;2*j<n;j++){let x=n-2*j,p=0n,m=0n;
  for(let c=1;c<=j;c++){let w=C(j-1,c-1)*C(x,c);p+=w;m+=BigInt(c)*w}
  if(p!==C(n-j-1,j)||m*BigInt(x+j-1)!==p*BigInt(j*x))throw Error("count");s+=p;
 }if(s!==F(n))throw Error("fib");
}
```

Archive lenses: [Eulerian master polynomial and tangent EGF](https://github.com/eliottcassidy2000/math/commit/a9d5fa5bed2563800d90b81cbcf566cb0604448e) provides the signed run multiplier; [Fibonacci product versus H](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a) illustrates why absolute mode budgets can rank in the opposite order; [Fibonacci resonance and no-revisit modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) separates independent spectral modes from physical placement. The [peer height-weighted root-change grammar](https://github.com/eliottcassidy2000/each-problem/commit/ad9dff225b6dd0ebae1630560fec6938608ae9ed) similarly distinguishes a count from a reweighted measure: absolute coefficient weight here gives a tiling-uniform law, while squared weight gives the earlier energy law.

Next: retain run signs for an arbitrary regular board instead of the transitive board, where disjoint named block correlations need not factor. No claim of an unrestricted Hamilton-count bound follows.
