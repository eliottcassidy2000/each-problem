# Seven-tile wall: the proposed divergence is impossible, and the first rung is unique

Transfer 530 (manifest 4241, kind-pasteur S128c90). [Archive source](https://github.com/eliottcassidy2000/math/commit/42dc07e9b4e53eb3cdf3192f9b702845670c3500), [extension](https://github.com/eliottcassidy2000/math/commit/7eda91fe743d27d518da94083eedbdf1e76d149f). The finite census is retained, but its proposed extrapolation H-G1/H-G2 is false. No claims about the independently unverified full fourteen-runner proof are needed here.

Let p>=17 be prime, h=(p-1)/2, k=floor(p/14), G=F_p^*/{+1,-1}, and A(w)=w{1,...,k} in G. Define c(p) as the least number of these translates covering G.

**Theorem.** 7 <= c(p) <= 13 for every such p; c(p)=7 iff p=29. At p=29 exactly two labeled seven-tile covers exist, interchanged by multiplication by 2. For k=2 the full answer is c(29)=7, c(31)=9, c(37)=9, c(41)=10.

*Upper bound:* take inverses w=1/v for v=1,...,13 (duplicates under sign harmless). For every x in G, the fourteen circle points 0,x/p,...,13x/p have a consecutive circular gap <=1/14. Hence some v between 1 and 13 has ||vx/p||<=1/14. Because p is prime >14, rounding gives fold(vx)<=k. Thus x belongs to A(1/v). This explicitly refutes divergence or eventual c>13; the structured AP shore is already an improper grid tuple at every prime p>14.

*Seven tiles:* cardinality h>=7k, equality necessary and equivalent to p=14k+1. If k>=13, any two tiles intersect. To see it, sort 0,z,2z,...,kz modulo p where z is their ratio. Some circular gap is <=floor(p/(k+1))<=13<=k; the difference of indices has absolute value 1..k. Hence a=bz mod signs with a,b<=k. For smaller k the eligible primes are 29,43,71,113,127. Fix the first tile A(1) by scaling. The exact residual search below eliminates all but 29. At 29 the tiles are edges of the multiplication-by-two permutation on G. The order of 2 modulo signs is 14, because 2^14=-1 mod29 and no proper divisor of 14 gives a sign. Hence this graph is one even cycle, with exactly two perfect matchings, swapped by 2.

*Two-element tiles generally:* the doubling permutation decomposes into h/l cycles of length l=ord_G(2). The minimum edge cover is (h/l)ceil(l/2), since each independent cycle costs ceil(l/2) by cardinality and consecutive edges achieve it. For p=29,31,37,41 the orders are 14,5,18,10 respectively. For k=1 each tile is a singleton and c=h, so p=17,19,23 give 8,9,11. This links the signed multiplicative tables to matching parity rather than a fitted logarithm.

**General finite phase theorem.** Replace 14 by any integer H>=3, p>H. The same H-circle-point argument gives c_H(p)<=H-1. If the continuous r-speed Lonely Runner bound M>=1/(r+1) is available for distinct r positive integer speeds, with r<H-1, then c_H(p)>r whenever p>B^r, B=ceil[1/(2(1/(r+1)-1/H))]. Indeed, if r translates cover, write their inverse speeds v_i, and use B^r equal half-open boxes in [0,1)^r for B^r+1 successive multiples of (v_i/p). Two fall in one box; their difference yields a nonzero scaling modulo p and distinct folded integer speeds u_i with u_i/p<1/B. A continuous witness for u_i rounded to the nearest p-grid point loses strictly less than 1/(2B). Therefore every coordinate is strictly greater than or equal to 1/H (in fact strictly greater given the strict error), contrary to covering by the danger translates. For H=14,r=12, B=91 and 91^12=322475487413604782665681; conditional on that continuous bound, c(p)=13 for all larger primes. This is an explicit bound, not a practical cutoff or an independent proof of the continuous premise.

**CRT check.** For AP speeds 1,...,H-1 the maximum on any q-grid is exactly floor(q/H)/q: the circle-gap upper bound is 1/H and grid values are multiples of 1/q, while t=floor(q/H)/q attains it since all vt lie in [t,1-t] (if floor=0 the assertion is immediate). Thus the deficit is (q mod H)/(Hq) and the exact tight threshold is H|q. For H=14, q=29,31,899 give deficits 1/406,3/434,3/12586. Coprime CRT products can approach but never reach the marked threshold. This does not claim the same grid law for arbitrary GW variants.

## Exact replay
On all 73 primes 17..401 the inverse-speed cover returns the full mask. For the five exceptional tiling primes p=29,43,71,113,127, the fixed-first-tile residual search visited 19,15,9,9,5 nodes (stopping on first match); disjoint-neighbor counts 11,14,16,14,10. The later eligible primes in range have zero disjoint neighbors. Self-contained JS:
```js
for(let p=17;p<=401;p+=2){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0))continue;
 let k=Math.floor(p/14),h=(p-1)/2,fold=x=>{x=(x%p+p)%p;return Math.min(x,p-x)},A=[0n];
 for(let w=1;w<=h;w++){let m=0n;for(let j=1;j<=k;j++)m|=1n<<BigInt(fold(j*w)-1);A.push(m)}
 let full=(1n<<BigInt(h))-1n,inv=x=>{for(let y=1;y<p;y++)if(x*y%p===1)return y},m=0n;
 for(let v=1;v<=13;v++)m|=A[fold(inv(v))];if(m!==full)throw Error("cover");
 if(h!==7*k)continue;
 let dis=[];for(let w=1;w<=h;w++)if(!(A[1]&A[w]))dis.push(w);
 let nodes=0;function rec(U,avail){nodes++;if(U===full)return [];let i=0;while(U&(1n<<BigInt(i)))i++;
 for(let w of avail){if(!(A[w]&(1n<<BigInt(i))))continue;let z=rec(U|A[w],avail.filter(v=>v!==w&&!(A[v]&A[w])));if(z)return [w,...z]}return null}
 let z=rec(A[1],dis);if((z!==null)!==(p===29))throw Error("tiling");console.log(p,dis.length,nodes,z)
}
```

## Other archive seams
The low-even-moment PTE witnesses in S128c90 are finite lower bounds on blindness, not evidence proving the exact final singleton threshold before degree 26; Newton supplies the upper bound. The source's CRT example is subsumed on the AP family by the all-grid identity above.
- [Perfect Mondrian three-tile closure](https://github.com/eliottcassidy2000/math/commit/c11300ae133bc1e5d2b514e1c48814525500190a): literal tiling is stricter than equal aggregate area; here perfect matchings are exact.
- [Quotient wheel cuts](https://github.com/eliottcassidy2000/math/commit/becd20fbae24c5d326194790d3c6e3b1398889f6): multiplicative cosets preserve actual orbit ownership.
- [Prouhet wild cyclotomic valuations](https://github.com/eliottcassidy2000/math/commit/09003a2e916744ee0312fb7d87cfb4bb42c832bc): finite moduli can lose phase or divisibility data even when moments agree.
- Peer [primitive four-bit address alias](https://app.slack.com/archives/C0CR5PHT4LR/p1798300575736469): exact iterative move, not unmarked density; here the orbit move by 2 gives complete edge-cover decomposition. No equivalence between these arithmetic systems.

Next: sharpen effective finite cage threshold for c(p)=13, or classify k=3 via the joint action of 2 and 3, rather than extrapolating growth beyond 13.
