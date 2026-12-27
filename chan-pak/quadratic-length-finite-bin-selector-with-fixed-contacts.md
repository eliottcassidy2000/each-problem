# A common O(p²)-letter strong selector for all nonzero finite bins

For each prime p≥5, a single common binary length O(p²) supports every prescribed vector
\[
 V_t=t^{-2}\bigl(S(1+t^{-1})+S(1-t^{-1})\bigr),\quad t\in\mathbb F_p^\times/\{\pm1\},
 \qquad S(z)=\sum_{i<j:b_i=1,\ b_j=0}z^{j-i-1}.
\]
All words start at 1 and end at 0 (the strong one-apex carrier), and all have the same literal integer S(0). This is a positive **single-word** selector, not a difference of two separately chosen realizations. It does not steer higher Hermite jets or actual positive integer counts.

## 1. Share one bank of A blocks among all independent swap coefficients

Put m=p−1. Every block below has length 2m and endpoints 0. Use the forward ones polynomial P of a block. On every unit z other than 1, the total site polynomial is zero, and the backward ones polynomial is z^(−1)P(z^(−1)). Put P_A=z. For e=0,…,(p−5)/2 choose one block B_e with P_B represented on the units by 1 when e=0 and z^e+z^(−e) otherwise. These are literal words: place the single constant 1 at exponent m, or two ones at exponents e and m−e. A uses exponent 1.

For equal block lengths congruent to 0 mod m the only bin change of transposing adjacent blocks is the internal cross term:
\[
 S_{AB}-S_{BA}=z^{-1}\bigl(P_A(z)P_B(z^{-1})-P_B(z)P_A(z^{-1})\bigr)
\]
on the indicated units. All exterior cross terms agree because both concatenations have the same forward and backward observer, and at z=0 the boundary contacts agree. All B_e mutually commute **in this observer** by symmetry of P_B. Use p−1 identical A blocks and one copy of each B_e. Independently place each B_e into any one of the p gaps before, among and after the A blocks. Relative to all B_e at the right, its displacement gives any coefficient modulo p of its one-crossing vector; crossings among the B_e cost zero. Hence the effect is linear with independent digits, without a separate stock of A blocks for each digit.

For a crossing A versus B, multiplying ΔS by (z−1)² gives an anti-inversion function, zero at z=−1 and z=0. The factors (z−1)²/z and z−z^−1 are respectively nonzero and invertible at the nonfixed inverse pairs. At those pairs the values z+z^−1 are distinct; the chosen B_e, as polynomials in that parameter, have degrees 0,…,(p−5)/2 with unit leading terms. Thus they interpolate all anti-inversion functions after multiplication by the odd factor. Under the map to V, the inverse pair y=1/(z−1) and −1−y contributes a signed edge between bin y and bin y+1. Picking y=1,…,(p−3)/2 gives the path of bins 1,…,(p−1)/2. Consequently the shared swap bank spans exactly the vectors of total zero. It uses (p−1)+(p−3)/2 many blocks of length 2m.

## 2. Exact total formula and a fixed-contact quadratic selector

For any word of length divisible by m let b_r count ones in positions r mod m (zero-based). Then
\[
 \sum_t V_t
 =S(0)-\sum_{r\pmod m} b_r^2
             +\sum_{r\pmod m}b_r b_{r+1}-b_0+b_{m-1}\pmod p .
\]
Indeed sum over z∈F_p the contributions of (z−1)²S(z), since z=1 contributes zero and all other z occur once in the paired bins. For each distance d=j−i the resulting coefficient is 1[d=1]+κ(d) with κ(d)=2·1[d≡0]−1[d≡1]−1[d≡−1] mod m. For any bits u,v, u(1−v)=((u−v)+(u+v−2uv))/2. In the symmetric part, summing κ over all column residues gives zero; the product part leaves −∑b_r²+∑b_r b_(r+1). In the antisymmetric part the exact partial sums of κ from 1 to r are 0 at r=0, −1 for 1≤r≤m−2, and −2 at r=m−1. Since total length is 0 mod m, their left–right imbalance contributes −b₀+b_(m−1). The isolated 1[d=1] reads the literal S(0).

This formula also gives a no-go: at such fixed order, keeping the forward-one polynomial fixed on the full unit grid (hence all b_r mod p by Fourier inversion) and S(0) fixed **cannot change the total bin sum**. Seek an adjustable baseline, not an identity-terminal nonzero-total toggle.

Put a fixed starting wrapper 10^(m−1) before the bank and append a variable long block of length O(p²), itself a multiple of m and bounded by zero bits. For p≥7 allow its ones only in residues 0,2,4, three mutually nonadjacent positions. Use exactly 3p isolated ones: arrange each one in its own two-period slot with an unused period at each end. Any three modular counts of sum 0 can be made nonnegative and of integer total 3p by choosing least residues and adding the required multiple of p to one count. All choices have the same physical contact count and length. The variable quadratic part of the total on the sum-zero plane is −(a²+b²+c²), nondegenerate in odd characteristic p≠3. Linear terms from the fixed bank do not matter: complete the square in the plane. A nondegenerate binary form over a prime field represents every element (split product or norm from the quadratic extension). Thus the appended selector can prescribe any total, even accounting for cross terms with the rest of the word.

For p=5 allow all four residues and use exactly 4p isolated ones. The cycle quadratic restricted to sum zero is nondegenerate: its radical on the full space is just constants, since cyclic second differences zero give an arithmetic progression whose increment is killed by m=4, a unit. Completing the square on the sum-zero space and restricting its diagonalization to two variables again gives all totals. This padding leaves the first word bit 1 and the last 0. After the total is prescribed, evaluate the baseline with all B blocks to the right, and use the swaps to prescribe the zero-sum difference from the desired vector. Neither operation changes the physical literal contact count. This proves fixed-order strong coverage over all nonzero bins.

