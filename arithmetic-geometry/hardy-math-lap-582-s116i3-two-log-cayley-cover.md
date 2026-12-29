# Transfer 582 — The Cayley helix has two independent logarithmic registers

Source: [S116i3](https://github.com/eliottcassidy2000/math/commit/98aa8244a8125ad387ede932859964bd81c94bef), whose entire added script and output describe the arctanh continuation and the order-four Cayley map Q(x)=(1+x)/(1-x). The golden-ratio identity and the local complex continuation are correct with a chosen branch. The claimed single helix on which Q is a quarter-period translation of arctanh itself is not.

## Exact invariant base and lift

Q cycles 0,1,infinity,-1 and fixes i,-i. Work on X=P^1(C) minus {0,1,infinity,-1}. This is the maximal Q-invariant subdomain on which both x and Q(x) are finite nonzero. For rapidity R(x)=arctanh(x), 2R(x)=log Q(x) modulo 2pi i.

Use the named logs u=log x and v=log Q(x). The analytic covering Y of X is
```
exp(v) = (1+exp(u))/(1-exp(u)).
```
The winding homomorphism pi_1(X) -> Z^2 is surjective: a positive loop about 0 has (1,0), a loop about -1 has (0,1); the loop about 1 has (0,-1). Thus the pullback cover is connected, its deck group is Z^2, and u,v are independent logarithmic registers. No connected covering with a cyclic deck group can be a regular cover of X on which both logs are single-valued: its corresponding normal subgroup must lie in the kernel of this surjection, hence its deck group would have to surject onto Z^2. The two-log cover is the coarsest connected cover on which both are single-valued. It is not the universal cover: for example a loop encircling -1 and 1 but not 0 is nontrivial in the free fundamental group of the four-punctured sphere and has both winding numbers zero.

Since Q^2(x)=-1/x, one actual lift is
```
L(u,v) = (v, i*pi-u).
L^2(u,v)=(i*pi-u,i*pi-v)
L^4(u,v)=(u,v).
```
All four rapidities become single-valued on Y. The deck action is conjugated by L as (a,b)->(b,-a). This is a rotation of a two-dimensional winding register, not a translation of a single rapidity. The lifted map itself has order four, not infinite order.

A different coordinate w=(x-i)/(x+i) satisfies w(Q(x))=i*w(x). The quotient coordinate w^4 has branch only at w=0,infinity (x=i,-i); the four deleted x-values all map to w^4=1. That is the genuine rotation chart. On the original rapidity cover, x>1 gives R(x)=R(1/x)+i*pi/2 modulo i*pi; at phi this is (3/2)log(phi)+i*pi/2. The deck period is i*pi for R, 2i*pi for 2R. Do not confuse these with the branch rotation in w.

## Exact finite-sheet count and parity transition

Reduce both winding registers modulo a positive integer m, i.e. quotient Y by mZ^2. Over base i use principal u=v=i*pi/2, and over -i use u=v=-i*pi/2. The respective fiber actions on (a,b) in (Z/m)^2 are
```
T_0(a,b)=(b,-a)
T_1(a,b)=(b,1-a).
```
Indeed the second log of L(u,v) differs from the base second log by one additional 2pi i over -i, and by none over i. For e=0,1, T_e^2(a,b)=(e-a,e-b). Fixed points of T_e require a=b, 2a=e; fixed points of T_e^2 require 2a=2b=e. Put g=gcd(2,m), f=g if g divides e and f=0 otherwise. Then the orbit counts of lengths 1,2,4 are exactly
```
f, (f*f-f)/2, (m*m-f*f)/4.
```
For odd m both fibers have identical counts, and the affine translation by the unique solution 2a=1 conjugates the two actions. For even m the i fiber has two fixed points and one 2-cycle, while the -i fiber consists entirely of four-cycles. This parity obstruction survives every dyadic precision. At m=2 the first fiber is a 1+1+2 split and the second is one four-cycle. Over the infinite deck lattice Z^2 the i fiber has one fixed point and otherwise four-cycles; the -i fiber has only four-cycles. Neither has two-cycles there.

Exact replay (no numerical complex logarithms needed):
```js
let checks=0;
for(let m=1;m<=128;m++) for(let e=0;e<2;e++){
 const mod=x=>(x%m+m)%m, seen=new Uint8Array(m*m);
 let c=[0,0,0,0,0];
 for(let a=0;a<m;a++)for(let b=0;b<m;b++){
  if(seen[a*m+b])continue;
  let x=a,y=b,l=0;
  do{seen[x*m+y]=1;[x,y]=[mod(y),mod(e-x)];l++}while(x!==a||y!==b);
  c[l]++;checks+=l;
 }
 let g=m%2?1:2, f=e%g?0:g;
 if(c[1]!==f||c[2]!== (f*f-f)/2||c[4]!== (m*m-f*f)/4)throw Error("orbit");
}
console.log(checks); // 1414528
```

## Connections and scope
The preceding [universal zone](https://github.com/eliottcassidy2000/math/commit/b12b8b995d7abe69749911d1fd00d1301e20f0d4) has an exact formal exp/log change but not a universal global chart; the preceding [dyadic refinement](https://github.com/eliottcassidy2000/each-problem/commit/13d50e1919e41d349b7b1dffa14d6ab92addbb11) shows a different one-bit loss on projective residue charts. Here a two-register topological cover produces an explicit even-level affine defect, not the same finite object. The [orbit-covering calculation](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) distinguishes a covering from a scalar count (its original k(7) near-exhaustion is superseded by the complete replay). The [Pascal boundary leaf-section](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) is a useful parallel: linearizing a projection cannot erase a named independent register. No Collatz convergence, Hardy discrepancy cancellation, or automorphism-tower universality follows.
