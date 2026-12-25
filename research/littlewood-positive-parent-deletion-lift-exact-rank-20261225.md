# Complete rank and kernel of deletion harmonic lifts on every H1-positive tournament

Transfer 434/5413 index 170: [Opus March 9 S51l](https://github.com/eliottcassidy2000/math/commit/5c0950213cc47eb2920c9ce0219c975d557667ea). The archive correctly emphasizes the H1-zero premise in the three-bad bound, but extrapolates harmonic independence to all tournaments. That extrapolation has a precise exception. On H1-positive parents call a deletion *positive* (not "bad") if the child H1=Z. The calculation below concerns the actual harmonic pairing, not a restriction homomorphism on homology.

## Exact statement

By the [integral classification and natural path comparison](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712) every H1-positive parent has an intrinsic odd carousel quotient C_(2k+1) with nonempty slots S_i, arbitrary internal tournaments, sizes s_i. Its live directed triangles are exactly the lifts of the outer directed triangles. Put n=sum s_i, r=2k+1. For every positive deletion v let L_v be the zero-extended child harmonic chain times n−1, the sum of its live directed triangles, as in the [harmonic count identity](https://github.com/eliottcassidy2000/each-problem/commit/074d70537da71fc612a5276def281a76d93f3adc). Let M map integer coefficient vectors to the complete-graph cycle lattice by these columns, and R be the pairings with them on that cycle lattice, extended over Q.

- If r≥5, **every** deletion is positive and M and R have rank n.
- If r=3, exactly the sites in slots of size at least 2 have positive deletions. Let q be the number of these slots and m their total size. If q=0 the bank is empty. Otherwise rank M=rank R=m−q+1. The entire integral relation lattice of the columns consists of vectors constant t_i on each active slot and satisfying sum_(active i) (s_i−1)t_i=0. It is a primitive rank-(q−1) lattice in the coefficient domain. No other dependencies exist.
- In particular C3[2,2,1] at n=5 has four positive deletions but rank three; C3[2,2,2] has six positive deletions but rank four. These refute the archived unqualified rank assertion already at minimal nontrivial sizes. They do not contradict the all-order bound for a zero-H1 parent.

## Proof

Deleting a non-singleton site preserves the outer quotient. When a singleton slot at i disappears and r≥5, slots i+k and i+k+1 become a module and merge, giving the carousel of order r−2 in the inherited order. Indeed their external comparisons differed only at i; every surviving slot has k−1 outgoing slots after the merge. Consequently every child is positive and its live triangles are precisely the surviving live triangles of the parent. The latter claim follows because the sole cyclic completing slot for the adjacent arc between the merged two slots was i; no surviving cross triangle is lost by the merge. Internal triangles of all slots are marked by uniform external vertices. If r=3, deleting a singleton leaves an ordinal sum of the other two slots. All cyclic triangles of such a two-slot sum are killed by an outside vertex in the other slot, so this deletion is zero. Deleting a non-singleton still preserves the C3 quotient.

In all positive children, the formula is thus literally
```
L_v = sum of the oriented live parent triangles avoiding v.
```
Suppose sum_v c_v L_v=0, assigning coefficient zero to nonpositive-deletion sites, and write C=sum_v c_v. For an oriented outer arc from physical a in slot i to physical b in slot j, let K(i,j) be the completing slot set and N its total size. Every cross edge has at least one completing slot. Its coefficient in the alleged relation is
```
N(C-c_a-c_b) - sum_(z in completing slots) c_z = 0.
```
Vary a within its slot keeping b fixed, obtaining c_a constant on each slot, say t_i; this uses only N>0. The relations for adjacent slots (i,i+1) with unique completing slot i+k+1 are now
```
t_i+t_(i+1)+t_(i+k+1)=C.
```
With cyclic shift P, Q=P^(k+1), we have Q²=P because r=2k+1; multiplying (I+Q+Q²)t=C·1 by Q−I yields Q³t=t. As gcd(k+1,r)=1, t has period dividing gcd(3,r).

If r≥5 and 3∤r, this forces a constant t. If r≥5 and 3|r, then k≡1 mod3 and t has period three. For an outer arc of distance two (i,i+2), the completing slots are i+k+1 and i+k+2, having types i+2 and i modulo three. The same edge equation requires the weighted average of t_i,t_(i+2) with strictly positive weights to equal t_(i+1). Applying this at each residue forces all three real values equal, since a maximum can be an average only when both other values are that maximum. The conclusion over Q follows. For a constant t the adjacent equation is 3t=C=nt, hence t=0. This proves independence for every r≥5. The pairing rank agrees with the column rank since the columns lie in the cycle lattice and their Gram form is positive definite on their rational span.

For r=3 every cyclic triple uses all three slots. The edge formula reduces exactly to C=t_0+t_1+t_2. Inactive singleton sites have coefficient zero. Thus sum_(active i)(s_i−1)t_i=0, and conversely this equation kills each row of the sum. This establishes the integral kernel, not just a dimension bound. It also gives an explicit relation identity: if P0 is the parent live triangle sum, then sum_(v∈S_i)L_v=(s_i−1)P0 on every active slot. Distinct slots contribute copies of the same aggregate and yield q−1 genuine relations.

## Exact distribution

Let A(x)=sum_(s≥1)2^binom(s,2)x^s/s!, B=A−x. Uniqueness of the intrinsic carousel slots follows from live-edge support (same slot iff mutual edge is not live), and cyclic order is recovered by arcs with exactly one completing outer slot. Therefore the labeled bivariate EGF for the complete positive-parent census, with y marking positive deletion count and z marking harmonic nullity, is
```
x³/3 + x² B(xy) + z x B(xy)² + z² B(xy)³/3
+ sum_(odd r≥5) A(xy)^r/r.
```
The first term is the three-singleton quotient. The terms with z and z² are exactly rank-defective parents. At n=5 the total positive-parent count 304 splits by (m,nullity) as (3,0):160,(4,1):120,(5,0):24. At n=6 the 4,800 positive parents split as (4,0):1920,(5,1):1920,(6,2):240,(6,0):720. At n=7 the 103,088 split as (5,0):43008,(6,1):35840,(7,2):6720,(7,0):17520. These counts reconcile the previous H1-positive census, while exposing the incorrect unqualified rank inference.

Independent exact integer rank replay on every positive slot composition through n=11 (1,013 ordered compositions in total):
```js
function compositions(n,r){if(r===1)return n>=1?[[n]]:[];let P=[];for(let a=1;a<=n-r+1;a++)for(let t of compositions(n-a,r-1))P.push([a,...t]);return P;}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
function rank(rows){let B=new Map();for(let row of rows){let x=row.slice();while(1){let i=x.findIndex(v=>v!==0n);if(i<0)break;if(!B.has(i)){let g=x.reduce(gcd,0n);if(g>1n)x=x.map(v=>v/g);B.set(i,x);break;}let y=B.get(i),g=gcd(x[i],y[i]),a=x[i]/g,b=y[i]/g;for(let j=i;j<x.length;j++)x[j]=b*x[j]-a*y[j];g=x.reduce(gcd,0n);if(g>1n)x=x.map(v=>v/g);}}return B.size;}
function check(s){let r=s.length,k=(r-1)/2,slot=s.flatMap((t,i)=>Array(t).fill(i)),n=slot.length,active=slot.map((_,i)=>i).filter(i=>r>=5||s[slot[i]]>=2),M=[];
let ori=(a,b)=>((b-a+r)%r)<=k;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(slot[a]!==slot[b]){let c=[];for(let z=0;z<n;z++)if(z!==a&&z!==b&&slot[z]!==slot[a]&&slot[z]!==slot[b]&&ori(slot[a],slot[b])===ori(slot[b],slot[z])&&ori(slot[b],slot[z])===ori(slot[z],slot[a]))c.push(z);M.push(active.map(v=>BigInt(v===a||v===b?0:c.length-(c.includes(v)?1:0))));}
let rk=rank(M),q=s.filter(a=>a>1).length,expected=active.length-(r===3?Math.max(0,q-1):0);if(rk!==expected)throw Error(JSON.stringify({s,rk,expected}));return {m:active.length,nullity:active.length-rk};}
function factorial(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x;}
function census(n){let weights={},ctr=0;for(let r=3;r<=n;r+=2)for(let s of compositions(n,r)){let {m,nullity}=check(s);ctr++;let w=factorial(n);for(let a of s){w/=factorial(a);w*=2n**BigInt(a*(a-1)/2);}let id=m+','+nullity;weights[id]=(weights[id]||0n)+w*BigInt(3*5*7*9*11/r);}// divide by common lcm
return {n,ctr,weights:Object.fromEntries(Object.entries(weights).map(([k,v])=>[k,String(v/BigInt(3*5*7*9*11))]))};}

console.log(Array.from({length:9},(_,i)=>census(i+3)));
```
The replay computes literal triangle-count columns. Internal orientations can be omitted because the live triangles always use distinct outer slots.

## Archive lenses

- [Deep sheet three-colour resonance](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/01-canon/theorems/THM-1091-deep-sheet-resonance-ramification-identity.md) provides a prior three-colour cancellation pattern. Here period three is an exact potential nullspace of the adjacent rule, then the next distance kills it by positivity.
- [Triangle return and three-run correction](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/05-knowledge/results/triangle_return_170807_20261103/TRIANGLE.md) likewise depends on which complete slot is occupied, not just overall board order.
- [Rank-two shore slope reweighting](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/research/lagrange-gilbreath-rank-two-shore-slope-reweighting.md) gives a distinctly useful positive-weight lens: equality of weighted averages here eliminates every nonconstant periodic mode.
- [Peer's relative cyclic-apex unit fillings](https://github.com/eliottcassidy2000/each-problem/commit/0e02a26918893e535f2e18403dd4edc86b222695) work with actual relative path chains. The present relation lives in the harmonic lift coefficient space, so neither proof substitutes for the other.

Next: compute the integral cokernel of the full positive-parent bank, taking account of the explicit kernel, and compare its Smith factors with the cycle-domain pairing. The general H2 vanishing question remains open.
