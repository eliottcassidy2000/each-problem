# S376: exact Farey–phase transfer and its spectrum

Source packet: [S376](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59859-L59868), [original code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lonely_runner_recursive_metrics_s376.py), [literal pattern generator](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lonely_runner_creative_multiroute_s372.py). This is a transfer of the marked *chart*, not the speed-protection graph or a proof of LRC.

## Counts

Put F_n = sum_{d=1}^{n-1} phi(d), where phi(1)=1. Write alpha=(j+x)/n, 0<=j<n, 0<x<1. The pattern's ith component is (ij+floor(ix)) mod n. The i=1 component recovers j; once j is known every floor(ix), i<n, is recovered from its residue since 0<=floor(ix)<n. Each floor vector is increasing componentwise in x and changes at every distinct reduced fraction of denominator at most n-1. Therefore C(n)=n F_n exactly, not merely a divisor-sensitive empirical count. Including the shift s in [0,n-1] gives n²F_n candidates. In particular C(n+1)-C(n)=F_n+(n+1)phi(n). At n=14,18,30,70 this gives 812,1728,8100,102900 cells.

Farey order n-1 refines into order n by splitting each gap at most once: if the bordering denominators sum to n, insert their mediant, and otherwise leave the gap unchanged. This is the exact named split rather than an unmarked comparison of counts. It follows from the determinant-one Farey neighbor rule; a fraction strictly between neighbors has denominator at least their sum, with equality precisely at the mediant.

## A natural tensor chart transfer

Use the product of three unit intervals (u,v,x) with Lebesgue probability. At size n take j=floor(nu), s=floor(nv), and the Farey cell of x of order n-1. This parametrizes every original chart candidate, with mass equal to its x-cell length divided by n². The coupling between n and n+1 keeps the three continuous coordinates. It is an abstract marked chart coupling; the same physical alpha or an actual speed vector need not be maintained.

The unweighted overlap matrix is B_n tensor B_n tensor R_n. Here B_n is n by n+1, with entries 1 at (i,i),(i,i+1), and zero otherwise. R_n is the parent-child incidence matrix of the Farey split, each child having exactly one parent. Choose column i in each B_n and one child for each row of R_n. The resulting square tensor minor has determinant +/-1, since the first n columns of B_n are upper triangular with unit diagonal and the selected R_n is identity. Consequently the transfer is surjective as an integer map, at *every* n, and all its nonzero Smith factors are 1. Rank=n² F_n, nullity=(n+1)² F_(n+1)-n²F_n. No division by the order or reduction modulo a bad prime is required.

Weighted by Lebesgue mass, the conditional expectation from new charts to old charts is T=P_n tensor P_n tensor Q_n. P_n has row i weights (n-i)/(n+1) on j=i and (i+1)/(n+1) on j=i+1. Q_n averages children with their interval-length fractions. In the probability weighted inner products Q_n Q_n*=I; its adjoint simply repeats a parent value on all children. For the two equal phase intervals the adjoint of P_n is (n+1)/n times its transpose.

## Exact spectrum and slow-mode obstruction

The phase round trip M=P_n P_n* is a reversible birth-death chain with uniform stationary mass. Multiplying M-I by n(n+1), its action on f(i) is

    (i+1)(n-1-i) [f(i+1)-f(i)] + i(n-i)[f(i-1)-f(i)].

Terms off the array have zero coefficient. On polynomials of degree k this preserves degree and its leading coefficient is -k(k+1) times that of f: the first differences contribute -2k and the second differences -k(k-1). Polynomials of degree <=n-1 evaluate to a basis on the n grid points, so this triangular representation proves that the n eigenvalues are

    lambda_k = 1 - k(k+1)/(n(n+1)),  k=0,...,n-1.

They are positive and distinct. The n-1 eigenmode still has eigenvalue 2/(n+1), whereas the first nonconstant mode i-(n-1)/2 has eigenvalue 1-2/[n(n+1)]. Hence TT* has eigenvalues lambda_k lambda_l, each for the F_n independent Farey parent slots (coincident products counted with multiplicity). For the one-shift-free floor-pattern chart use only one P_n factor. The 1-eigenspace of the full round trip is exactly the F_n dimensional space of functions of x alone; its gap away from that space is 2/[n(n+1)], not an absolute constant. A closure proof based solely on a uniform contraction of this chart would therefore miss the growing slow phase modes.

This is the exact discrete counterpart of keeping named eigenspaces in a tournament spectral reduction: the arithmetic change in the number of cells is wholly separated from the two smoothed phase labels. It connects the prior Farey staircase, scalar moats, quotient ladders and the root-preserving rank logic, but the physical forbidden-residue incidence has not been transported by T. In particular full row rank does not establish a safe witness.

## Replay

The following independent check enumerates literal reduced breaks, validates all counts, then applies finite differences to the computed image of every monomial modulo 1000000007 to check the leading triangular coefficient. This supplements, rather than replaces, the exact proof.

```javascript
let checks=0;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let rows=[];
for(let n=2;n<=70;n++){
  let q=new Set(["0/1","1/1"]);
  for(let i=1;i<n;i++)for(let a=0;a<=n*i;a++){
    let g=gcd(a,n*i);q.add(a/g+"/"+n*i/g)
  }
  let F=0;
  for(let i=1;i<n;i++)for(let a=1;a<=i;a++)F+=gcd(i,a)==1;
  if(q.size!==n*F+1)throw Error(n);checks+=q.size;
  const p=1000000007n,norm=x=>(x%p+p)%p,
    pow=(x,k)=>{let y=1n;while(k--)y=norm(y*x);return y};
  for(let k=0;k<n;k++){
    let f=[];
    for(let i=0;i<n;i++){
      let x=BigInt(i),b=BigInt((i+1)*(n-1-i)),d=BigInt(i*(n-i));
      f.push(norm(b*(pow(x+1n,k)-pow(x,k))+d*(pow(x-1n,k)-pow(x,k))+BigInt(k*(k+1))*pow(x,k)));
    }
    for(let j=0;j<k;j++)f=f.slice(1).map((v,i)=>norm(v-f[i]));
    if(f.some(x=>x!==0n))throw Error(n+","+k);checks+=n;
  }
  if([14,18,30,70].includes(n))rows.push([n,F,n*F,n*n*F]);
}
console.log({checks,rows});
```

Output: 1958793 break/grid entries; rows (14,58,812,11368), (18,96,1728,31104), (30,270,8100,243000), (70,1470,102900,7203000).
