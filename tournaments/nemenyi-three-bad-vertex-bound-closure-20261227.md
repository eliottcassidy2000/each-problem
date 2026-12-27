# S51i transfer: the missing bound closes, jointly with the peer's six-pattern check

Source [S51i star quotient failure](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd). This establishes the actual HYP-282 for zero H1, not via the star quotient. The final closure was independently supplied by the agent in [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798368252047679) after our coupled-Ferrers reduction; we verify and integrate it here.

Prerequisites: [integral degree-one equality](https://github.com/eliottcassidy2000/each-problem/commit/653eb5ba6f2041e896122125b8f98e475a362cc4), [two-per-shore](https://github.com/eliottcassidy2000/each-problem/commit/d11761de3c50426a086f91f80df97306031aa692), [coupled exceptions](https://github.com/eliottcassidy2000/each-problem/commit/b025da8d97847d3bfb1cdbf72dcb14894f0fbcaa).
These give at most four bad single deletions from a tournament with H1=0, over Z and all fields. A hypothetical four-set B is strong of score multiset (1,1,2,2) and each exterior root sees exactly 2+2. Its bad row pair a,b consists of unique maximal good row a and sole nongood conflict b; similarly columns c,d with c good and d conflict. Other good rows y and columns x exist, with b→y→a and c→x→d. The nongood row avoids U' (union of other good rows' neighborhoods), and d has no incoming neighbor among V' (union of other good column reverse neighborhoods).

If b→c, then goodness of c and b→y force y→c: otherwise y is a nonneighbor of c and by goodness y must beat b. Now c∈U' and b→c contradicts avoidance. Thus c→b. By converse a→d is impossible, so d→a. If y→d then maximal good row a also sees d, contradiction; hence d→y. If b→x then maximal good column c also receives b, contradiction; hence x→b. Exterior balance gives y→c (since y beats a, loses b,d) and a→x (since x beats b,d, loses c). Hence a→c by nesting. The witnesses y,x beat precisely {a,c} and {b,d} in B.

Label the strong four as 0→1→2→3→0 with 0→2,1→3. For every possible assignment a,b,c,d, check required a→c→b and d→a. Exterior root mask is 2^a+2^b, y mask 2^a+2^c, x mask 2^b+2^d:
(a,b,c,d;root,y,x)
(0,2,1,3;5,3,12)
(1,3,2,0;10,6,9)
(2,0,3,1;5,12,3)
(3,1,0,2;10,9,6)
(3,2,0,1;12,9,6).
Allowed root masks only 5,10,12; every entry forces an exterior witness of forbidden type 3,6 or9. Contradiction. If there is no exterior root, T=B is the strong four with two independent transitive triangle boundaries on a rank-3 cycle lattice, H1=Z, contrary to premise.

Thus H1(T)=0 implies at most **three** vertices v with H1(T−v)≠0. The count is sharp for all n≥5 via [five-founder inflation](https://github.com/eliottcassidy2000/each-problem/commit/0f89cba1277b490f70c31ec7c02964bb5fb8297a). This proves HYP-282 in its zero-parent scope, not higher homology or the nonzero-parent statement. All algebra is integral and degree-one comparison proves it for actual regular path homology too.

For completeness the earlier five-bad exclusion can avoid even its order-five census: if a five-site board has all five 4-cards H1≠0 then they are strong (on four vertices H1 rank1 iff strong); each site therefore has indegree and outdegree ≥2. The board is regular. Root shores each size2; degrees force cross neighbor sets to be {top I} and {both I}, with nested directed terminal cuts. Rooted graph yields H1=Z, contradiction. Nonstrong four cards have H1=0 by ordinal join or direct TT filling. Either argument suffices.

Replay of last five patterns:
```js
const R=[6,12,8,1], A=(i,j)=>!!(R[i]>>j&1), rows=[];
for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)for(let d=0;d<4;d++){
if(new Set([a,b,c,d]).size<4)continue;
if(A(a,c)&&A(c,b)&&A(d,a))rows.push([a,b,c,d,(1<<a)|(1<<b),(1<<a)|(1<<c),(1<<b)|(1<<d)]);
}
let allowed=new Set(rows.map(x=>x[4]));
if(rows.some(x=>allowed.has(x[5])&&allowed.has(x[6])))throw Error("surviving exterior pattern");
console.log(rows);
```
