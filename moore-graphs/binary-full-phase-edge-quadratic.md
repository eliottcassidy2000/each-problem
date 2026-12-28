# Moore binary dynamics: full phase diagram and preserved edge quadratic

C035, corpus lines 13601–14000, 2026-12-28. The marked d²-dimensional relational plaquette register is naturally the even tape subspace W of a diameter-two Moore graph. The transcript establishes the rank and projection there. Here we recover the missing odd-parity half and the literal edge quadratic.

Let A be its binary adjacency matrix, J=11^T, n=d²+1. For odd d>=3, A²=A+J and AJ=JA=J. Hence A³=A, A² is idempotent, ker A=ker A², and im A=im A². The full tape decomposition is

    F_2^n = ker A ⊕ im A.

The previous even-register rank r gives full rank r+1, since parity of Ax equals parity of x and exactly one extra odd-parity dimension occurs. The kernel has dimension k=n−r−1 and is contained in W. On im A the restriction of A equals I+J, since A² is identity there and A²+A=J. In particular on even images A fixes the tape; on odd images it sends the tape to its complete binary complement.

## Exact dynamical counts

There are 2^r fixed points, all even. There are 2^(r−1) genuine two-cycles, each consisting of two complementary odd tapes at Hamming distance n. Each image phase has exactly 2^k preimages, including its predecessor phase on the cycle. Every tape enters its terminal fixed point or two-cycle in at most one tick. No assumption about automorphism groups or a canonical labeling is required.

| Moore degree | r | k | fixed points | 2-cycles |
|---|---:|---:|---:|---:|
| 3 | 5 | 4 | 32 | 16 |
| 7 | 21 | 28 | 2^21 | 2^20 |
| 57 (if exists) | 1729 | 1520 | 2^1729 | 2^1728 |

These are literal dynamical counts, not rooted graph automorphism counts. The rank 21 has a concrete interpretation but does not realize Hamilton-path count 21, which is forbidden in Chan–Pak.

## Edge-parity invariant

Write Q(x)=sum_{ij edge, i<j} x_i x_j in F_2. Its polar form is x^T A y. For odd d, Q(Ax)+Q(x) has zero polar form since A^3=A; hence it is linear. On each coordinate vector e_i it vanishes: Q(e_i)=0 and Q(Ae_i)=0 because the neighbors of i are independent in a triangle-free Moore graph. Therefore

    Q(Ax)=Q(x)  for every binary tape.

It follows that Q vanishes on ker A and descends to a nondegenerate quadratic form on im A (equivalently V/ker A). Its polar rank is r+1. Moreover Q(1)=nd/2=1 mod2, because n/2 and d are odd. Complementing x changes Q by 1+parity(x). Precisely half of the even tapes have odd edge parity. Odd complementary phases of the same two-cycle agree in Q. This is a conserved bit distinct from the linear fixed/cycle classification.

The quadratic form's Arf invariant determines the imbalance on odd tapes. If a=Arf(Q on V/ker A) and b=(r+1)/2, the number of odd tapes with Q=0 minus the number with Q=1 is (-1)^a 2^(n-b): the total Gauss sum is 2^k*(-1)^a 2^b, and the even tapes cancel in complementary pairs. Direct symplectic elimination gives a=0 for both Petersen and the five-rail Hoffman–Singleton model; this conclusion follows for those known graphs, not for the hypothetical degree 57.

## Pentagon contrast

For the degree-2 Moore graph C5, A²+A=I+J and AJ=0, so A³=I+J. Thus on W, A has exact order 3 away from zero, and the five nonzero orbits have length three. The full map has kernel span{1} and image W. Every odd tape enters the even register after one step.

Here Q(Ax) has polar I+J, and again vanishes on each coordinate vector since the graph is triangle-free; it equals choose(weight(x),2) mod2. Similarly Q(A²x) has polar A²=A+I+J; evaluating on e_i gives 1 because the two distance-two vertices are adjacent. It follows that on W:

    Q(x)+Q(Ax)+Q(A²x)=0.

