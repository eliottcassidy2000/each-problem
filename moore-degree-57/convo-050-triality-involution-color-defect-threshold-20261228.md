# Triality and involution: exact three-color compatibility threshold

Conversation chunk 50 (17577–18005), read in full. It contains the signed 63 neighbor-square sieve, quadratic cycle secants, the 6,3,6 orbit partition on the fifteen nonzero F4² vectors, and the (7,4,4) triality/involution coloring tradeoff. The last admits a dimension-uniform theorem and an exact missing intermediate optimum.

Let tau cycle disjoint three-site lines. Let rho be a commuting involution fixing F lines pointwise and exchanging P disjoint pairs of lines, matching their corresponding coordinates. For a coloring with prescribed multiplicities m_i, define D_tau and D_rho as counts of sites whose colors change under the respective operations. The total sites are 3(F+2P).

## 1. Unconstrained triality, any number of colors

Write m_i=3q_i+r_i, r_i in {0,1,2}. Let A and B count respectively residues 2 and 1, R=2A+B. The exact minimum of D_tau is

max(A+B, 2R/3).

For each nonmonochromatic line the defect equals its number of distinct colors, either two or three. Each nonzero residue requires at least one such occurrence, hence A+B. At least R sites must lie on nonmonochromatic lines (each color can occupy at most q_i monochromatic lines), requiring at least R/3 lines of cost at least two. For attainment use the q_i monochromatic lines. If B≥A, match each residual 2 with a residual 1 to make a bichromatic line, and group the remaining B−A distinct singleton colors in rainbow triples. If A>B, split (A−B)/3 of the residual 2 packets into two singleton sites each. The remaining double colors and singleton colors are disjoint and equally numerous as packets, so match them all into bichromatic lines. The divisibility follows from 3|R. This proves the bound for arbitrary numbers of colors.

## 2. Exact compatibility condition with three colors

For three colors set s=R/3∈{0,1,2}, o=#{i:q_i odd}. Then

**There exists a coloring attaining the unconstrained minimum D_tau and D_rho=0 iff F≥s+o.**

For R=0 all lines must be monochromatic. For R=3 exact minimum is 2 for residues (2,1,0) and 3 for (1,1,1), up to permutation; exactly one nonmonochromatic line occurs and its composition is precisely the residue vector. For R=6 the residual vector is (2,2,2) and minimum 4 requires exactly two bichromatic lines with sum (2,2,2), hence distinct compositions. Thus every triality-minimal coloring has exactly s nonmonochromatic lines and q_i monochromatic lines in each color. Perfect rho invariance cannot pair the single nonmonochromatic line, nor the two distinct bichromatic lines. They must be fixed. Each odd monochromatic line multiplicity requires another fixed line. Conversely place those s+o lines in the fixed slots, then use remaining fixed slots in pairs, with the rest of the monochromatic lines in rho-exchanged pairs. The parity of the number of leftover fixed slots is even because F+2P=s+Σq_i and o≡Σq_i mod2.

If rho is a linear involution on F4^n, write rho=I+N, N²=0, rank r≤floor(n/2). Multiplication by omega is tau. A fixed projective line of rho is fixed pointwise since F4^× has odd order. Therefore F=(4^(n−r)−1)/3 and P=(4^n−4^(n−r))/6. For n≥3 the fixed dimension is at least two, hence F≥5. Since s+o≤5 for three colors, **all multiplicities in all higher dimensions admit simultaneous individual optima**. At n=2 and nonidentity involution F=1, P=2, this fails. The general combinatorial F≥5 threshold is sharp: counts (5,5,5) require s+o=5. Thus the Petersen-level obstruction is genuinely a finite low-dimensional effect, not a dimension-free coloring law.

## 3. Entire Pareto bank and exact counts at the Petersen register

For m=(7,4,4), s=1,o=2, so the two individual optima cannot coincide. Full Pareto frontier (D_tau,D_rho) is {(3,4),(4,2),(6,0)}.

At D_tau=3 a single rainbow line occurs. If it is fixed, at least two monochromatic lines of different colors must be paired, giving rho defect at least six. If rainbow is paired with a monochromatic line, at least two positions mismatch, giving defect at least four. For rho-perfect coloring the fixed line counts must be (3,0,0),(1,2,0),(1,0,2), since the pairs contribute even color counts. In the first case the two representative lines have combined counts (2,2,2), giving at least twice four triality changes; for the other cases the half-remainder is (3,1,2) or its permutation, yielding at least twice two plus two on the fixed line, six total. D_rho is always even. The following line compositions, listed as fixed; pair1; pair2, attain all three bounds:

- (3,4): (0,0,3); (0,3,0),(1,1,1); (3,0,0),(3,0,0).
- (4,2): (0,0,3); (0,2,1),(1,2,0); (3,0,0),(3,0,0).
- (6,0): (1,0,2); (0,2,1),(0,2,1); (3,0,0),(3,0,0).

