# Seven simple mates cannot obstruct an untouched degree-nine center at order 43

At order 43 and maximum degree nine, let v be an untouched degree-nine center and suppose no safe ten-set exists. Then v cannot have exactly seven simple mates. Together with the [contact-supply screen](https://github.com/eliottcassidy2000/each-problem/blob/11e5f2e89600196c216ab740b380e24746de152b/erdos-151/untouched-center-contact-supply-order-43.md), which excludes eight and nine, any remaining obstruction at such a center has only four, five, or six simple mates.

Use all exact two-contact outsiders as support representatives as in [the order-44 proof](https://github.com/eliottcassidy2000/math/blob/21ac6008c7335220c75159946f144d2636a5d1cb/research/hadamard_erdos151_unmarked_center_order44_20261214.md). A support with at least one simple parent is unique; support graph H on the simple parents is triangle-free and K_(2,3)-free. At seven parents it has at most nine edges; the exact toy-size replay below also agrees with the [small-support ceiling ledger](https://github.com/eliottcassidy2000/math/commit/28b23cb6d5426edfa5b1ea06eab275eb6fdd9606).

With seven simple mates, 33 outsiders and at most 62 contacts, at least 23 outsiders have exactly two contacts. At most 14 can see either of the two nonsimple parents (each has at most seven exterior contacts). Thus equality is forced: m=9 on the simple side and all fourteen possible mixed supports occur, each once. No two-contact outsider can see both nonsimple sites, as the 14 outsiders already exhaust their 14 available slots.

## Pay for wedges at both types of center

Make a graph J on the seven simple mates using just the free edges between mates, and let g be its edge count. Each simple mate has at most eight free edges after subtracting its contact to its parent, so the total slots from mates to representatives number at most 56−2g.

For a wedge with simple leaves b,c and center a (simple or not), the open-wedge exchange would be safe unless either M_b M_c is free or one of the two crossed representative–mate edges is free. Indeed the two representatives share a and their mutual edge cannot be free. Each mate misses the representative through its own parent, and the four newcomers induce no triangle. Thus they replace a,b,c unless an actual free blocker occurs. For a simple center, M_b M_c cannot be free because the two mates share M_a on forced free edges. The count of simple-centered wedges is Σ binom(deg_H,2)≥15, by balancing the degrees at sum 18. Each of the two nonsimple centers has all seven simple parents as support neighbors. Its 21 wedges force at least 21−g crossed free edges.

A crossed blocker can serve only one such wedge. Its representative determines its two parents, and its mate determines the opposite leaf. With one nonsimple parent only that parent can be the center of the demand. With two simple parents a blocker could serve both possible centers only if these two and the mate's parent form a triangle in H, which is forbidden. Therefore the total bill of crossed free edges is at least 15+2(21−g)=57−2g, exceeding the available 56−2g.

The two missing mates do not need to have replacements. They serve as wedge *centers*, and the double charge for a mate-to-mate blocker cancels against its consumption of two mate slots.

## Exact ceiling replay (JavaScript)

The recursion adds or omits each possible support. Adding ab creates a forbidden triangle iff its endpoints already share a neighbor, and creates a forbidden K_(2,3) iff a newly created common-neighbor count rises from two to three. This enumerates all graphs without assuming bipartiteness.
```js
function ext(w){const E=[];for(let i=0;i<w;i++)for(let j=i+1;j<w;j++)E.push([i,j]);const N=Array(w).fill(0),co=Array.from({length:w},()=>new Uint8Array(w));let best=0, profiles=new Set();function go(i,k){if(i===E.length){if(k>best){best=k;profiles.clear()}if(k===best)profiles.add(N.map(x=>x.toString(2).replaceAll("0","").length).sort().join());return;}go(i+1,k);const[a,b]=E[i];if(N[a]&N[b])return;const A=[],B=[];for(let q=0;q<w;q++){if((N[a]>>q)&1)A.push(q);if((N[b]>>q)&1)B.push(q)}if(A.some(q=>co[q][b]>=2)||B.some(q=>co[q][a]>=2))return;for(const q of A){co[q][b]++;co[b][q]++}for(const q of B){co[q][a]++;co[a][q]++}N[a]^=1<<b;N[b]^=1<<a;go(i+1,k+1);N[a]^=1<<b;N[b]^=1<<a;for(const q of A){co[q][b]--;co[b][q]--}for(const q of B){co[q][a]--;co[a][q]--}}
go(0,0);return [best,[...profiles]]}
if(ext(7)[0]!==9)throw Error("support ceiling");
```
This does not settle the whole untouched-center case at 43 or the marked branch.
