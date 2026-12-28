# Balanced-digit multiplication: exact linear window and Frobenius sidecar

Source: conversation reading pass 9/127, chunk 88 (lines 33421–33739). The source's balanced ternary mod-9 shears, signed Collatz pages, Catalan denominator check and Fano terminal-cycle analogy motivate separating literal digit arithmetic from a polynomial law.

## Exact linearity

Let p be odd prime, r≥2, h=(p−1)/2. Identify Z/p^r with F_p^r by balanced digits represented in [−h,h]. For a unit u write its digits b_0,…,b_{r−1}. Let F_u be the digit permutation. Then

**F_u is F_p-linear iff u≡±1 mod p^(r−1)**.

There are exactly 2p such units. (For r=1 every unit is linear.) Multiplication by p shifts digits: the basis columns of a putative linear F_u must be shifted copies of b. Hence its predicted output is the truncated convolution mod p. If b_0 is not ±1, input a_0=h and all other digits zero makes b_0 h have absolute value >h. The nonzero carry is of magnitude <p and changes digit 1 relative to convolution. If b_0=−1, negate the output: balanced negation is a linear operation. Assume b_0=1. If j is the first nonzero internal digit 1≤j≤r−2, put a_0=sign(b_j)h, a_j=h and all other digits zero. Earlier digits introduce no carry, but position j has pre-reduction sum h(1+|b_j|)>h, and the nonzero carry has magnitude <p. Thus position j+1 contradicts convolution. Conversely ±1+c p^(r−1) acts by ±I plus a top digit shear c a_0, exactly linear. At p=3 this gives all six units mod 9, only six of eighteen mod 27, six of fifty-four mod 81.

## First nonlinear layer and polynomial lift

For u≡1 mod p and j as above, digit j+1 has exactly total degree p in its unique reduced polynomial over F_p (individual exponents <p). Write [x] for balanced representative and κ(a,b)=(a+b−[a+b])/p mod p. With ρ(a)=(a^p−a)/p mod p on representatives, binomial expansion gives

κ(a,b)=ρ([a+b])−ρ(a)−ρ(b)−Σ_{i=1}^{p−1}(binom(p,i)/p) a^i b^(p−i).

Indeed (a+b)^p≡[a+b]^p mod p². The ρ terms are reduced univariate polynomials in the linear arguments, of degree ≤p−1. Every displayed mixed degree-p coefficient is nonzero mod p. In the digit j addition split b_j a_0 into its balanced value and a scalar carry, which is a univariate function of degree ≤p−1. The remaining carry is κ(a_j,b_j a_0); all other terms at j+1 are linear. Thus degree p is exact.

Every F_u has a triangular reduced polynomial representative: output i is b_0 a_i plus a reduced polynomial in lower digits. It defines a triangular polynomial automorphism with constant Jacobian b_0^r, over the algebraic closure as well. But the canonical choice of reduced representatives is not a polynomial group action. At p=3,r=3, κ(a,b)=−ab(a+b), and ×4 is

F(a,b,c)=(a,b+a,c+b−ab(a+b)).

Actual polynomial composition gives F³=(a,b,c+a³), whereas ×64≡10 mod 27 has canonical reduced representative (a,b,c+a). They agree on all F_3 points but differ by the Frobenius sidecar a³−a.

For every odd p, canonical F=F_(1+p) gives an actual cyclic polynomial lift of the principal-unit group: F has order exactly p^(r−1). The triangular form, first digit fixed, implies inductively F^(p^k) fixes the first k+1 digits; once those digits are fixed, the next is an additive translation over the lower variables and p repetitions cancel. The lower bound is its residue action, since ord_(p^r)(1+p)=p^(r−1) by the binomial valuation identity. The powers of F rather than independent reduced representatives give coherent polynomial lifts. Negation −I commutes as an actual polynomial: balanced multiplication is odd on the grid, and uniqueness of reduced representatives preserves that formal identity. In particular p=3 gives C_(3^(r−1))×C_2, the entire unit group. These maps are explicitly triangular, not arbitrary Keller mappings.

## Connections and next test

- [Mixed prime-power sheet nilpotence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/shannon_mixed_cyclotomic_sheet_nilpotence_20261212.md): the depth of the carry matters; here the exact internal digit decides escape from linearity.
- [Planar Keller boundary atlas](https://github.com/eliottcassidy2000/math/commit/340c9652388739a90c926bc09a78bd6453366963): a determinant-one formal map differs from an unrestricted Jacobian-conjecture step; the explicit triangular inverse is the extra data.
- [Signed odd-table wedge and cubic Collatz coordinate](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md): the cube emerges here from the first ternary carry, rather than an observed numerical echo.
- Peer [27-record prime-state affine bank](https://github.com/eliottcassidy2000/each-problem/commit/d7af3c6e62910afa496e2a9dec81266fde083ed7): exact arithmetic linearity is distinct from reconstructing a named finite-state register. Next: find the fewest extra Frobenius terms needed for coherent lifting with bounded degree as r grows.

No Collatz, Jacobian conjecture or Chan–Pak solution is asserted.

## Exact replay

The following standalone JS returns {"rows":[[3,1,2,6],[3,2,6,54],[3,3,6,210],[3,4,6,702],[3,5,6,2214],[3,6,6,6798],[5,1,4,20],[5,2,10,280],[5,3,10,1580],[7,1,6,42],[7,2,14,770],[7,3,14,5782],[11,1,10,110],[11,2,22,2948],[11,3,22,33396]],"carryTests":204,"linearTests":54912}. It tests every unit in the listed rings, stopping at a first failed linearity check; total 54,912 input checks and 204 carry checks.

```js
function check(p,r) {
 const N=p**r,h=(p-1)/2,mod=(x,m)=>((x%m)+m)%m;
 const digits=x=>{let v=mod(x,N),a=[];for(let i=0;i<r;i++){let b=mod(v+h,p)-h;a.push(b);v=(v-b)/p;}return a;};
 let tests=0,linear=[];
 for(let u=1;u<N;u++)if(u%p){let b=digits(u),ok=true;
 for(let x=0;x<N;x++){let a=digits(x),y=digits(u*x);tests++;if(y.some((z,i)=>mod(z-a.slice(0,i+1).reduce((s,v,j)=>s+v*b[i-j],0),p)!==0)){ok=false;break;}}
 if(ok)linear.push(u);
 if(ok!==(r===1||mod(u,p**(r-1))===1||mod(u,p**(r-1))===p**(r-1)-1))throw Error("linear");
 }return [p,r,linear.length,tests];
}
function carries(p) {let h=(p-1)/2,mod=(x,m)=>((x%m)+m)%m,bal=x=>mod(x+h,p)-h;
 let rho=a=>Number((BigInt(a)**BigInt(p)-BigInt(a))/BigInt(p)%BigInt(p)),choose=(n,k)=>{let t=1;for(let i=1;i<=k;i++)t=t*(n+1-i)/i;return t;};
 for(let a=-h;a<=h;a++)for(let b=-h;b<=h;b++){
 let k=(a+b-bal(a+b))/p, rhs=rho(bal(a+b))-rho(a)-rho(b);
 for(let i=1;i<p;i++)rhs-=choose(p,i)/p*a**i*b**(p-i);
 if(mod(k-rhs,p)!==0)throw Error("carry");
 }return p*p;
}
let rows=[];for(let p of [3,5,7,11])for(let r=1;r<=(p===3?6:3);r++)rows.push(check(p,r));
let count=[3,5,7,11].reduce((s,p)=>s+carries(p),0);
return {rows,carryTests:count,linearTests:rows.reduce((s,x)=>s+x[3],0)};
```
