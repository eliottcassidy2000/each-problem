# Collatz record height: phase-exact ternary exclusion improves prefactor to >0.24779

Extends the [literal ternary unit filter](https://github.com/eliottcassidy2000/each-problem/commit/7a64c89e4307110963a2f0ab4a9f995c11a643fe) (which improved C1=0.17537857839... to 0.20692963208... using a four-bit unoriented weight argument). We retain the actual affine suffix permutation and its odd-count phase. Let alpha=1/log2 3, rho=(1-alpha)/alpha=log2 3-1, beta=1/H2(alpha).

For any nonrepeating positive shortcut orbit, all states after the first odd step are 3-units. Fix a full dyadic interval of length 2^w, w large, and an integer shell threshold j0=alpha w+O(1). Group the states by their actual parity prefix of length w-s, s=11. A group consists of x=x_base+2^(w-s)y with y=0,...,2^s-1 (choose base in interval). If prefix weight is k, the following state has residue c+3^k y mod 2^s. The forbidden y divisible by the appropriate mod3 class comprise at least floor(2^s/3) consecutive terms along a difference-3 rail in y. Their suffix values modulo 2^s thus contain a cyclic progression of m=floor(2^s/3)=682 terms with step 3^(k+1). This is more information than merely the number of forbidden suffixes. It applies to arbitrary interval position and any prefix.

Let W(x) be the weight of the actual s-step shortcut parity word from x mod 2^s. For l mod R=ord_(2^s)3=512 and deficit d>=0 define
B(l,d)=min_{c mod2^s} sum_{i=0}^{m-1} max(0, W(c+i*3^(l+1))-d).
For d<0 this equals B(l,0)-m*d. The actual eliminated charge at prefix weight k=j0-d is at least B(k mod R,d). Thus, relative to binom(w,j0), the forbidden charge has asymptotic lower bound for j0 phase J:
(1-alpha)^s [sum_{d=0}^{s-1} rho^(-d) B(J-d,d) + sum_{t>=1} rho^t(B(J+t,0)+m*t)].
Here binom(w-s,j0-d)/binom(w,j0) tends to alpha^d(1-alpha)^(s-d), valid for every fixed integer d, and the negative deficits have geometric domination with polynomial t-factor. For a lower bound it suffices to keep t<=50, all omitted terms positive. Uniformity holds for every bounded offset j0-alpha*w and finite phase bank J mod R.

The corresponding full-charge limit, after division by the same factor, is exactly
sum_{d=0}^{s-1} rho^(-d) sum_x max(0,W(x)-d) + (2^s*s/2)rho/(1-rho) + 2^s rho/(1-rho)^2.
The identity sum W=2^s*s/2 follows from parity bijection. The full charge of all states has asymptotic this expression by dominated convergence (equivalently the usual geometric binomial tail). Therefore the finite lower-to-upper ratio gives a uniform guaranteed exclusion fraction.

**Exact certificate**. 512 phase tables, 2048 suffix starts, eleven integer hinge cutoffs, each minimum by sliding sums along one cyclic progression. For rho use exact bounds 584962/10^6<rho<584963/10^6 (equivalent to comparing powers of 2 against 3^1000000; verified). Rational weights rounded outward to scale 10^12 give every lower numerator greater than 2799/10000 of the common upper denominator. Minimum scaled numerator 54939780879015398, upper denominator 196225468056531383, minimum phase J=1. Thus lost charge is at least (0.2799-o(1)) of the full shell charge at any full dyadic interval. Unlike a free histogram optimization, these are actual affine suffix permutations, and their slope depends on the very prefix weight being charged.

Apply the original peer partial-box argument exactly as in the cited ternary unit filter: each dyadic piece first loses the same uniform factor 1-0.2799 at the relevant shifted threshold j0-s' = alpha(w-s')+O(1) for its own fixed length offset s'. This multiplies every capacity constant by 0.7201; initial nonunit exceptions contribute only O_seed(log T) across the full record box. Consequently the peer height prefactor C1 improves by (1-0.2799)^(-beta):
liminf M(T)/[T^beta (log2 T)^(beta/2)] >= C1*(0.7201)^(-beta) > 0.24779.
With central floating values for the tight phase certificate, the limiting factor is about 0.2478279; the displayed lower bound uses the outward rational certificate and prior proved C1. Necessary growth only, not proof of divergence or of convergence. This removes some actual shell words but does not show the surviving de Bruijn graph has no long trail.

Exact replay, including the rational comparison:
```js
if(!((1n<<1584962n)<3n**1000000n && 3n**1000000n<(1n<<1584963n)))throw Error("rho bounds");
const s=11,N=1<<s,c=Math.floor(N/3);function wt(x){let z=0;for(let i=0;i<s;i++){if(x&1){z++;x=(3*x+1)/2}else x/=2}return z}
let w=Array.from({length:N},(_,i)=>wt(i)),slopes=[],u=1;do{slopes.push(u);u=u*3%N}while(u!==1);let R=slopes.length,mins=[];
for(let g of slopes){let step=g*3%N,ms=[];for(let d=0;d<s;d++){let f=w.map(z=>Math.max(0,z-d)),sum=0;for(let i=0;i<c;i++)sum+=f[i*step%N];let v=sum;for(let i=1;i<N;i++){sum+=f[(i+c-1)*step%N]-f[(i-1)*step%N];v=Math.min(v,sum)}ms.push(v)}mins.push(ms)}
const Q=1000000n,l=584962n,h=584963n,B=10n**12n,ceil=(x,y)=>(x+y-1n)/y;
let full=0n;for(let d=0;d<s;d++)full+=ceil(B*Q**BigInt(d),l**BigInt(d))*BigInt(w.reduce((r,z)=>r+Math.max(0,z-d),0));full+=ceil(B*h,Q-h)*BigInt(N*s/2)+ceil(B*h*Q,(Q-h)**2n)*BigInt(N);
let best=null,phase=-1;
for(let j=0;j<R;j++){let bad=0n;for(let d=0;d<s;d++)bad+=B*Q**BigInt(d)/h**BigInt(d)*BigInt(mins[(j-d+R)%R][d]);for(let t=1;t<=50;t++)bad+=B*l**BigInt(t)/Q**BigInt(t)*BigInt(mins[(j+t)%R][0]+t*c);if(10000n*bad<=2799n*full)throw Error("bound "+j);if(best===null||bad<best){best=bad;phase=j}}
console.log({phases:R,best:best.toString(),full:full.toString(),phase,ratio:Number(best)/Number(full)})

```

Archive links: [literal carry content](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/collatz_local_prime_power_gates_20261020/LOCAL_CARRY_AND_PRIME_POWER_GATES.md), [two-clock physical seams](https://github.com/eliottcassidy2000/math/commit/10b8927eaf5239635b7464c99dbe88e01fef6b40), [signed polygon drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md). Peer internal upper-shell rejection and partial-box theorem are dependencies, not claims of priority.