Within each pair, align equal colors in as many positions as possible. For compositions a,b, minimum D_rho is exactly ||a−b||_1; hence a simple finite DP with state (remaining counts, accrued triality defect) and local choices for fixed lines and pairs computes every minimum. For counts rather than minima, use variables x_i for multiplicity and u,v for defects. Define A=sum over ordered words w of length 3 of x^count(w)u^D_tau(w) and B=sum over pairs w,z of x^(count(w)+count(z))u^(D_tau(w)+D_tau(z))v^(2d_H(w,z)). The full labeled coloring enumerator is A^F B^P, no independence assumption about selected global counts. Exact enumeration for (7,4,4) yields 48,24,36 labelings at the three Pareto points respectively. There are 450,450 labelings of these multiplicities.

## Archive links and boundary

[Triality and Ogg centralizer flags](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/petersen_f4_triality_ogg_torsion_simple_group_alphabets_20261208.md) gives the actual fifteen-point carrier; [shifted Rule 90 clock](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/rule90-shifted-three-five-fermat-petersen-clock.md) motivates the different time and pointwise operations; [Petersen linear-stretch collars](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/petersen-linear-stretch-degree-two-collars-and-marked-matrix-product.md) uses a separate marked local charge census. The peer [Petersen affine-equivariant surgery obstruction](https://github.com/eliottcassidy2000/each-problem/commit/874196b2baec457265b2b934265fd76f0353ca89) similarly prices actual fixed sites; the present threshold is a coloring law, not a tree surgery or Moore57 existence theorem. Next test: two commuting involutions, where the fixed-line budget can be replaced by several orbit sizes and a parity obstruction across their overlaps.

## Replay

450,450 actual labeled colorings plus 905 count-triple tests across F=0..5,P=0..3. {"total":450450,"frontier":{"3,4":48,"4,2":24,"6,0":36},"tests":905,"all":[[3,4],[4,2],[6,0]]}.

```js
const T=Array.from({length:15},(_,i)=>3*Math.floor(i/3)+(i+1)%3),R=Array.from({length:15},(_,i)=>i<3?i:i<6?i+3:i<9?i-3:i<12?i+3:i-3),x=Array(15).fill(0),m=[7,4,4],hist={};let total=0;function dfs(i){if(i===15){let a=0,b=0;for(let j=0;j<15;j++){a+=+(x[j]!==x[T[j]]);b+=+(x[j]!==x[R[j]]);}let key=a+","+b;hist[key]=(hist[key]||0)+1;total++;return;}for(let c=0;c<3;c++)if(m[c]){m[c]--;x[i]=c;dfs(i+1);m[c]++;}}dfs(0);
const C=[];for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)C.push([a,b,3-a-b]);const f=a=>a.filter(x=>x>0).length===1?0:a.filter(x=>x>0).length;
function solve(target,F,P){let dp=new Map([["0,0,0,0",0]]);let step=choices=>{let next=new Map;for(const [key,z]of dp){let [a,b,c,t]=key.split(",").map(Number);for(const [v,w,q]of choices){let x=[a+v[0],b+v[1],c+v[2]];if(x.some((u,i)=>u>target[i]))continue;let k=[...x,t+w].join(",");next.set(k,Math.min(next.get(k)??Infinity,z+q));}}dp=next;};for(let i=0;i<F;i++)step(C.map(a=>[a,f(a),0]));for(let i=0;i<P;i++)step(C.flatMap(a=>C.map(b=>[a.map((v,i)=>v+b[i]),f(a)+f(b),a.reduce((s,v,i)=>s+Math.abs(v-b[i]),0)])));let x=[...dp].map(([k,v])=>[Number(k.split(",")[3]),v]).sort((a,b)=>a[0]-b[0]);return x.filter((v,i)=>!x.slice(0,i).some(u=>u[1]<=v[1]));}
let tests=0;for(let F=0;F<=5;F++)for(let P=0;P<=3;P++){if(F+2*P===0)continue;let N=3*(F+2*P);for(let a=0;a<=N;a++)for(let b=0;b<=N-a;b++){let c=N-a-b;if(a<b||b<c)continue;let m=[a,b,c],r=m.map(x=>x%3),q=m.map(x=>Math.floor(x/3)),s=r.reduce((a,b)=>a+b)/3,o=q.filter(x=>x%2).length,t=s===0?0:s===2?4:r.every(x=>x===1)?3:2;let f=solve(m,F,P);if(f[0][0]!==t||f.some(v=>v[0]===t&&v[1]===0)!==(F>=s+o))throw Error(JSON.stringify({F,P,m,f,t,s,o}));tests++;}}
return {total,frontier:Object.fromEntries(["3,4","4,2","6,0"].map(k=>[k,hist[k]])),tests,all:solve([7,4,4],1,2)};
```
