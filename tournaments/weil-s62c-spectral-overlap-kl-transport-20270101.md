# S62c transfer: exact spectral distance asymptotics

Source [opus S62c](https://github.com/eliottcassidy2000/math/commit/011e523545c481360f9a882b6993086b2528d21c) reports numerical spectral entropy, KL and transport comparisons. The following analytic limits hold without numerical fits. They compare the energy measures or magnitude measures as explicitly defined, not the Hamilton path count.

Let n=2m+1 (n>=3) and c_j=cot(pi(j-1/2)/n), j=1,...,m. These are the positive skew singular magnitudes of the interval tournament, by the skew circulant Fourier transform. The normalized interval energy measure is P_j=c_j^2/(mn), since sum c_j^2=mn by the squared Frobenius norm. Let U_j=1/m (the DRT energy measure whenever a doubly regular tournament exists, in particular Paley at primes 3 mod 4). Define B=sum sqrt(U_j P_j), O=sum min(U_j,P_j)=1-TV(U,P).

**Exact reverse KL:** D(U||P)=(1-1/m) log n.
Indeed the product of c_j^2 is n, as the cosine factors equal sin(k*pi/n), k=1,...,m, with product sqrt(n)/2^m; the sine factors have product 2^-m (equivalently use the product of cos(k*pi/n), from the doubling permutation of residues up to sign). Thus D(U||P)=log n-(sum log c_j^2)/m. The forward KL is log m-H(P), a different statistic.

**Hellinger affinity and overlap:**
B=2/(pi sqrt(n)) [log n+gamma+log(4/pi)]+O(log n/n^(3/2));
O=4/(pi sqrt(n))-1/n+O(n^(-3/2)).
In particular the common squared spectral energy vanishes despite equal total norm.

For B, sum cot(x_j) by subtracting 1/x_j. The harmonic half-grid sum is sum_{j=1}^m 1/(j-1/2)=2H_(2m)-H_m=log n+gamma+log 2+O(1/n), while the smooth remainder has integral int_0^(pi/2)(cot x-1/x)dx=log(2/pi). Midpoint quadrature, including the half-step missing at the upper end, has O(1) error in the unnormalized sum. Divide by m sqrt(n).

For O let K be the number of j with c_j>sqrt(n), so K=(n/pi) arctan(1/sqrt(n))+O(1)=sqrt(n)/pi+O(1). Then O=K/m+sum_{j>K}c_j^2/(mn). The smooth remainder h(x)=cot^2 x-1/x^2 has integral -pi/2+2/pi. Subtract the lower collar of O(K) grid points from its full midpoint sum. Adding the reciprocal-square sum, use sum_{j>K}^infinity (j-1/2)^(-2)=1/K+O(K^-3) by midpoint integration. Subtract the same tail at m, and obtain
sum_{j>K} c_j^2 = n^2/(pi^2 K)-n/2+O(sqrt(n)).
Indeed the omitted reciprocal tail gives -n^2/(pi^2 m)=-2n/pi^2+O(1), exactly canceling the 2n/pi^2 part of the smooth integral. Hence O=K/m+n/(m pi^2 K)-1/(2m)+O(n^-3/2). The first two terms have minimum at K=sqrt(n)/pi, and an O(1) rounding shift changes their sum by O(n^-3/2) (the linear terms cancel). This supplies the displayed two-term asymptotic.

**Transport of actual magnitudes:** let M assign weight 1/m to each c_j/sqrt(n), and D be a point mass at 1 (normalized DRT magnitude). Then W_2(M,D)^2=2-2B exactly, since E_M x^2=1 and E_M x=B. Also
W_1(M,D)=1-[2/(pi sqrt(n))](2-gamma-log(4/pi))+O(n^-1).
For the latter use W_1=1-B+2(sum_{j<=K}c_j/(m sqrt(n))-K/m). The truncated sum is n/pi [log K+gamma+2 log2]+O(n/K^2+K^2/n). This follows from the half-grid harmonic expansion and cot x=1/x+O(x) on the short collar. Insert K=sqrt(n)/pi+O(1) and the formula for B. Thus W_1 approaches 1 while W_2^2 approaches 2: first-moment loss and fixed second-moment transport are distinct. The affinity logarithm reflects the half-order entropy threshold of the earlier interval spectrum note, whereas overlap has no logarithm.

Archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). Compare the independently developed [critical binomial chart](https://github.com/eliottcassidy2000/each-problem/commit/07b2804fe0b1d274070dc7ff55e91f3ba5a22f3f): identical total masses do not force uniform integrability at the critical observer.

Numerical corroboration, not used in the proof:
```javascript
const gamma=0.5772156649015329;let rows=[];for(let n of [7,11,19,101,1001,10001,100001,1000001]){let m=(n-1)/2,psum=0,B=0,O=0,K=0,prodlog=0,J=0,W1=0;for(let j=1;j<=m;j++){let c=1/Math.tan(Math.PI*(j-.5)/n),p=c*c/(m*n),u=1/m;psum+=p;B+=Math.sqrt(p*u);O+=Math.min(p,u);K+=u*Math.log(u/p);prodlog+=Math.log(c*c);if(c*c>n)J++;W1+=Math.abs(c/Math.sqrt(n)-1)/m;}let tar=2/(Math.PI*Math.sqrt(n))*(Math.log(n)+gamma+Math.log(4/Math.PI));if(Math.abs(psum-1)>1e-8||Math.abs(K-(1-1/m)*Math.log(n))>1e-8)throw Error('spectrum');rows.push([n,J,O*Math.sqrt(n),B*Math.sqrt(n),K,B-tar,W1])}text(rows)
```
At n=1,000,001, sqrt(n)*O=1.272241320924123, consistent with 4/pi-1/sqrt(n); sqrt(n)*B=9.316488766106769, W_1=.9992480114141493. 
