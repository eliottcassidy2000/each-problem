# Localized Hadamard cycle sieve: no half-length prime factor 7 through 257 (S6027)

[Archive source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/target_core_selection_20261117/README.md) proves that a proper single disagreement cycle in a Hadamard overlay has s=2m with m odd, total order n=2m+2, and for each odd prime ℓ|m the integer norm of
D(m,z)=(2m−1+z)^2−4(2−z)
in Q(z), z=2cos(2π/ℓ), must be a square. It excludes ℓ=11 completely, ℓ=3 except m=3, and proves a nonexplicit finite bound for each fixed prime. We give an exact polynomial-time resultant compiler and certify the full **infinite multiple tails** for all 54 odd primes through 257, including {101,103,107,109} and 127.

## Result

The only norm-square survivors at any positive odd multiple m of any of those primes are (ℓ,m)=(3,3),(5,5), precisely the two small half-lengths already physically realized in the archive. Thus any other physical single-cycle switch must have every prime factor of m greater than 257. Its least possible half-length is at least 263 and its order at least 528. This is a necessary fence, not an assertion that order528 or any larger order is realizable.

In particular the ℓ=5 norm is Q²−40(m+1), Q=4m²−6m−9; for m≥8 it is strictly between (Q−1)² and Q², and m=5 gives 59². For ℓ=7 the norm is Q²−56(m+1)(2m+3), Q=8m³−16m²−22m+1. For m≥16 it is strictly between those squares; m=7 yields 3257633, between 1804² and 1805². The previous ℓ11 formula is reproduced.

## Efficient symbolic compiler

For k=(ℓ−1)/2, let S_0=2,S_1=z,S_(j+1)=zS_j−S_(j−1). Then the monic minimal polynomial fℓ=1+Σ_(j=1)^k S_j, because it vanishes on the k real conjugates z and has degree k. Write D=z²+bz+a with a=4m²−4m−7 and b=4m+2. Obtain fℓ mod D=A(m)+B(m)z by Horner reduction, updating A←f_i−aB, B←A_old−bB. The norm polynomial is exactly
N=Res(fℓ,D)=Res(D,fℓ)=A²−bAB+aB²,
since D is monic of degree2 and the product of the two roots is a, their sum −b. All quantities are integer polynomials in m. This avoids large resultant determinants or floating-point cyclotomic evaluations.

Its leading coefficient is 2^(2k). Compute the polynomial part Q of sqrt(N) at infinity by descending degree from q_k=2^k, determining each q_i so that the coefficient of m^(k+i) cancels in Q²−N. For all 54 tested primes the q_i are exactly integral, and R=Q²−N has degree k−1. Choose a power-of-two M with every coefficient of R(M+t) and (2Q−1−R)(M+t) nonnegative and strictly positive constant terms. This is a literal certificate for all m≥M: R>0 and 2Q−1−R>0 imply Q>0 and (Q−1)²<N<Q². Test the remaining positive odd multiples m<M using exact integer squares. No finite-size tournament enumeration enters this tail exclusion.

The certificate cutoffs were:
- 8: 3,5
- 16: 7
- 32: 11,13
- 64: 17,19,23
- 128: 29,31,37,41,43
- 256: 47,53,59,61,67
- 512: 71,73,79,83,89,97,101,103,107,109
- 1024: 113,127,131,137,139,149,151,157,163,167
- 2048: 173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257.

Exactly 172 finite residual multiple tests are needed after these infinite-tail certificates. Full reproducible code (BigInt coefficients, ascending degree):

```js
function trim(a){while(a.length>1&&a.at(-1)===0n)a.pop();return a}
function add(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n)))}
function neg(a){return a.map(x=>-x)}
function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return trim(c)}
function muls(a,s){return a.map(x=>x*s)}
function cycl(p){let S=[2n],T=[0n,1n],f=[1n];for(let j=1;j<=(p-1)/2;j++){f=add(f,T);[S,T]=[T,add([0n,...T],neg(S))]}return f}
function normfast(f){let A=[0n],B=[0n],a=[-7n,-4n,4n],b=[2n,4n];for(let i=f.length-1;i>=0;i--){[A,B]=[add(neg(mul(a,B)),[f[i]]),add(A,neg(mul(b,B)))]}
return add(add(mul(A,A),neg(mul(b,mul(A,B)))),mul(a,mul(B,B)))}
function shift(a,h){let r=[0n];for(let i=a.length-1;i>=0;i--)r=add(mul(r,[h,1n]),[a[i]]);return r}
function ev(a,m){return a.reduceRight((s,x)=>s*m+x,0n)}
function sqrt(n){let a=0n,b=1n;while(b*b<=n)b*=2n;while(b-a>1n){let c=(a+b)/2n;if(c*c<=n)a=c;else b=c}return a}
let total=0,survivors=[],cuts={};
for(let p=3;p<=257;p+=2){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0))continue;
 let N=normfast(cycl(p)),k=(p-1)/2,q=Array(k+1).fill(0n);q[k]=1n<<BigInt(k);
 for(let i=k-1;i>=0;i--){let num=(N[i+k]||0n)-(mul(q,q)[i+k]||0n),den=2n*q[k];if(num%den)throw Error("noninteger");q[i]=num/den;}
 let R=add(mul(q,q),neg(N)),gap=add(add(muls(q,2n),[-1n]),neg(R)),h=1;
 if(R.length-1!==k-1)throw Error("degree");
 while(h<2000000){let v=BigInt(h);if(shift(R,v).every(x=>x>=0n)&&shift(gap,v).every(x=>x>=0n)&&ev(R,v)>0n&&ev(gap,v)>0n)break;h*=2}
 if(h>=2000000)throw Error("no tail certificate");
 (cuts[h]??=[]).push(p);
 for(let m=p;m<h;m+=2*p){let x=ev(N,BigInt(m));if(x>=0n&&sqrt(x)**2n===x)survivors.push([p,m]);total++}
}
console.log({total,survivors,cuts});
```

## Connections and limit

Three archive themes: the 109/877 opposite binary-apex passport misses, the unimodular cut slide J with Q-adjoint serial transfer, and the old {2,3,11} localized cycle sieve. The peer [Hadamard S5938 punctured Gaussian-period Smith ladder](https://github.com/eliottcassidy2000/each-problem/commit/0bf0dd2ae1e98537c70d8018eba4de9db11176df) and [S5939 wild degree condition](https://github.com/eliottcassidy2000/each-problem/commit/e2f02dcd4d6f0040b38c000f5d6a8b309b4e52b6) likewise retain real cyclotomic field data instead of the scalar group order. The 257 cutoff is a proved finite prime-bank result, not a proof of the five Fermat primes, nor a proof excluding every larger localized cycle. The repeated observations that Q is integral and R has degree k−1 for these primes merit a uniform symbolic proof; even then, bounding all smaller m relative to ℓ is a separate step.
