# S16: even self-converse classes, a mod-eight census obstruction, and a universal two-port lift

Status: proved packing/extension congruences, exact class census through n=8. No unrestricted Chan–Pak conclusion.

Source [KPS S16 genealogy and odd-order mod-four balance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/first_creators_genealogy_20261107/PROOF.md), [audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/first_creators_genealogy_20261107/audit/AUDIT.md). The outstanding even-order analogue does NOT have equal mod-eight classes: counterexample at n=8 below. [S29 reflection-overlap formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session29_framed_profiles_20261022/session29-converse-congruences/REPORT.md) proves H≡1+4I mod8 at even order and contains the odd-cycle collection formula (THM-466). S211's two-cover gate and S212's cycle compiler supply the physical contacts.

## 1. Exact all-order ordered-cover expansion

Let P_r(T)=sum over ordered partitions V=S_1⊔...⊔S_r (empty sets allowed) of ∏ H(T[S_i]), H(empty)=1. For any positive integer r, expand each factor by the odd-cycle collection formula. An unordered packing C of k disjoint directed odd cycles with total covered size L can choose r colors independently for its k cycles and n−L remaining vertices. Their contribution is 2^k r^(n−L+k). Thus

    P_r(T) = Σ_C 2^k r^(n−L+k).

For even n≥4 and even r with a=v₂(r)≥1, this gives v₂(P_r)≥2a+1 for every tournament. The empty term r^n satisfies that bound; k=1 has odd L≤n−1 and valuation≥1+2a; k≥2 has valuation≥k(1+a)≥2a+2.

For an even self-converse tournament a fixed-point-free anti-involution pairs every odd cycle with its reversed image, so all k=1 same-length terms have an even coefficient. Hence

    2^(2a+2) divides P_r(T)    (even n≥4, r even).

This is stronger than the ordinary parity port law and doesn't presume that all ordered-cover configurations themselves have free symmetry.

## 2. Geometric consequence: a lift preserving mod 16

Add a new pair a,b such that a dominates all of T and all of T dominates b. Set a→b to get the ordinary source/sink padding, H unchanged. Set b→a instead, obtaining a strong tournament L(T). Both preserve the anti-involution swapping a,b and acting on T by its old anti-involution. Indeed a directed path through T from its source component to its sink component closes through b→a, and every old vertex is reached from a and reaches b.

Every Hamilton word in L(T) either omits b→a, in which case it starts a and ends b and gives H(T), or contains b→a and splits the old vertices into two ordered subsequences before b and after a. The connectors are automatic, including empty sides. Consequently

    H(L(T)) = H(T)+P_2(T),   H(L(T))≡H(T) mod16 for even self-converse n≥4.

At n=2 the lift has H=5; at n=4 the transitive core has H=1. Iterating the reversed-port lift gives arbitrarily large strong self-converse orders in both residues 1 and5 mod8. It cannot by itself enforce equal class frequencies. More strongly, since the increment is always a multiple of16, all four mod16 residues carried by any starting even SC core survive indefinitely by strong lifts.

## 3. Exact next-bit decoder

For even n≥6, keep the terms of the expansion with valuation<5 for r=2:

    P₂ ≡ 8 c_(n−1) +16 f_full mod32,

where c_(n−1) counts directed cycles of length n−1 and f_full counts unordered pairs of disjoint odd cycles covering V. At n=4 add the empty-packing contribution 16. In SC case c_(n−1) is even, precisely twice A=Σ_{v representative of anti-pairs} HC(T−v). Modulo 2 the f_full count reduces to mirror-fixed pairs; they have equal odd lengths n/2, and each support selects exactly one name from each anti-pair. Thus D=0 when n≡0 mod4; when n≡2 mod4 let D=Σ HC(T[S]) over one transversal S from each complementary pair. Then

    (H(L(T))−H(T))/16 ≡ A+D+[n=4] (mod2).

This is a literal named near-spanning cycle and transversal receiver, not an inference from the total Hamilton count. The even SC condition is essential. At n=6 the 512 fixed-involution labeled boards yield 384 zero and 128 one outputs of this bit; at n=4 it splits 8/8. 528 independent subset-DP and anchored cycle counts confirm the formula.

