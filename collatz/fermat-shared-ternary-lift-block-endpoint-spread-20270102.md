# C005: shared ternary lifts across a three-step Collatz block

Read receipt: owner conversation C005, UTF-16 offsets [34126,46041), source length 1147554, FNV-1a d581282c. The source distinguishes a cut and a periodic projection, ranks versus geometric widths, 3/8 clocks and nilpotence versus periodicity. No developmental/psychological law is inferred. Its twin-prime correction is incomplete: 7 and 11 have midpoint 9, not 8. The only twin-prime midpoint not divisible by six is 4. An exact mathematical transfer is that repeated local maxima may forget a common lift.

## 1. A synchronized inverse-block operator

Use the ordinary shortcut map T(x)=x/2 if x is even, (3x+1)/2 otherwise, on positive integers. Reverse steps E(y)=2y and O(y)=(2y-1)/3 (the latter exactly when y=2 modulo 3). For z>0 define the positive operator L on functions of positive integers by (Lf)(y)=f(Ey)+z 1_(y=2 mod3) f(Oy). Then L^M 1 counts actual histories with weight z^k for k odd steps, independent of any random model. Distinct length-M reverse words give distinct starts since T is deterministic.

Let V be positive on Z/3^h Z, extended periodically. When a physical y is specified modulo 3^(h+b), the entire L^b V, including every competing path, is determined. Set J_b V(r)=max over the 3^b lifts of r of (L^b V)(y). In contrast define P V(r)=V(2r)+z 1_(r=2 mod3) max_j V((2r-1)/3+j3^(h-1)), j=0,1,2, with indices mod3^h. Induction using positivity gives J_b V <= P^b V. The first operator keeps the SAME lift across competing histories, whereas P can change it independently at each branch. Strict failure at h=2,b=3,z=1, V=(2,1,1,1,1,1,1,1,1): on r=8 the exact shared maximum is 6 and P^3 V=7 (direct enumeration of 27 lifts). The cut is physical, not a stochastic independence assumption.

## 2. Exact 3-block certificate

For h=10,b=3,z=3/2, the replay below constructs integer V between 1 and 10^9 and verifies
```
1000 * 8 * (L^3 V)(y) <= 8 * 3701 * V(y mod 3^10)
```
on ALL 3^13=1,594,323 rows. Row margin at least 21608 in this scaled inequality. The independent-lift P^3 test with this SAME V and threshold fails 4403 of 59049 rows; its largest ratio exceeds 4.35 rather than the synchronized 3.700477. This is improvement in the certificate's information retention, not a claim to beat Shannon's best one-step exponent at higher h.

All entries in the final replay are exact safe integers. Induct on b: if array a is 2^(b-1) L^(b-1)V, then next array b[r]=2a[2r mod len(a)]+3 1_(r=2 mod3)a[((2r-1)/3) mod len(a)] is 2^b L^b V; the larger period is three times len(a).

Write mu=(3701/1000)^(1/3). Positivity and V>=1 imply for M=3s+r, 0<=r<3,
L^M 1 <= (5/2)^r (3701/1000)^s V <= (25/4)10^9 mu^M.
Thus the number of actual starting integers reaching any named y in M steps with exactly k odd steps is at most (25/4)10^9 mu^M (2/3)^k, also an upper bound for at least k odd steps. At k>=4M/7 the exponential base is <1.227. For k>=0.63M, it is <1.199. There is no bounded-height or no-cycle premise.

## 3. A physical endpoint-spread theorem in every fixed prefix cylinder

Fix any legal binary parity prefix of L steps, j of them odd. Its starting points constitute precisely one class mod 2^L. Indeed T^L(x+2^L)=T^L(x)+3^j within each such class, and the next parity distinguishes the two lifts as 3^j is odd. Along any positive sufficiently high block of 2^M starts on that class, the post-prefix values are an arithmetic progression a+3^j t, 0<=t<2^M. Since 3^j is odd, they see every mod 2^M class exactly once; hence every M-letter suffix word appears exactly once. Choose the block high enough that all suffix states exceed any fixed height, using the trivial lower bound T^i(x)>=x/2^i.

