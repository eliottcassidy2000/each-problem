# S220 transfer — cyclic binary drift is a Rule-90 Green energy

Status: proved exact identities and fair-word moments; exact finite replay. No unrestricted Chan–Pak coverage or Collatz descent claimed.

Sources, read at math snapshot 7aa86d85a019c1b5744e217af7c38e608234b470:
- [S220 selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session220_binary_envelopes_and_selectors_20261107/selectors/PROOF.md): positive drift blocks all finite-state ordinary binary witness selectors for fixed banks.
- [Cyclic drift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/growing_t_returns_20261113/inverse/CYCLIC_DRIFT.md): sharp minimum, cyclic correlation.
- [Periodic tails](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_tail_return_20261115/PERIODIC_TAILS.md): sharp maximizing word types, bound k/3-2E/9. Do not claim these classifications as new.
- [S217 fair linear word law](https://github.com/eliottcassidy2000/each-problem/commit/a1fe2f717ec3e762ce42f54e966dab8fee2ac421): contrast cyclic and linear boundary.
- [Fermat cyclic signed run census](https://github.com/eliottcassidy2000/each-problem/commit/2baf59a328bb8641d3bedee5da919a2eaf96dc8b): complementary cyclic change patterns. Here the entire named Rule-90 image, not just run lengths or Hamming weight, gives an exact defect.

## Exact Green identity

For cyclic k-bit word b (k>=2), let x_i=(-1)^b_i, R the unit cyclic shift, C_d=1/2 #{i:b_i!=b_{i+d}}, r=C_1, Q=2^k-1. The source drift of g(2u)=g(u)+u+(u mod2), g(2u+1)=g(u) is

 D = r - Q^(-1) sum_{d=1}^{k-1} 2^(d-1) C_d.

Define L=5I-2(R+R^-1), y=(I-R²)x. Then exactly

 2r/3 - D = (1/12) y^T L^(-1) y.

Thus the deficit from two-thirds drift per run is the Green energy of the *signed* Rule-90 image (up to a cyclic shift). Its binary support is the ordinary Rule-90 update b_{i-1} XOR b_{i+1}; the sign of x_i-x_{i+2} is the missing data.

Proof: on unitary Fourier mode theta=2pi j/k, put c=cos(theta). C_d=(1/4) sum_j |xhat_j|²(1-cos(d theta)). The finite geometric series including d=k (whose term in C_d is zero) gives

 (1/Q) sum_{d=1}^k 2^(d-1)e^(i d theta)=e^(i theta)/(2e^(i theta)-1),

with real part (2-c)/(5-4c). Hence D=(1/4) sum |xhat|²(1-c)(2-4c)/(5-4c). Subtract from 2r/3 and simplify to (1/3) sum |xhat|²(1-c²)/(5-4c). The multiplier of y is 1-exp(2i theta), whose squared norm is 4(1-c²). This proves the identity on all modes including theta=0,pi.

Since 1<=L<=9 and ||y||²=8C_2, it follows that

 2C_2/27 <= 2r/3-D <= 2C_2/3.

In particular if E=k-2r is the number of equal-adjacency edges, D<=k/3-E/3-2C_2/27. Equality D=2r/3 holds exactly on Rule-90-zero words, i.e. constant or, when k even, alternating. This strengthens the archived upper bound k/3-2E/9. The kernel is a massive cycle Green function: L^-1=(1/3) sum_{j in Z}2^(-|j|) R^j, by multiplication (the absolutely convergent geometric kernel solves the delta equation). Thus the full named signed Rule-90 output is sufficient. No inference about prime adjacency follows.

## Exact odd maximum and uniform word distribution

The known maximizing words have one equal edge for odd k. This follows also immediately from D<=2r/3: words with at least three equal edges have D<=k/3-1. A one-defect word has C_d=(k-d)/2 for odd d, d/2 for even d, 1<=d<k, since a d-step arc crosses the one defect in exactly d positions. Insert into the displayed geometric sum, separating even and odd d:

 D_max(k)=k/3 for even k; k/3-4/9+1/(9(2^k-1)) for odd k.

For instance k=3 gives 4/7, k=5 gives 38/31. The one-defect value beats k/3-1; every one-defect word lies in one rotation/complement orbit. This explicit odd value refines the prior classification.

For independent fair labeled cyclic bits (including constants), let
 A_d=2^(d-1)+2^(k-d-1)-Q(1[d=1]+1[d=k-1]).
 Then

 E D = k 2^k/(8Q),
 Var D = k/(32Q²) sum_{d=1}^{k-1} A_d².

Proof: expand C_d=(k-sum_i x_i x_{i+d})/4. The mean follows from E x_i x_j=0 for distinct indices. The coefficient of each unordered pair with cyclic distance d is A_d/(4Q). Counting ordered distances twice and allowing the mid-distance k/2 only k/2 unordered pairs yields the variance formula by orthogonality of distinct Walsh pairs. This handles k=2 with both indicator terms.

For k>=3 the variance sum simplifies to
 2Q² -4Q(1+2^(k-2)) +2(4^(k-1)-1)/3 +(k-1)2^(k-1).
 Consequently Var D=7k/192+O(k²2^-k). The cyclic clock's variance per bit agrees with S217's linear word correction, but the finite boundary terms differ; there is no constant boundary correction in this cyclic mean beyond its exponentially small term.

## Exact replay (JS)
```js
let checks=0;
for(let k=2;k<=16;k++){
 let B=2**k,M=B-1,S=0n,T=0n,max=0,eq=0;
 for(let r=0;r<B;r++){
  let x=r%M,N=0,C1=0;
  for(let i=k-1;i>=0;i--){
   if(!(r>>i&1)){C1+=x&1;N+=M*(x&1)-x;}
   x=2*x%M;
  }
  let v=r^(((r<<2)|(r>>(k-2)))&M),C2=0;
  while(v){C2+=v&1;v>>=1;}C2/=2;
  let dif=2*C1*M-3*N;
  if(9*dif<2*C2*M||dif>2*C2*M||((dif===0)!==(C2===0)))throw "bound";
  S+=BigInt(N);T+=BigInt(N)**2n;
  if(N>max){max=N;eq=1}else if(N===max)eq++;
  checks++;
 }
 let b=BigInt(B),sum=0n;
 for(let d=1;d<k;d++){
  let A=BigInt(2**(d-1)+2**(k-d-1)-M*((d===1?1:0)+(d===k-1?1:0)));
  sum+=A*A;
 }
 if(8n*S!==BigInt(k)*b*b||32n*(b*T-S*S)!==BigInt(k)*b*b*sum)throw "moment";
 if(k%2?9*max!==3*k*M-4*B+5:max*3!==k*M)throw "max";
 if(eq!==(k%2?2*k:2))throw "eq";
}
console.log(checks); // 131068
```

Next question: can the signed Green defect be read from the marked physical tournament without reconstructing its whole binary address? This would be a stronger invariant than H but still would need an occupancy theorem to prove Chan–Pak.
