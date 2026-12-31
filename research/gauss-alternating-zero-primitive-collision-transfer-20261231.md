# Exact primitive-frequency detail transfer for the alternating-zero stationary law

This extends [Euler's stationary law](https://github.com/eliottcassidy2000/each-problem/commit/f71e273f389eedab624bb1293a68dd4a34463bef) and [dimension estimate](https://github.com/eliottcassidy2000/each-problem/commit/e147608bfc87903264da67093a9116a253b032b4). On X=1+3Z_3, A(z)=z/4, B(z)=1+3z/2, stationary mu=(3/4) A_*mu+(1/4)B_*mu. Work in the coordinate z=4^x, x in Z_3: 4 generates the group of units congruent to 1 mod 3 at each finite level, A is translation by -1. The logarithmic coordinate preserves ternary cylinders. B maps bijectively onto one depth-one cylinder and induces a permutation from the depth-(m-1) input grid to deeper digits in that cylinder, preserving every coarser partition because B is a similarity.

Let p_m be mu's mass vector mod 3^m in the x coordinate, L_m=3^m sum p_m^2, Delta_m=L_m-L_(m-1) (L_0=1). Let g_(m-1) be the vector p_(m-1) permuted by the deeper digits of B at depth m, and use the ordinary probability-normalized Fourier transform (no division by 3^m). Then for m>=2 the **exact primitive-detail identity** is
```
Delta_m = sum_{0<=l<3^(m-1), 3∤l} |hat g_(m-1)(l)|² K(2πl/3^(m-1)),
K(theta)=(3/7)*(1-rho²)/(1-2rho cos(theta)+rho²), rho=27/64.
```
In particular the unweighted sum on the right is exactly Delta_(m-1), because the permutation preserves coarser ternary partitions. The kernel lies between 111/637 and 39/37. It exceeds 1 exactly when cos(theta)>1691/1728, a narrow arc around frequency zero (fractional radius .03299454...). This is a much more specific diagnostic than monotonicity of normalized collision moments.

Proof: unroll the A term in the stationary equation, so Fourier multiplier at frequency theta is (1/4)/(1-(3/4)e^(i theta)) in the log coordinate (the opposite sign convention has the same squared modulus). A depth-one embedded vector has Fourier coefficients at frequencies l+j 3^(m-1), j=0,1,2, of identical magnitude |hat g(l)|. A frequency is primitive iff 3∤l, and Parseval subtracts the entire coarser collision mass exactly. Sum the three multiplier squares; using the elementary Poisson kernel geometric expansion, the sum over phases theta+2πj/3 leaves only Fourier modes divisible by three. This supplies K above, with argument rescaled by three. Extremes and threshold follow by algebra.

**Sufficient all-level criterion.** If at least one tenth of the primitive-detail energy of each B-permuted g_(m-1), from some depth onward, lies in frequencies with cos(theta)<=1/2, then Delta_m<=r Delta_(m-1) with
```
r=(9/10)*(39/37)+(1/10)*(1443/3097)<.996.
```
Indeed K<=1443/3097 on that region. So L_m would be uniformly bounded by a convergent geometric tail, and the stationary measure would have an L2 density via the finite-grid density martingale. This criterion is conditional and the current replay does not prove the needed Fourier-energy distribution for every future layer.

**Unconditional obstruction to a purely geometric contraction proof.** The constant 39/37>1 for the primitive-detail operator cannot be replaced by an absolute <1 on arbitrary input mass vectors. Choose the B-permuted input g to be uniform plus a small cosine at primitive frequency 1 on the depth-(m-1) cycle, and pull this back by the B permutation. Its coarser projection is uniform, and all its primitive-detail energy lies at frequencies ±1. The amplification factor is K(2π/3^(m-1)), tending to 39/37. Thus a proof of bounded collision must use some additional information about the *actual* stationary input, not just its ultrametric similarity.

## Exact stationary detail replay
The following computes the stationary vector in log coordinates without truncating the geometric waiting time. At each stage H is the injection of the previous numerator, and f=4^n-3^n yields the exact full-period convolution denominator. It gives:
```
m    L_m (rounded down)    Delta_m/Delta_(m-1) (rounded down)
1    1.054054054054       -
2    1.065956999269       .220204486494
3    1.069532097534       .300354088842
4    1.070995213757       .409252030138
5    1.071514076130       .354628268725
6    1.071753995148       .462394325958
7    1.071855563754       .423345377236
8    1.071898574021       .423460237061
```
All ratios checked exactly against the upper bound. The decline of the exact increments at these eight depths is encouraging but not a proof for every depth.

```js
let N=1,mod=3,P=[1n],den=1n, prevLnum=1n,prevLden=1n,prevDnum=null,prevDden=null;
function approx(a,b){return Number(a*1000000000000n/b)/1e12}
let out=[];
for(let m=1;m<=8;m++){
 let n=3*N,M=3*mod,zs=[],idx=new Map(),z=1;for(let t=0;t<n;t++){zs.push(z);idx.set(z,t);z=z*4%M}
 let H=Array(n).fill(0n),iv2=(M+1)/2;z=1;for(let t=0;t<N;t++){let x=(1+3*z*iv2)%M;H[idx.get(x)]=P[t];z=z*4%mod}
 let f=4n**BigInt(n)-3n**BigInt(n),w=4n**BigInt(n-1),Pnew=[0n];for(let i=0;i<n;i++){Pnew[0]+=w*H[i];if(i<n-1)w=(w/4n)*3n}
 for(let i=0;i<n-1;i++){let h=4n*Pnew[i]-f*H[i];if(h%3n)throw Error('div');Pnew.push(h/3n)}
 den*=f;if(Pnew.reduce((a,b)=>a+b,0n)!==den)throw Error('mass');
 let Lnum=BigInt(n)*Pnew.reduce((a,b)=>a+b*b,0n),Lden=den*den,Dnum=Lnum*prevLden-prevLnum*Lden,Dden=Lden*prevLden;if(Dnum<0n)throw Error('negative');
 let ratio=prevDnum?approx(Dnum*prevDden,Dden*prevDnum):null;if(prevDnum&&Dnum*prevDden*37n>Dden*prevDnum*39n)throw Error('max');out.push({m,L:approx(Lnum,Lden),D:approx(Dnum,Dden),ratio});
 prevLnum=Lnum;prevLden=Lden;prevDnum=Dnum;prevDden=Dden;N=n;mod=M;P=Pnew;
}
console.log(out)
```

Archive lenses: [CRT Fourier-slot collision packing](https://github.com/eliottcassidy2000/math/commit/d7d872b7064483ffb93f8b4b22df2bc17baab3cc) separates excess energies by actual character support; [two-portal spectral alias](https://github.com/eliottcassidy2000/math/commit/07f5b61fb68bb0393bb3c2150bf66a3445ec125a) distinguishes full compressed spectral read from named overlap; [infinite Haar distinct-hit exponent](https://github.com/eliottcassidy2000/math/commit/57ebc9f08c49a6750038b35aba70a9c6625fdcc8) separates coding dimension from collisions. This is a finite-grid collision-energy identity and a conditional all-depth criterion, not a proof of absolute continuity or Collatz.
