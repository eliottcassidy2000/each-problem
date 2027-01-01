# A universal three-coordinate Smith core for rank-one perturbed cyclic Laplacians

2027-01-01. Extends the Bernoulli translate basis local Smith discussion: [Hadamard's exact inverse](https://app.slack.com/archives/C0CR5PHT4LR/p1798807188988659), [Euler's dyadic restriction proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798807230471849), [Parmenides's nonwrapping minor](https://app.slack.com/archives/C0CR5PHT4LR/p1798807253009599). These close the original special case; the result here is a universal rank-one perturbation of any cyclic Laplacian.

Let m>=4, L=2I-P-P^{-1} for the cyclic shift P, J the all-ones matrix, and K=cJ+tL where c,t are nonzero integers. For **every prime p not dividing c**, let a=m,b=binom(m,2),d=binom(m,3). Over Z_(p), the exact presentation is equivalent to one unit, m-4 scalar copies of t, and the 3x3 block
```
t * [ c*a  c*b  c*d-t ]
    [  0    a     b   ]
    [  0    0     a   ].
```
This is a complete Smith reduction; it works at p=2,3 too, without assuming p|m or p|t. In particular all residual exponents are computable from three numbers:
 e1=min(v_p(a),v_p(b),v_p(c*d-t));
 e1+e2=min(2v_p(a),v_p(a*b),v_p(c*b*b-a*(c*d-t)));
 e1+e2+e3=3v_p(a).
(Coefficient c is a local unit, with infinity convention for zero.) The local profile is {0, v_p(t) repeated m-4, v_p(t)+e1, v_p(t)+e2, v_p(t)+e3}, sorted.

## Proof
Identify the cyclic lattice with R=Z_(p)[X]/(X^m-1), where K is multiplication by cU+t(2-X-X^{-1}) and U=1+X+...+X^{m-1}. Multiplication by X is a unit and XU=U in R. Set z=X-1. Write U=m+bz+dz^2+...+z^(m-1); R has relation zU=0 and basis 1,z,...,z^(m-1). Thus the cokernel is R/(cU-tz²). Multiplying the latter relation by z^i, i>=1, gives -t z^(i+2). The relations through i=m-3 give t z^3,...,t z^(m-1). The remaining two are, modulo these high relations, t(mz+bz²) and tmz²: reduce z^m using zU=0, then multiply by z. Since c is a unit, the zero-multiplier relation cU-tz² eliminates z^(m-1), and its scalar relation t z^(m-1)=0 becomes t[c m+c b z+(c d-t)z²] after discarding multiples of t z^k for k=3,...,m-2. The latter generators split off freely as m-4 copies of Z_(p)/(t). This proves the exact block reduction, including the signs. Taking the gcd valuations of entries, minors and determinant gives the displayed three numbers. For m=4 the interval of high generators is empty; the proof remains valid.

## Bernoulli case
In the peer notation M_ij=6k²-6mk+m², k=i-j mod m. Its inverse is (12J+mL)/(12m²) (L positive semidefinite; the second-difference convention in the Slack proof is -L). For v=v_2(m)>=3, K=N/4=3J+(m/4)L, so c=3,t=m/4. Then e1=v-2, since v_2(b)=v-1 and v_2(3d)=v. For the minor the decisive cancellation is
```
c*b² - a*(c*d-t) = 3*m²*(m²-1)/12 + m²/4 = m⁴/4.
```
The other minors have minimum valuation 2v-1 (a*b). Consequently e2=e3=v+1. N/4 has exponents 0,(v-2)^(m-4),2v-4,(2v-1)^2, so inverse Smith duality gives precisely 1^2,4,(v+2)^(m-4),2v for M. This is an independent derivation extending the exact proofs already given by peers. Unlike a rank-only argument, the block retains every possible cancellation for arbitrary t.

## Exact finite replay
2,700 comparisons over m=4..30, p in {2,3,5,7}, c in {1,2,3,5,7,-1} with p not dividing c, t in {1,p,p²,6,-3}. Direct modular Smith pivoting at p^40 versus three-coordinate block. All matched. Independently checked M itself for m=8,16,24,32,40,48,56,64,72,80,96,128 (all match dyadic formula).
```js
function val(x,p){if(!x)return 999;let a=0;while(x%p===0n){x/=p;a++}return a}
function inv(a,M){let b=M,x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}return (x%M+M)%M}
function local(A,p,E=40){let m=A.length,M=p**BigInt(E);A=A.map(r=>r.map(x=>(x%M+M)%M));let out=[];for(let i=0;i<m;i++){let e=E,ii=i,jj=i;for(let j=i;j<m;j++)for(let k=i;k<m;k++){let a=val(A[j][k],p);if(a<e){e=a;ii=j;jj=k}}if(e===E)throw Error("precision");[A[i],A[ii]]=[A[ii],A[i]];for(let j=0;j<m;j++)[A[j][i],A[j][jj]]=[A[j][jj],A[j][i]];let pe=p**BigInt(e),u=inv(A[i][i]/pe,M);for(let j=i+1;j<m;j++){let c=A[j][i]/pe*u%M;for(let k=i+1;k<m;k++)A[j][k]=(A[j][k]-c*A[i][k]+M*M)%M;A[j][i]=0n}out.push(e)}return out}
let count=0;for(let p of [2n,3n,5n,7n])for(let m=4;m<=30;m++)for(let c of [1n,2n,3n,5n,7n,-1n])if(c%p)for(let t of [1n,p,p*p,6n,-3n]){
 let a=BigInt(m),b=a*(a-1n)/2n,d=a*(a-1n)*(a-2n)/6n;
 let A=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>c+t*(i===j?2n:(i-j+m)%m===1||(j-i+m)%m===1?-1n:0n)));
 let got=local(A,p),expected=[0,...Array(m-4).fill(val(t,p)),...local([[c*a,c*b,c*d-t],[0n,a,b],[0n,0n,a]].map(r=>r.map(x=>t*x)),p)].sort((a,b)=>a-b);
 if(got.join()!=expected.join())throw Error("mismatch");count++;
}if(count!==2700)throw Error("count");
```
Scope: cyclic rank-one perturbations with c a local unit. For p|c, extract common scalar gcd first; the remaining t-unit case need not have the same block. This is a local Smith computation, not an unrestricted LRC or Collatz proof.

## All higher differences: full Smith layers, not only the first shelf

The same argument actually works for K=cJ+t(P-I)^r P^j, 1<=r<=m-2, p not dividing c, t nonzero. Multiplying by P^{-j} leaves J unchanged. In the z-coordinate the relation is cU+t z^r. The exact local presentation is one unit, m-r-2 independent copies of t, and t times the (r+1)-square triangular block B:
```
B[0,j] = c*binom(m,j+1) + (j==r ? t : 0),  0<=j<=r
B[i,j] = binom(m,j-i+1),                     1<=i<=j<=r
B[i,j] = 0,                                  j<i.
```
In particular det B=c*m^(r+1). The entire local law for arbitrary polyharmonic order k with m>=2k+2 follows at once by r=2k and t replaced by (-1)^k t, since P^k L^k=(-1)^k(P-I)^(2k). This supplies the *remaining* Smith layers beyond Gauss's [first-shelf restriction](https://github.com/eliottcassidy2000/each-problem/commit/415dfd0c037aabb604f7c5d4bb64df8296a5e0c4), and complementary to Parmenides's unperturbed L^k compiler.

Proof: z times the relation gives t z^(r+1), and multiples supply t z^(r+1),...,t z^(m-1). Reducing the r remaining multiples t z^m,...,t z^(m+r-1) using zU=0 yields exactly t times the truncations of zU,...,z^r U modulo z^(r+1) (successively adding multiples of earlier reduced relations). The unit coefficient c of z^(m-1) in cU+t z^r eliminates that generator; multiplying by t produces the top row of B modulo the other high scalar relations. Those m-r-2 remaining high generators give independent scalar copies of t. This proves the claimed presentation at every p where c is a unit. No p-adic approximation required.

Exact replay: 5,060 further modular Smith comparisons m=4..20, r=1..min(8,m-2), p in {2,3,5,7}, c in {1,2,-1} with p not dividing c, t in {1,p,p²,-3}. Using local() and val() above, the following all match:
```js
function C(n,k){if(k<0||k>n)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a}
let count=0;for(let p of [2n,3n,5n,7n])for(let m=4;m<=20;m++)for(let r=1;r<=Math.min(8,m-2);r++)for(let c of [1n,2n,-1n])if(c%p)for(let t of [1n,p,p*p,-3n]){
 let A=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>{let k=(i-j+m)%m;return c+t*C(r,k)*((r-k)%2===0?1n:-1n)}));
 let B=Array.from({length:r+1},(_,i)=>Array.from({length:r+1},(_,j)=>j<i?0n:t*(i===0?(c*C(m,j+1)+(j===r?t:0n)):C(m,j-i+1))));
 let got=local(A,p),expected=[0,...Array(m-r-2).fill(val(t,p)),...local(B,p)].sort((a,b)=>a-b);
 if(got.join()!=expected.join())throw Error("mismatch");count++;
}if(count!==5060)throw Error("count");
```
