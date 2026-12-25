# Transfer 581 — the first packing-value crossover at fugacity 3

Source: [opus S74](https://github.com/eliottcassidy2000/math/commit/5cecfeb2611de6737f07636692c499d8d4dc7602). The archived H=7 question was already settled by [Hadamard's depth result](https://github.com/eliottcassidy2000/each-problem/commit/a39aa5e8a98a108e177b5f9f95c70a3cc02fee06). We extend the [third Hamilton value](https://github.com/eliottcassidy2000/each-problem/commit/99c6a0d0499d015f190149b953541ed18303d184) from the special fugacity 2 to a genuine variable. 

## Theorem
Let I_T(x)=sum_P x^|P|, with P ranging over vertex-disjoint directed odd cycles of length at least 3; let d be the maximum packing size. At fixed d>=2 and any real x>=1 put
```
B=(1+x)^d
S=(1+2x)(1+x)^(d-1)
F=(1+6x+x^2)(1+x)^(d-2)=B+4x(1+x)^(d-2).
```
The least value is B. For 1<=x<3 the second and third distinct values are S,F. For x>3 the second is F, and at x=3 the two proposed successors coincide and give the second value. In particular the first distinct successor changes physical type precisely at 3, despite the original Hamilton point x=2 being unchanged. No claim about the third distinct value at x>=3. For d=1 the first three values are 1+x,1+2x,1+4x for all x>0.

## Proof
Take a named maximum bank of d disjoint triangles; every directed odd cycle contains a directed triangle, so such a bank exists. Its subpacks give B. An extra odd cycle meeting h bank triangles contributes x(1+x)^(d-h) when paired with any subset of untouched bank triangles. These packs are disjoint between different extra cycles (each has exactly one nonbank cycle).

Suppose I_T(x)<F. Two bank triangles with nonuniform cross contacts create at least two mixed triangles: any mixed row/column gives a triangle; there cannot be just one mixed row and no mixed column (all rows would then be constant, contradiction), and if no row is mixed, nonuniformity forces every column mixed. Their union is strong, so contains at least two directed 5-cycles (vertex-pancyclicity of strong tournaments, [Moon](https://doi.org/10.4153/CMB-1966-038-7): a vertex omitted by the first 5-cycle belongs to another). Each of these at least four extra cycles meets exactly the two original triangles. This already costs 4x(1+x)^(d-2), contradiction. Hence all bank-bank contacts are uniform.

If three bank blocks form a cyclic quotient triangle, the 27 transversal triangles give 27 singleton packs, 108 disjoint unordered pairs (27*8/2), and 36 disjoint unordered triples (27*8/6). In addition to B these packs, with every untouched original triangle freely chosen, contribute (27x+108x^2+36x^3)(1+x)^(d-3)>4x(1+x)^(d-2) for x>=1. This multi-pack charge is essential for LARGE fugacity: the single-extra-cycle estimate alone is not uniform.

No extra triangle can avoid all bank blocks by maximality. Consider one using two distinct bank blocks A->B and one exterior vertex v. If a,b count the vertices of A beaten by v and vertices of B beating v, respectively, both >=1, there are ab such mixed triangles. If a,b<3, mixed contacts also yield two extra triangles meeting just one bank each; their charge 2x(1+x)^(d-1)>=4x(1+x)^(d-2). If just one of a,b is 3, at least three mixed triangles plus a one-bank triangle cost >=(3+1+x)x(1+x)^(d-2), strictly too much. Both full yield nine. Uniform bank-bank directions preclude triangles with two vertices of one bank and one in another. Thus all extra triangles meet exactly one bank. There can be at most one, since two cost at least 4x(1+x)^(d-2).

Triangle-connected components are precisely strong components: a union of overlapping directed triangles is strong; any vertex mixed on a strong component gives a crossing triangle by walking along an internal directed path from an out-neighbor to an in-neighbor. Consequently all contacts between maximal triangle-connected components are uniform, and their quotient is triangle-free hence transitive. If there are no extra triangles, the components are the bank and singletons. If exactly one extra triangle, it overlaps one bank in one or two sites and creates a strong component of size five or four with exactly two triangles. Size five is impossible: the outdegrees of a strong 5-board are 1..3 summing to 10, so at most 7 of its 10 triples are transitive by convexity, leaving at least three cyclic triangles. The resulting four-site strong component has two triangles and no larger odd cycles. Therefore I_T(x)=S, or B if no extra triangle.

Both B and S are attained by ordinal sums of cyclic triples and one four-site strong board respectively. F is attained by ordinal sum of d-2 cyclic triples and the 6-board mask 83, with forward bit 1 meaning i->j for i<j in lex order. Its polynomial is exactly 1+6x+x^2. Thus no intermediate values are possible; S-F=x(x-3)(1+x)^(d-2) gives the crossover. Strict minimality B follows from positivity, with equality iff no extra cycles. At d=1 each strong component with >=5 vertices contains a strong five-site card (a 5-cycle), which has >=3 triangles and at least one 5-cycle. Depth one has one nonsingleton component; strong sizes 3 and 4 give 1+x and 1+2x, while the five-site forward mask 8 gives 1+4x. This also recovers the forbidden value 1+3x at depth one for all x>0.

## Exact small-board replay
Independent anchored odd-cycle enumeration for all 32,768 labeled six-site tournaments yields 15 distinct degree-two packing polynomials, including mask 83 = (1,6,1). For rational x=1,3/2,2,3,4,6,20 the minima (including the ordinal 4+3 candidate) agree with the theorem. This is a check, not the all-order proof.

```js
function polynomial(n,mask){
 let A=Array.from({length:n},()=>Array(n).fill(0)), k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 A[i][j]=(mask>>k++)&1; A[j][i]=1-A[i][j]}
 let M=1<<n,C=new Int32Array(M);
 for(let root=0;root<n;root++){
 function dfs(v,S,len){if(len>=3&&len%2&&A[v][root])C[S]++;
 for(let j=root+1;j<n;j++)if(!(S>>j&1)&&A[v][j])dfs(j,S|1<<j,len+1)}
 dfs(root,1<<root,1)}
 let p=[1,0,0]; for(let s=1;s<M;s++)if(C[s]){
 p[1]+=C[s]; for(let t=s+1;t<M;t++)if(!(s&t)&&C[t])p[2]+=C[s]*C[t]}
 return p
}
let hist=new Map();
for(let m=0;m<32768;m++){let p=polynomial(6,m);if(p[2])hist.set(p.join(','),p)}
if(hist.size!==15||polynomial(6,83).join(',')!=='1,6,1'||polynomial(5,8).join(',')!=='1,4,0')throw Error('witness');
for(let [a,b] of [[1,1],[3,2],[2,1],[3,1],[4,1],[6,1],[20,1]]){
 let B=(a+b)**2,S=(b+2*a)*(b+a),F=B+4*a*b;
 let actual=[...new Set([...hist.values()].map(p=>b*b+p[1]*a*b+p[2]*a*a).concat(S))].sort((u,v)=>u-v);
 let expect=[...new Set([B,S,F].sort((u,v)=>u-v))];
 if(a>3*b)expect=expect.slice(0,2);
 if(expect.some((v,i)=>v!==actual[i]))throw Error('lower values')
}
```

## Archive crosswalk and scope
- [Master cycle-packing polynomial](https://github.com/eliottcassidy2000/math/commit/9ca2303103107820000ef04c36284bf775602c94): changing fugacity compares specializations of the same physical support polynomial, not a new Hamilton count.
- [Intrinsic triangle-count tags](https://github.com/eliottcassidy2000/math/commit/c767913a19ff6c71742dd7f3f2da767924d8280e): mixed contacts, rather than the total count, localize the actual strong component.
- [Cyclotomic leading-residue stratum](https://github.com/eliottcassidy2000/math/commit/0fd060b2c712eab05f4df60cd1f8bbbc20a0d6ee): keeping packing depth and variation in x separate avoids treating residue coverage as an ordered spectrum. As another correction, the archived p=Phi_d(2) iff ord_p(2)=d fails, e.g. Phi_6(2)=3 but ord_3(2)=2, while ord_13(2)=12 but Phi_12(2)=13 (this latter example is a positive match, not a converse counterexample); ord_23(2)=11 but Phi_11(2)=2047=23*89. Order divides d for a prime divisor, and a divisor of d requires separate handling. Congruence and actual support are different registers.

No unrestricted Chan–Pak, Gilbreath, or prime-realizability claim. Next question: classify the third distinct value after the two physical successors cross, particularly at x=3.
