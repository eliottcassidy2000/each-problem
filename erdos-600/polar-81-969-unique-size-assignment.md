# The 969-edge lift has a unique size assignment orbit

Continue the [969-edge optimum certificate](https://github.com/eliottcassidy2000/math/blob/de65db533f32437b15cc4a38fcdc7320df6dbc14/research/erdos600_polar_81_unequal_234_fiber_969_exact_optimum_20261214.md). On the fixed 27-line host, among size assignments with total 81 and every fiber in {2,3,4}, attaining 969 forces exactly seven size-four fibers and seven size-two fibers. There is **one orbit of such size assignments** under the explicit line reflection generators, comprising exactly **12,960 labeled assignments**. This classifies the fiber sizes only; optimal masks attached to the pages may still vary. It does not constrain the unrestricted F₂(81).

In the order of labels from the original certificate, an optimal ordered pair of bitmasks (size-four, size-two) is (4977,1969154). It has e(A)=10, e(B)=8, and e(N)=25. Its 45 triangle pages, indexed by counts of (A,B,N), are:

- (1,0,2): 7; (1,1,1): 6; (1,2,0): 2.
- (2,0,1): 9; (2,1,0): 1.
- (0,3,0): 2; (0,1,2): 18.

The penalty is seven, recovering the total 1080−140+20+16−7=969.

## Minimal change to replay

The analytic exclusions of a≥9 in the original certificate remain unchanged. For the remaining exact census, add `const wins={};` beside `let best=969`. Immediately before the strict best update, add `if(score===969)(wins[a]??=[]).push([A,B]);`. Return `wins` alongside the existing `G`. The pruning comparison is strict (ub<best), so it cannot skip any equality case.

The replay gives exactly `{"7":[[4977,1969154],[4977,1966220]]}`. With the six explicit generators already checked to preserve the host, the following then proves that the two representatives are one orbit. It also counts every labeled optimum, independently of any asserted group order.

```js
const {wins,G}=result;
if(JSON.stringify(wins)!=='{"7":[[4977,1969154],[4977,1966220]]}')
 throw Error("different equality census");
const [s,t]=wins[7], Q=[s], seen=new Set([s.join(",")]);
const move=(m,p)=>p.reduce((r,y,x)=>r|((m>>x&1)<<y),0);
for(let h=0;h<Q.length;h++)for(const p of G){
 const u=Q[h].map(m=>move(m,p)), k=u.join(",");
 if(!seen.has(k)){seen.add(k);Q.push(u);}
}
if(Q.length!==12960||!seen.has(t.join(",")))throw Error("different orbit");
```

The point of retaining the simultaneous pair (A,B) is that separate size inventories, or even the two internal edge counts, do not identify the arrangement needed for the page penalty. The exact marked pair survives the move to the orbit.
