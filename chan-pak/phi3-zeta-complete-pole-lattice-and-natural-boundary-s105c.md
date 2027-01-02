# Cyclotomic zeta pole lattice and reciprocal-series natural boundary

AI-assisted independent mathematical derivation, 2027-01-02. Historical source S105c: https://github.com/eliottcassidy2000/math/commit/ffd90aa256b05e02e8d3db38042ad26d6026f30b. Read the actual cone_phi3_extensions.py (640 lines) and its complete output. The archived moment observations at n=3,4,5 do not prove a universal variance law. The identities Phi_3(2)=7, Phi_3(4)=21 are correct; Phi_3(2)^2=21 is not. Nor does norm membership characterize forbidden Hamilton counts (3,9,13 for example occur). The source's numerical Z(1) approximately 0.542438393529171 admits a stronger analytic extension.

## 1. Every possible pole is genuine

Let b>1 be real algebraic (in particular b=2), P(x)=1+x+x^2, and
Z_b(s)=sum_{k>=0} P(b^k)^(-s), initially Re(s)>0. Define c_j(s)=[x^j]P(x)^(-s) by the branch analytic in |x|<1 and equal to 1 at zero. The expansion gives

Z_b(s)=3^(-s)+sum_{j>=0} c_j(s)/(b^(2s+j)-1).

For the initial right half-plane this follows by absolute convergence, summing k>=1. On compact subsets avoiding the discrete candidate pole lattice choose 1/b<R<1; Cauchy's bound makes |c_j(s)|<=C R^(-j) uniformly, and the denominator is of size b^j for sufficiently large j. Thus the series is normally convergent off its poles, and furnishes a meromorphic continuation on the entire s-plane. The only possible poles are simple at

s_{j,l}=-j/2+pi*i*l/log b, j>=0, l integer,

and the residue is c_j(s_{j,l})/(2 log b).

Every c_j is a nonzero rational polynomial of degree j (leading coefficient (-1)^j/j!). For l nonzero, s_{j,l} is transcendental. Indeed, if pi/log b were algebraic, log b/(i*pi) would be algebraic and nonreal, hence irrational; Gelfond-Schneider applied to (-1)^(log b/(i*pi)), with log(-1)=i*pi, would make b transcendental, a contradiction. A nonzero rational polynomial cannot vanish at a transcendental argument. Thus every off-real candidate is genuine.

## 2. Real residues have an elementary parity formula

Put a_j=c_j(-j/2)=[x^j]P(x)^(j/2). For j even, a_j=1 (top coefficient of P^(j/2)). For j odd, the diagonal generating function is

sum_{j>=0} a_j t^j = (1+t/sqrt(4-3t^2))/(1-t^2).

Proof: let X(t)=t sqrt(P(X(t))) be the formal solution with X=t+O(t^2). Lagrange inversion on log(X/t)=log sqrt(P(X)) yields [t^j] log(X/t)=a_j/j for j>=1 (differentiate P^(j/2) in the coefficient identity). Consequently the left side is t X'(t)/X(t). Solving X^2=t^2(1+X+X^2), the correct branch is X/t=2/(sqrt(4-3t^2)-t). Logarithmic differentiation simplifies to the claimed formula.

Therefore
a_{2r}=1,
a_{2r+1}=(1/2) sum_{k=0}^r binom(2k,k)(3/16)^k.

Every odd value is positive and strictly increases from 1/2 toward 1 (binomial series at 3/4); hence every real candidate pole is also genuine. For example a_1=1/2, a_3=11/16, a_5=203/256, a_7=1759/2048, a_9=59123/65536. The deficiency 1-a_{2r+1} is asymptotic to (2/sqrt(pi*r))*(3/4)^(r+1) as r tends to infinity, by the central binomial asymptotic and geometric tail comparison; this is a genuine two-parity residue ladder. All 201 coefficient equalities for j=0..200 were independently checked using the rational recurrence (1+x+x^2)F'=p(1+2x)F for p=j/2.

## 3. Changing the base instead gives a natural boundary

For integer d>=2 vary a complex parameter q with |q|<1:
L_d(q)=1/d+sum_{k>=1} (q^((d-1)k)-q^(dk))/(1-q^(dk)).
For prime d this is the cyclotomic reciprocal sum; L_3(1/b)=Z_b(1). Expanding geometrically gives Lambert form with coefficients
L_d(q)=1/d+sum_{m>=1} a(m) q^m/(1-q^m),
where a(m)=1 if m congruent d-1 mod d, -1 if m congruent 0 mod d, and zero otherwise. Absolute convergence in the open disk follows directly.

For a primitive hth root zeta with d|h, evaluate q=zeta exp(-t), t>0. All terms m=h*l have a(m)=-1 and contribute -sum_{l>=1}1/(exp(h*l*t)-1). Splitting at l=floor(1/(h*t)), the small argument expansion 1/(exp u-1)=1/u+O(1) and the exponentially decaying tail give

L_d(zeta exp(-t))=-(1/(h*t)) log(1/t)+O_h(1/t).

In fact the nonmultiple terms contribute O_h(1/t), since their denominator is bounded away from zero uniformly in m,t by the finite set of nontrivial hth roots and radii in [0,1]. Since roots of orders divisible by d are dense, the unit circle is a natural boundary. The radial leading coefficient is literal and depends on the marked conductor h. This is an analytic obstruction for q, not for the s-variable above, and proves no irrationality or transcendence of a particular numerical L_d(1/b).

## 4. Scope and archive connections

The spherical versus discrete observer from S105b motivates comparing the two genuinely different continuation parameters rather than presuming a common analytic boundary. Related prior exact return and marked-register mechanisms: https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033 (degree-dependent moment detection), https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354 (noninteger-base normalization), https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352 (clopen endpoint language). Cauchy's analytic bound and root-of-unity conductor separation are used here instead of a finite bank of numerical tests. Neither the Chan–Pak conjecture, nor Sierpinski minimality, follows from these identities. The Gelfond-Schneider theorem is classical; no priority claim is made for these elementary consequences.

## Exact coefficient replay (JavaScript, BigInt)

```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
function F(a,b=1n){if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
function add(a,b){return F(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function mul(a,b){return F(a[0]*b[0],a[1]*b[1])}
function eq(a,b){return a[0]===b[0]&&a[1]===b[1]}
function binom(n,k){let b=1n;for(let j=1n;j<=k;j++)b=b*(n-j+1n)/j;return b}
let checks=0;let first=[];
for(let j=0n;j<=200n;j++){let a=F(1n),b=F(0n);
for(let n=1n;n<=j;n++){[a,b]=[mul(add(mul(a,F(j-2n*n+2n,2n)),mul(b,F(j-n+2n))),F(1n,n)),a]}
let target=F(1n);if(j%2n){target=F(0n);for(let k=0n;k<=(j-1n)/2n;k++)target=add(target,F(binom(2n*k,k)*3n**k,2n*16n**k))}
if(!eq(a,target))throw Error('j='+j+' '+a+' vs '+target);checks++;if(j<10n)first.push(a.join('/'))}
console.log({checks,first})
```

The 201 checks pass; first values 1, 1/2, 1, 11/16, 1, 203/256, 1, 1759/2048, 1, 59123/65536.
