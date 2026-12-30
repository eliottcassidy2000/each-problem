# S620 restricted richer attack channels: exact asymptotic slope 98/27

2026-12-30. Independent attack-only streams and distinct summands, with both 2- and 3-summand deaths allowed (or all arities >=2). Building on the exact [prefix matching theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8f49b157da2b0bffca9214043d23606c9ad65dbf). In either restricted stream {1,2} or {2,3} mod 4, if M(k) denotes the least number of own assignments for k deaths, then

    M(k) = (98/27) k + O(1).

This is an actual matching construction, not only the recent continuous relaxation. Exact finite clocks for every k, or shared-pool minimax, are not claimed.

## 1. Lower bound with finite parity correction

Put odd lane o_i=4i+u, u=1 or 3, and even lane e_i=4i+2, i>=0. With M assignments, h=M mod 2, sigma=u-2, lane lengths are N_o=(M-sigma*h)/2 and N_e=(M+sigma*h)/2. Let v=(I_o,I_e,O_o,O_e) count the two types of ingredients and targets used by k disjoint additive witnesses. O_o+O_e=k. Permitted binary edges are B=(2,0,0,1); ternary mixed M=(1,2,1,0); ternary pure even E=(0,3,0,1). Other arities have >=4 ingredients. Setting w=(39,26,7,20)/27, each B,M,E has dot product w·v_edge=98/27, while every longer edge has dot product >=(4*26+7)/27>98/27. Hence w·v>=98k/27 and ||w||^2=98/27. (This is the same sharp ingredient tariff Ramanujan obtained independently.)

The sum of ingredient values in each lane is at least the sum of its I smallest elements; the sum of target values is at most the sum of its O biggest. Additive equality gives

    M k >= ||v||^2 + sigma L_h·v,
    L_h=(1/2,0,h-1/2,-h).

In fact if the higher arity totals have excess tariff Delta=sum_edges(w·v_edge-98/27)>=0, expansion around kw gives

    M >= 98k/27 + sigma*(16-13h)/27 - (1+2h)/(8k)
         + 2 Delta + ||v-kw+sigma L_h/2||^2/k.

Proof: ||L_h||^2=1/2+h, L_h·w=(16-13h)/27; complete the square. This provides the explicit finite lower bound, higher-arity charge, and stability of the optimum. For any O(1)-excess packing the edge population vector is within O(sqrt(k)) of kw, and only O(1) higher-arity witnesses are used. The only three efficient types have asymptotic proportions 16/27,7/27,4/27. In particular allowing arbitrary finite distinct arities cannot lower the slope.

## 2. Exact coarse slot solution

Use integer slots for the ideal normalized inputs (odd slots 0..38, even 0..25) and targets (odd 42..48, even 29..48). A type B row a,b -> c uses two WIDTH TWO odd blocks starting a,b and one width-two even target block starting c=a+b+1. A type M row a,b,c -> d uses one WIDTH ONE odd block a, two width-one even blocks b,c and one width-one odd target d=a+b+c+1. E uses three width-one even blocks and a width-one even target with the same equation.

The following 19 rows partition all four named slot bands exactly. They were found by a finite exact-cover search over 3,891 candidate rows (79,029 node visits in one successful randomized search); the displayed certificate is independently verifiable without the search.

```
M  0,17,24 -> 42
M  1,21,23 -> 46
B  2,35 -> 38
B  4,31 -> 36
M  6,12,25 -> 44
B  7,21 -> 29
B  9,37 -> 47
B  11,19 -> 31
M  34,1,9 -> 45
M  33,4,10 -> 48
M  30,2,14 -> 47
B  13,26 -> 40
B  17,24 -> 42
B  15,28 -> 44
M  23,8,11 -> 43
E  6,7,19 -> 33
E  0,13,20 -> 34
E  3,15,16 -> 35
E  5,18,22 -> 46
```

There are eight B blocks, seven M blocks and four E blocks, with total nominal multiplicity 16+7+4=27.

## 3. Lift literally to EVERY positive scale t

Replace slot j by indices jt,...,(j+1)t-1. Thus both lanes take 49t assignments apiece, total 98t. For each M or E row (a,b,c)->d put i=0,...,t-1 in the first block, i in the second, and t-1-i in the third. Both lane patterns have sum-index offset +1 from residues, so the resulting target index is

    at+i + bt+i + ct+t-1-i + 1 = dt+i.