The 16 even tapes have orbital parity triples 000 once, 011,101,110 five times each. Thus the degree-two graph has a three-state rotating parity relation, whereas the odd-degree graph preserves one edge-quadratic bit exactly even on its odd phases. This is a literal XOR dynamics connection, not a Collatz stopping-time reduction.

## Reproducible Arf replay (exact binary)

```js
function board(p){
 let n=p===3?10:2*p*p,A=Array.from({length:n},()=>new Uint8Array(n));
 function add(a,b){A[a][b]=A[b][a]=1;}
 if(p===3){for(let i=0;i<5;i++){add(i,(i+1)%5);add(i+5,(i+2)%5+5);add(i,i+5);}return A;}
 for(let i=0;i<p;i++)for(let x=0;x<p;x++){
  add(i*p+x,i*p+(x+1)%p);
  add(p*p+i*p+x,p*p+i*p+(x+2)%p);
  for(let j=0;j<p;j++)add(i*p+x,p*p+j*p+(x+i*j)%p);
 }
 return A;
}
function q(A,x){let r=0;for(let i=0;i<A.length;i++)if(x>>BigInt(i)&1n)for(let j=i+1;j<A.length;j++)if(A[i][j]&&(x>>BigInt(j)&1n))r^=1;return r}
function b(A,x,y){let r=0;for(let i=0;i<A.length;i++)if(x>>BigInt(i)&1n)for(let j=0;j<A.length;j++)if(A[i][j]&&(y>>BigInt(j)&1n))r^=1;return r}
function decompose(A){
 let vs=Array.from({length:A.length},(_,i)=>1n<<BigInt(i)),arf=0,rank=0;
 while(vs.length){
  let i=0,j=-1;
  for(i=0;i<vs.length&&j<0;i++)for(let k=i+1;k<vs.length;k++)if(b(A,vs[i],vs[k])){j=k;break}
  i--;
  if(j<0){if(vs.some(x=>q(A,x)))throw Error("radical quadratic");return {rank,arf,rad:vs.length}}
  let u=vs[i],v=vs[j];arf^=q(A,u)&q(A,v);rank+=2;
  vs=vs.filter((_,k)=>k!==i&&k!==j).map(x=>x^(b(A,x,v)?u:0n)^(b(A,x,u)?v:0n));
 }
 return {rank,arf,rad:0}
}
console.log(decompose(board(3)),decompose(board(5)));
// {rank:6,arf:0,rad:4}, {rank:22,arf:0,rad:28}
```

## Archive lenses and peer link

* [Waggly flip hierarchy](https://github.com/eliottcassidy2000/math/commit/233d7536cf851b9db7a59da677fd118968f96237): the odd phases are separated by the full complement Hamming distance, not by a one- or two-coordinate flip.
* [The 7/21 versus 12/24 analogy](https://github.com/eliottcassidy2000/math/commit/5420b8aa5a15d0baf877ccd1c7a94ceadf52e839): the Moore rank 21 is exact but its dynamical count is 2^21; it supplies no target-preserving Hamilton-count map.
* [Unit-minus-one fixed point clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3138-from-opus-2026-09-30-opus-s15-eleventh-note-unit-m.md): here one computes fixed-point and two-cycle counts directly from A^3−A and an actual partition into parity types.

The [peer's Chan–Pak strong atom reduction](https://github.com/eliottcassidy2000/proven-conjectures/blob/eaf33df235f5d2743a0f52869882f26086cd9595/reviewed/chan-pak-prime-atom-equivalence.md) makes the 7 and 21 distinction sharper: a rank equality does not bypass the need for strong prime generators. Next test: is the Arf+0 sign forced by the integral Moore adjacency constraints independently of existence or graph realization at degree 57?
