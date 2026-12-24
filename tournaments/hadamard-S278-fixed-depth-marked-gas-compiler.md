# S278 extension (Hadamard chronological pass 209): fixed-depth exact divisibility-gas compiler

**Theorem.** For each fixed correction depth k and fixed finite backbone B of allowed cycle lengths, the entire coefficient C_k of the resummed divisibility-defect gas at order n can be computed without enumerating odd partitions. It takes O_k(n^(2k+|B|+3)) integer arithmetic operations, O_k(n) working big integers, and O(n² log β+n log n+k log n) bits per integer (β fixed). This is polynomial in n for fixed k and |B|, not a uniform polynomial-time exact census claim. The same compiler works for an odd palette β with one self-converse color and (β−1)/2 converse pairs, all cycle lengths allowed. In particular β=3 counts trienerments/oriented graphs.

Source: [S278 divisibility gas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session278_signed_corrections_20261112/enumeration/PROOF.md). It left computing C_k without full partition enumeration open. Here is the marked-graph DP filling that gap, including arbitrary exact backbone interactions.

## 1. Mark the graph, not a list of partitions

Allow odd cycle lengths for tournaments (β=2); for a β-ary oriented palette with exactly one involution-fixed color allow all lengths. The number of free edge-orbits within an a-cycle is h(a)=floor((a−1)/2); the antipodal unordered pairs in even cycles force the self-converse color. Define K(a,b)=gcd(a,b) if either a or b is in B and min(a,b) otherwise. Thus the exact partial envelope is

    E_B=Σ_i h(a_i)+Σ_{i<j}K(a_i,a_j)
    W_B=β^E_B/z,   z=∏a^m_a m_a!.

The remaining weighted edges have endpoints outside B, with d=min−gcd and q=1−β^(−d). For fixed k each k-edge set meets v≤2k distinct cycles. Sum over all simple labelled graphs G on v vertices with exactly k edges and no isolated vertices, divided by v!. The special k=0 term uses v=0, empty graph. Each physical edge set has exactly v! namings. Therefore this sums each elementary-symmetric monomial once, with no extra automorphism factor.

Choose residual marked lengths a_1,...,a_v outside B (repeats allowed), and choose all backbone occupancies b_j. Marked vertex labels are distinct even when their lengths coincide. For each length a outside B, if u_a unmarked cycles remain and l_a marked ones were named, the original factor (u_a+l_a)! in the denominator is canceled by the falling factorial naming count (u_a+l_a)_{l_a}. Thus the surviving factorial is u_a!, regardless of repeats in the assigned marked tuple. This is the key compression: no requirement to remember every original cycle multiplicity.

Let F comprise all marked cycles and all backbone cycles (the latter still indistinguishable). Record z_F=(∏marked a_i)∏_{b∈B}b^m_b m_b!. The exact fixed multiplier is

    A_F=β^(E_B(F)−Σ_{ij∈G}d_ij) ∏_{ij∈G}(β^d_ij−1).

This is a nonnegative integer: the chosen pairs each have min contribution ≥d and have not been resummed. If a chosen pair has d=0, discard that assignment. Let M=n−Σ_{f∈F}f.

## 2. Unmarked size-only recurrence

Process lengths a outside B in increasing order. Track P(t), the sum of unmarked contributions for total size t, multiplied by t!. Initialize P(0)=1.

When adding j cycles of length a, update

    P_new(t+aj) += P(t) [(t+aj)!/(t! a^j j!)]
        × β^[jt+j h(a)+a binom(j,2)+j Σ_{f∈F}K(a,f)].

The previous free cycles all have smaller length, so their total min interaction with one new cycle is exactly t. All interactions with fixed cycles, including any larger backbone length, have already been determined by F. The factorial ratio counts the possible labelled disjoint cycles on the newly allocated positions, and is an integer. This recurrence uses only the total unmarked size and the fixed finite mark.

Contribution to n! C_k before the v! naming normalization is

    (n!/(M! z_F)) A_F P(M).

The front factor is integer: select labelled internally oriented cycles of the fixed lengths, with distinguishable marked cycles and indistinguishable backbone cycles, and leave M vertices. Summing over fixed graphs, assignments, and occupancies, then dividing by v! per v gives an integer; its interpretation is counting each physical selected k-edge set. All intermediate arithmetic can therefore stay integral. No floating residue or division by a possibly even rational denominator is needed. For an integer interval compare exact numerator to n!×endpoint.

