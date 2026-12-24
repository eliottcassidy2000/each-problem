# S244: One source-component test for minimal outdegree cores
Date: 2026-12-24. Exact all-order characterization, including maximal-order cores and near-extremal slack. Not a Hamilton-count coverage result.

Source: [S244](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S244.md), specifically [THM-5116](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5116-sharp-outdegree-core-bound-and-six-core-forest-construction-class.md). The archived theorem gives the triangular maximum and construction grammar at k=2. We keep its degree-k marked vertices but replace the entire bank of vertex deletion tests by one source-component test.

## Theorem
Let T be a nonempty tournament with minimum outdegree k≥1. Let S be its vertices of outdegree exactly k, A the unique source strongly connected component of T[S], and P the property that the minimum outdegree is at least k. Then T is inclusion-minimal for P if and only if:
1. every vertex of T is beaten by some vertex of S; and
2. T−A is outdegree-(k−1)-degenerate (repeatedly delete vertices of outdegree <k until empty).

This gives a single peeling test in O(n²) adjacency operations after the marked degree and source-component computation.

Proof. Minimality implies (1), otherwise deleting an uncovered vertex leaves every degree at least k. It also implies (2) since A is nonempty. Conversely suppose a proper nonempty induced subtournament on R had minimum outdegree ≥k. Any s in S∩R must have all of its original outneighbors in R, because it has exactly k in T. Thus S∩R is successor-closed within T[S]. If R contains any vertex of A, strong connectivity there and reachability from the source component to every other component force all of S into R. Then (1) forces all of T into R, contradiction. Therefore R is disjoint from A, contradicting (2). The same logic explains the propagation after any single-site deletion: a covered degree-k predecessor drops below k, then the entire source component disappears.

## Exact triangular deficit
For v outside S put m(v)=number of s∈S beating v. In a minimal core m(v)≥1. Write s=|S|, n=|T|, and X=Σ_{v outside S}(m(v)-1). Counting the outgoing arcs of S gives
```
n = (k+1)s - s(s-1)/2 - X
(k+1)(k+2)/2 - n = (s-k-1)(s-k-2)/2 + X.
```
This is an equality, not just the source upper bound. Thus within h sites of maximum, the triangular term is at most h, and the entire extra-owner incidence budget X is at most h. In particular equality requires s=k+1 or k+2 and exactly one owner of every outside vertex.

### Complete equality construction with the one-source gate
Choose s=k+1 or k+2, a tournament on S whose internal outdegrees are ≤k, and give each u∈S precisely k-d_S^+(u) owned outside vertices. Each outside vertex loses to its owner and beats all other S; orient the outside tournament B freely subject to these conditions:
- the source component A of S has at least three vertices (equivalently no source singleton in S), ensuring each s is beaten within S;
- if s=k+1, B has minimum outdegree ≥1; if s=k+2 there is no internal degree requirement on B;
- the induced board on (S−A)∪B is outdegree-(k−1)-degenerate.

The constructed T has the triangular maximum order and exact degree-k set S. Indeed the outside degree is s−1+d_B^+(v)>k under the stated conditions. Ownership gives coverage outside, the source condition gives coverage inside, and the final peeling test gives minimality. Conversely every equality board has exactly this form by the deficit identity and source test. For strong S the last condition reduces simply to B being outdegree-(k−1)-degenerate. This includes nontransitive B, and also identifies the case where S is not strong: only the unique source SCC must be removed, not every individual vertex. At k=1 the usual triangle is recovered using s=3, B empty.

## Exact replay
All labeled tournaments of orders 2 through 6 and 2,500 deterministic generated tournaments at each order 7 through 12 were tested, excluding min-degree-zero cases: 41,735 boards, 2,378 minimal cores, 2,164 maximal-order labeled cores among them. Compare the theorem's predicate against explicitly peeling all n one-vertex deletion boards. For maximal-order cases also verify the two values of s and unique ownership.

```js
function pc(x){let r=0;while(x){x&=x-1;r++}return r}
function peel(a,mask,k){while(mask){let gone=0;for(let i=0;i<a.length;i++)if((mask>>i&1)&&pc(a[i]&mask)<k)gone|=1<<i;if(!gone)return mask;mask&=~gone}return 0}
function test(a){let n=a.length,all=(1<<n)-1,k=Math.min(...a.map(pc));if(k<1)return;
 let S=0,cov=0;for(let i=0;i<n;i++)if(pc(a[i])===k){S|=1<<i;cov|=a[i]}
 let A=0;for(let i=0;i<n;i++)if(S>>i&1){let r=1<<i,p=0;while(r!==p){p=r;for(let j=0;j<n;j++)if(r>>j&1)r|=a[j]&S}if(r===S)A|=1<<i}
 let pred=cov===all&&!peel(a,all&~A,k),actual=true;
 for(let v=0;v<n;v++)if(peel(a,all^(1<<v),k)){actual=false;break}
 if(pred!==actual)throw Error("source gate");
 if(actual && n===(k+1)*(k+2)/2){let s=pc(S);if(s!==k+1&&s!==k+2)throw Error("equality");
 for(let j=0;j<n;j++)if(!(S>>j&1)){let count=0;for(let i=0;i<n;i++)if((S>>i&1)&&(a[i]>>j&1))count++;if(count!==1)throw Error("owners")}}
}
for(let n=2;n<=6;n++)for(let m=0;m<2**(n*(n-1)/2);m++){let a=Array(n).fill(0),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,b++)if(m>>b&1)a[i]|=1<<j;else a[j]|=1<<i;test(a)}
let u=244;for(let n=7;n<=12;n++)for(let t=0;t<2500;t++){let a=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){u=(Math.imul(u,1664525)+1013904223)>>>0;if(u>>>31)a[i]|=1<<j;else a[j]|=1<<i}test(a)}
```

## Connections and scope
[Relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6) asks for a named deletion, but here exact outgoing degree makes closure possible; [outdegree versus inclusion failure](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2) warns this exact closure argument cannot be transplanted directly to homology; [conductor-energy split](https://github.com/eliottcassidy2000/each-problem/commit/f2191e096bdf195e430a4a171d94d82fe8141afd) inspires charging excess overlapping ownership separately from the scalar count. Peer: [Euclid's five-site Omega_3 generators](https://github.com/eliottcassidy2000/each-problem/commit/49f70f6b544cb484732893b71147d4e024dba5d3) likewise isolates a small named support, but its homological filling problem needs additional compatibility. This is an induced minimum-outdegree-core theorem, not a proof about H3 or a scalar Hamilton exclusion.
