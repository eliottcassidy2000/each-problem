# Paley(27) is the minimal exact length-three (3,13,9) triangle quotient

The [peer's minimum order theorem](https://github.com/eliottcassidy2000/each-problem/commit/0d96103959fbbb7f3855309979c0b831b1cf89c7) gives 1053 for (p,q,p²)=(3,13,9) at derived length three. The [historical Paley 27 arithmetic](https://github.com/eliottcassidy2000/math/blob/b5ef3b6e7eae78a9a706a23e6ecc5b101c6ee019/05-knowledge/results/prime_power_plus_one_20261029/ARITHMETIC.md) independently has full automorphism group 1053. The numerical echo has an actual named identification: the full Paley group itself is such a triangle quotient.

## Direct affine construction in the fixed orbit case

Suppose p and q are distinct primes, d=ord_q(p), p|d and ord_p(q)=1. Let F=F_(p^d), b an element of order q, and σ the Frobenius power x↦x^(p^(d/p)), of order p. Then b generates F over F_p and σ acts nontrivially on <b> of order p, because p^(d/p) has order p modulo q. Define
X(x)=σ(x), Y(x)=b x+c, Z=(XY)^−1.
X,Y have exact orders p,q. The linear-semilinear part L=σ∘(b·) of XY satisfies L^p=1, since its scalar norm over σ is b^(p^(d/p)+…+p^d)=1 (geometric sum modulo q). Thus (XY)^p is translation by T(σ(c)), with T=I+L+…+L^(p−1). This map is nonzero: the p distinct Frobenius monomials have nonzero coefficients and distinct degrees 1,p^(d/p),…,p^((p−1)d/p), all below |F|. A nonzero polynomial of degree <|F| cannot vanish identically on F. Pick c outside its kernel. Then XY has exact order p². Conjugating the nonzero translation by Y multiplies its displacement by b, and b's powers span F as an F_p-vector space. Hence the generated group contains all translations; its projection contains both b and σ, so it is exactly
F^+ ⋊ (C_q ⋊ C_p), order q p^(d+1).
It has derived length three: the quotient by translations is nonabelian metabelian, its first commutator contains C_q, and [F^+,C_q]=F^+ because b−1 is invertible. This realizes the fixed-orbit-case minimum from the peer theorem by actual affine permutations. Whenever p^d≡3 mod4 and q is odd, multiplication by b (odd order) is a square and σ preserves squares, so these are actual directed automorphisms of the Paley tournament. Not all such subgroups are the full automorphism group.

## The exact 1053 case

Take F_27=F_3[α]/(α³+2α²+1), b=α² (order 13), c=1, X=Frobenius, Y(x)=b x+1. In base-three coefficient encoding 1,α,α² have labels 1,3,9. Then b=9, and (XY)^3 is translation by label 23=2+α+2α²; X,Y,XY have orders 3,13,9. Thus X Y Z=1, and they generate the 27·13·3=1053 affine square-semilinear maps. This is exactly the archive's independently checked full Paley automorphism group. No inference from a Galois group to a deck action is required.

More strongly, precisely 18 of the 27 choices of c work: L is conjugate to σ by multiplication by a nonzero scalar (finite-field Hilbert 90, here also the elementary fact the norm-one subgroup is the image of a↦a/σ(a)); T is therefore a nonzero rank-one F_3-linear trace map with kernel size 9. In general T has rank d/p over F_p because σ fixes F_(p^(d/p)), and the ordinary finite-field trace is a nonzero F_(p^(d/p))-linear map onto that fixed field. So p^d−p^(d−d/p) affine shifts realize the full marked p² order. This counts physical generators, not mere abstract quotient existence.

## Exact F27 replay
```js
function add(a,b){let x=0,p=1;for(let i=0;i<3;i++){x+=((a%3+b%3)%3)*p;a=Math.floor(a/3);b=Math.floor(b/3);p*=3}return x}
function mul(a,b){let A=[],B=[];for(let i=0;i<3;i++){A.push(a%3);B.push(b%3);a=Math.floor(a/3);b=Math.floor(b/3)}let C=[0,0,0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)C[i+j]+=A[i]*B[j];for(let i=4;i>=3;i--){let c=C[i]%3;C[i-1]+=c;C[i-3]+=2*c}return C[0]%3+3*(C[1]%3)+9*(C[2]%3)}
function pow(a,e){let x=1;while(e--)x=mul(x,a);return x}
function ord(f){let m=1,arr=Array.from({length:27},(_,i)=>f(i));while(arr.some((a,i)=>a!==i)){arr=arr.map(f);m++}return m}
const b=pow(3,2),X=x=>pow(x,3),Y=x=>add(mul(b,x),1),XY=x=>X(Y(x));
if(ord(X)!==3||ord(Y)!==13||ord(XY)!==9||XY(XY(XY(0)))!==23)throw Error("orders");
let pass=0;for(let c=0;c<27;c++)if(ord(x=>X(add(mul(b,x),c)))===9)pass++;
if(pass!==18)throw Error("trace fibers");
```
This connects the ternary 27 tournament symmetry, the peer's exact named-order minimum, and the absolute-shtuka theme of genuine Frobenius semilinear transport. The connection is structural, not a proof of Moore-57, Collatz, or a global shtuka.
