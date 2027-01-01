# S116d: exact ternary diameter paths of degree-four trees

Source: [actual molecular tournament S116d](https://github.com/eliottcassidy2000/math/commit/4fb1ee6f5fa53d7860fa9420729f0af121cd57ed). A branched alkane carbon skeleton is a tree of maximum degree four, not a directed tournament. A tree has an undirected Hamilton path iff it is a path (then one up to reversal); a star K_(1,3) has zero Hamilton paths and three unordered diameter paths. The archive's Hamilton analogy confuses these two different counts. We develop the exact positive diameter-path analogue, without claiming that arbitrary mathematical trees describe a chemical reaction pathway.

## Minimum-order compiler

Write D(T) for the number of unordered pairs of vertices at maximum graph distance (diameter). Let P>=1. We determine the least possible number of vertices of a tree with max degree four and D(T)=P.

For t>=1 define
    C(t,h)=sum_{j=0}^{h-1} ceil(t/3^j), h>=1,
which is the least number of nodes in a rooted ternary branch with exactly t leaves at bottom depth h-1, provided t<=3^(h-1). Lower bound: every node at a level with j remaining steps supports at most 3^j bottom leaves. Attainment: group t bottom vertices into consecutive batches of at most three, then group the groups recursively until a unique root is reached. This simultaneously achieves each ceiling; extra short leaves are unnecessary.

Odd diameter 2h+1: its center is an edge. Each side has rooted height h and degree at most three after omitting the central edge. If its far-end counts t,u are positive then exactly tu unordered diameters occur. Thus for each factor pair tu=P the exact price is C(t,h+1)+C(u,h+1), h>=0 and max(t,u)<=3^h.

Even diameter 2h: its center is one vertex. Let r of its branches attain height h, with bottom counts t_1,...,t_r>0. Then 2<=r<=4, and exactly sum_{i<j}t_i t_j diameters occur. For any such tuple with this sum=P, the exact price is
    1+sum_i C(t_i,h), h>=1, max(t_i)<=3^(h-1).
Other branches or shorter twigs can only add nodes and cannot increase the diameter count: they may be removed without disturbing the marked bottom bank.

Take the minimum of these two finite optimizations. For each tuple choose its smallest feasible h, since every C increases with h. Every t_i<=P (there is another positive branch), so the search uses finitely many literal factors or sorted tuples with components <=P and at most four entries. The rooted grouping construction proves attainment and preserves the named center. In particular EVERY positive integer P occurs as a diameter-path count: use odd diameter with t=1,u=P and h=ceil(log_3 P). This is a ternary-parent construction, not a proof for tournament Hamilton counts.

For P=7, minimum order 9, unique minimizing branch-count tuple (1,1,3) at diameter4; for P=21, minimum order12 with tuple (2,3,3) at diameter4. Both forbidden-tournament-number analogies are therefore false even under the natural corrected tree observable.

## Exact replay for P<=21
```js
function price(t,h){let v=0;for(let i=0;i<h;i++){v+=t;t=Math.ceil(t/3)}return v}
function result(P){
 let best=Infinity,sol=[];
 function add(n,d,ts){if(n<best){best=n;sol=[]}if(n===best)sol.push({n,d,ts})}
 for(let h=0;h<=P;h++){
  for(let a=1;a<=P;a++)if(P%a===0&&a<=P/a&&P/a<=3**h)
   add(price(a,h+1)+price(P/a,h+1),2*h+1,[a,P/a]);
  if(h===0)continue;
  function rec(ts,rem,s,p){
   if(ts.length>=2&&p===P)add(1+ts.reduce((z,t)=>z+price(t,h),0),2*h,ts);
   if(ts.length===4||p>=P)return;
   for(let t=rem;t<=Math.min(P,3**(h-1));t++){
    if(p+s*t>P)break;rec([...ts,t],t,s+t,p+s*t)
   }
  }
  rec([],1,0,0);
  if(h>best)break;
 }
 return {P,best,sol}
}
for(let P=1;P<=21;P++)console.log(result(P));
```
The finite loop h<=P suffices: capacity is already adequate at h=ceil(log_3(P))+1<=P for P>=2, and larger h only costs extra. P=1 works at h=0. The computation gives minima for P=1..21: 2,5,4,6,8,5,9,9,8,12,10,10,11,15,11,11,12,12,16,15,12.

Archive bridges: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [simplicial face counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). This is the exact bounded-degree tree analogue; no claim of an isomorphism with tournament Hamilton paths or alkane spectra.