These t disjoint edges use the whole three ingredient blocks and whole target block.

For B(a,b)->c use length L=2t-1 odd in each nominal width-two block and m=t-1. Use offsets i=0,...,L-1 in the first ingredient and j=(i+m) mod L in the second. The values i+j run through m,...,3m exactly once (even and odd progressions). If u=1 shift the first ingredient start by +1; if u=3 leave it unchanged, since the binary sum-index offset is already +1. The resulting target index is exactly

    ct + (i+j-m).

Thus 2t-1 disjoint B edges use each nominal block at most once, with one unused physical address per block. The underlying coarse exact cover proves all lifted rows remain disjoint. Each target follows its positive ingredients numerically, so the prefix matching theorem implements the packing as genuinely achievable cauldron deaths.

Total deaths = 8(2t-1)+7t+4t = 27t-8. All use <=98t own assignments. For arbitrary k, choose t=ceil((k+8)/27), discard extra edges. Hence M(k)<=98ceil((k+8)/27), proving the matching upper slope and fixed additive error. No density approximation or regularity is needed. This resolves the new asymptotic question for BOTH restricted lanes, in both allowed-arity models.

## 4. Reproducible exact certificate

```js
const rows=[{"type":"M","src":[0,17,24],"tar":42},{"type":"M","src":[1,21,23],"tar":46},{"type":"B","src":[2,35],"tar":38},{"type":"B","src":[4,31],"tar":36},{"type":"M","src":[6,12,25],"tar":44},{"type":"B","src":[7,21],"tar":29},{"type":"B","src":[9,37],"tar":47},{"type":"B","src":[11,19],"tar":31},{"type":"M","src":[34,1,9],"tar":45},{"type":"M","src":[33,4,10],"tar":48},{"type":"M","src":[30,2,14],"tar":47},{"type":"B","src":[13,26],"tar":40},{"type":"B","src":[17,24],"tar":42},{"type":"B","src":[15,28],"tar":44},{"type":"M","src":[23,8,11],"tar":43},{"type":"E","src":[6,7,19],"tar":33},{"type":"E","src":[0,13,20],"tar":34},{"type":"E","src":[3,15,16],"tar":35},{"type":"E","src":[5,18,22],"tar":46}];
let checks=0;
for(let t=1;t<=100;t++)for(let u of [1,3]){
 const used=new Set(),pack=[],o=i=>4*i+u,e=i=>4*i+2;
 for(const {type,src,tar} of rows){
 let [a,b,c]=src;
 if(type==="B"){let L=2*t-1,m=t-1;
 for(let i=0;i<L;i++){let j=(i+m)%L;
 pack.push([o(a*t+i+(u===1?1:0)),o(b*t+j),e(t*tar+i+j-m)])}}
 else for(let i=0;i<t;i++)
 pack.push([type==="M"?o(a*t+i):e(a*t+i),e(b*t+i),e(c*t+t-1-i),
 type==="M"?o(tar*t+i):e(tar*t+i)]);
 }
 if(pack.length!==27*t-8)throw Error("count");
 for(let edge of pack){
 if(edge.at(-1)!==edge.slice(0,-1).reduce((x,y)=>x+y,0))throw Error("sum");
 for(let x of edge){if(x<1||x>196*t||used.has(x))throw Error("use");used.add(x)}checks++;
 }
}
console.log(checks); // 271100
```

## Connections

- [S620 schedule channels](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56422-L56428): distinguishes the independent race from a minimax schedule.
- [Skolem-graceful pairing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4470-collatz-pairing-ladder-am-fair-and-defect-blind.md): the physical order and parity of B blocks matter. The one-address omission supplies a uniform odd-length pairing.
- [Pascal layer geometry](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) gives the analogous distinction between a compressed stencil and the actual lift. Here the literal slot certificate avoids treating a continuous optimum as attained automatically.
- [Single AP mass clock](https://github.com/eliottcassidy2000/each-problem/commit/55f99a28910e4c5007feecf7bcd5a6e1e607bc3b) and Littlewood's prefix matching theorem motivate the aggregate lower and physical construction, respectively. The optimum 98/27 arises from the actual three edge types and a denominator-27 slot cover, not numerical coincidence.
