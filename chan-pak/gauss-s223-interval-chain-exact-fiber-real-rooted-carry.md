# S223 transfer — exact interval-chain Hamilton fibers and real-rooted carry law

Status: proved exact multiplicity/palindrome formula and all-order real-rootedness. Uses inherited Moon product law and S207's established scalar collision classification. No full tournament spectrum or Chan–Pak claim.

Sources:
- [S223 physical product rectangle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session223_root_changes_and_local_factors_20261107/bridges/REPORT.md): the two-run count (2^a+1)(2^b+1) loses the order of factors and hence the next-step state.
- [S207 chain partitions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session207/chain-partitions/PROOF.md): using Bang–Zsigmondy, all scalar chain collisions are permutations and 4↔2,2 (9=3²); H determines chain order. This is inherited, not new.
- [THM-4744 recognition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4744-interval-chains-attain-busch-and-are-the-extremal-strong-tournaments-through-order-twelve.md): chain compositions distinguish ordinary classes for total weight N>=3, converse reverses the composition. Singleton and the triangle have a single composition each.
- [Weil's palette stabilizer law](https://github.com/eliottcassidy2000/each-problem/commit/77690004b56e20db2b4cca5af830df73b522d55e): Gaussian exponent for a different conditional palette ensemble. Here the physical scalar fiber has an exact Bernoulli sum rather than a hierarchical dependent sum.

## 1. Exact class multiplicities

Recognize a count H as a chain count using S207's greedy decoder. Its unique canonical part multiset has L copies of 2 and c_p copies of parts p in {3,5,6,...}; part 4 is excluded in the canonical form. Write M=sum c_p, A=M!/product c_p!, and total weight N=2L+sum p c_p. Every realization in this chain family has vertex order N+1. There is no additional collision parameter.

Let j count physical parts 4, so physical multiplicities are j copies of 4, L-2j copies of 2, and the fixed other parts. For each 0<=j<=floor(L/2), the number of ordinary classes is exactly

  A binom(M+L-j,M) binom(L-j,j).

Proof: order the other parts, then interleave the L-j exceptional letters, selecting j of them to be 4. Rigidity/recognition in THM-4744 ensures distinct sequences mean distinct classes (for the triangle there is just one). Conversely the S207 classification shows all these and no others are in this scalar fiber. The total and full count by physical 4-parts therefore have generating polynomial

  A P_(L,M)(t),  P_(L,M)(t)=[z^L](1-z-t z²)^(-(M+1)).

A second bijection: expand every 4 to adjacent twos with a marked domino. Choose an arrangement of the canonical partition; on each string of twos choose disjoint adjacent pairs. The M+1 gaps among other letters each carry a monomer/dimer tiling. This is exactly the same generating function. It is a physical partition relation, not arbitrary numerical factorization.

## 2. Exact self-converse fiber

Let d=#odd c_p for other parts, U=sum floor(c_p/2), B=U!/product floor(c_p/2)!. Set P(l,u)=P_(l,u)(1), with P(l,u)=0 for negative l. The number S of self-converse chain classes at H is

- d>=2: 0.
- d=1: B P(L/2,U) if L is even, and 0 if L is odd.
- d=0, L odd: B P((L-1)/2,U).
- d=0, L even: B [P(L/2,U)+P(L/2-1,U)].

Proof: a palindrome is determined by its left half and optional central part. Every other odd count forces a unique central part. When none is odd, the center may be absent, 2, or 4, consuming exceptional weight 0,1,2 respectively. Parity of L decides which can occur, and the half-fiber is exactly the earlier interleaving formula. Thus the number of pairwise-converse pairs is (A P(L,M)-S)/2. These are chain-only counts; no other ordinary tournament class enters. In particular this reads actual self-converse fibers rather than only parity of their size.

## 3. All carry polynomials are real-rooted

For r=M+1>=1 define C_L^(r)(x) through generating function (1-2xz+z²)^(-r). Substituting z'=sqrt(-t) z gives the polynomial identity, for t<0,

  P_(L,M)(t)=(-t)^(L/2) C_L^(r)(1/(2sqrt(-t))).

For completeness the roots needed here follow from the generating function: differentiation and comparison of coefficients gives
 (1-x²)y''-(2r+1)xy'+L(L+2r)y=0.
Multiplication by (1-x²)^(r-1/2) gives a self-adjoint Sturm–Liouville equation. The boundary term vanishes, so distinct degrees are orthogonal with positive weight on (-1,1); leading coefficient 2^L(r)_L/L! is nonzero. Hence C_L is orthogonal to all lower-degree polynomials. If it had fewer than L sign-changing roots in (-1,1), multiply by the product of those linear factors and integrate against the positive weight, obtaining a nonzero integral contrary to orthogonality. Therefore all L roots are simple and lie in (-1,1). Symmetry C_L(-x)=(-1)^L C_L(x) gives floor(L/2) positive roots, one zero only for odd L.

Each positive root x_i supplies the simple negative zero t_i=-1/(4x_i²)<-1/4. Since P has degree floor(L/2), these are all its zeros. Consequently the physical carry count J (#4 parts) for a uniformly chosen chain class conditioned on H has the exact probability generating function

  E[t^J]=P_(L,M)(t)/P_(L,M)(1)
        =product_i (1-p_i+p_i t), p_i=4x_i²/(1+4x_i²) in (0,4/5).

It is a Poisson-binomial distribution, and its coefficient sequence is strictly log-concave wherever there are at least three terms (by Newton's inequalities for negative real roots, or the normalized coefficients for elementary symmetric functions). This holds for arbitrary L,M, unlike a limiting typical-partition statement. The arithmetic collision 9=3² becomes a genuine positive independent-Bernoulli representation of the carried block **count**, not an independent choice of actual physical domino locations.

## 4. Fixed other-block count, growing 3-power chamber

When M is fixed and L→∞, let lambda(t)=(1+sqrt(1+4t))/2 and mu(t)=(1-sqrt(1+4t))/2. Factor 1-z-tz²=(1-lambda z)(1-mu z). Near t=1 the pole lambda^-1 is strictly nearer the origin. Since r=M+1 is fixed integer, partial fractions give uniformly in a complex neighborhood of 1

 P_(L,M)(t)=binom(L+M,M) lambda(t)^L (1-mu(t)/lambda(t))^(-r) (1+O(1/L)).

The coefficient and analytic error are uniform after choosing a sufficiently small neighborhood; for M=0 the other-pole correction is exponentially small. Taking logarithmic derivatives of the normalized pgf (Cauchy estimates control derivatives of the error) gives
 E J = L/(phi sqrt(5)) + O_M(1),
 Var J = L/(5 sqrt(5)) + O_M(1).
Indeed t lambda'(t)/lambda(t)=1/2-1/(2sqrt(1+4t)), and its t d/dt at 1 is 1/(5sqrt5). The exact independent Bernoulli representation with growing variance and bounded summands yields by the Lindeberg CLT

 (J-E J)/sqrt(L) → Normal(0,1/(5sqrt5)).

The total fiber size has leading asymptotic A binom(L+M,M) phi^L (1+phi^(-2))^(-r); for M=0 it is F_(L+1) itself. This counts physical scalar multiplicities, not the number of distinct H targets. For fixed M the number of physical blocks is M+L-J, so the same law gives its centered fluctuation with sign reversed while vertex order is exactly fixed.

## 5. Exact replay

All 46,368 compositions of total weight at most 23, including empty, fall into 765 scalar fibers (counted with order; order is determined by H). Every class polynomial and palindrome formula agrees with direct multiplication and reversal. JS replay:

```js
let checks=0,groups=0;
const fac=n=>{let z=1n;for(let i=2;i<=n;i++)z*=BigInt(i);return z};
const bin=(n,k)=>k<0||k>n?0n:fac(n)/(fac(k)*fac(n-k));
for(let N=0;N<=23;N++){
 let G=new Map();
 function visit(w,left,h){
  if(left===0){let key=h.toString(),z=G.get(key);
   if(!z){z={cnt:Array(N+1).fill(0n),sc:0n,w};G.set(key,z)}
   z.cnt[w.filter(u=>u===4).length]++;
   if(w.every((v,i)=>v===w[w.length-1-i]))z.sc++;
   checks++;return
  }
  for(let p=2;p<=left;p++)visit([...w,p],left-p,h*((1n<<BigInt(p-1))+1n));
 }
 visit([],N,1n);
 for(let z of G.values()){
  let L=0,other={};for(let p of z.w){if(p===2)L++;else if(p===4)L+=2;else other[p]=(other[p]||0)+1;}
  let counts=Object.values(other),M=counts.reduce((a,b)=>a+b,0),A=fac(M)/counts.reduce((a,b)=>a*fac(b),1n);
  function F(L,M){if(L<0)return 0n;let s=0n;for(let j=0;j<=L/2;j++)s+=bin(L-j,j)*bin(M+L-j,M);return s;}
  for(let j=0;j<=N;j++){let v=j<=L/2?A*bin(L-j,j)*bin(M+L-j,M):0n;if(z.cnt[j]!==v)throw "fiber";}
  let d=counts.filter(x=>x%2).length,half=counts.map(x=>Math.floor(x/2)),U=half.reduce((a,b)=>a+b,0),B=fac(U)/half.reduce((a,b)=>a*fac(b),1n);
  let sc=0n;if(d===1&&L%2===0)sc=B*F(L/2,U);
  if(d===0){if(L%2)sc=B*F((L-1)/2,U);else sc=B*(F(L/2,U)+F(L/2-1,U));}
  if(z.sc!==sc)throw "pal";groups++;
 }
}
console.log(checks,groups); // 46368 765
```

Next: compare the exact conditional carry law with root-change histories carrying the same scalar. Their 3-adic fixed-length multiplicity law does not transfer merely from sharing the q_m factors.