## 4. Even-order class balance is false

Fix σ=(0 1)(2 3)... as anti-involution. The space has 2^(m²) labeled boards at n=2m. By the S16 orbit proof, orbits of its centralizer C₂≀S_m are exactly the SC isomorphism classes. Use pair-internal flips and adjacent pair permutations as generators of the RELABELING action (not arc-flip moves). Enumerate their connected orbits; count H once per orbit by literal path subset DP.

|n|SC classes H=1 mod8|SC classes H=5 mod8|labeled H=1|labeled H=5|
|--:|--:|--:|--:|--:|
|2|1|0|2|0|
|4|1|1|8|8|
|6|6|6|256|256|
|8|82|94|30208|35328|

At n=8, centralizer stabilizer orders 1 and3 split 77/91 and 5/3 respectively; the orbit totals sum to 176. Thus the tempting even counterpart to S16's exact odd-order mod4 bijection fails, including in the trivial-stabilizer chamber. This is a complete census of the prescribed anti-invariant boards and exact ordinary SC orbits, not uniform all tournaments. A further experiment fixing the inter-pair arcs and varying 16 internal bits gives 2688 fibers split 8/8, 1024 split 4/12, and 384 split 12/4; thus even the fixed external-board family can be biased in either direction.

Reproduction (V8 or Node):
```js
let results=[];for(let m=1;m<=4;m++){let n=2*m,vars=[];for(let i=0;i<m;i++)vars.push([[2*i,2*i+1]]);for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){vars.push([[2*i,2*j],[2*j+1,2*i+1]]);vars.push([[2*i,2*j+1],[2*j,2*i+1]])}let N=1<<vars.length;let adjOf=mask=>{let adj=Array(n).fill(0);for(let k=0;k<vars.length;k++)for(let[i,j]of vars[k]){if(mask>>k&1)adj[i]|=1<<j;else adj[j]|=1<<i;}return adj};let perms=[];let p=Array.from({length:n},(_,i)=>i);[p[0],p[1]]=[p[1],p[0]];perms.push(p);for(let j=0;j<m-1;j++){let p=Array.from({length:n},(_,i)=>i);for(let a=0;a<2;a++)[p[2*j+a],p[2*j+2+a]]=[p[2*j+2+a],p[2*j+a]];perms.push(p)}let reps=vars.map(v=>v[0]);let transforms=perms.map(p=>Array.from({length:N},(_,mask)=>{let adj=adjOf(mask),out=0;for(let k=0;k<reps.length;k++){let[i,j]=reps[k];if(adj[p[i]]>>p[j]&1)out|=1<<k;}return out}));let seen=new Uint8Array(N),classes=[0,0],labeled=[0,0],stats={};for(let mask=0;mask<N;mask++)if(!seen[mask]){let orbit=[mask];seen[mask]=1;for(let i=0;i<orbit.length;i++)for(let tr of transforms){let j=tr[orbit[i]];if(!seen[j]){seen[j]=1;orbit.push(j)}}let adj=adjOf(mask),dp=new Uint32Array(n*(1<<n));for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s*n+i])for(let v=adj[i]&~s;v;v&=v-1)dp[(s|(v&-v))*n+31-Math.clz32(v&-v)]+=dp[s*n+i];let H=dp.slice(n*((1<<n)-1)).reduce((a,b)=>a+b,0),k=(H%8-1)/4;classes[k]++;labeled[k]+=orbit.length;let group=2**m;for(let i=2;i<=m;i++)group*=i;let st=group/orbit.length,key=st+":"+k;stats[key]=(stats[key]||0)+1;}results.push({n,classes,labeled,stats})}console.log(results)
```

S29's reflected odd-cycle packing, S211's marked two-cover gate, S212's two-port cycle bridge and the prior S210 torsion packing show why the extra bit needs a named transversal witness. Fermat's recent S6042 boundary tariff likewise separates a changing local carrier from global scalar data; the lift here is an actual self-converse carrier and exact congruence, with no claim to solve first-creator genealogy or full spectrum.