## 3. Complexity, generality, and what is actually recovered

There are at most O_k(1) graphs across v≤2k, at most n^(2k) marked size tuples, (n+1)^|B| backbone occupancies, and O(n³) arithmetic operations for the DP per fixed assignment. Memory is O(n) coefficient slots plus the fixed graph and F (backbone occupancies can be stored as counts; explicit list at most n). Every exponent ≤O(n²) and n! contributes O(n log n) bits; additionally selected-edge counts and graph-normalization factors contribute O(k log n) for fixed k. DP partials, weighted scaled contributions and sums are nonnegative and have bit lengths bounded by that same order. The stated bound is on arithmetic operations; schoolbook operations give a polynomial bit bound for fixed parameters.

By evaluating k=0,...,K+1, compute the inherited Bonferroni upper/lower interval and its C_(K+1) remainder bound completely without the odd-partition engine. For each fixed K this is polynomial, though the exponent in n depends on K. The lower bound using individual sector M may be replaced by its universal maximum (or calculated by extra marked registers); no claim of fast all-depth recovery. S277's low-residue sidecar remains necessary for general exact reconstruction, or K must grow. The min and gcd kernels are *not* PSD ordered; only the nonnegative occupancy cone is used.

There is nothing special about powers of 2: the expansion works verbatim for β=3 from the archived trienerment root, or odd β with one involution-fixed option. An even-length permutation sector in the binary tournament model is zero and is excluded by the allowed-length rule, not silently counted. For a larger alphabet with multiple fixed colors the antipodal factor must be retained separately; this theorem does not collapse it.

## 4. Finite independent controls

