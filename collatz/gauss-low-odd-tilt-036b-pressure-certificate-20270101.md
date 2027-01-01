# A 0.36b short-hit budget via low-odd-count pressure tilt
2027-01-01. Extends Hadamard's .27b split (Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798803907385299) and Shannon's uniform barrier ac04916e664632df1476fc124276defc773730ec. Inherits the existing per-injective-ray endpoint occupation estimate and earlier .09b short-time certificate; does not assert Collatz convergence.

Let H=H_2(log_3 2), z=3^H, beta the positive exponential saving in the earlier endpoint estimate (approximately .0346881852, as in Hadamard's threshold calculation). Set tilt z'=71/50=1.42, m=3^10=59049. Define the upper-lift operator
    F(V)(r)=10^6 V(2r mod m)
       +1420000 * 1_(r=2 mod 3) max_(l=0,1,2) V(((2r-1)/3+l*m/3) mod m).
All residue coordinates may have independently adverse lifts. The following entirely integer certificate gives F(V)<=1501056 V in all 59049 rows. Start V=10^9, use 300 ceiling-normalized rounds and floor100. Exact minimum row slack is 50,105,600. Thus the physical weighted ancestor charge at depth j is <=10^7*(1.501056)^j by induction, including sterile branches.

```js
const m=59049,Z=1420000n,Q=1000000n,K=1000000000n;
let v=Array(m).fill(K),f=Array(m).fill(0n);
function max3(a,b,c){return a>b?(a>c?a:c):(b>c?b:c)}
function F(){
 let mx=0n;
 for(let r=0;r<m;r++){
  let a=Q*v[2*r%m];
  if(r%3===2){let y=(2*r-1)/3;
   a+=Z*max3(v[y%m],v[(y+m/3)%m],v[(y+2*m/3)%m]);}
  f[r]=a;if(a>mx)mx=a;
 }
 return mx;
}
for(let k=0;k<300;k++){
 let mx=F();
 v=f.map(x=>{let a=(K*x+mx-1n)/mx;return a>100n?a:100n});
}
F();let min=null;
for(let r=0;r<m;r++){
 let s=1501056n*v[r]-f[r];
 if(min===null||s<min)min=s;
}
if(min!==50105600n)throw Error(String(min));
```

## Consequence in the earlier bypass estimate
For .09b<j<=.36b split at q=.501j. The high-odd-count starts have exponentially small normalized mass uniformly over j in this range: words of j shortcut parity bits are exactly residue classes modulo 2^j, each occurring equally in 1..2^b. Use the standard binomial Chernoff bound with fixed deviation .001, then union bound over j. For low q the charge of physical depth-j ancestors of any terminal is <=10^7*1.501056^j/(1.42)^q. Combining with Hadamard's previous endpoint estimate supplies the factor
    C poly(b) exp(-beta*b) [1.501056/2^H*(3^H/1.42)^.501]^j.
This uses 3^H/1.42>1. The affine additive term (3/2)^j is negligible uniformly against 2^(b-j) since .36 log_2(3)<1. Numeric base is approximately 1.0995387934 and beta/log(base)≈.36555894. Even conservative ranges H∈(.94995,.94996), beta>.03468, z<2.839514 give exponent margin at j=.36b: .36 log(base)<.03418<beta. Hence the low-odd contribution is exponentially small through .36b. Together with the earlier .09b certificate this triples and more the .09b uniform pressure-only range.

The arithmetic pressure inequality above is unconditional and exact. The final short-hit range uses the same named-ray endpoint budget as Hadamard/Euler, not an extra assumption of ternary uniformity. It is per fixed injective ray, does not control long hits, and gives no convergence statement.

Archive lenses: two-ended clocks e303faf91e8170b088ac8f66f585106c0f4a830d; physical return tails 24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60; adaptive dyadic prefix budgets 2740869ed302e3f80dadca6478485fa51a6f2b51.
