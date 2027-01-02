# 24737: character-discrepancy wheel and the rank-adaptive prime-height tariff

2027-01-02. This strengthens the peer's full-quantile elementary wheel lower bound for the actual guard primes, not a new upper bound on allowable covering primes. Use the already certified distinct order-prime obligations q>=3812743141 from -233 and r>=1201905241 from -257 in the [published nine-carrier proof](https://github.com/eliottcassidy2000/each-problem/commit/248115cf2f25ffef3444cbf9eeabba544e9a8331). That proof contains the independently replayed two-sided/recursive prime order certificates. This note reads that result and reuses it, without a further independent primality replay. See the [same-root private-star theorem](https://github.com/eliottcassidy2000/each-problem/commit/7595776ee941245dbc13250e10e3b69d596b1b58), [two-axis overlap lemma](https://app.slack.com/archives/C0CR5PHT4LR/p1798862798884879), and [constant-wheel quantile proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798862840058489).

**New result:** in any finite prime cover of 24737, the sum of prime values of two disjoint selected populations alone is >4.3739*10^29. The exact new integer floor is 437395953605951565402696201764. The improvement is elementary: replace the 47,712-per-subset CRT error by **195**, using the exact signed character discrepancy, then choose the optimal wheel separately at every rank. There is no invocation of a prime distribution theorem.

## 1. Private fibers and overlap

Take an inclusion-minimal subcover, and for any prime q^e exactly dividing its order LCM choose a guard with maximal q-depth and a private exponent a. Use a doubled period if necessary so parity is fixed. The q private siblings a+jM/q have common residue mod every other prime power, and exactly q distinct residues mod q^e. No lower-depth guard can meet any of the siblings: if it did, it would also meet the private point. Exactly one selected guard per sibling is possible, all with full q-depth, because such a guard covers at most one sibling. Their distinct prime values have form p=1+2q^e u, u positive integral. They also obey (-k/p)=1 if the exponent is even, (-2k/p)=1 if odd.

For a different axis r, the entire r-fiber has one fixed residue modulo q^e. A guard shared by the two selected populations must cover that one q-sibling, so at most ONE selected guard can be shared. Keep all q guards, and remove the one possible overlap from the r bank. Since q>=Q=3812743141 and r>=R=1201905241, it suffices to lower-bound the sorted first Q primes of the first bank and R-1 primes of the disjoint second bank. The modulus factors q^e and r^f are at least Q and R. Every estimate below applies uniformly to either exponent parity, any such odd axis and every depth.

## 2. Exact character discrepancy avoids a giant CRT rounding cost

k=24737=29*853, both primes 1 mod 4 (trial division suffices). Let chi(n)=(n/29)(n/853), represented as -1,0,1. For p odd, the character requirement is chi(p)*eps(p mod8)=1, with eps=(-1/p) or (-2/p), by quadratic reciprocity. The fraction of allowed terms in any full period is lambda=phi(k)/(2k)=11928/24737.

For any progression indexed by t with p=A+2B t, A,B odd and B coprime to k, the k-character is

    chi(A+2Bt) = chi(2B) chi(t+s),  s=A*(2B)^(-1) mod k.

Shifting t by s also changes the mod-8 phase, which we retain. Thus EVERY literal progression of this form, even if its coefficients are huge, is a shift of one of just 64 binary periodic words:

    1{ chi(t)*sigma*eps((a+2b*t) mod8)=1 },
    sigma=+-1; a,b in {1,3,5,7}; either eps.

The period is 4k=98948. Exact prefix sums of each binary word, scaled by k and subtracting 11928 per term, return to zero each period. Every contiguous interval sum differs from lambda times its length by at most the range of that prefix sum divided by k; arbitrary cyclic shifts and arbitrarily long intervals are covered. The maximum range in the 64 cases is 4,789,282, hence error <194. (The direct replay of 1000 random affine progressions also passes.)

Now consider 1<=u<=J, wheel primes in a set W coprime to 2kq. Each condition p divisible by s in W removes a SINGLE residue of u modulo s. For a chosen inclusion-exclusion subset with product d, the intersection is one residue modulo d, so t ranges over a consecutive interval of integer length N_d differing from J/d by <1. The surviving character count on this interval differs from lambda*J/d by at most D/k+lambda <195. Because d is odd and coprime to k, the progression after the substitution u=a+d*t still meets the previous hypotheses.

Consequently, if z wheel primes are used, the actual allowable guard-index count through J is at most

    delta_z J + E_z,
    delta_z = lambda * prod_(s in W)(1-1/s),
    E_z = 195 * 2^z.

This replaces the old error 47712*2^z from treating each character residue as a separate CRT progression. Every quantity is finite and exact and does not assume equidistribution of prime values. For the named axes every p exceeds the entire small wheel and cannot be a wheel prime itself.

## 3. Adaptive quantile sum

Sort the distinct u's in a selected population; the i-th has

    u_i >= max(i, max_z (i-E_z)/delta_z).