There are exactly binom(M,k) physical distinct post-prefix starts with k odd steps. The affine formula is T^M(x)=3^k/2^M*(x+c) with 0<=c<2^M: the sum of the odd increments with weights 2^i/3^(number of odd steps up through i) is at most sum 2^i <2^M. Thus their endpoints lie in an interval of width at most (3^j+1)3^k. The preceding actual inverse multiplicity bound implies at least
```
binom(M,k)*(3/2)^k / ((25/4)10^9 mu^M)
```
distinct endpoints. With X=3^k, M=7r,k=4r, the binomial mode bound binom(M,k)>=(M+1)^(-1) (M/k)^k (M/(M-k))^(M-k) gives Omega(X^.762/log X) distinct physical endpoints in that interval, with constants independent of prefix position; its width is marked by 3^j. With M=19r,k=12r every literal suffix ASCENDS since 3^12>2^19. The analogous exponent is .68888814..., so Omega(X^.688/log X) distinct ascending endpoints even with any fixed prescribed earlier prefix and arbitrarily large physical lower height. Decimal inequalities can be relaxed to rational .762 and .688; equivalently compare positive integer powers. This is a deterministic endpoint-spread bound; it does NOT prove descent, density of the known basin, or convergence. The stated spread can hold even when distinct endpoints belong to the same eventual basin.

## 4. HN source pass, Scope

Personally read full scope.tex at openai/math@a2bbc6fd79ca59f967fa6599169d1e688ca75185. The Scope Lemma preserves all occurring shots in a four-Bar joined cycle; in scope-masks, x in A_E implies A_E subset M_(x,L). The actual rule intersects R(L) with unions over each named mark. A safe stronger abstract filter uses mutual compatibility: put an edge xy if x belongs to M_y and y belongs to M_x; require own membership on each vertex. Every actual occurrence set A_E is a clique hitting every marked set X (and is contained in R(L)). Thus retain only rays in a maximal clique of the induced graph on R(L) that hits every X. This is safe under the source hypotheses and exactly characterizes rays lying in some abstract compatible hitting set; it need not be equivalent to the physical sweep. Example: three marks A,B,C each with bits 0,1, compatibility equality A-B and B-C but inequality A-C, no cross-family duplicates. Every ray has a compatible choice in each mark separately, so the existing union/intersection criterion retains all six; no clique hits all three. This is an abstract obstruction, not a counterexample to any source lemma and not an independent entire HN verification.

The same lost-information mechanism appears in J_b versus P^b: separate allowed continuations may require incompatible lifts. The right next Collatz step is to exploit larger synchronized blocks or multiple marked parity cuts; no unconditional stopping theorem follows.

## Replay

```js
// Node.js. Only the search for V is floating point; the complete final check
// uses exact integer arithmetic (all intermediates < 2^53).
const h=10,L=3,m=3**h,z=1.5;
let V=new Float64Array(m).fill(1);
const arrays=Array.from({length:L},(_,i)=>new Float64Array(m*3**(i+1)));
for(let it=0;it<100;it++){
 let a=V;
 for(const b of arrays){let p=a.length;
  for(let r=0;r<b.length;r++)b[r]=a[2*r%p]+(r%3===2?z*a[((2*r-1)/3)%p]:0);
  a=b;
 }
 let W=new Float64Array(m),mx=0;
 for(let r=0;r<a.length;r++){let j=r%m;W[j]=Math.max(W[j],a[r]);mx=Math.max(mx,a[r]);}
 for(let r=0;r<m;r++)W[r]/=mx;
 V=W;
}
V=Array.from(V,v=>Math.max(1,Math.round(v*1e9)));
let a=Float64Array.from(V);
for(let l=0;l<L;l++){let p=a.length,b=new Float64Array(3*p);
 for(let r=0;r<b.length;r++)b[r]=2*a[2*r%p]+(r%3===2?3*a[((2*r-1)/3)%p]:0);
 a=b;
}
let margin=Infinity;
for(let r=0;r<a.length;r++){
 let d=8*3701*V[r%m]-1000*a[r];
 if(!Number.isSafeInteger(d)||d<0)throw Error("failed exact certificate");
 margin=Math.min(margin,d);
}
let u=V.slice();
for(let l=0;l<3;l++){let b=[];
 for(let r=0;r<m;r++){let v=2*u[2*r%m];
  if(r%3===2){let q=(2*r-1)/3;v+=3*Math.max(u[q%m],u[(q+m/3)%m],u[(q+2*m/3)%m]);}
  b.push(v);
 }u=b;
}
let bad=0;for(let r=0;r<m;r++)if(1000*u[r]>8*3701*V[r])bad++;
console.log({rows:a.length,margin,bad}); // 1594323,21608,4403

```

Exact rational exponent checks (executed, both pass): for (n,k,s)=(7,4,762),(19,12,688), set N=n^n 3^k,D=k^k(n-k)^(n-k)2^k. Verify N^3000 1000^(1000n)>D^3000 3701^(1000n)3^(3ks). The credit base comparison also passes 3701^7 2^12 1000^14 < 1227^21 3^12. The ascent base comparison is (3701^100 2^189 1000^200 < 1199^300 3^189), PASS.
