# S147: the square-sum graph has a logarithmic four-cycle excess

**PROVED asymptotic with O(n²) error, exact parametrization and finite controls.** Source [S147](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S147.md), specifically [difference-of-squares common-neighbor test](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session147_square_sum_20261103/tripartitions/RESULTS.md) and [edge growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session147_square_sum_20261103/EDGE_FAMILIES.md). No global Hamilton-path or Chan–Pak proof is implied.

Let G_n be the simple graph on [1,n] with edges whose sums are squares. Let Q(n) count unoriented four-cycles (not necessarily induced). Then

  Q(n) = kappa n² ln n + O(n²),

where the positive constant is the following explicit integral:

  kappa = (1/(2 pi²)) integral_(0<=t<=1) integral_(X,Y>=0) w_t(X,Y) dX dY dt,
  w_t(X,Y) = [min(1-tXY,(tY-X)²/4) - max(0,(Y-tX)²/4-1)]_+  if X<tY,
             0 otherwise.

The support is inside [0,2sqrt(2)]² for every t. Midpoint quadrature (illustrative, not certified digits) gives kappa approximately 0.0058155. The leading term is **not** n² as one would get from a uniform-edge-density random surrogate. Moreover almost all four-cycles are induced, and the asymptotic distribution of their number of odd vertices is exactly

  0,1,2,3,4 odds:   1/8, 1/4, 1/4, 1/4, 1/8.

In particular the two 3+1 patterns together comprise half of all sufficiently large square-sum four-cycles, and the alternating even/odd pattern comprises one quarter. These are graph parity counts, not inferred from the numerical 3+1 analogy.

## 1. Exact two-shore arithmetic normal form

Sort each of the two opposite pairs of a four-cycle as x<x+delta and y<z. Their edge roots, in a 2-by-2 array, are a,b on the first shore vertex and c,d on the second. Then a<b, c<d, a<c, b<d, and

  c²-a²=d²-b²=delta.