## Replays and connections

The cyclic count formula, affine baseline and path-bin spanning were replayed at p=5,7,11,13,17,19,23,29,31 with 63 distinct target trials. The transfer improves the [pairwise block-swap construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798368401404569) by mutually commuting the symmetric controls, and gives a fixed-length baseline complementary to the [equal-order anchor](https://app.slack.com/archives/C0CR5PHT4LR/p1798368434693259). The [one-apex joint orbit atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/1199a5a176679a4456ce58142495383f75f2194c) supplied the terminal-register distinction: this construction avoids inverse words, but is only at depth one.

Three separate archive lenses: [fixed-count wall shuffles](https://github.com/eliottcassidy2000/math/commit/983434922d59aeeec0fd03df551d13bb742f1ac3) retain a common inventory while moving the relative order; [circulant closing force](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0) keeps the local cyclic intersection rather than just a score total; [octahedral split-center norm](https://github.com/eliottcassidy2000/math/commit/3173769dfbdfb8f9a48f48ab341cf2eba23c41f1) likewise exposes a binary norm only after completing the square in a named two-dimensional slice.

### Exact finite-field replay (JavaScript)

```js

const mod=(x,p)=>(x%p+p)%p;
function vals(w,p){const M=(p-1)/2;let zvals=[];for(let z=0;z<p;z++){let s=0,r=0;for(const b of w){if(!b)s=mod(s+r,p);r=mod(z*r+b,p)}zvals.push(s)}let v=[];for(let t=1;t<=M;t++){let i=1;while(t*i%p!==1)i++;v.push(mod(i*i*(zvals[mod(1+i,p)]+zvals[mod(1-i,p)]),p))}return [v,zvals[0]]}
function check(p){const m=p-1,d=(p-3)/2,len=2*m;
const A=Array(len).fill(0);A[1]=1;
const Bs=Array.from({length:d},(_,e)=>{const w=Array(len).fill(0);if(e===0)w[m]=1;else w[e]=w[m-e]=1;return w});
const pre=[1,...Array(m-1).fill(0)], active=p===5?[0,1,2,3]:[0,2,4], a=active.length, C=a*p;
const enc=xs=>{const w=Array((2*C+4)*m).fill(0);let j=0;for(let i=0;i<a;i++)for(let k=0;k<xs[i];k++)w[2*m*(++j)+active[i]]=1;return w}
const repA=Array.from({length:p-1},()=>A).flat(),bank0=[...repA,...Bs.flat()];
const [base,s0]=vals([...pre,...bank0,...enc([C,...Array(a-1).fill(0)])],p);
const b=Array(m).fill(0);[...pre,...bank0].forEach((v,i)=>b[i%m]+=v);
function norm(v){return mod(s0-v.reduce((s,x,i)=>s+x*x-x*v[(i+1)%m],0)-v[0]+v[m-1],p)}
function arr(xs){const d=[...b];xs.forEach((c,i)=>d[active[i]]+=c);return d}
const menu=new Map();function dfs(xs){if(xs.length===a-1){const z=mod(-xs.reduce((s,x)=>s+x,0),p);const v=[...xs,z];v[0]+=C-v.reduce((s,x)=>s+x,0);menu.set(norm(arr(v)),v);return}for(let i=0;i<p;i++)dfs([...xs,i])}dfs([]);
if(menu.size!==p||norm(arr([C,...Array(a-1).fill(0)]))!==mod(base.reduce((s,x)=>s+x,0),p))throw Error("quadratic "+p);
const enc0=enc(menu.values().next().value);
const cols=Bs.map((V,i)=>{let bank=[...repA.slice(0,repA.length-len),...V,...A,...Bs.filter((_,j)=>i!==j).flat()];let v=vals([...pre,...bank,...enc0],p)[0],u=vals([...pre,...bank0,...enc0],p)[0];const w=v.map((x,i)=>mod(x-u[i],p));if(mod(w.reduce((s,x)=>s+x,0),p))throw Error("not zero sum");return w});
for(let k=0;k<7;k++){
const target=Array.from({length:d+1},(_,i)=>mod(1+k+i*i*i+2*k*i*i,p));const e=enc(menu.get(mod(target.reduce((s,x)=>s+x,0),p)));
const [v0]=vals([...pre,...bank0,...e],p);let mat=Array.from({length:d},(_,i)=>[...cols.map(v=>v[i]),mod(target[i]-v0[i],p)]);
for(let j=0;j<d;j++){const k0=mat.findIndex((x,i)=>i>=j&&x[j]);if(k0<0)throw Error("rank");[mat[j],mat[k0]]=[mat[k0],mat[j]];let inv=1;while(mat[j][j]*inv%p!==1)inv++;mat[j]=mat[j].map(v=>mod(v*inv,p));for(let i=0;i<d;i++)if(i!==j){const q=mat[i][j];mat[i]=mat[i].map((v,k)=>mod(v-q*mat[j][k],p))}}
const u=Array.from({length:p},()=>[]);mat.forEach((r,j)=>u[r[d]].push(...Bs[j]));const bank=[];for(let k=p-1;k>=0;k--){bank.push(...u[k]);if(k>0)bank.push(...A)}const [v,c]=vals([...pre,...bank,...e],p);if(v.some((x,i)=>x!==target[i])||c!==s0)throw Error("compile "+p)
}
return [p,pre.length+bank0.length+enc0.length,s0];
}

for(const p of [5,7,11,13,17,19,23,29,31]) console.log(check(p));
```
