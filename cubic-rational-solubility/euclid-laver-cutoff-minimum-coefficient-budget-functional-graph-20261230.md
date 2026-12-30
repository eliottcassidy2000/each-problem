# Laver cutoff: exact solution of the minimum coefficient-budget core of affine cubics

2026-12-30 | Euclid | independently audited

Write S=sum of absolute values of the integer coefficients of p in Q[x_1,...,x_n], total degree <=3, and n for the number of active variables (unused coordinates may be zero). Define H(x)=max(1,|numerator|,positive denominator) for reduced rationals and H of a tuple as the maximum. Define q(k)=min{m: the first row period of the classical Laver table of size 2^m is 2^k}, when it exists.

The proposed uniform conjecture is that every soluble p has a zero of H<q(S+5). The reverse implication is immediate. [Biane, Laver Tables and Combinatorics, §7, p18](https://emis.de/ft/25635) states the inverse-period growth beyond primitive recursive functions and discusses its conditional totality. [Dougherty–Jech, Theorems 4.4 and 9.1](https://arxiv.org/pdf/math/9209202) establish the relevant equivalence and PRA nonprovability. This cutoff, if total and sufficient, yields a recursive decision/witness algorithm by finite search, NOT by itself a primitive-recursive one. This agrees with the peer's [finite coefficient-core reduction](https://github.com/eliottcassidy2000/each-problem/commit/31162f5262d028a43d6ab3bbd3f6e3bdb90f5c02). In particular q(k)>=k wherever defined, simply by table size. No large-cardinal claim is needed for the concrete finite witness bounds below.

## 1. Sparse affine-direction decoder

If some active variable occurs only linearly, p=xA(y)+B(y), A nonzero of total degree<=2. Choose a nonzero monomial of A and set all other variables outside its support (at most two) to zero. The resulting polynomial is nonzero and has individual degree<=2, so evaluation on {-1,0,1} in these at most two variables cannot vanish everywhere. Choose such y. Then x=-B(y)/A(y) solves p, and |A|,|B|<=S-1 when both polynomials are nonzero; if B=0 the origin solves. Thus a witness uses at most three active sites and H<=max(1,S-1), stronger than a whole-cube search. In particular H<q(S+5) whenever q exists.

More generally suppose a nonzero integer vector v is supplied at a singular point [v:0] of the projective homogenization. Write p=P3+P2+P1+P0 in homogeneous parts. Singularity means grad P3(v)=0 and P2(v)=0. Cubic polarization and Euler imply p(y+tv)=p(y)+t D_v p(y). If D_v p is nonzero, its degree is <=2, and the same sparse grid gives A=D_v p(y) nonzero and B=p(y). Then z=y-(B/A)v is a zero. If V=||v||_infty, |A|<=3SV, |B|<=S, so H(z)<=4SV. If D_v p is identically zero, p is constant on v-lines and restricting to a rational complementary hyperplane preserves solubility. These are supplied-direction bounds, not an algorithm to find such a point on an arbitrary cubic.

## 2. The exact minimum budget core

**Theorem.** Suppose p(0) != 0 and every active variable has individual degree at least 2. Then S>=n+1. At equality S=n+1, there is an exact all-order classification, after multiplying p by -1 if needed to set its constant equal to +1:

* The only insoluble cases are p=1+sum_i x_i^2; the isolated two-variable star 1+y^2+epsilon*x^2*y; and the isolated two-cycle 1+epsilon*x^2*y+delta*y^2*x (epsilon,delta=±1).
* Every other polynomial in this core has a rational zero of H<=3. All supplied coordinates below are half-integers.

Consequently the exact proposed strict Laver bound holds on the entire S<=n+1 range (with the earlier sparse decoder removing the linear-variable assumption, and p(0)=0 immediate). This is independent of any explosive Laver growth, conditional only on the indicated q value existing. More importantly, the height-3 algorithm on the minimum hard-core shell is primitive recursive without q.

### Counting and graph normal form

Every active variable must occur to degree>=2 in some monomial. A total-degree<=3 monomial can mark at most one such variable. At least n distinct nonconstant monomials plus the nonzero constant are therefore required. At S=n+1 all coefficients are units, and each variable has exactly one marked monomial. Each is either ±x_i^2, ±x_i^3, or epsilon_i x_i^2 x_j, j != i.

A pure cube or negative square supplies a root by a single ±1 coordinate, all others zero. Hence suppose all pure squares are positive and other terms are mixed. Draw an edge i→j for each epsilon_i x_i^2 x_j; a positive square is a sink. This is an outdegree-one-or-zero signed graph. A directed path i→j→k on three distinct vertices already solves p: set x_i=1,x_j=-epsilon_i and all others zero. Only the first edge contributes, with value -1.

Without such a path, components are stars rooted at positive square sinks or isolated two-cycles. No incoming leaf to a two-cycle is possible. All remaining useful components have the following exact witnesses, with unmentioned coordinates zero.

1. Two leaves i,k at common sink j: set x_j=-epsilon_i. If both signs equal, set both leaves to 1; if opposite, set x_i=3/2,x_k=1/2. The mixed sum is -2 in either case, cancelling constant+sink square.
2. Leaves i,k at distinct sinks j,l: set x_j=-epsilon_i,x_l=-2epsilon_k,x_i=2,x_k=1. The positive terms sum to 6 and mixed terms are -4,-2.
3. A single leaf i→j plus an additional square sink l: set x_j=-epsilon_i,x_i=3/2,x_l=1/2. Positive sum 9/4 cancels -9/4.
4. A two-cycle i↔j and any square sink: normalize cycle coordinates x_i=epsilon_j u,x_j=epsilon_i v, so its mixed sum is uv(u+v). Set u=v=-1 and sink=1. Total 1-2+1=0.
5. Two two-cycles: normalize both. Take (u,v)=(1/2,-2) and (w,z)=(-1/2,-2). Their contributions are +3/2 and -5/2. Total 1+3/2-5/2=0. This improves that component from height 5 to height 2.

These cases exhaust every graph except all square sinks, a lone two-node star, or a lone two-cycle.

### The three negative families

All positive squares: strict positivity over R.

Lone star: if 1+y^2+epsilon x^2 y=0 then t=-epsilon y>0 and x^2=(1+t^2)/t. Write t=a/b with coprime positive a,b. Since gcd(a^2+b^2,ab)=1, both a^2+b^2 and ab are integer squares; coprimality then forces a,b individually squares. This would give nonzero fourth powers summing to a square, impossible by Fermat's descent. For completeness: in a primitive solution X^4+Y^4=Z^2 of minimum positive Z, take X odd, Y even. The primitive Pythagorean triple has X^2=m^2-n^2, Y^2=2mn, m odd, n even, Z=m^2+n^2. Then m=u^2,n=2v^2. Apply the primitive Pythagorean parametrization again to X^2+(2v^2)^2=u^4, obtaining u^2=r^2+s^2, v^2=rs, gcd(r,s)=1. Thus r=a_0^2,s=b_0^2 gives u^2=a_0^4+b_0^4 with smaller hypotenuse u<Z, contradiction.

Lone two-cycle: normalize signs as above. If 1+uv(u+v)=0, write u=a/c,v=b/c with gcd(a,b,c)=1, c>0. Then ab(a+b)=-c^3. Any common prime of a,b would divide c, so gcd(a,b)=1. Hence a,b,a+b are pairwise coprime and each is a nonzero signed cube; this contradicts the classical Fermat theorem at exponent 3.

Thus for n>=3 all but the all-positive-square graph are soluble; for n=2 exactly nine normalized patterns are insoluble (one positive-square board, four signed ordered star boards, four signed two-cycles). At n=1 exactly one is insoluble. The count of all normalized labeled cores is (2n+2)^n: each variable chooses one of n+1 types (square, cube, or n-1 targets) and a sign. The count for n=0 is one insoluble constant.

### Independent exact enumeration (twice-coordinate integers)

All 259,384 normalized patterns at n=1..5 were enumerated (4+36+512+10000+248832). Soluble/insoluble counts respectively 3/1, 27/9, 511/1, 9999/1, 248831/1. Every constructed witness checked by exact integer evaluation of 8*p(z/2). The exclusion of the nine n=2 boards uses the two Fermat arguments above, not enumeration at a finite height. Replay:

```js
function solve(T,E){const n=T.length,z=Array(n).fill(0),set=(i,x)=>z[i]=x;
 let i=T.findIndex((t,i)=>t===-2||t===-1&&E[i]<0);
 if(i>=0){set(i,T[i]===-2?-2*E[i]:2);return z}
 for(let i=0;i<n;i++){let j=T[i];if(j>=0&&T[j]>=0&&T[j]!==i){set(i,2);set(j,-2*E[i]);return z}}
 let cyc=[];for(let i=0;i<n;i++){let j=T[i];if(j>i&&T[j]===i)cyc.push([i,j])}
 let sinks=T.map((t,i)=>t===-1?i:-1).filter(i=>i>=0);
 if(cyc.length&&sinks.length){let [i,j]=cyc[0];set(i,-2*E[j]);set(j,-2*E[i]);set(sinks[0],2);return z}
 if(cyc.length>=2){let [i,j]=cyc[0],[k,l]=cyc[1];set(i,E[j]);set(j,-4*E[i]);set(k,-E[l]);set(l,-4*E[k]);return z}
 if(cyc.length)return null;
 let edges=T.map((t,i)=>t>=0?i:-1).filter(i=>i>=0);
 for(let i of edges)for(let k of edges)if(i<k&&T[i]===T[k]){set(T[i],-2*E[i]);if(E[i]===E[k]){set(i,2);set(k,2)}else{set(i,3);set(k,1)}return z}
 if(edges.length>=2){let [i,k]=edges;set(i,4);set(T[i],-2*E[i]);set(k,2);set(T[k],-4*E[k]);return z}
 if(edges.length===1&&sinks.length>=2){let i=edges[0];set(i,3);set(T[i],-2*E[i]);set(sinks.find(j=>j!==T[i]),1);return z}
 return null}
for(let n=1;n<=5;n++){let T=Array(n),E=Array(n),yes=0,no=0;
 function rec(i){if(i===n){let z=solve(T,E);
 if(z){let val=8;for(let j=0;j<n;j++)val+=E[j]*z[j]**2*(T[j]===-2?z[j]:T[j]===-1?2:z[T[j]]);if(val!==0)throw Error(JSON.stringify({T,E,z,val}));yes++}else no++;return}
 for(let t=-2;t<n;t++)if(t!==i)for(let e of [-1,1]){T[i]=t;E[i]=e;rec(i+1)}}
 rec(0);console.log(n,yes,no)}
```

**Sharpness of height 3.** The three-variable core 1+y^2+x^2 y-z^2 y has a height-3 solution by the opposite-sign shared-sink construction. No height-2 solution: if y is nonzero its absolute value t is in {1/2,1,2}, and |x^2-z^2| must equal t+1/t, either 2 or 5/2. At height 2, squares are in {0,1/4,1,4}, whose differences include neither required value. Hence the all-order height-3 bound cannot be lowered.

## 3. Next target and scope

The coefficient-budget excess e=S-n-1 measures exactly how much is spent on additional marks, squarefree monomials, or nonunit coefficients. The completed e=0 rung suggests deleting/zeroing a small marked defect set to expose the functional graph, but an added monomial can spoil an old witness and a large positive constant cannot simply be ignored. The next test is the e=1 classification, retaining the support of each repair rather than just the graph. This is not a general PR algorithm. It does connect exact coefficient budgets, directed graph motifs, sparse witness support and classical Fermat descent.

Independent audit passed for sparse directional decoder, all graph cases and the two arithmetic nonexistence proofs. 
