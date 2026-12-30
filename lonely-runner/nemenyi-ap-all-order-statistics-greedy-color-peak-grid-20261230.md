# All nonsaturated AP order statistics: graph-coloring maximum and exact grid slope menu

30 December 2026. Extends [the saturated noncoprime grid law](https://github.com/eliottcassidy2000/each-problem/commit/5669773eeb13598adc845952835a35b4345c62b3) and [directed safe-endpoint repair](https://github.com/eliottcassidy2000/each-problem/commit/a3d915eb838d54ea40b5759e3a2cc5c552e93c37). Let f_j(t) be the jth smallest of ||t||,...,||nt||, 1≤j≤n, and set q=floor(n/j)+1.

## A graph-coloring proof of the exact continuous maximum

**Theorem.** max_t f_j(t)=1/q, at every n and j, saturated or not.

If f_j(t)>1/q, at most j-1 positive differences d≤n have ||dt||≤1/q. Draw a graph on vertices 0,...,n, joining i<k if k-i is one of these differences. In increasing vertex order each vertex has at most j-1 earlier neighbors (one for each difference). Thus a greedy coloring uses j colors. Every color class is a set of phase points with pairwise circular distance >1/q, so contains at most q-1 points: if q points occurred, their successive circular gaps would all exceed 1/q. Hence n+1≤j(q-1), contradicting q's definition. At a reduced a/q, only floor(n/q)≤j-1 speeds have zero distance and every other distance is ≥1/q. This proves the claimed maximum.

**Exact peak denominator guard.** At a maximum, use the same graph with the *strict* bad set ||dt||<1/q. Greedy j-coloring still works. Each color has at most q points, and some color has q because n+1>j(q-1). Those q phase points form a regular q-gon (the q successive gaps sum to one, each at least 1/q). A difference of two physical indices therefore gives dt=1/q mod1. Thus t is rational with reduced denominator b=q h. The q indices of that regular polygon all agree modulo h: their phase differences are integer multiples of 1/q, so divisibility by h follows from coprimality of the numerator and denominator. Their index span is at least (q-1)h≤n. Consequently
    b=q h, 1≤h≤floor(n/(q-1)).
Conversely test these finitely many reduced a/b by counting the speeds whose centered residue mod b has magnitude <h. They are maxima precisely when that count is ≤j-1. This is a complete finite characterization, not a guess that every maximum has denominator q.

For n=6,j=2 the continuous maximum 1/4 occurs at 1/4,3/4 AND 1/8,7/8. Their left/right loss slopes respectively (5,3),(3,5),(2,6),(6,2). Thus the nonsaturated menu has genuinely different small slopes from the saturated pattern.

## One exact slope rule and grid optimization

At any named maximum a/b, let t_i=||ia/b||, M=1/q, and let l_i,r_i be the left and right derivatives of ||it|| there. At a zero the pair is (-i,+i), at a half-integer (+i,-i), and otherwise the two slopes agree. Put B= #{i:t_i<M}, k=j-B; retain only the tied i with t_i=M. The left loss slope L is the kth largest l_i and the right loss slope R is the negative of the kth smallest r_i. This is exact because among equal values, multiplying by a negative displacement reverses the derivative order. At a maximum L,R are positive integers ≤n. It handles ties, zeros and half-integers without assuming a unique active runner.

All breakpoints of the order statistic have reduced denominator ≤2n: individual corners solve it=integer/2, and crossings of distinct affine pieces solve (i±k)t=integer. Consecutive distinct breakpoint addresses are separated by at least 1/(4n²). Their function values are rational with denominator≤2n, so any nonpeak breakpoint loses at least 1/(4n²). Between breakpoints the function has a nonzero integer slope. Consequently outside the neighborhoods of radius ε=1/(8n²) of all peaks, the loss is at least ε. Within each neighborhood its left/right loss is exactly linear.

At grid P, for each peak a/b put r=aP mod b. Its closest left and right grid distances are r/(bP) and ((b-r) mod b)/(bP). For P>8n³ these lie within the neighborhoods and some grid value loses at most n/P<ε. Therefore the exact grid optimum for *every* n,j in this regime is
    C(P)=1/q - (1/P) min_peak [ min(L r/b, R ((b-r) mod b)/b) ].
There is a finite rational coefficient for each residue of P modulo the lcm of the peak denominators, with no saturation or coprimality hypothesis. For ANY smaller P there is also an exact finite menu: evaluate the order statistic at the floor and ceiling grid neighbors of every reduced fraction with denominator≤2n, including 0. Each affine segment's best grid point is adjacent to one of its two endpoints. Thus no scan through all P physical times is necessary, although there is no asserted efficient bit complexity in n.

## Exact finite replay

324 (n,j) pairs n=2,...,25 satisfy the peak denominator guard using the full breakpoint bank; for each, all five grid sizes 17,29,53,91,121 agree with the literal grid scan (1620 checks). The proof itself is independent of these checks. 
```js
let gcd=(a,b)=>b?gcd(b,a%b):a;
function menu(n,j){let max=0,peaks=[];for(let q=1;q<=2*n;q++)for(let a=0;a<q;a++){if(gcd(a,q)!==1)continue;let v=Array.from({length:n},(_,i)=>{let k=i+1,r=k*a%q;let w=Math.min(r,q-r),l=r===0?-k:2*r<=q?k:-k,rgt=r===0?k:2*r<q?k:-k;return{w,l,rgt}}).sort((a,b)=>a.w-b.w);let c=v[j-1].w;let cmp=peaks.length?c*peaks[0].q-peaks[0].c*q:1;if(cmp>=0){if(cmp>0)peaks=[];let b=v.filter(x=>x.w<c).length,t=v.filter(x=>x.w===c),k=j-b-1;let L=t.map(x=>x.l).sort((a,b)=>b-a)[k],R=-t.map(x=>x.rgt).sort((a,b)=>a-b)[k];peaks.push({a,q,c,L,R})}}return peaks}
```
(The primitive replay represents values by integer numerators at each fraction; direct grid order statistics are integer residue magnitudes divided by P.)

Archive connections: [Farey Fibonacci additive basis](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/farey_fibonacci_additive_basis_s169.py) preserves named rational addresses; [Farey/Kuratowski graph carrier](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc14_farey_perfect_kuratowski_codex_s144.py) suggests graph structure in a phase chart; [merged Tutte coloring](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/gn_merged_tutte_s219.py) motivates retaining literal color classes. Here the greedy graph carrier forces a regular polygon and the two-sided mark gives the exact discrete penalty. This is an all-AP order statistic theorem, not a result for arbitrary runner speeds.
