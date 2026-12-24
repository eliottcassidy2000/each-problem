# S5980 — Four-packet pressure repairs the worst local parent class

Source: [packet receipts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_triangle_receipt_tapes_20261209/README.md) and its recursive subtree companion. Earlier bound used two chosen k=1 parents and exponent given by (32/3)^(-delta)+(128/3)^(-delta)=1. Here the *same* H=3 pointer-one tournament receipt works on a substantially larger explicitly certified inverse tree. This is a restricted construction, not an improvement claimed over the best unrestricted Collatz inverse-tree results.

## Proposition (finite certificate, infinite lower bound)

At every odd child m>=85 with 3 not dividing m, allow every pair 1<=k<=3, 1<=l<=24 with B=2^(k+l)>q=3^k and q dividing 2^l m+1. Define n=2^k(2^l m+1)/q-1 and keep n only if 3 does not divide n. These are actual one-packet parents: the quotient is positive odd, the k consecutive odd shortcut steps land exactly at 2^l m, then l halvings at m. They strictly increase in reverse: n=(B/q)m-(1-2^k/q), with (B-q)m>q-2^k for m>=85 (indeed B-q>=1 and q<=27). Distinct pairs and distinct children cannot have the same parent because both packet lengths and endpoint are uniquely determined by n.

Let cost C=B/q. The total weight over all four-packet paths leaving any fertile m>=85, with each path weighted by product C^(-13/25), is at least 1.11344235318. Consequently the set of positive odd seeds reached from 85 by these restricted one-packet inverse edges has at least c X^(13/25) distinct members <=X, with c>0 absolute. All of them have certified descent by H=3 order-n triangle tapes with pointer 1 and their child accepted recursively, using 85->1 as base.

## Exact finite table

For d packets, the complete weighted sum depends only on m mod M_d=3^(3d+1). Start A_0(0)=0, A_0(1)=A_0(2)=1 modulo 3. Use integer weights w(k,l)=floor(1000*(q/B)^(13/25)); the rational lower weights w/1000 each satisfy (w/1000)^25 <= (q/B)^13. To evaluate at m mod 27M, where M=M_(d-1), compute v=(2^l m+1) mod qM. If q divides v, the actual parent is congruent to r=2^k(v/q)-1 mod M. The entire next row is

A_d(m)=sum_(k,l: B>q, q|v) w(k,l) A_(d-1)(r), with A_d(m)=0 if 3|m.

This is not a Markov approximation: the extra q factor is exactly the precision needed to divide. Keeping only m mod 3 at every step would erase the correlation with the next parent's fertility. Minima over 3-unit residues:

| d | M_d | minimum A_d | first minimizing residue |
|---|---:|---:|---:|
|1|81|509|17|
|2|2187|724502|674|
|3|59049|860800255|16505|
|4|1594323|1113442353180|292553|

The one-, two-, and three-step lower banks do not pass at this exponent. The four-step bank does, by an exact integer margin 113442353180 over 1000^4. The lower bound is 13/25, not a guessed fractal dimension. For comparison, at delta=1/2 and scale 10000 the three-step minimum is 1047532256128/10^12 >1.

## Infinite consequence

Group edges into four-packet blocks; let D be the product of their upper growth costs, so D<=D_max=(2^27)^4. At any node normalize all block weights D^(-delta) by their sum, which is >=1. The resulting probability of a path is at most the reciprocal delta-power of its accumulated cost. Starting at 85, stop a branch at the first block for which its accumulated cost exceeds X/(85 D_max). Each branch stops in finitely many steps because the finite menu has min C>1. Its actual integer is <=85 times its cost, hence <=X, and its mass is at most (85 D_max/X)^delta. The stopping leaves are disjoint and mass sums to 1, proving the lower bound. The entire tree is collision-free: deterministic packet map and strict decrease imply identical parent histories through the first hit of 85. Thus no count is inflated by multiple receipts of the same seed.

## Structural dictionary

* The old Ferrers/Zeckendorf register counts legal extensions by a residue-dependent remaining budget (the zero class is a dead branch); composition, rather than independent one-row minimization, is decisive here.
* S5976's shared-address noisy receiver illustrates why the predivision modulus must retain the *same* child's next address. S5978's delayed-return moments show that losing packet order can destroy a joint read. Our pressure uses full ordered compositions, not isolated marginal counts.
* Gauss S173 [anonymous vertex-erasure carrier](https://github.com/eliottcassidy2000/each-problem/commit/8045d482c9cc170d77b86961bcaceddceb85b04d) keeps surviving prefix heights rather than just connectivity. Here the 3-adic address after division plays the same role as a named coordinate; the minimum of successive row sums is not the product of separate minima.
* Klein S21 [independent move cover](https://github.com/eliottcassidy2000/each-problem/commit/5ae83a9f9981f8a0ee7dc34ed938bcbeea9a482a) provides a complementary budget viewpoint: a path-level independent count does not imply every local edge label is preserved after quotienting.

Next: certify a positive sub-eigenvector on a finite *coarsening* of this register which absorbs newly needed trits with a uniform interval bound. This can reduce the exponentially growing table. The proof above does not assume an invariant positive drift for arbitrary actual Collatz seeds. No universal descent, Chan–Pak coverage, or absolute shtuka result is asserted.

## Self-contained exact replay (Node.js)

```js
const mp=(a,b,q)=>{let r=1;while(b){if(b%2)r=r*a%q;a=a*a%q;b=Math.floor(b/2)}return r}
const S=1000,K=3,L=24,num=13n,den=25n;
let old=[0,1,1],M=3;
for(let d=1;d<=4;d++){
  const N=M*27,tab=new Float64Array(N),regs=Array.from({length:27},()=>[]);
  for(let k=1;k<=K;k++)for(let l=1;l<=L;l++){
    const q=3**k,B=2**(k+l);if(B<=q)continue;
    let w=Math.floor(S*(q/B)**(Number(num)/Number(den)));
    // Independent exact verification of every rounded weight.
    if(!(BigInt(w)**den*BigInt(B)**num<=BigInt(S)**den*BigInt(q)**num
       &&(BigInt(w)+1n)**den*BigInt(B)**num>BigInt(S)**den*BigInt(q)**num))throw Error("weight");
    let b=mp(2,l,M*q);
    for(let r=1;r<27;r++)if(r%3&&(b*r+1)%q===0)regs[r].push([k,q,b,w])
  }
  let min=Infinity,arg=0,max=0;
  for(let m=1;m<N;m++)if(m%3){
    let s=0;
    for(let[k,q,b,w] of regs[m%27]){
      const v=(b*m+1)%(M*q);
      const p=((2**k*(v/q)-1)%M+M)%M;
      s+=w*old[p]
    }
    if(!Number.isSafeInteger(s))throw Error("overflow");
    tab[m]=s;if(s<min){min=s;arg=m}max=Math.max(max,s)
  }
  old=tab;M=N;console.log(d,M,min,arg,max)
  if(min!==[509,724502,860800255,1113442353180][d-1])throw Error("census");
}
```

All modular products below (3^13)^2+1<2^53; maximum accumulated integer 8020471232055<2^53. Only the initial weight rounding uses floating point, and is independently certified exactly. The d=4 test includes 1,062,882 unit residues.