Compared exact integer-scaled coefficients against a separate full-partition expansion (enumerating each residual edge explicitly), with backbone ∅,{3},{7},{3,9}, and ternary all-length ∅,{2,5}; depths 0..3 and sizes through 28 as appropriate. 504 coefficient comparisons, 16,176 brute sector visits, 7,820 marked DP terminal calls, all exact. The replay below contains the code, including the independent control. Small controls are not the proof; the proof above is all-order.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function allGraphs(v,k){let e=[];for(let i=0;i<v;i++)for(let j=i+1;j<v;j++)e.push([i,j]);let out=[];function rec(at,a,used){if(a.length===k){if(used===(1<<v)-1)out.push(a.slice());return}for(let i=at;i<=e.length-(k-a.length);i++){let [x,y]=e[i];a.push(e[i]);rec(i+1,a,used|(1<<x)|(1<<y));a.pop()}}rec(0,[],0);return out}
function compiler(n,k,basis,base,odd){
 let B=BigInt(base),len=Array.from({length:n},(_,i)=>i+1).filter(x=>!odd||x%2),S=new Set(basis),back=len.filter(x=>S.has(x)),free=len.filter(x=>!S.has(x)),fac=[1n];for(let i=1;i<=n+2*k;i++)fac.push(fac[i-1]*BigInt(i));
 function K(a,b){return S.has(a)||S.has(b)?gcd(a,b):Math.min(a,b)}
 let ans=0n,F=[],zm=1n,mark=[],occ=0,cases=0;
 function run(v,G,sz,zback){
   let m=n-sz,ef=0,d=0,pr=1n;
   for(let i=0;i<F.length;i++){ef+=Math.floor((F[i]-1)/2);for(let j=0;j<i;j++)ef+=K(F[j],F[i])}
   for(let [i,j] of G){let delta=Math.min(mark[i],mark[j])-gcd(mark[i],mark[j]);if(!delta)return;d+=delta;pr*=B**BigInt(delta)-1n}
   let fixed=B**BigInt(ef-d)*pr;
   let dp=Array(m+1).fill(0n);dp[0]=1n;
   for(let a of free){let next=Array(m+1).fill(0n),cross=F.reduce((s,b)=>s+K(a,b),0);
    for(let t=0;t<=m;t++)if(dp[t]){let pow=1n;for(let j=0;t+a*j<=m;j++){let facmult=fac[t+a*j]/(fac[t]*pow*fac[j]);let exp=j*(t+cross+Math.floor((a-1)/2))+a*j*(j-1)/2;next[t+a*j]+=dp[t]*facmult*B**BigInt(exp);pow*=BigInt(a)}}
    dp=next;
   }
   let norm=fac[n]/(fac[m]*zback*zm);ans+=fixed*dp[m]*norm;cases++;
 }
 function backRec(i,sz,zb,v,G){if(i===back.length){run(v,G,sz,zb);return}let a=back[i],p=1n,i0=F.length;for(let j=0;sz+j*a<=n;j++){backRec(i+1,sz+j*a,zb*p*fac[j],v,G);F.push(a);p*=BigInt(a)}F.length=i0}
 function assign(v,G,sz){if(mark.length===v){F=mark.slice();backRec(0,sz,1n,v,G);return}for(let a of free){if(sz+a+(v-mark.length-1)*free[0]>n)break;let j=mark.length;if(G.some(([x,y])=>y===j&&gcd(mark[x],a)===Math.min(mark[x],a)))continue;mark.push(a);zm*=BigInt(a);assign(v,G,sz+a);zm/=BigInt(a);mark.pop()}}
 for(let v=k===0?0:2;v<=2*k;v++){let before=ans;for(let G of allGraphs(v,k))assign(v,G,0);let diff=ans-before;if(diff%fac[v])throw Error("symmetry denominator");ans=before+diff/fac[v]}
 return {value:ans,cases}
}
function brute(n,k,basis,base,odd){
 let B=BigInt(base),S=new Set(basis),fac=[1n];for(let i=1;i<=n;i++)fac.push(fac[i-1]*BigInt(i));let arr=[],count=0,ans=0n;
 function rec(rem,min,z,m){if(!rem){count++;let e=0,D=0,poly=Array(k+1).fill(0n);poly[0]=1n;for(let i=0;i<arr.length;i++){let a=arr[i];e+=Math.floor((a-1)/2);for(let j=0;j<i;j++){let b=arr[j],g=gcd(a,b);if(S.has(a)||S.has(b)){e+=g;continue}e+=Math.min(a,b);let d=Math.min(a,b)-g;if(!d)continue;D+=d;let q=B**BigInt(d);for(let h=k;h>=0;h--)poly[h]=poly[h]*q+(h?poly[h-1]*(q-1n):0n)}}
 ans+=fac[n]/z*B**BigInt(e-D)*poly[k];return}
 for(let a=min;a<=rem;a+=odd?2:1){let mm=a===arr[arr.length-1]?m+1:1;arr.push(a);rec(rem-a,a,z*BigInt(a*mm),mm);arr.pop()}}
 rec(n,1,1n,0);return {value:ans,count}
}
let checks=0,parts=0,cases=0;
for(let [base,odd,S,max] of [[2,true,[],20],[2,true,[3],28],[2,true,[7],20],[2,true,[3,9],24],[3,false,[2,5],15],[3,false,[],13]])for(let n=0;n<=max;n++)for(let k=0;k<=3;k++){
 let a=compiler(n,k,S,base,odd),b=brute(n,k,S,base,odd);
 if(a.value!==b.value)throw Error("coefficient mismatch");checks++;parts+=b.count;cases+=a.cases;
}
console.log({checks,parts,cases});
```

## 5. Three fresh archive roots and current peer bridge
- [oracle:2026-05-02:S1](https://github.com/eliottcassidy2000/math/commit/e6b93311eeb95d9363292ccf8a17bfc0f620cf60): trienerments with ternary Krawtchouk palette and antipodal fixed color: literal β=3 extension of the exact same compiler.
- [mac-mini:2026-06-19:S3](https://github.com/eliottcassidy2000/math/commit/596f8e5127f099e629ce51a89dbd039d9ed5fdc6): LRC stranger-decoupling at 5/7: multiplicative interactions become a separate marked factor; unlike asymptotic independent strangers, the unmarked min interaction here collapses exactly to size t.
- [opus:2026-07-17:S373](https://github.com/eliottcassidy2000/math/commit/73a1bad563cb7d751c05fc2fe8d01def4db7b331): extended rational-point sieve: only the marked arithmetic interaction must remain discrete; bounded-complexity queries avoid enumerating entire configurations, without assuming a uniform denominator bound.
- Shannon S200's fixed prefix/guard controller preserves physical residues. Here the named collision graph is a guard register; retaining its fixed endpoints allows us to forget the entire unmarked length histogram without altering its polynomial coefficient. Exact preservation of a coefficient is a different target from physical residue coverage.

No Chan–Pak, RH, Gilbreath, or other open problem claimed solved. 
