# Independent audit: joint physical shared-q dyadic exit mask

30 December 2026. Reviewed [joint mask theorem](https://github.com/eliottcassidy2000/each-problem/commit/3aad24e55203b1d081cd619876ab26973f5d34af) and its [all-phase companion](https://github.com/eliottcassidy2000/each-problem/commit/944c3cc14a5a6b1ee8601b3c53b34b1e96c8aa13), independently audited [here](https://github.com/eliottcassidy2000/each-problem/commit/e22f895b870e27471633586db411b079fc59f3f0). **Pass.** Prior theorem priority remains with the original authors. Independent literal-subset replay reproduces all 56 joint bins exactly. This is a shared-address finite forced-exit contact theorem, not Collatz convergence.

## 1. Exact physical address and source scaling

For X=2^(33b+1)q with b≥1 and positive odd q, starts X−p, p=1,5,17, have respective known finite negative-reference lifts of lengths J=33b,22b,21b, each with exponent sum33b. The dyadic address difference has valuation at least33b+1, so each stated valuation sequence is exact and finishes at Y_p=2P_p−p with P_p=3^Jq odd. The next numerator 3Y_p+1=2(3P_p−c), c=1,7,25 respectively, is divisible by4, forcing actual next exponent at least2.

For a tail with reduced formal numerator H and denominator exponent E, length t, actual tail exponent total E+1, the physical terminal is
```
u=(3^t P_p+H)/2^E.
```
Oddness is equivalent to 3^t P_p+H≡2^E mod2^(E+1), so the exact cylinder in the odd P_p space is P_p≡3^(−t)(2^E−H) mod2^(E+1). The residue is odd because H is odd. Terminal integrality implies every dyadic rational intermediate is integral: its remaining affine composition has odd power-of-three numerator and dyadic denominator. Oddness of all predecessors then follows from their next positive valuation, and backward from the positive physical start/terminal all vertices are positive. Thus the written cylinder imposes the actual full exponent sequence, not merely an approximate valuation sum. Its normalized mass over odd P_p is 2^(−E).

Alternatives use a literal ending phase with expected first valuation a_ref and same H,E terminal reference, so its tail cost E+a_ref and prefix length J'=J_p+t−t'. The valuation saving is
```
Δ=33b−C(prefix)+1−a_ref.
```
This is the same phase-corrected exact formula audited in the companion, and the common reference value yields the exact root x'=2^(−Δ)X−p'. If Δ≥1 and J'≥0, then Δ≤33b and x' is odd integer. Literal affine equality gives the same physical positive terminal; intermediate integrality/exact parity and backward positivity give a legal positive trajectory of the same total length. It is smaller because x_p−x'≥X/2−91>0. At E≤18 and b≥1, all J≥21 and t'≤E, so choosing maximal alternate length never jeopardizes J'≥0. Since periodic cost strictly grows with length, it maximizes saving within each ending phase.

## 2. Three real high-exit mechanisms and conservative marking

**p1:** A first exponent a≥3 has reference −1/2^(a−1). The alternative ending at phase1 with tail (2,a−2) has the same numerator −1: after e1=1, 3(−1)+2=−1. The tail costs a as before, is one step longer and saves one periodic valuation. Thus all high initial labels are marked. They occur exactly when P1≡3 mod4, since v2(3P1−1)≥2.

**p17:** The credited high a≥5 branch was independently verified in the all-phase audit. Here it is precisely 3P17−25≡0 mod16, i.e. P17≡3 mod16. It marks a full infinite high-initial cylinder rather than truncating at E18, so the individual p17 count is one greater than the corresponding conservative truncated all-phase depth18 count. This distinction is intentional, not a discrepancy.

**p5:** Its high a≥5 first exit has formal reference −7/2^(a−1). The alternative ending phase7 has a_ref=2 and initial valuation5, hence first e=3,H=−5. Appending a−4≥1 gives H=3(−5)+2³=−7 with final E=a−1. Alternative tail (5,a−4) costs a+1, length2. Its shorter periodic prefix ending phase7 has length22b−1, starts phase5, and costs 33b−2 (one initial exponent1 plus complete alternating pairs). Therefore Δ=33b−(33b−2)+1−2=1. This proves the claimed high guard on all depths. The joint replay conservatively marks p5 via its explicit contact through E18, not an extra universal high cylinder.

For an independently computed physical p5 example, take b=1,q=5, X=85899345920. The actual x=85899345915 follows eleven (1,2) pairs then exponent5, whereas x'=42949672955=X/2−5 follows 21 alternating periodic exponents starting1 then tail(5,1). Both reach 29419743383 in exactly23 accelerated steps. Their valuation saving is one, all actual exponents verified by direct positive iteration.

## 3. Shared address and forced divergence

The map q→P_p=3^{J_p}q modulo2^19 is a bijection of the odd classes for each p separately. The three maps are applied to the **same q**, so there is correlation by construction; none of the pair/joint probabilities is obtained by multiplying independent marginals.

If p1 and p17 share the same literal valuation tail prefix through t steps, their reference numerators satisfy H1−H17=24·3^(t−1). Since P1=3^(12b)P17, their actual odd states obey
```
2^E(u1−3^(12b)u17)=H1−3^(12b)H17.
```
The numerator difference has 2-adic valuation3, whereas 3^(12b)−1 is divisible by16 (3⁴≡1 mod16) and H17 is odd. Hence the right side has valuation exactly3. The parenthetical difference on the left is even, so E+1≤3 and E≤2. Thus no literal common prefix through E≥3 occurs. This is stronger than merely noting the residues are not statistically independent.

If p1 is not marked by its high guard, P1≡1 mod4 and first a=2. Since 3^(12b)≡1 mod4, p17 also has first a=2. Their next forward numerators after the first return are (9P1−1)/2 and (9P17−73)/2. After odd scaling, the difference is (73·3^(12b)−1)/2 of valuation exactly2 (72/2 has valuation2 and the remaining term has valuation≥3). Thus if one next valuation is1, both are1; otherwise they are unequal and their minimum is2. If both next are1, a common third valuation would bring E to at least3, already excluded. This proves the stated literal divergence rule, with no independence conclusion.

## 4. Independent full shared-q replay

Below I enumerate every tail by its subset of intermediate denominator exponents and retain per-task Boolean survival of literal words. Alternate numerators are sorted packed keys H·32+t', not the source's multiplicity carriers. A binary search retrieves maximal alternate length per phase/numerator. Costs are recomputed directly from the negative cycles, including each exact outgoing a_ref. Successful actual prefixes mark their odd P_p congruence class; unused survivors extend by setting the current denominator bit. Then each task mask is pulled back using the same complete odd q bank. This independently verifies all 21 physical tasks and the joint histograms. Integer products stay within Number's exact range; the modular products are below2^38.

```js
console.log((()=>{const R=18,N=1<<(R-1),Q=2**(R+1),Nq=Q/2,Bs=[1,2,3,4,6,8,12],ps=[1,5,17],Js=[33,22,21],csource=[1,7,25],P3=Array.from({length:R+1},(_,i)=>3**i);
let H0=new Float64Array(N),len=new Uint8Array(N);for(let m=1;m<N;m++){let bit=31-Math.clz32(m),p=m-(1<<bit);H0[m]=3*H0[p]+2**(bit+1);len[m]=len[p]+1}
const cyc=[[1],[5,7],[17,25,37,55,41,61,91]],ph=[];
for(let ring of cyc)for(let i=0;i<ring.length;i++){let c=3*ring[i]-1,a=0;while(c%2===0){c/=2;a++}if(c!==ring[(i+1)%ring.length])throw Error("cycle");ph.push({ring,i,c,a})}
function cost(j,J){if(J<0)return Infinity;let{ring,i}=ph[j],S=0;for(let k=1;k<=J;k++){let x=3*ring[(i-k%ring.length+ring.length)%ring.length]-1;while(x%2===0){x/=2;S++}}return S}
let tasks=ps.map((p,i)=>Bs.map(b=>{let act=new Uint8Array(N),mask=new Uint8Array(Nq),J=Js[i]*b;act[0]=1;
if(p===1)for(let k=1;k<Nq;k+=2)mask[k]=1;if(p===17)for(let k=1;k<Nq;k+=8)mask[k]=1;
let win=ph.map((_,j)=>Array.from({length:2*R+1},(_,k)=>33*b-cost(j,J+k-R)+1-ph[j].a>0));return {p,b,J,act,mask,win}}));
function lookup(A,h){let k=h*32+31,l=0,r=A.length;while(l<r){let m=(l+r)>>>1;if(A[m]<=k)l=m+1;else r=m}return l&&A[l-1]>=h*32?A[l-1]-h*32:0}
function egcd(a,b){if(!b)return [1,0];let [x,y]=egcd(b,a%b);return [y,x-Math.floor(a/b)*y]}
for(let E=1;E<=R;E++){let n=1<<(E-1),M=2**(E+1),banks=ph.map(({c})=>{let bank=new Float64Array(n);for(let m=0;m<n;m++){let k=len[m];bank[m]=(H0[m]-c*P3[k])*32+k+1}bank.sort();return bank}),inv=((egcd(3,M)[0]%M)+M)%M,ip=[1];for(let t=1;t<=E;t++)ip.push(ip[t-1]*inv%M);
for(let i=0;i<3;i++)for(let m=0;m<n;m++){
 if(!m&&(i===0&&E>=2||i===2&&E>=4))continue;let ts=tasks[i].filter(t=>t.act[m]);if(!ts.length)continue;
 let k=len[m],H=H0[m]-csource[i]*P3[k],t=k+1,alts=banks.map(A=>lookup(A,H)),r=(((2**E-H)%M+M)%M)*ip[t]%M;if(!(r%2))throw Error("odd address");
 for(let task of ts){if(alts.some((t2,j)=>t2&&task.win[j][t-t2+R])){for(let z=(r-1)/2;z<Nq;z+=2**E)task.mask[z]=1}else if(E<R)task.act[m+n]=1}
}}
function mul3(j){let m=1;for(let k=0;k<j;k++)m=m*3%Q;return m}
let rows=[],union=[],ind=[];for(let bi=0;bi<Bs.length;bi++){let tt=tasks.map(t=>t[bi]),mul=tt.map(t=>mul3(t.J)),hist=Array(8).fill(0),total=tt.map(t=>t.mask.reduce((a,b)=>a+b,0));for(let q=1;q<Q;q+=2){let code=0;for(let i=0;i<3;i++){let P=q*mul[i]%Q;if(tt[i].mask[(P-1)/2])code|=1<<i}hist[code]++}rows.push(hist);union.push(Nq-hist[0]);ind.push(total)}
return {rows,union,ind};})());
```

All 56 eight-bin entries match the source:

```
b=1:  41175,19035,27682,38791,23303,15785,25654,70719
b=2:  18245,36967,49455,19663, 7539,39073,42575,48627
b=3:  39724,10695,28941,43471,24251,28104,24898,62060
b=4:  11797,26973,53956,29707,18951,45238,33110,42412
b=6:  19699,29965,46429,26155, 7795,45557,43891,42653
b=8:  12979,29468,53545,26256,16532,44037,34758,44569
b=12: 16687,30733,49515,25313,13149,42447,38463,45837
```
Individual p5 counts exactly 162846,160320,159370,159185,159128,159128,159128. Individual p17 counts are 135461,137814,139313,139711,139896,139896,139896, consistent with the prior truncated theorem plus one full high-tail numerator. Individual p1 count144330 for all displayed b. Exact union counts are respectively 220969,243899,222420,250347,242445,249165,245457, out of 262144 odd classes each. These are joint cylinder unions and incidence bins, not a universal all-q statement or a product of marginal measures.

**Scope:** actual same-length smaller sources after the specified finite corridors, with precise shared-q incidence for the seven physical b values and E18 finite mask (the credited p1/p17 high guard is global in that first label). The p5 high guard is separately proved but the numerical bank marks it conservatively through its cap. Remaining classes, other corridor families, and subsequent dynamics are not resolved. No unrestricted Collatz or universal minimum-owner claim follows.
