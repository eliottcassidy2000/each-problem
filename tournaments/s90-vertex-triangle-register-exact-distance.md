# S90: the vertex-plus-triangle register is an exact tournament error-correcting code

[Archived S90](https://github.com/eliottcassidy2000/math/commit/f40dd9d76ce2bb027ecf652942338830c260de3a) studied a(n)=n+binom(n,3), the number of vertices plus potential triangles. This is not just a figurate number: it is the length of the full named score and signed triangle-curl read. Existing [score/curl simplex](https://github.com/eliottcassidy2000/each-problem/commit/885fbe2a8431082edc673da2affff983b6dbd4f9) and [composite-modulus ambiguity code](https://github.com/eliottcassidy2000/each-problem/commit/d4a0dbb5466a30ea047f2578814671fdfb8c0529) analyze different (fiber or modular) metrics. Here all scores and signed triangle reads are jointly subject to a coordinate error, with a literal binary orientation input, over the integers.

**Theorem.** For labelled tournaments of order n>=4 (also n=2), the named n scores plus binom(n,3) signed triangle curls have minimum Hamming distance exactly n. Thus they correct floor((n−1)/2) arbitrary corrupted read coordinates, or n−1 erasures. The single-arc flip meets the lower bound. At n=3 the distance is 1 (reversing the directed triangle keeps scores and changes its only curl). No statement about unmarked triangle counts or generic real weights follows: for the latter the gradient sector can have just two nonzero score reads.

## Proof

Take the difference of two skew sign matrices, divided by 2: X_ij∈{−1,0,1}, X_ji=−X_ij. Define d_i=sum_j X_ij and c_ijk=X_ij+X_jk+X_ki, extended alternatingly to ordered triples. The Hamming distance is #nonzero d plus #nonzero c. Triangle curls satisfy the four-site alternating coboundary identity. If c=0, choose a root to write X_ij=v_i−v_j; since all differences are 0,±1 and integer, the potentials have precisely two levels if X is nonzero. Consequently all vertices have nonzero divergence. This gives distance n on the pure-cut branch.

If c!=0, choose a triangle abc with c_abc!=0. Every fourth vertex x requires at least one of abx,acx,bcx nonzero by the tetrahedron identity, so #supp(c)>=n−2. If d!=0 then at least two score coordinates differ because their sum is zero; the distance is >=n.

It remains to consider d=0. For n>=6 we show that any nonzero c supported on at most n−1 triangles is a single-edge curl, namely supported exactly on all triangles containing one named edge. In the preceding lower-bound argument there is room for at most one additional triangle beyond the one for each outside vertex and abc. If an outside vertex has two selected triangles, the extra is spent, while any other outside vertex has just one. Choose a named pair in abc selected for the double vertex but not the single. Its tetrahedron with those two outside vertices needs another nonzero triangle containing both outside vertices, impossible with no extra left. Thus every outside vertex selects just one pair in abc. If there are two distinct pair types among the n−3>=3 outside vertices, there are at least two distinct unordered outside pairs with different types. Each such pair requires at least one extra triangle containing both outside vertices and one vertex of abc (apply the tetrahedron identity to one selected edge type). These extras are distinct, contradiction. Thus every outside vertex selects the same pair, say ab. The same tetrahedron identity gives all these curl values equal to the oriented value on abc with the same ab sign. Subtract the curl of that one edge with coefficient c_abc; the remaining curl is supported on at most one triangle. By the n−2 lower bound it is zero. This proves the classification for n>=6.

Now for d=0, summing oriented curls over the third vertex gives sum_k c_ijk=n X_ij. A single-edge curl of coefficient z=c_abc has |z|<=3. For an edge adjacent to the named edge, one of those summands equals ±z, all others vanish. Then n X_ij=±z is impossible for n>=6 and nonzero integral z. Therefore a divergence-free difference has at least n nonzero curls. The three cases prove the lower bound. Orders 4 and 5 are checked exhaustively below, over the entire ternary skew difference alphabet, not just samples. For n=2 a single-arc flip changes both scores. Finally a single-arc flip at any n changes exactly two scores and n−2 curls, proving equality.

## Arithmetic of the archived figurate sequence

The closed formula is a(n)=n f(n)/6, f=n²−3n+8. Let T=n(n+1)/2 and U=n(n+1)(n+2)/6 (tetrahedral number). Cancelling only common factors gives the exact gcd laws
```
gcd(a,T) = n/6 * 2^min(2,v2(n+1)) * 3^e,
e=0 if n=0 mod3; e=2 if n=5 mod9; e=1 otherwise.
gcd(a,U) = n/6 * 2^u * 3^v,
u=1 for even n; u=min(2,v2(n+1)) for odd n;
v=0 if n=0 mod3; v=1 if n=2 mod3;
v=min(2,v3(n+2)) if n=1 mod3.
```
The normalized gcds have period 36. For the first, gcd(6a,6T)=n gcd(f,3(n+1)); f=(n+1)(n−4)+12, so the only exceptional 3-adic tier occurs at n=5 mod9. For the second use gcd(6a,6U)=n gcd(f,(n+1)(n+2)); the consecutive factors are coprime and f mod n+2 is 18. Thus there are infinitely many triangular gcds of size 6n, precisely n=23 mod36, rather than finite numerical peaks. For T|a, n+1 must divide12; checking n=1,2,3,5,11 gives exactly n=1,5, as archived. For F_n|a the archived n=1,2,3,5 is also globally correct: direct n<=14 check, then F_15>a(15), F_16>a(16), and a(n)+a(n+1)>a(n+2) for n>=7 (polynomial difference (n³−6n²+5n−6)/6 positive). Induct using Fibonacci recurrence. The claim a>C(n,2) follows from n((n−3)^2+2)/6>0. 

There is a further fixed-degree rule: compare with simplex count S_r(n)=binom(n+r−1,r), r>=3. Then gcd(a,S_r)=n/r! * gcd((r!/6)f(n), prod_(j=1)^(r−1)(n+j)). The inner gcd divides the product R=prod_(j=1)^(r−1)[(r!/6)(j²+3j+8)] (apply the integral polynomial remainder formula modulo n+j, then gcd(a,product) divides product gcds). Thus the normalized gcd is periodic with period dividing R, no arbitrary geometric growth. This is a divisibility fact, not a proof of Pollock's additive representation conjectures.

## Replay

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function vp(n,p){let v=0;while(n%p===0){v++;n/=p}return v}
for(let n=1;n<=10000;n++){
 let f=n*n-3*n+8,a=n*f/6,T=n*(n+1)/2,U=n*(n+1)*(n+2)/6,e=n%3===0?0:n%9===5?2:1;
 let u=n%2===0?1:Math.min(2,vp(n+1,2)),v=n%3===0?0:n%3===2?1:Math.min(2,vp(n+2,3));
 if(gcd(a,T)!==n*2**Math.min(2,vp(n+1,2))*3**e/6||gcd(a,U)!==n*2**u*3**v/6)throw Error("gcd");
}
for(let n=2;n<=5;n++){let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);let a=Array.from({length:n},()=>Array(n).fill(0)),best=Infinity,count=0;function go(k,nonzero){if(k===edges.length){if(!nonzero)return;let d=0;for(let i=0;i<n;i++)if(a[i].reduce((x,y)=>x+y,0))d++;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)d+=!!(a[i][j]+a[j][k]+a[k][i]);if(d<best){best=d;count=1}else if(d===best)count++;return}const [i,j]=edges[k];for(let z=-1;z<=1;z++){a[i][j]=z;a[j][i]=-z;go(k+1,nonzero||z!==0)}}go(0,false);console.log(n,best,count);if(best!==(n===3?1:n))throw Error("distance")}
```
The exact minimum-distance difference counts for n=2,3,4,5 are respectively 2,2,100,110. These count ternary differences (not ordered pairs of tournaments). Every such difference is realizable by two binary tournaments, choosing signs independently per reference edge, so the check covers the full code metric. The exact n>=6 proof is independent of the finite checks.

The peer's rank-three 25-query torus theorem is another literal error-correction problem; here the code length a(n) and distance n have a structural graph-boundary proof, not a claim for arbitrary group parameters.
