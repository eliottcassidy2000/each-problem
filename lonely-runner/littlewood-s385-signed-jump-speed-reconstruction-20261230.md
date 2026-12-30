# Signed endpoint jumps recover the whole speed multiset

[S385](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59713-L59723) proposed private endpoint pivots and rank pressure as near-cover diagnostics. The aggregate unsafe-coverage function has a stronger all-order exact integral recovery law. The old interval-column rank results concern each physical arc separately; this theorem concerns one column per speed, with all its periodic arcs aggregated.

Fix n>=3. For any positive integer speed v put f_v(t)=1[||vt||<1/n]. Let C(t)=sum_v a_v f_v(t) for a finite array of integer coefficients a_v (the actual speed multiset uses nonnegative integral multiplicities). At a discontinuity t, write J(t)=C(t-)-C(t+), using the open-cell one-sided limits, not the endpoint's own indicator.

## The signed divisor transform

At t=1/(nv) the speed w contributes to the jump only if w is a multiple of v and w/v is congruent to +1 or -1 modulo n. It contributes +1 in the former case (exit from unsafe) and -1 in the latter (entry). Thus

    J(1/(nv)) = sum_{k>=1} chi_n(k) a_(kv),
    chi_n(k)=1[k=1 mod n]-1[k=-1 mod n].

For speeds in [1,N], this is a triangular NxN integer matrix with diagonal 1 in the natural increasing order v. Its determinant is 1, and all Smith factors are units. Restricting to any named subset V gives the same result by choosing just the rows v in V. As each jump is the difference of two literal adjacent open-cell observations, the full aggregated coverage matrix (one column per speed, one row per arrangement cell) has full column rank over every field and a saturated integer column image. Indeed the jump rows furnish an integer left inverse; no characteristic or private-interval assumption is needed.

The same rank statement holds if one keeps the separate left/right open cell observations rather than the signed differences, because those differences are integral combinations of rows. Merely the undirected endpoint positions, protector degrees as a histogram, or the union of danger arcs need not retain these jumps.

There is also a bound-free uniqueness statement: the first positive discontinuity of a nonzero finite coefficient vector is exactly 1/(n v_max), where v_max is its largest nonzero speed, and the jump there is a_(v_max). No smaller speed reaches its own first boundary earlier. Subtract that entire periodic contribution and repeat. Thus the aggregate real coverage function determines the full signed speed multiset even if no upper speed bound is supplied.

## The inverse preserves a ramified clock

The inverse is a finite Dirichlet convolution along multiples:

    a_v = sum_{k>=1} psi_n(k) J(1/(nkv)),

where psi_n is the Dirichlet inverse of chi_n (chi_n(1)=1). This follows by grouping each product km and using (psi_n * chi_n)(m)=1[m=1]. Its coefficients are integral, including for signed or modular observations.

At a prime p dividing n the inverse vanishes at all positive powers of p. At p coprime to n let h be the first positive exponent with p^h=epsilon mod n, epsilon in {+1,-1}. Then chi_n(p^e) is zero unless h divides e, when it is epsilon^(e/h). The single-prime generating series is 1/(1-epsilon X^h), so psi_n(p^h)=-epsilon and every other positive prime-power coefficient is zero. This prime-power reading does not make psi_n multiplicative globally. At n=14, chi(3)=chi(5)=0 but chi(15)=1, hence psi(3)=psi(5)=0 and psi(15)=-1. The mixed 3*5 seam survives although neither atom has registered yet. For n=3,4,6 all units are +/-1 and chi is a multiplicative character, so the inverse is simply mu(k)chi_n(k).

The exact jump bank is therefore an arithmetic analogue of a companion marked-entry observer: one named row per speed recovers the whole coefficient lattice, while the actual support or overlap topology is a separate register. It is not a proof of LRC: injective recovery of the list does not force a time with coverage zero.

## Direct replay

The following exact test constructs the one-sided jump from literal rational endpoint equations, compares it to the divisor transform, and reconstructs signed coefficients by descending elimination. It also checks the prime-power inverse law and mixed 15 correction without assuming global multiplicativity.

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function chi(n,k){return k%n===1?1:k%n===n-1?-1:0}
let checks=0;
for(let n=3;n<=30;n++){
  let N=80,a=Array.from({length:N+1},(_,i)=>((i*i+7*n*i)%19)-9),J=Array(N+1).fill(0);
  for(let v=1;v<=N;v++){
    let literal=0,divisor=0;
    for(let w=1;w<=N;w++){
      let r=w%(n*v);
      literal+=a[w]*((r===v?1:0)-(r===(n-1)*v?1:0));
      if(w%v===0)divisor+=a[w]*chi(n,w/v);
      checks++
    }
    if(literal!==divisor)throw Error("jump");J[v]=literal
  }
  let b=Array(N+1).fill(0);
  for(let v=N;v>=1;v--){
    b[v]=J[v];for(let k=2;k*v<=N;k++)b[v]-=chi(n,k)*b[k*v];
    if(b[v]!==a[v])throw Error("inverse");
  }
}
let primeChecks=0;
for(let n=3;n<=30;n++){
  let psi=Array(501).fill(0);psi[1]=1;
  for(let k=2;k<=500;k++)for(let d=2;d<=k;d++)if(k%d===0)psi[k]-=chi(n,d)*psi[k/d];
  for(let p=2;p<=500;p++){
    let prime=true;for(let j=2;j*j<=p;j++)if(p%j===0){prime=false;break}
    if(!prime)continue;let seen=false;
    for(let x=p;x<=500;x*=p){let v=chi(n,x),want=!seen&&v?-v:0;
      if(psi[x]!==want)throw Error("prime power");if(v)seen=true;primeChecks++}
  }
  if(n===14&&psi[15]!==-1)throw Error("mixed")
}
console.log({checks,primeChecks})
```

179,200 literal endpoint comparisons and 3,192 prime-power inverse checks passed.

Scope: the integral aggregate coverage matrix is full rank at all n, distinct from the physical-interval protection rank and its peel core. The recovery argument does not rely on a finite grid approximation or a root-of-unity Fourier inference.
