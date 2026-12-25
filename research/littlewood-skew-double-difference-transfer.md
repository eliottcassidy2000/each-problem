# Joint multiplicity law for a named difference and its double

A direct extension of the [single-difference law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a). Let G be finite abelian of odd order n, S uniform among skew sets, d nonzero of order l=2m+1, b=(n/l-1)/2. Write X=|S∩(S+d)|, Y=|S∩(S+2d)|.

On a paired noncentral coset choose its binary cyclic word and let h_i be the indicator that adjacent bits agree. The number X contributed by the pair is sum h_i. The number Y is sum 1[h_i=h_(i+1)] because equality at distance two is the equality of two consecutive transition marks. Every odd-weight h-word has exactly two preimages. The paired factor is therefore

P_l(z,w)=tr(M(z,w)^l)-tr(M(-z,w)^l), with M_ab=z^b w^[a=b], a,b in {0,1}.

On the central orbit use the first m bits and their complements. For m>=2, h has D=m-1 free bits. Its two multiplicities are X=sum h_i and Y=sum_{i=1}^{D-1}1[h_i=h_(i+1)]+1-h_D. The final term is the mirrored antipodal seam. The two possible first bits give the factor

C_l(z,w)=2 (1,z) M(z,w)^(D-1) (w,1)^T.

For l=3, set C_3=2 and Y=X in each paired orbit (2d=-d). The joint enumerator is exactly C_l P_l^b. At w=1 it recovers the published single-coordinate law; at z=w=1 it counts 2^((n-1)/2). This uses just two Markov states with a parity filter, not enumeration of the whole skew word.

## Covariance and the first mixed parity signature

For l>=5 the central covariance is -1/4: each adjacent equality is independent of any individual fair mark, and the terminal 1-h_D has covariance -1/4 with h_D. In paired words, the uniform odd-parity law agrees with independent fair bits on every proper subset; X and Y need at most three marks for any mixed term of degree two. Their covariance is zero. Consequently Cov(X,Y)=-1/4 for every l>=5, independent of n and b. For l=3, Cov(X,Y)=Var X=(n-3)/8.

Compare a single paired factor to a fictitious unconditioned uniform h-word, holding its central factor unchanged. A factorial mixed moment E[(X)_r (Y)_s] cannot detect parity if r+2s<l, since the product then sees fewer than l marks. The first possible total degree is m+1, and it occurs at r=1,s=m. In sign marks u_i=2h_i-1, odd weight means product u_i=+1. The only terms in X(Y)_m whose Walsh support is the entire cycle are one singleton and a matching of m disjoint adjacent pairs on its complement. For each singleton there is precisely one such matching; the m factors can occur in m! orders. Hence the exact discrepancy is +l m!/2^(m+1) on one paired orbit. For the full law compared to the central factor times b independent unconditioned paired factors, the first mixed discrepancy is b times that value, since all lower total moments match. Thus the divisor-order signature appears about twice as early in the joint histogram as in either single-coordinate histogram. No claim about Erdős extremizers follows.

## Replay
334,084 exact named-difference comparisons on cyclic orders 3,5,7,9,11,15,21,25,27. The DP retains (last mark, weight, equal-adjacency count), filters odd weight, and closes the cycle. The central formula is checked separately.
```js
function add(M,k,v=1){M[k]=(M[k]||0)+v}
function pair(l){let P={};for(let f of [0,1]){let D={[f+","+f+",0"]:1};for(let i=1;i<l;i++){let E={};for(let [k,v]of Object.entries(D)){let [a,x,y]=k.split(",").map(Number);for(let z of [0,1])add(E,[z,x+z,y+ +(a===z)].join(","),v)}D=E}for(let [k,v]of Object.entries(D)){let [a,x,y]=k.split(",").map(Number);if(x%2)add(P,[x,y+ +(a===f)].join(","),2*v)}}return P}
function central(l){let m=(l-1)/2,C={};for(let s=0;s<2**m;s++){let w=Array(l).fill(0);for(let i=1;i<=m;i++){w[i]=(s>>(i-1))&1;w[l-i]=1-w[i]}let x=0,y=0;for(let i=0;i<l;i++){x+=w[i]*w[(i+1)%l];y+=w[i]*w[(i+2)%l]}let h=[];for(let i=1;i<m;i++)h.push(+(w[i]==w[i+1]));let xx=h.reduce((a,b)=>a+b,0),yy=m===1?0:1-h[m-2]+h.slice(1).reduce((a,b,i)=>a+ +(b===h[i]),0);if(x!==xx||y!==yy)throw Error([l,s,x,y,xx,yy]);add(C,[x,y].join(","))}return C}
function conv(A,B){let C={};for(let [k,v]of Object.entries(A))for(let [j,u]of Object.entries(B)){let a=k.split(",").map(Number),b=j.split(",").map(Number);add(C,[a[0]+b[0],a[1]+b[1]].join(","),v*u)}return C}
function verify(n,d){let l=1,e=d;while(e){e=(e+d)%n;l++}let pred=central(l);for(let i=0;i<(n/l-1)/2;i++)pred=conv(pred,pair(l));let seen={};for(let s=0;s<2**((n-1)/2);s++){let w=Array(n).fill(0);for(let i=1;i<=(n-1)/2;i++){w[i]=(s>>(i-1))&1;w[n-i]=1-w[i]}let x=0,y=0;for(let i=0;i<n;i++){x+=w[i]*w[(i+d)%n];y+=w[i]*w[(i+2*d)%n]}add(seen,[x,y].join(","))}if(Object.keys({...pred,...seen}).some(k=>pred[k]!==seen[k]))throw Error([n,d]);return 2**((n-1)/2)}
let total=0;for(let n of [3,5,7,9,11,15,21,25,27])for(let d=1;d<n;d++)total+=verify(n,d);total
```

Archive bridges: [binary cut/cycle charts at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) motivates maintaining the parity filter rather than an unconditioned edge model; [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122) suggests checking factorial moments in increasing joint order; [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) motivates isolating the first full-support Fourier coefficient. The concrete result here is an exact joint distribution, not a homology calculation.
