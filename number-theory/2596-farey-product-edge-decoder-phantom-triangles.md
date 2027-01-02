# Transfer 2596 — Farey product edges decode exactly, but triangles can be phantom

Actual S144 [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_farey_perfect_kuratowski_codex_s144.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_farey_perfect_kuratowski_codex_s144.out), [log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69883). The source separates the two typed cross terms in the mediant product (a+c)(b+d) from graph-edge averaging. The actual determinant-one condition gives a surprising stronger local result: **product-only labels recover an entire Farey edge**, but not coherent triangle incidence.

## Exact local decoder

Let positive integers M,N label the products ab and cd of reduced fractions a/b<c/d in (0,1]. Call an edge adjacent if bc−ad=1 (equivalently the fractions are neighbors at some finite Farey level). Then unordered product labels {M,N} occur on such an edge if and only if

    4MN+1 is an integer square.

Moreover the two actual fractions and their order are **uniquely determined** by the unordered product pair. Their mediant product is exactly

    M+N+√(4MN+1).

Proof: define U=ad, V=bc, so V−U=1 and UV=MN. Hence 4MN+1=(U+V)^2 and the mediant expands as stated. Conversely if s=√(4MN+1), U=(s−1)/2 and V=U+1 are consecutive coprime integers. For the trial ordering in which M is the left product, set

    a=gcd(M,U), b=gcd(M,V), c=V/b, d=U/a.

Because U,V are coprime and their product is MN, a b=M and c d=N. Also bc−ad=1, automatically implying gcd(a,b)=gcd(c,d)=1. This is the unique factor allocation for this trial ordering. If the rival ordering is used, it gives reciprocal fractions in reversed order. They cannot strictly straddle 1, since a<b and c>d would imply bc−ad=b(c−d)+d(b−a)≥2. Thus exactly one ordering gives both positive fractions in (0,1]. There is no M=N case: consecutive U,V cannot multiply to a nonzero square. If one endpoint equals1, the same orientation selection is still unique. Finally determinant1 fractions are Farey neighbors at level max(b,d) because any fraction between them has denominator at least b+d.

This gives a simple arithmetic edge decoder even though product labels alone do not recover individual fractions (e.g. M=6 is 1/6 or 2/3).

## Global failure: a sharp phantom-triangle cutoff and a Pell ladder

Form the product quotient graph on positive integers with adjacency 4MN+1 square. In a genuine Farey triangle of positive fractions, its middle fraction is the mediant of the two outer fractions. To prove this, use the outer vectors as a unimodular basis: the inner vector lies in their positive cone and its two determinants against the endpoints force both basis coefficients to be1. Thus for sorted product labels M<N<P the triangle lifts to a consistent Farey triangle **iff**

    P=M+N+√(4MN+1).

One direction follows since the mediant product is strictly larger than either parent. For the converse the unique decoded edge M,N and its actual mediant give the required triangle.

All product graph triples through largest label 2000 were enumerated: 8811 edges, 3415 triangles, nine nonregular/phantom triples. The **first phantom label is 210**, and exactly three phantom triangles occur at that label:
    {1,2,210}, {1,6,210}, {2,6,210}.
The subsequent six through 2000 are {2,3,990}, {2,10,990}, {3,10,990}, {1,6,1190}, {1,12,1190}, {6,12,1190}. Every product edge was independently reconstructed using the gcd formula and checked for coprime endpoints, determinant one, correct products and a unique order in (0,1].

The small quotient graph on labels {1,2,6,210} is a K4. Its edge-specific fractions are:

| product edge | decoded adjacent fractions |
|---|---|
|1–2|1/2,1|
|1–6|2/3,1|
|1–210|14/15,1|
|2–6|1/2,2/3|
|2–210|10/21,1/2|
|6–210|1/6,6/35|

The triangle {1,2,6} is a genuine Farey triangle. But label 210 has three distinct physical representatives across its three incident edges, and label6 also changes from 2/3 to 1/6 on its edge to 210. Three phantom triangles therefore appear at the same first label, despite exact recovery and uniqueness on every edge.

There are infinitely many phantom triangles even with the first two labels fixed to 1 and2. Their possible third labels P satisfy 4P+1=x² and 8P+1=y², or y²−2x²=−1. The positive Pell ladder y+x√2=(1+√2)(3+2√2)^j gives P=0,6,210,7134,242556,… . P=6 is the one genuine mediant; all subsequent values give phantom triangles. In particular there is no finite height after which local edge correctness ensures global gluing.

## Exact replay

```javascript
const N=2000,adj=Array.from({length:N+1},()=>[]);let edges=0,tris=0,spur=[];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let M=1;M<=N;M++)for(let Q=M+1;Q<=N;Q++){
 let v=4*M*Q+1,s=Math.floor(Math.sqrt(v));if(s*s!==v)continue;
 let U=(s-1)/2,V=U+1,found=[];
 for(let [m,n] of [[M,Q],[Q,M]]){
  let a=gcd(m,U),b=gcd(m,V),c=V/b,d=U/a;
  if(a<=b&&c<=d){
   if(a*b!==m||c*d!==n||b*c-a*d!==1||gcd(a,b)!==1||gcd(c,d)!==1)throw Error("decode");
   found.push([a,b,c,d])
  }
 }
 if(found.length!==1)throw Error("unique");
 adj[M].push(Q);edges++;
}
for(let m=1;m<=N;m++)for(let n of adj[m]){
 let sn=new Set(adj[n]);
 for(let p of adj[m])if(p>n&&sn.has(p)){
  tris++;if(p!==m+n+Math.sqrt(4*m*n+1))spur.push([m,n,p])
 }
}
spur.sort((a,b)=>a[2]-b[2]||a[1]-b[1]||a[0]-b[0]);
if(edges!==8811||tris!==3415||spur.length!==9||spur[0].join(",")!=="1,2,210")throw Error("census");
```

All tested integers are exact safe values, and every square root is confirmed by integer squaring. The proof of the decoder and Pell ladder is unbounded; the assertion of the first phantom uses the finite exhaustive bank.

Three archive lenses: [reciprocal/product equality at42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8), [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). This is the exact local/global failure behind the source's typed cross-term warning, and a different use of the Pell ladder from the recent affine-moment [sign-run theorem](https://github.com/eliottcassidy2000/each-problem/commit/7c84a05063609d9ded8ce65f81c503814224795d). It does not imply a Kuratowski minor, or settle the LRC state lift.
