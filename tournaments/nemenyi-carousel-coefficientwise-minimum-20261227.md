# Transfer 615 — S67c: a coefficientwise extremal theorem, not just Fibonacci rank

[Historical claim](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a): interval minimizes prod(1+Q) numerically. This holds coefficient by coefficient, for **all regular tournaments of odd order**, not only prime circulants.

Let T be regular on n=2m+1 vertices, signed skew matrix S=A-A^T. On 1-perp the eigenvalues of S are pairs +/- i z_i; z_i>=0. A=(J-I+S)/2 there, so actual squared adjacency magnitudes are Q_i=(1+z_i^2)/4. The characteristic polynomial det(tI-S)=t prod(t^2+z_i^2), with
`e_r(z^2)=sum_(|U|=2r) det(S[U])=sum_(|U|=2r) Pf(S[U])^2`.
Each Pfaffian has an odd number (2r-1)!! of terms, every term +/-1, hence is a nonzero odd integer. Therefore e_r(z^2)>=binom(n,2r).

The carousel attains all lower bounds at once. In vertex order 0,m+1,1,m+2,...,m-1,2m,m it is the transitive sign matrix switched by alternating diagonal signs. All even principal Pfaffians of the transitive matrix are 1 (expand first row and induct), and switching changes only sign. Hence for every j,
`e_j(Q(T)) >= 4^(-j) sum_(r=0)^j binom(m-r,j-r) binom(n,2r) = e_j(Q(I)) = binom(m+j,2j)`.
The last identity follows from the interval spectrum already identified as K_ij=min(i,j), or directly the Morgan-Voyce polynomial. More explicitly the generating polynomial is
`prod(1+xQ_i(I))=(1+x/4)^m sum_r binom(n,2r) (x/(4+x))^r`;
expanding gives the indicated binomials. This works without any primality hypothesis.

For a four-site tournament, |Pf|=3 precisely when it consists of a directed triangle plus a source or sink; all other cases have |Pf|=1. Let D count such cards. Then for every j>=2,
`e_j(Q(T))-binom(m+j,2j) >= 8*4^(-j)*binom(m-2,j-2)*D`.
Equality for any j>=2 therefore forces D=0. Every root's two shores are then transitive. Fix a root and sort each shore in its transitive order. Regularity forces the cross margins to be the consecutive staircase, hence its entries are uniquely forced (successively delete the row of all zeros and column of all ones). This is the carousel. The claim is vacuous for j>=2 if n=3. In particular, for x>0 the interval uniquely minimizes prod(1+xQ) among regular boards; at x=1 its minimum is F_n. This proves the spectral-product claim but is not a finite Hamilton-maximality proof.

## Exact census
For odd n=5,...,23 all 4092 orientations in total (sum 2^m for m=2,...,11) were checked by cyclic autocorrelation and integer Newton sums. All coefficients j>=2 have exactly phi(n) minimizers (the distinct scalar interval orientations). Data:
```json
{"5":{"base":["1","3","1"],"min":["1","3","1"],"witness":[],"ties":[4,4,4],"prodtie":4,"prodMin":"5","mw":0},"7":{"base":["1","6","5","1"],"min":["1","6","5","1"],"witness":[],"ties":[8,8,6,6],"prodtie":6,"prodMin":"13","mw":0},"9":{"base":["1","10","15","7","1"],"min":["1","10","15","7","1"],"witness":[],"ties":[16,16,6,6,6],"prodtie":6,"prodMin":"34","mw":0},"11":{"base":["1","15","35","28","9","1"],"min":["1","15","35","28","9","1"],"witness":[],"ties":[32,32,10,10,10,10],"prodtie":10,"prodMin":"89","mw":0},"13":{"base":["1","21","70","84","45","11","1"],"min":["1","21","70","84","45","11","1"],"witness":[],"ties":[64,64,12,12,12,12,12],"prodtie":12,"prodMin":"233","mw":0},"15":{"base":["1","28","126","210","165","66","13","1"],"min":["1","28","126","210","165","66","13","1"],"witness":[],"ties":[128,128,8,8,8,8,8,8],"prodtie":8,"prodMin":"610","mw":0},"17":{"base":["1","36","210","462","495","286","91","15","1"],"min":["1","36","210","462","495","286","91","15","1"],"witness":[],"ties":[256,256,16,16,16,16,16,16,16],"prodtie":16,"prodMin":"1597","mw":0},"19":{"base":["1","45","330","924","1287","1001","455","120","17","1"],"min":["1","45","330","924","1287","1001","455","120","17","1"],"witness":[],"ties":[512,512,18,18,18,18,18,18,18,18],"prodtie":18,"prodMin":"4181","mw":0},"21":{"base":["1","55","495","1716","3003","3003","1820","680","153","19","1"],"min":["1","55","495","1716","3003","3003","1820","680","153","19","1"],"witness":[],"ties":[1024,1024,12,12,12,12,12,12,12,12,12],"prodtie":12,"prodMin":"10946","mw":0},"23":{"base":["1","66","715","3003","6435","8008","6188","3060","969","190","21","1"],"min":["1","66","715","3003","6435","8008","6188","3060","969","190","21","1"],"witness":[],"ties":[2048,2048,22,22,22,22,22,22,22,22,22,22],"prodtie":22,"prodMin":"28657","mw":0}}
```
Replay:
```js
function coeff(n,S){let m=(n-1)/2,C=Array(n).fill(0n);for(let a of S)for(let b of S)C[(a-b+n)%n]++;let v=Array(n).fill(0n);v[0]=1n;let P=[0n],E=[1n];for(let k=1;k<=m;k++){let w=Array(n).fill(0n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)w[(i+j)%n]+=v[i]*C[j];v=w;P[k]=(BigInt(n)*v[0]-BigInt(m)**BigInt(2*k))/2n;let q=0n;for(let j=1;j<=k;j++)q+=BigInt((-1)**(j-1))*E[k-j]*P[j];if(q%BigInt(k))throw Error("Newton");E[k]=q/BigInt(k)}return E}
```
