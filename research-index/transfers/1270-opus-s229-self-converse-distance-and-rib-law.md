# S229 transfer: exact repair distance to self-converse, and transitive ribs

Source: [Opus 2026-03-23 S229](https://github.com/eliottcassidy2000/math/commit/f83a4ea25a7a4171bdb760b80309778974e73230), chronological index 1006. The source distinguishes merged SC/NS classes and measures distance by combined-edge BFS. Its reported local upward skew is a finite observation. The simultaneous archived claim of an always connected black subgraph and depth O(n) is false. The density claim in the directive contradicts its own census.

## Exact distance theorem

Let n=2m or 2m+1, N=binom(n,2). Let I range over involutions with exactly m transpositions, and (for odd n) one fixed point. For each two-element orbit of unordered edges under I, register whether the two arc orientations obey reversal under I. Let d_I be the number of violating orbits. Then the combined metagraph distance from a tournament T to the entire SC locus is

    D(T) = min_I d_I.

Indeed an automorphism group of a tournament has odd order: an involution swapping any two vertices cannot preserve their arc. For any anti-automorphism rho, rho² has odd order h; rho^h is an involutory anti-automorphism. At most one point can be fixed by it. This proves the exhaustive list of involutions. For fixed I the m within-pair arcs are automatically compatible. Every other orbit has two edges; independently flip exactly one on each violation. Necessity follows because any target SC has such an I, even if target is reached after relabeling or converse. A metagraph walk lifts to a labeled walk by transporting the representatives at each step, so quotient distance really is the minimum labeled Hamming distance to the invariant SC locus.

For a uniformly random labeled T, d_I is Bin(L,1/2), L=(N-m)/2, i.e. m(m-1) for even n and m² for odd. The number of I is n!/(2^m m!). Thus

    P(D <= L/2 - a) <= [n!/(2^m m!)] exp(-2 a²/L).
    P(D <= 1) <= [n!/(2^m m!)] (1+L)/2^L.

No independence across I is assumed. For even n the average over I of d_I is exactly L/2 on every T: the two partners of any non-swapped edge form a uniformly ordered distinct pair of outside vertices, hence compatibility probability 1/2. Dividing the count of incompatible physical edges by two gives the claim. For odd n the noncentral edge orbits contribute conditional mean m(m-1)/2 given the fixed point v. The m central paired orbits have expected violation count [binom(d_v,2)+binom(2m-d_v,2)]/(2m-1) with d_v the outdegree of v, since the paired arcs at v must be opposite. This is at most m. Hence D(T)<=L/2+m/2 for all odd T. Consequently D(T)=n²/8+O(n^(3/2) sqrt(log n)) with probability 1-exp(-Omega(n log n)) using a sufficiently large absolute constant in the O-term. The asymptotic D/n² -> 1/8 also holds for uniform merged classes: each bad class accounts for >=1 labeled board, and total merged classes >=2^N/(2n!), so the extra factor <=2n! is absorbed by choosing a larger constant in the tail. The worst-case covering radius is (1/8+o(1))n² by the same lower bound and universal upper bound.

Every principal SC spine is a subset of the SC locus: distance to it is therefore at least D. Thus typical perpendicular depth grows at least quadratically, not O(n). Any NS node at D>=2 is isolated in the black-only graph (black edges are precisely SC--NS); black connectedness fails already at n=6. Exact census of labeled D via all I, n=3..6, in order D=0,1,2: n3 (8,0,0); n4 (48,16,0); n5 (704,320,0); n6 (7040,23040,2688). In lexicographic upper-triangle bit convention, bit 1 means i->j for i<j, n6 mask 72 has D=2; n8 mask 243828187 has D=3. Finite checks are independent of the asymptotic argument.

## Exact transitive root rays

Reverse arc i->j in the transitive tournament with k=j-i+1>=3. There is one nontrivial SCC, the length-k interval, with one extreme return. Its Hamilton count is 1+2^(k-2): the no-return increasing path is unique, and every subset of the k-2 interior vertices used before the return determines a unique path (the remaining vertices follow the return), all valid. Neighboring-arc reversals give the same transitive class. The SCC itself is SC by order reversal, and the padded board is SC exactly when the numbers of singleton SCCs on its two sides agree. The two padding counts are exchanged under converse and recoverable up to that exchange from the merged class. Hence there are floor((n-k)/2)+1 merged neighbors for each k, of which 1 is SC iff n-k is even. All black edges at the transitive root point strictly upward. The exact black-degree formula is

    B_trans(n)=sum_{k=3}^n floor((n-k+1)/2)=floor((n-2)^2/4).
    Blue_degree_trans(n)=floor((n-1)/2).

This recovers the S229 black root ribbon counts 0,1,2,4,6,9. It gives an all-order local asymmetry, not a parity rule for the full principal greedy path. Both induced blue densities go to zero: every vertex degree <=N; the fixed-involution cube alone has 2^(m+L) labeled SC boards, hence >=2^(m+L)/(2n!) merged SC classes, and the NS count is exponential by the tail above. Thus a complete-graph limiting density cannot hold.

## Replay

```js
function data(n) {
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 const ix=new Map(E.map((p,k)=>[p.join(','),k])), I=[];
 function rec(R,p,f) {
   if(!R.length){I.push(p.slice());return}
   let [a,...r]=R;
   if(f){p[a]=a;rec(r,p,false)}
   for(let b of r){p[a]=b;p[b]=a;rec(r.filter(x=>x!==b),p,f)}
 }
 rec([...Array(n).keys()],[],n%2===1);
 const tests=I.map(p=>E.flatMap(([i,j],k)=>{
   let a=p[i],b=p[j],l=ix.get([Math.min(a,b),Math.max(a,b)].join(','));
   return k<l?[[k,l,a<b?1:0]]:[];
 }));
 return x=>Math.min(...tests.map(T=>T.reduce((d,[k,l,z])=>
 d+Number((((x>>>k)^(x>>>l))&1)!==z),0)));
}
for(let n=3;n<=6;n++){
 let dist=data(n), h={};
 for(let x=0;x<2**(n*(n-1)/2);x++){let d=dist(x);h[d]=(h[d]||0)+1}
 console.log(n,h)
}
console.log(data(6)(72),data(8)(243828187));
```

Prior tools: [S18e anti-involution audit](https://github.com/eliottcassidy2000/math/commit/973512db4d330f6e1ba2061da4909084adba2e5a) establishes why the marked involution is the useful symmetry; [S67 twisted-path involution](https://github.com/eliottcassidy2000/math/commit/942574ef2e8e0e06bff570ff2e3fc435962ad9a9) illustrates a different fixed-point read; [named score-erasure cactus](https://github.com/eliottcassidy2000/math/commit/4a490d1eb14a2bef1d571e09452600fbedff78b4) distinguishes universal unique reconstruction from minimum distortion. In the distance theorem the orbit defects are independent for one fixed mark, not across the whole family of marks. A next problem is the exact second-order extremal deficit from n²/8 and whether a similarly simple named orbit repair can preserve Hamilton count. No Chan–Pak conclusion.
