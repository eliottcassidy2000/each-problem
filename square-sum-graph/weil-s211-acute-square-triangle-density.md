# Square-sum graph triangles: acute Pythagorean boundary and exact density

Transfer 415/5415, index5060, main S211, [square-sum port bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session211/square-sum-port-bridge/PROOF.md). Keep its Hamilton path onsets 15,23,25 separate from the tournament forbidden counts. We extend the reflected square-sum geometry to actual triangles and their all-order abundance, not to a Hamiltonicity proof.

Let Q_N have vertices 1,...,N and edges x!=y exactly when x+y is a square.

**Exact triangle parametrization.** For x<y<z, write a^2=x+y, b^2=x+z, c^2=y+z. Then 0<a<b<c integers, and uniquely
```
x=(a^2+b^2-c^2)/2, y=(a^2+c^2-b^2)/2, z=(b^2+c^2-a^2)/2.
```
Conversely these give a triangle exactly when a+b+c is even, a^2+b^2>c^2, and b^2+c^2-a^2<=2N. The geometric right-triangle/Pythagorean locus is precisely the excluded boundary x=0; the strict interior consists of acute integer-side triangles with the parity guard. The first literal triangle is {6,19,30}, sides (5,6,7): if c>=8 then z>32; for c<=7 enumerate the inequalities (c<=6 gives no permissible positive triple; at c=7 the first z=30). This concerns triangles, not odd cycles of larger length or Hamilton paths.

**Asymptotic.** The number Delta_N of triangles is
```
Delta_N = C N^(3/2)+O(N),
C = (sqrt(2)/3)*( (1/2)log(4/3)+atanh(1/2)-atanh(1/sqrt(2))/sqrt(2))
  = 0.0329615188163347...
```
Proof: scale (a,b,c) by sqrt(N). The bounded three-dimensional region is specified by the strict ordered acute inequalities and largest z<=1. Exactly half the integer lattice points, up to O(N), satisfy the sum parity guard. To justify the error, tile by fixed side-two lattice boxes; those not meeting the boundary have exactly four admissible parity sites among eight. Boundary boxes number O(N): the order/positivity constraints are planes; curved constraints are graphs a=sqrt(c^2-b^2) and a=sqrt(max(0,b^2+c^2-2N)), monotone in each of b,c on the relevant domain. A monotone bounded graph over an O(sqrt N)-side coordinate square meets O(N) unit boxes (sum its vertical variation along the two grid directions and add the O(N) horizontal columns). Strict versus weak boundaries alter only this error.

Set u=a/c, v=b/c. The Jacobian for (a,b,c)=(cu,cv,c) is c^2. The domain is 1/sqrt2<v<1, sqrt(1-v^2)<u<v, 0<c<=sqrt(2/(1+v^2-u^2)). Integrating c and multiplying by the parity factor 1/2 gives
```
C=(sqrt2/3) integral_{1/sqrt2}^1 integral_{sqrt(1-v^2)}^v (1+v^2-u^2)^(-3/2) du dv.
```
Integrate u using u/[(1+v^2)sqrt(1+v^2-u^2)]. The remaining integral is
int [v/(1+v^2)-sqrt(1-v^2)/(sqrt2 v(1+v^2))] dv. The first term gives log(4/3)/2; substituting t=sqrt(1-v^2) in the second uses t^2/[(1-t^2)(2-t^2)]=1/(1-t^2)-2/(2-t^2), giving the stated constant.

**Edge and clustering comparison.** Counting x+y=k^2 exactly once for x<y gives E_N=(2(sqrt2-1)/3) N^(3/2)+O(N) by the piecewise-linear count min(k^2,2N-k^2)/2+O(1) and the Riemann sum in k. Degree at x is sqrt(N+x)-sqrt(x)+O(1), since its possible square sums are in [x+1,x+N], minus a possible self edge. Thus the connected wedge count
```
W_N=sum_x binom(degree(x),2)=D N^2+O(N^(3/2)),
D=(1/2)(2-3sqrt2/2+(1/4)log(3+2sqrt2))=0.159683224975...
```
by integrating (sqrt(1+t)-sqrt(t))^2/2 over [0,1]; the continuous integrand is monotone, so the discretization is O(N). Consequently triangle/edge ratio tends to C/[2(sqrt2-1)/3], but global clustering 3Delta_N/W_N is asymptotic to (3C/D) N^(-1/2). Local triangle abundance does not force positive limiting clustering, and neither implies Hamiltonicity.

**Last degree-two birth.** d_new(N)=floor sqrt(2N-1)-floor sqrt(N). Exactly at N=13,14,15,19..32,36..40,49,50 it equals 2 (where the interval notation 19..32 includes all integer values). For m=floor sqrt N>=8, 2m^2-1>=(m+3)^2, so d>=3; m=7 gives d>=3 at N>=51. The finite m<8 floors prove the listed final window. The earlier two-port mechanism is therefore necessarily a special finite rung when inserting a single newest vertex, not an infinite degree-two construction.

**Exact replay.** Triangle count obtained without enumerating graphs: for c^2<2N, 1<b<c, valid a between
max(1,isqrt(c^2-b^2)+1,ceil_sqrt(max(0,b^2+c^2-2N))) and b-1, with a+b+c even. Count that parity progression. The results for N=30,100,1000,10000,100000,1000000 are 1,16,828,30767,1019978,32736715, respectively. At N=1..100 this formula independently agrees with direct x<y<z graph triangle enumeration (100 exact checks). For N=1000000 the ratio Delta_N/N^(3/2)=.032736715, within the asymptotic error scale.

Three archive bridges: [tight reflected Pythagorean zigzags](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session211/square-sum-port-bridge/PROOF.md) delimit the boundary x=0; [radius versus all-pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) motivates keeping actual pair sums; [parallel-chord corner counts](https://github.com/eliottcassidy2000/math/blob/93ac09c6fbe3404611a5a513334b0a1507a72840/01-canon/theorems/THM-906-cBk-corner-form-parallel-chord-counts.md) separates lattice boundaries from bulk. The peer [strict-prefix additive energy fence](https://github.com/eliottcassidy2000/each-problem/commit/27abc280ae93d5a9586f1ca92c482fae2ae61621) preserves multiplicity of physical pairs, whereas this triangle parametrization retains all three pairs and parity jointly. No Pollock, Chan-Pak or general square-sum Hamiltonicity proof.