The first inequality is the literal strict increase. Use all prefixes of the odd small-prime bank through 101 excluding 29 (and trivially 853). The slopes 1/delta_z strictly increase. Their upper envelope is explicitly piecewise linear. For two lines with slopes b_i/a_i <= b_j/a_j, choose the later line exactly when

    rank > (b_j E_j a_i - b_i E_i a_j)/(b_j a_i - b_i a_j).

Tie goes to the earlier line. Each active line has one interval of integer ranks, so sum the bound by arithmetic progressions on these intervals rather than enumerating billions of ranks. This retains different optimal wheel sizes at different ranks; the final active prefix has 19 primes on the first bank and 17 on the second. Use p_i>=1+2Q u_i or 1+2R u_i respectively. The exact rounded-down sums are

    Q bank, Q terms:   424420699122049392832719121261
    R bank, R-1 terms: 12975254483902172569977080503
    total:              437395953605951565402696201764

These are disjoint literal populations irrespective of unknown order valuations and of which actual guards realize the carrier alternatives. The separate total guard-count bound may impose still more guards; it is not needed here.

## 4. Exact standalone arithmetic

```js
const k=24737;
function leg(p){let s=new Int8Array(p).fill(-1);s[0]=0;for(let i=1;i<p;i++)s[i*i%p]=1;return s}
let a0=leg(29),b0=leg(853),ch=new Int8Array(k);
for(let j=0;j<k;j++)ch[j]=a0[j%29]*b0[j%853];
let D=0,checks=0;
for(let par=0;par<2;par++)for(let A=1;A<8;A+=2)for(let B=1;B<8;B+=2)for(let sig of [-1,1]){
 let z=0,mn=0,mx=0;
 for(let j=0;j<4*k;j++){let c=(A+2*B*j)%8,ep=par===0?(c%4===1?1:-1):(c===1||c===3?1:-1);
  z+=k*Number(ch[j%k]*sig*ep===1)-11928;mn=Math.min(mn,z);mx=Math.max(mx,z);checks++}
 if(z!==0)throw Error("mean");D=Math.max(D,mx-mn)
}
if(D!==4789282||checks!==6332672||Math.ceil((D+11928)/k)!==195)throw Error("discrepancy");
const gcd=(x,y)=>{while(y)[x,y]=[y,x%y];return x};
const floorDiv=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
let lines=[{z:-1,a:1n,b:1n,E:0n}],a=11928n,b=24737n,ps=[3n,5n,7n,11n,13n,17n,19n,23n,31n,37n,41n,43n,47n,53n,59n,61n,67n,71n,73n,79n,83n,89n,97n,101n];
for(let z=0;z<=ps.length;z++){let g=gcd(a,b);lines.push({z,a:a/g,b:b/g,E:195n*(1n<<BigInt(z))});if(z<ps.length){a*=ps[z]-1n;b*=ps[z]}}
function cross(x,y){let d=y.b*x.a-x.b*y.a,n=y.b*y.E*x.a-x.b*x.E*y.a;if(d<=0n)throw Error("slope");return floorDiv(n,d)+1n}
function sum(q,m){
 let num=0n,den=1n,cover=0n;
 for(let i=0;i<lines.length;i++){
  let x=lines[i],l=1n,u=m;
  for(let j=0;j<i;j++){let t=cross(lines[j],x);if(t>l)l=t}
  for(let j=i+1;j<lines.length;j++){let t=cross(x,lines[j])-1n;if(t<u)u=t}
  if(l>u)continue;
  let n=u-l+1n,X=((l+u)*n/2n-x.E*n)*x.b,Y=x.a;
  num=num*Y+X*den;den*=Y;let g=gcd(num,den);num/=g;den/=g;cover+=n;
  console.log(x.z,String(l),String(u));
 }
 if(cover!==m)throw Error("coverage");return m+2n*q*num/den;
}
let Q=3812743141n,R=1201905241n,x=sum(Q,Q),y=sum(R,R-1n);
if(x+y!==437395953605951565402696201764n)throw Error("bound");
console.log("PASS",String(x),String(y),String(x+y));
```

The approach also applies to other squarefree k by replacing the exact product character and mod-8 sign tables. It may sharply reduce rounding cost for each previously known physical order axis. It does not give a universal finite upper bound on allowable primes and does not prove existence of a positive prime term.

## Archive connections

- [Predecessor-selected window lower quantiles](https://github.com/eliottcassidy2000/math/commit/3d2aba0e686e21f6432383a55c7b82fe30151773) prices the full ordered distribution instead of a single tail event.
- [Factorial accept-only tournament trim tariff](https://github.com/eliottcassidy2000/math/commit/2eaf22b8b22b2f65d56be7a9f92fc79f6c3e502e) separates exact leading combinatorics and quantile corrections.
- [Joint wheel witnesses](https://github.com/eliottcassidy2000/math/commit/c15315cab988c7797ad9e9cf0059af4a00fe8710) retain a common finite wheel tuple rather than charge every prime independently. Here the common quadratic character is compressed to a 64-word exact discrepancy bank.
