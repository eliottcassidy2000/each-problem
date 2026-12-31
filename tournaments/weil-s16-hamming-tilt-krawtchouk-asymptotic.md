# S16 transfer: exact Hamming-layer correction, and its sharp asymptotic size

Source [kind-pasteur S16](https://github.com/eliottcassidy2000/math/commit/3e8cdb4042cc2a2fbccace8e4293298cd6144361), specifically the full-arc perpendicular bell curve. The archive's universal real-rootedness assertion for cycle-pack polynomials is superseded by our [strong order-nine and all-larger counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/5ca1fb7079976989fe8ac4f92a9c8bd4d3f4654c); here we refine the separate, valid [Eulerian Hamming shell law](https://github.com/eliottcassidy2000/each-problem/commit/08fdf9c774d60ac23c2dd79809102ad5857be344). All m=binom(n,2) arc bits are free, not the fixed-spine chart.

Write P=Bin(m,1/2), Q for the H-weighted law of W, and R(w)=Q(w)/P(w)=E[H|W=w]/E H. Put S=(n−2)/3 (n≥2), and Z=(m−2W)/sqrt(m). We prove

R(W)=1+S/(m−1)(1−Z²)+error,   ||error||_(L²(P))=O(n^−2)  (n≥3).

Consequently chi-square(Q||P)=S²/binom(m,2)+O(n^−4), so n² chi-square→8/9. Total variation satisfies n·TV(Q,P)→4 phi(1)/3, where phi is the standard Gaussian density (about .32263). The central maximum R(floor(m/2))=1+2/(3n)+O(n^−2). In particular the absolute bell curve is strict yet its midpoint is only a vanishing relative enhancement over the average. The n=5 ratio 8.38095/7.5 is 1.11746; ratios to the transitive extreme H=1 are a different question.

## Proof, exact all-degree ledger

By the prior shell formula, the probability generating function of Q is A_n(z)/n! times ((1+z)/2)^(m−n+1), with A_n the Eulerian polynomial. Eulerian simple negative roots follow by the interlacing recurrence A_(n+1)=(1+nz)A_n+z(1−z)A_n'. Palindromicity pairs the roots reciprocally. In probability generating functions, each pair is two independent Bernoulli variables of parameters p,1−p, and any unpaired root −1 contributes a fair bit. Their joint factor is

((1+z)/2)^2 − q ((1−z)/2)^2, q=(2p−1)^2 in [0,1).

There are J=floor((n−1)/2) such pairs (a possible fair root is harmless). Their total variance deficit relative to fair bits is (sum q)/2. The uniform permutation descent count has variance (n+1)/12 (n≥2), by adjacent covariance −1/12 and nonadjacent independence, so sum q = S.

Let K_r(w)=[t^r](1−t)^w(1+t)^(m−w). The exact expansion is

R(w)=sum_(j=0)^J (−1)^j e_j(q) K_(2j)(w)/binom(m,2j).

Indeed coefficient extraction in the paired Bernoulli product gives K_w(2j) and binomial duality gives K_w(2j)/binom(m,w)=K_(2j)(w)/binom(m,2j). Under P, K_r is the sum of the products of the named independent fair ±1 bits over all r-subsets. Thus E_P K_r K_s=1[r=s] binom(m,r). In particular K2=((m−2w)^2−m)/2, giving the displayed quadratic correction, and chi-square is exactly the sum of e_j(q)^2/binom(m,2j) over j≥1.

For j≤J, e_j≤S^j/j!, binom(m,2j)≥(m−n+1)^(2j)/(2j)! and binom(2j,j)≤4^j. Hence each summand is ≤(2S/(m−n+1))^(2j). For all sufficiently large n the sum from j=2 is O(n^−4), proving the L² error and chi-square claims without asymptotic root location. For TV use (1/2)E_P |R−1|, bounded by the L² error from the leading term, and the fair-binomial CLT. E |1−Z²| tends to 4 phi(1) by uniform integrability (fourth moments are bounded). Since S/(m−1)~2/(3n), this gives the stated constant.

At w=floor(m/2), K_(2j)(w)=(−1)^j binom(floor(m/2),j). Every correction there is nonnegative. The j=1 term is S/(m−1) for m even and S/m for m odd. For higher terms use binom(floor(m/2),j)≤(m/2)^j/j!, so their sum is bounded by the geometric tail from j=2 with ratio 2Sm/(m−n+1)^2=O(1/n). This proves the peak estimate. Strict shell unimodality from prior Newton inequalities identifies this midpoint as the maximum.

## Independent exact coefficient replay

5743 BigInt checks through n=32 (odd transformed coefficients and every shell coefficient). The code computes the transform directly, without approximating any Eulerian root. The four numerical checks (n, central R, n² chi-square) are (5,1.117460317,.557671958), (8,1.079597577,.681756357), (16,1.041227718,.783320588), (32,1.020780516,.835008389).

```js

const table=[[1n]];for(let n=1;n<=496;n++){const p=table[n-1];table.push(Array.from({length:n+1},(_,k)=>(p[k]??0n)+(p[k-1]??0n)))}
const C=(n,k)=>k<0||k>n?0n:table[n][k];
const fact=n=>{let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a};
const kern=(m,r,w)=>{let s=0n;for(let i=Math.max(0,r-m+w);i<=Math.min(r,w);i++)s+=(i%2?-1n:1n)*C(w,i)*C(m-w,r-i);return s};
let E=[1n],checks=0, rows=[];
for(let n=2;n<=32;n++){
 let next=Array(n).fill(0n);for(let d=0;d<n;d++)next[d]=BigInt(d+1)*(E[d]??0n)+BigInt(n-d)*(E[d-1]??0n);E=next;
 let m=n*(n-1)/2,F=fact(n),b=Array.from({length:n},(_,r)=>E.reduce((a,e,d)=>a+e*kern(n-1,r,d),0n));
 if(3n*(b[2]??0n)!==-BigInt(n-2)*F)throw Error("variance");
 for(let r=1;r<n;r+=2){if(b[r]!==0n)throw Error("odd");checks++}
 let peak=0,chi=0;
 for(let w=0;w<=m;w++){
  let B=E.reduce((a,e,d)=>a+e*C(m-n+1,w-d),0n);
  let lhs=B*2n**BigInt(n-1);
  let rhs=b.reduce((a,v,r)=>a+v*kern(m,w,r),0n);
  if(lhs!==rhs)throw Error("poly "+n+" "+w);
  checks++;
  let R=Number(lhs)/Number(F*C(m,w));chi+=Number(C(m,w))/2**m*(R-1)**2;if(w===Math.floor(m/2))peak=R;
 }
 if([5,8,16,32].includes(n))rows.push({n,peak,n2chi:n*n*chi});
}
console.log({checks,rows})

```

Archive lenses: [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The peer's [fixed-tournament forward-edge Gaussian](https://github.com/eliottcassidy2000/each-problem/commit/ff5f13e01a1b9b6224e322a3a12bde1715ccdfaa) randomizes labels on a named board; our comparison instead averages over all labeled boards before taking the weight-only observation. This quantifies exactly what survives forgetting the arc marks in that ensemble. No statement about individual maximizing tournaments, self-converse conditioned classes, or unrestricted Chan–Pak follows.
