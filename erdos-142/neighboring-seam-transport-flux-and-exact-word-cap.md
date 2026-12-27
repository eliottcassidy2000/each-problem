# Two named neighboring seams: cut flux, and an exact local word cap

Suppose a physical set P⊂[0,3M) projects injectively modulo both M and M+h, with h>0. Discard the points whose old residue x∈[0,2h); this costs at most 2h points and avoids wrapping when the seam moves. Let S be the old support of the remaining points, and let B be their new support shifted upward by h. Fix both S and B. Write s=|S|=|B|.

There is an exact forced-move ledger for this two-support fiber. If P is AP-free and f is its forced-move count, then the number of possible lifts is at most 2^((s−f)/2). The exponent is sharp, even for AP-free lifts. This is a conditional count for *two named supports*, not a lower bound on same-support multiplicity for near-extremizers.

## Flux and path decorations

An old point x+iM, i∈{0,1,2}, has new residue x−ih, since x≥2h. The transport after centering the new support is from x∈S to b=x+(1−i)h∈B. It is a bijection and moves along each residue rail modulo h by at most one step. Conversely any such bijection specifies unique old lanes. In this trimmed chart no wrap can occur.

On a rail, number the positions by integers j. The flux across cut j is
```
F_j = |S∩(−∞,j]| − |B∩(−∞,j]| .
```
This is the number crossing forward minus the number crossing backward. There is only one possible edge of each orientation at this cut. A value +1 or −1 forces exactly the indicated edge; |F_j|>1 is impossible, as is unequal total rail occupancy. If two forced edges use the same source or the same target, or a forced edge is missing an endpoint, the fiber is empty. Otherwise remove the forced sources and targets. The remaining source and target sets are identical: at each position their initial occupancy difference equals F_j−F_(j−1), which is exactly the difference removed by forced edges. At a zero cut the two possible crossing edges must be used together or neither; this is an optional transposition of neighboring remaining sites. Every remaining position is now either fixed or in one such transposition. This gives the exact unrestricted fiber count, a product of path matching counts Fib(L+1) over runs of L consecutive remaining positions (Fib(1)=Fib(2)=1).

If three consecutive cuts carry the same nonzero sign, the three forced moves give three consecutive inputs in the same old lane, a literal AP. Thus each sign run has length at most two in an AP-free lift. Adjacent opposite signs are impossible since F changes by at most one. Each sign run starts and ends at distinct members of S△B, so the number f of forced moves is at most |S△B|. Small support disagreement can still force directed moves; ordinary Fibonacci weighting without the flux ledger can count nonexistent assignments.

## Exact local AP-free words

In a remaining component, a fixed position has old lane 1; an adjacent transposition gives the old lane word 02, in increasing rail order. Thus lane words tile by 1 and 02. On any arithmetic progression of three rail indices, lane values a,b,c with a+c=2b create a literal physical AP. This is a necessary local test, independent of other components. The exact count by component length L=0,…,16 is
```
1,1,2,2,4,4,5,4,6,4,7,4,4,2,1,0,0.
```
The prefix ending at the first tile boundary at or after 15 would have length 15 or 16, impossible by this test. Therefore every component has length at most 14, and its number of possible assignments is at most 2^(L/2), as the finite list shows. Summing component sizes L gives s−f, proving the bound. The length-14 word 10211020211021 is realized in isolation, e.g. h=1, M=31, S=B={2,…,15}. Since the maximum index carry magnitude is less than M, a physical AP here would be detected by the local test.

The exponent 1/2 is attainable. Take h odd and M an odd multiple of h of size at least 5h. For any cyclically 3-AP-free T mod h, make S=B from the pairs {2h+a,3h+a}, a∈T. Each rail independently uses 11 or 02. A physical AP reduced mod h would have to stay within one residue, as T is cyclically AP-free and h odd; but each rail contains only two selected physical sites. Hence all 2^(s/2) choices are AP-free. Such examples can have arbitrarily many rails: encode ternary strings of digits 0,1 in [0,3^j), then take h odd greater than 2·3^j to preclude wrapping. The usual ternary low-digit argument proves that digit set is AP-free.

## Scope and archive

This addresses the neighboring-seam question raised by the [modular matching entropy bound](https://github.com/eliottcassidy2000/each-problem/commit/d309400e5782f417272140ee0e3016c11ef56e25). Specifying the second support can reduce, not multiply, the bank: averaging or moving the seam does not by itself give a large same-support family. The next target is an actual near-extremizer estimate on how many different second supports occur; neither signed mean nor the fixed-length equivalent follows.

Archive lenses: [named unit-distance contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) keeps a physical nearest-neighbor graph; [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) keeps the named endpoint of an unmatched flow; [corrected second-moment ledger](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) motivates separating forced rather than averaging away opposite crossings.

```js
const assert=x=>{if(!x)throw Error('certificate')};
let checks=0;
function rec(A,B,n){
 if(!A)return B===0?1:0;
 const x=A&-A, choices=((x<<1)|x|(x>>1))&B;let c=0;
 for(let z=choices;z;z&=z-1)c+=rec(A^x,B^(z&-z),n);
 return c;
}
function reduce(A,B,n){
 let f=0,U=A,V=B;
 for(let j=0;j<n;j++){
  f+=((A>>j)&1)-((B>>j)&1);
  if(Math.abs(f)>1||j===n-1&&f)return 0;
  if(f!==0){
   const s=1<<(j+(f<0)),t=1<<(j+(f>0));
   if(!(s&U)||!(t&V))return 0;
   U^=s;V^=t;
  }
 }
 assert(U===V);
 let a=1,b=1,res=1;for(let j=0;j<=n;j++){
  if((U>>j)&1){[a,b]=[b,a+b];}
  else {res*=a;a=b=1;}
 }
 return res;
}
for(let A=0;A<256;A++)for(let B=0;B<256;B++){
 assert(rec(A,B,8)===reduce(A,B,8));checks++;
}
const c=Array(17).fill(0),W=[];let longest="";
function push(a){const n=W.length;for(let i=1;2*i<=n;i++)if(W[n-2*i]+a===2*W[n-i])return false;W.push(a);return true;}
function next(){
 const n=W.length;c[n]++;if(n===14)longest=W.join('');
 if(n<16&&push(1)){next();W.pop();}
 if(n<15&&push(0)){if(push(2)){next();W.pop();}W.pop();}
}
next();
assert(c.join()==="1,1,2,2,4,4,5,4,6,4,7,4,4,2,1,0,0");
assert(c.every((x,n)=>BigInt(x)**2n<=1n<<BigInt(n)));
console.log({checks,c,longest});
```