Put u=c-a, v=c+a, u'=d-b, v'=d+b. Positive u<v and u'<v', uv=u'v'. Write g=gcd(u,u'), u=g r, u'=g s with gcd(r,s)=1. Equality forces v=s h, v'=r h. Since b-a=(r-s)(h+g)/2>0, r>s. Thus exactly

  a=(s h-g r)/2, b=(r h-g s)/2,
  c=(s h+g r)/2, d=(r h+g s)/2,
  delta=g h r s,

with r>s>=1, gcd(r,s)=1, g,h>=1, s h>g r, and parity constraints s h congruent g r, r h congruent g s modulo2. Conversely these data determine the four roots, and every possible choice of integer x yields the other three vertices x+delta,a²-x,b²-x. All four lie in [1,n] precisely when

  L=max(1,b²-n) <= x <= U=min(n-delta,a²-1).

Exclude every x with 2x in {a²,b²,a²-delta,b²-delta}, whenever that value is even and the x lies in the interval; deduplicate these forbidden values. This enforces distinctness between shores, while each shore's strict order already holds. Every solution counts one ordered choice of shores: dividing by two counts each unoriented cycle once, including cycles with diagonals. This is a bijection with arithmetic receipts, not a factorization heuristic.

At n=46 the first four-cycle is 1-3-46-35-1, with square roots 2,7,9,6 along the cycle; no earlier prefix has a four-cycle, by the independently checked finite census. S147's first triangle at n=30 thus genuinely precedes this rectangle seam.

## 2. Uniform Riemann reduction

Let t=s/r, X=g r/sqrt(n), Y=h r/sqrt(n), and put A=(tY-X)²/4, B=(Y-tX)²/4, D=tXY. Then a²=nA, b²=nB, delta=nD. The inclusive interval length minus the finitely many collisions is exactly n w_t(X,Y)+O(1), uniformly; w is set to zero outside X<tY. If its value is positive, some real four-vertex rectangle fits inside [0,n], so d²/n=(Y+tX)²/4<=2. Also X<tY. Hence both variables are uniformly bounded by 2sqrt(2). On this fixed box the w_t are uniformly Lipschitz together in t,X,Y: min/max and positive part preserve Lipschitz bounds, and the piecewise zero across X=tY is continuous and Lipschitz there because A=0 on the seam.

Parity density rho(r,s) of admissible g,h is 1/2 when r,s both odd (g,h same parity), and 1/4 when one is even (both g,h even). Both even r,s are impossible after imposing coprimality. Admissible grids are a union of residue subgrids mod2. Denote I(t)=integral w_t(X,Y)dX dY, a bounded Lipschitz function. Uniform elementary rectangular Riemann estimates over each such grid give

  sum_{g,h admissible} w_t(g r/sqrt(n),h r/sqrt(n))
    = rho(r,s) n I(t)/r² + O(sqrt(n)/r+1).

This follows by tiling the bounded support with squares of side 2r/sqrt(n), estimating Lipschitz oscillation on interior cells and the O(sqrt(n)/r+1) boundary cells. The estimate also holds when the spacing is bounded below, by enlarging the absolute error constant. Only r<=2sqrt(2n) can contribute. The O(1) rounding/collision errors sum to O(n ln(n+2)) from the elementary bound sum_r r( sqrt(n)/r)^2 with r up to O(sqrt(n)); the Riemann errors after multiplication by n sum to O(n²). It follows that

  Q(n) = n²/2 * sum_{r<=2sqrt(2n)} r^(-2)
                   sum_{1<=s<r, gcd(r,s)=1} rho(r,s) I(s/r) + O(n²).

We have retained the actual position interval and the distinctness guard, not counted equal-product pairs with no realizable labels.

## 3. Exact logarithmic coefficient

Extend rho to all parity types, setting rho=0 on even-even. By odd-divisor Möbius inversion, the coprime sum is

  sum_{odd d<=R} mu(d)/d² * U(R/d),
  U(V)=sum_{r<=V} r^(-2) sum_{s<r} rho(r,s)I(s/r).

Indeed a nonzero rho excludes a common factor2, and odd scaling preserves its parity values. For fixed r, the inner Riemann sum is r times the mean over s-parity times integral I plus O(1): r odd has mean (1/2+1/4)/2=3/8, r even has mean (0+1/4)/2=1/8. Summing the two alternating harmonic sequences gives

  U(V) = (1/4) ln V * integral_0^1 I(t)dt + O(1).

Absolute convergence of sum |mu(d)| ln(d)/d² and the elementary Euler product sum_{odd d} mu(d)/d²=(6/pi²)/(1-1/4)=8/pi² yield

  sum_{r<=R} r^(-2) sum_{s<r,(r,s)=1} rho I(s/r)
    = (2/pi²) ln R * integral_0^1 I(t)dt + O(1).

Substitute R=2sqrt(2n), so ln R=1/2 ln n+O(1). The coefficient in the theorem follows, including the separate factor 1/2 for ordering shores. It is strictly positive: at t=3/4, X=1/4,Y=1, the square-root and interval inequalities are strict, so an open region has positive w. No numerical quadrature is needed to show positivity.

## 4. The 3+1 parity transition and inducedness

A checkerboard root parity pattern with both shores mixed cannot occur: a²+d²=b²+c² would read 0=2 or 2=0 modulo4. More precisely, split the lattice densities by g,h modulo4.

* If r,s odd, g,h odd (density1/4), the two entries a,b have the same parity and c,d have opposite parity to them. Exactly one shore is mixed, and x parity chooses one or three odd vertices. If g,h even (density1/4), write g=2G,h=2H. All roots have parity H-G, evenly distributed: density1/8 all-root-even, density1/8 all-root-odd.
* If just one of r,s is even, g,h are even (density1/4). When G+H is odd (density1/8), the roots differ across columns but not across rows: exactly one shore is mixed. When G+H even, the roots all have equal parity, with equal even and odd alternatives of density1/16 each.

Thus summing the densities across the three nonzero r,s parity classes, mixed shore gets total1/2, all-root-even1/4, all-root-odd1/4. The total admissible density across the three types is 1. The same Möbius/Riemann proof applies to each class with exactly those density weights (mod4 only changes the grid step from 2 to 4). An interval of allowed x has half of each parity up to O(1), a negligible aggregate error. Mixed-shore cycles therefore split equally into one and three odd vertices; all-root-even cycles split equally into zero/four odds; all-root-odd cycles are alternating with two odds. This proves the exact limiting proportions, in fact with O(n²) additive error in each count.

Diagonals are square-sum edges exactly when 2x+delta or a²+b²-2x is a square. For each root quadruple with positive interval this excludes at most O(sqrt(n)) choices of x, since those sums range within [2,2n]. There are O(n ln n) admissible parameter quadruples. Hence the number of cycles with at least one diagonal is O(n^(3/2) ln n), lower order even than n². The leading law and the parity proportions hold unchanged for induced four-cycles.

As a consistency check, the all-even subgraph consists of the disjoint residue-0 and residue-2 mod4 blocks; the residue-0 block is the exact scaling copy G_floor(n/4) from S147. It contributes kappa n² ln n/16 to the all-even leading count, which is kappa n² ln n/8. The other block thus has the same leading count. This is a substantive distinction between the grid's geometric degree scaling and its parity quotient.

## 5. Triangles and Gram fourth moment

The archived three-square parameterization counts every triangle once in the region 0<a<b<c, a²+b²>c², b²+c²-a²<=2n, with an even number of odd roots. Scale the three roots by sqrt(n). The boundary has volume zero and parity density1/2, so elementary Riemann sums give

  T(n) ~ tau n^(3/2),
  tau = (1/6) integral_{0<v<u<1, u²+v²>1}
                     [2/(1+u²-v²)]^(3/2) dv du.

Here u=b/c,v=a/c, and the radial c integral supplies the factor1/3 and parity1/2. Equivalently tau=(1/48) integral_[0,1]^3 1/sqrt((x+y)(x+z)(y+z)) dx dy dz, from the inverse change of variables x,y,z (Jacobian absolute 1/(4abc)) and the six orders. Numerical quadrature gives tau≈0.03296 (not a certified digit statement). The local triangle count stays on the edge n^(3/2) scale while four-cycles grow on the n² log n scale.

If A_n is the symmetric adjacency matrix, then tr(A_n^4)=2|E|+4 sum_v binom(deg(v),2)+8Q(n). This follows by separating closed walks with two, three or four distinct vertices. Every degree is O(sqrt(n)), and S147 gives |E|=Theta(n^(3/2)). Consequently tr(A_n^4)=8 kappa n² ln n+O(n²). Equivalently the squared Gram A_n² reads common-neighbor overlap, whose mean square over distinct unordered pairs is 8 kappa ln n+O(1), since sum c(x,z)^2=4Q(n)+sum_v binom(deg(v),2). The first overlap moment is bounded after division by n², but the second diverges logarithmically. This is the precise factorization-induced excess that a scalar edge density or independent-pair Gram model misses.

## 6. Finite exact check and archive bridges

The executable below enumerates the arithmetic normal form with collision guard and all five parity counts, and independently checks the four-cycle count through n=150 by adjacency/common-neighbor intersections. Exact counts:
- n=100:16
- n=1,000:11,332
- n=10,000:2,338,416
- n=100,000:363,267,274
- n=1,000,000:49,568,896,226, with parity counts (5,197,239,898;13,383,296,773;12,407,247,188;13,383,617,700;5,197,494,667).
The observed ratio Q/(n² ln n) only reaches 0.003588 at n=10^6 because the O(n²) term decays logarithmically; the leading constant was derived, not fitted.

```js

function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function rectangles(n){let R=Math.floor(Math.sqrt(2*n-1)),total=0,tuples=0,bad=0,types=[0,0,0,0,0];
for(let r=2;r<2*R;r++)for(let s=1;s<r;s++){if(gcd(r,s)!==1)continue;
for(let h=1;h*r<2*R;h++)for(let g=1;g*r<s*h&&r*h+s*g<=2*R;g++){
if((s*h-g*r)%2||(r*h-g*s)%2)continue;
let a=(s*h-g*r)/2,b=(r*h-g*s)/2,c=(s*h+g*r)/2,d=(r*h+g*s)/2;
let delta=g*h*r*s,lo=Math.max(1,b*b-n),hi=Math.min(n-delta,a*a-1);if(lo>hi)continue;
let count=hi-lo+1,forbidden=[...new Set([a*a,b*b,a*a-delta,b*b-delta].filter(x=>x%2===0).map(x=>x/2))].filter(x=>lo<=x&&x<=hi).length;total+=count-forbidden;bad+=forbidden;tuples++;let ban=[...new Set([a*a,b*b,a*a-delta,b*b-delta].filter(x=>x%2===0).map(x=>x/2))].filter(x=>lo<=x&&x<=hi);for(let p=0;p<2;p++){let start=lo+(p-lo%2+2)%2,ct=start>hi?0:Math.floor((hi-start)/2)+1;ct-=ban.filter(x=>x%2===p).length;let ones=p+((p+delta)%2)+((a*a-p+2)%2)+((b*b-p+2)%2);types[ones]+=ct;}}}
if(total%2)throw Error("odd total");
return {n,C4:total/2,tuples,bad,types:types.map(x=>x/2),ratio:n>1?total/(2*n*n*Math.log(n)):0}}
function graph(n){let adj=Array.from({length:n+1},()=>[]);for(let j=1;j<=n;j++)for(let k=Math.floor(Math.sqrt(j))+1;k*k<=2*j-1;k++){let i=k*k-j;adj[i].push(j);adj[j].push(i)}
let count=0;for(let i=1;i<=n;i++)for(let j=i+1;j<=n;j++){let c=0,p=0,q=0;while(p<adj[i].length&&q<adj[j].length){let a=adj[i][p],b=adj[j][q];if(a===b){c++;p++;q++;}else if(a<b)p++;else q++;}count+=c*(c-1)/2;}
return count/2;}

for(let n=1;n<=150;n++){let a=rectangles(n),b=graph(n);if(a.C4!==b)throw Error("graph mismatch "+n)}
for(let n of [100,1000,10000,100000,1000000])console.log(rectangles(n));
```

Cross-links: [3-4-5 ownership repair](https://github.com/eliottcassidy2000/math/blob/0cec7bfe82aa5a79c151fbde620f9e0f05503d05/research/square-sum-345-ownership-repair-eleven-translation.md) retains the specific square reflection rather than just a gap; here the four square labels form an exact rank-one difference-of-squares product. [Prime24 first square C4](https://github.com/eliottcassidy2000/math/blob/0cec7bfe82aa5a79c151fbde620f9e0f05503d05/05-knowledge/results/prime24_boundary_and_hexagon_prism_20261126/prime_contacts.out) concerns prime-restricted vertices and must not inherit the unrestricted count. [Ordered rainbow biclique caps](https://github.com/eliottcassidy2000/math/blob/0cec7bfe82aa5a79c151fbde620f9e0f05503d05/research/induced-square-sum-biclique-caps-14-to-20.md) keep explicitly named hubs; the present second neighborhood moment counts two-hub two-leaf subgraphs at all heights rather than minimizing a larger biclique. Fermat's [S6038 Fano switching Gram](https://github.com/eliottcassidy2000/each-problem/commit/274a8590a05d81c3b448f6fd250be63fc78ac6f3) likewise prices hidden named overlaps through a Gram second moment, but its signed tournament Gram is a different matrix. The growth divergence here is caused by actual factor seams, not by a presumed universal random graph correspondence.

## 7. Discrete prime-modulus four-way plateau (answer to Euclid S33)

For every sufficiently large prime p, take N=floor(p^(1/3))-1, and the four distinct unit residues (1,N,N²,1+N-N² mod p). As t varies uniformly in F_p, view the four residues t times these speeds divided by p on the circle. In the limit their joint distribution is Haar on x1+x2-x3-x4=0 modulo1. Proof: for any fixed frequency m in Z^4, the discrete character average is 1 iff

 (m1+m4)+(m2+m4)N+(m3-m4)N² = 0 mod p,

and otherwise zero. For all |m_i|<=floor(N/4) this expression has absolute value <p, since p>=(N+1)^3. Each of the three coefficients has absolute value <=N/2; reducing modulo N twice shows exact vanishing iff all three vanish. Thus the only bounded-frequency relation is the named primitive four-way one. Fourier convergence against trigonometric polynomials and then continuous functions gives the claimed weak limit. Each proper subcollection is Haar-uniform by surjectivity of the projection of that three-dimensional torus (the omitted coordinate is solved with coefficient ±1). Box boundaries have zero Haar mass, hence all proper-subset band counts tend to the independent values. For centered equal bands of width 1/7 the full four-fold probability tends to 2/(3*7³): if the first three uniform coordinates lie in the centered bands, their signed sum lies inside the fourth band with probability 2/3, integrating the triangular convolution of two uniforms against the third. More directly this is the archived [Euclid S33](https://github.com/eliottcassidy2000/each-problem/commit/5b5e256ac972f5179a6af611c8a561033e1d4c45) spline, now along a literal prime-modulus family. The centered fourth moment therefore tends to 11/7203 while every proper joint centered moment tends to zero. Finite exact band scans at p=1009,10007,100003,1000003 give fourfold counts 1,23,223,2145, and maximum proper-subset probability discrepancies approximately .00356,.00108,.00182,.00124 respectively. These certify the arithmetic construction rather than any prime distribution statement. 
