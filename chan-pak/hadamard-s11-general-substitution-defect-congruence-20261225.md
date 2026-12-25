# Weighted defect histogram is a congruence for arbitrary tournament substitution

2026-12-25 Hadamard. Chronological transfer wrap index 2, [March 5 S11](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-013-from-kind-pasteur-2026-03-05-kind-pasteur-2026-03-05-s11-t.md), alongside [March S10](https://github.com/eliottcassidy2000/each-problem/commit/5e1d4b04ee7b269abc972957325af18d71f58249). Extends [Gauss's cyclic singleton suspension](https://github.com/eliottcassidy2000/each-problem/commit/ad452ee9e71fbaff8009acd2f08ba06941d66879) and [Euler's all-order defect collision](https://github.com/eliottcassidy2000/each-problem/commit/95999f2dbcb43a067bdb25baa8a821d738251dd0). It is not just a two-singleton identity: the entire weighted defect deck is invariant under substituting equal-deck modules into ANY tournament, even when mixed cycles wind repeatedly and several mixed cycles coexist.

## 1. General substitution theorem

For a tournament U let P_U(z,v)=sum_{W} 2^k z^d v^k over vertex-disjoint directed odd cycles, with k=number of cycles and d=sum(length-1); D_U(z)=P_U(z,1). Use [Grinberg–Stanley](https://arxiv.org/abs/2307.05569) H(U)=D_U(1). Let B be any tournament of m vertices and replace its i-th vertex by an arbitrary disjoint tournament A_i on n_i sites; every cross-module arc has the orientation of B. Write B[A_1,...,A_m].

For each internal pack W_i in A_i, contract each one of its odd cycles to a labeled atom, keeping other vertices as singleton atoms. There are b_i=n_i-d_i atoms. Define a skeleton on these labeled atoms as follows:
- a collection of disjoint cyclic lists of nonempty runs, each run being an unordered nonempty set of atoms of one module;
- successive run modules (including the closing pair) are distinct and follow directed arcs of B;
- each cyclic list has odd total number of atoms, and visits more than one module;
- runs and lists use disjoint named atoms, and atoms may be unused. Take cyclic lists modulo rotation and the collection unordered.

Let R_B(b_1,...,b_m;z) count such skeletons with weight 2^c z^e, where c is the number of mixed cycles and e=sum over lists(atom count-1). Empty skeleton has weight 1. This definition only uses B and the integer atom counts. It includes repeated visits to a module; no assumption of one winding or a single mixed cycle.

**Exact formula:**

    D_{B[A_i]}(z)=sum_{d_1,...,d_m} R_B(n_1-d_1,...,n_m-d_m;z)
                      prod_i [D_{A_i,d_i} z^d_i].                  (1)

Proof: any odd-cycle pack in the substituted tournament has pure cycles inside a module and mixed cycles. Split each mixed cycle into its unique maximal module runs; these runs have nonempty vertex sets, within which the run order is a Hamilton path. Fix their physical sets and all pure cycles. Expand each independent Hamilton-path factor by the odd-cycle packing formula. The cycles from these expansions, together with the original pure cycles, give W_i. For a fixed W_i, each expanded internal cycle is wholly assigned to one run, or else is a pure cycle; each leftover singleton is assigned to a run or unused. This is precisely the skeleton above. There is no extra permutation of atoms inside a run: the Hamilton count has already been expanded and the run is represented by a set. Contracting an odd cycle of length r removes r-1 even sites, so the parity of each mixed cycle is unchanged. Its defect in the original equals its skeleton defect plus the defects of the internal cycles assigned to it. Original pure cycle factors and expansion factors both give 2 per W_i cycle. Original mixed cycles each give 2. This proves the weighted bijection of summands and (1). All operations are finite, no inverse limits or assumed independence.

**Corollary.** Equality of the D polynomial at the same order is a substitution congruence. This proves collision preservation in all physical tournaments formed from a common template. It also gives a new sufficient reusable state for constructive Hamilton-count searches: replace a module by another with the same defect deck without affecting ANY substitution context.

For the bivariate polynomial, retain a bit per atom indicating whether it came from a cycle or singleton. If an atom came from an internal cycle, its factor v survives only when unused (the cycle is then pure); otherwise it was an expansion weight and contributes no v. In addition multiply v per mixed cycle. Hence P_{B[A_i]} depends only on the orders and each P_{A_i}(z,v), with the skeleton retaining the number of occupied marked atoms. For any nonempty skeleton e>=2. In particular the first difference of two P decks, at defect d*, persists at that same defect when one module is replaced (other modules fixed): all mixed corrections at d* use internal defects below d* and therefore cancel. The empty skeleton multiplies P differences by other modules' empty coefficient 1 at the first differing defect.

## 2. Arbitrarily highly connected skew collisions

Take the actual seven-site pair with masks 155778 and 25602 (lex i<j, bit1 forward), D=1+20z²+56z⁴+12z⁶; P difference second minus first is 4z⁴(v-v²). Their H=89. For any integer r>=7 pad each with r-7 ordinal transitive spectators, making order r without altering either P. In the template directed triangle, substitute these padded modules in the first slot and transitive r-site modules in the other two slots. By (1) the two 3r-site tournaments have identical D, and thus identical full skew polynomials by Euler's triangular equivalence. They differ in P at defect4 by the same 4(v-v²). Each is exactly r-vertex-connected: after deleting fewer than r vertices all three blocks remain nonempty, and any ordered pair of vertices connects along the block cycle, using the other blocks as needed (even within one block). Deleting all one block leaves a one-way cut. Thus no fixed connectivity threshold removes the scalar skew collision.

Exact check of unpadded seven-site cores with outer block sizes (p,q) in {1,2,3}² gives common Hamilton counts as matrix

    1329    3631     8235
    3631   39601   185989
    8235  185989  1833609

Both P differences retain the initial defect4 term in all nine cases.

## 3. One singleton, arbitrary transitive third block (explicit count family)

For A of order n, use A->x->L->A with x singleton and transitive L of size ell>=1. The sole possible mixed cycle uses x and one run from A and one run from L. For an internal pack on A with defect d and k cycles, there are n-d atoms, and choose nonempty subgroups from A and L. Their total size must be even. Hence

    D_new(z)=sum_d D_{A,d} z^d
       [1+2 Even(((1+z)^(n-d)-1)((1+z)^ell-1))],

where Even f=(f(z)+f(-z))/2. Both factors subtract 1 because an empty run cannot close a cycle. At z=1, n-d>=1 and ell>=1, this gives

    H_new = 2 H_A + (2^ell-1) sum_d D_{A,d}(2^(n-d)-1).            (2)

For the seven-site pair, sum D_{A,d}2^(7-d)=1240, and the common strong Hamilton count becomes 178+1151(2^ell-1)=1151*2^ell-973. This is an explicit constructive family, not all odd values or a newly proved minimal-order result.

The full two-grade transition adds, for each W of size k and defect d with weight w=2^k, terms

    2 w binom(k,q) binom(n-d-k,t) binom(ell,r)
      z^(d+q+t+r) v^(k-q+1)

over 0<=q<=k, 0<=t<=n-d-k, 1<=r<=ell, q+t>0 and q+t+r even. These count q contracted cycle atoms and t singleton atoms in the A run, r physical L sites. The old P is also retained. Replay checked 252 such boards.

## 4. S11 transfer: full-tiling modules have an explicit defect state

The S11 full-tiling tournament reverses the consecutive arcs of the transitive line. For any directed cycle, every cut between its minimum and maximum site must be crossed backwards. The only available backwards arc across each such cut is the adjacent arc. Therefore the cycle uses all sites of an interval consecutively backwards, and one forward closing arc. Conversely every interval of length>=3 gives this unique directed cycle. Odd-cycle packs are exactly disjoint odd intervals of length>=3. Setting P_0=1 gives

    P_n=P_(n-1)+2v sum_(j>=1,2j+1<=n) z^(2j) P_(n-2j-1),
    sum_(n>=0) P_n t^n = (1-z²t²)/(1-t-z²t²+(1-2v)z²t³).

At z=v=1 this is the S11 Tribonacci generating function (1-t²)/(1-t-t²-t³). Any marked deletion separates the surviving consecutive runs (all arcs across gaps point forward), so the deleted-board P is the product of these P_length, not merely the scalar Hamilton product. Formula (1) now transports these full bivariate states into arbitrary tournament substitution; unlike an ordinal product, the template may be strongly connected and admit multiple mixed cycles. In particular the original run-language proof feeds a reusable constructive state, not only its scalar recurrence.

## Reproducible controls

```js

function board(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0)), b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=Number((BigInt(mask)>>BigInt(b++))&1n);A[j][i]=1-A[i][j]}return A}
function wrap(A,L){let n=A.length,N=n+L+1,B=Array.from({length:N},()=>Array(N).fill(0));for(let i=0;i<n;i++)for(let j=0;j<n;j++)B[i][j]=A[i][j];for(let i=0;i<n;i++){B[i][n]=1;for(let j=n+1;j<N;j++)B[j][i]=1}
for(let j=n+1;j<N;j++)B[n][j]=1;for(let i=n+1;i<N;i++)for(let j=i+1;j<N;j++)B[i][j]=1;return B}
function pack(A){let n=A.length,M=1<<n,C=Array(M).fill(0n);
for(let root=0;root<n;root++){let f=Array.from({length:M},()=>Array(n).fill(0n));f[1<<root][root]=1n;
for(let m=1<<root;m<M;m++)if((m&(1<<root))&&!(m&((1<<root)-1))){let k=m.toString(2).replaceAll("0","").length;for(let i=root;i<n;i++)if(f[m][i]){
if(k>=3&&k%2&&A[i][root])C[m]+=f[m][i];for(let j=root+1;j<n;j++)if(!(m&(1<<j))&&A[i][j])f[m|(1<<j)][j]+=f[m][i];
}}}
let P=Array(M);P[0]=new Map([["0,0",1n]]);
for(let m=1;m<M;m++){let b=m&-m,Q=new Map(P[m^b]);for(let u=m;u;u=(u-1)&m)if((u&b)&&C[u]){
let d=u.toString(2).replaceAll("0","").length-1;for(let [key,w]of P[m^u]){let [d0,k]=key.split(",").map(Number),key2=[d0+d,k+1].join(",");Q.set(key2,(Q.get(key2)||0n)+2n*C[u]*w)}
}P[m]=Q}
return P[M-1]}
function bin(n,k){if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
function predicted(P,n,L){let R=new Map(P);for(let [key,w]of P){let [d,k]=key.split(",").map(Number),s=d+k;for(let q=0;q<=k;q++)for(let r=1;r<=L;r++)for(let t=0;t<=n-s;t++)if(q+t>0&&(q+r+t)%2===0){let key2=[d+q+r+t,k-q+1].join(",");R.set(key2,(R.get(key2)||0n)+2n*w*bin(k,q)*bin(L,r)*bin(n-s,t))}}return R}
let checks=0;
for(let n=1;n<=7;n++)for(let seed=0;seed<12;seed++)for(let L=1;L<=3;L++){let A=board(n,BigInt(seed*331993+1548));let P=pack(A), R=pack(wrap(A,L)),S=predicted(P,n,L);if(R.size!==S.size||[...R].some(([k,w])=>w!==S.get(k)))throw Error("mismatch");checks++}
for(let m of [155778,25602]){let P=pack(board(7,m));console.log(JSON.stringify([...P].map(([k,w])=>[k,w.toString()])))}
console.log(checks);

function cyc(A,p,q){let n=A.length,N=n+p+q,B=Array.from({length:N},()=>Array(N).fill(0));let block=i=>i<n?0:i<n+p?1:2;
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let a=block(i),b=block(j),f=a===b?(a===0?A[i][j]:1):((b-a+3)%3===1?1:0);B[i][j]=f;B[j][i]=1-f}return B}
function dh(P){let M=new Map();for(let [key,w] of P){let d=key.split(",")[0];M.set(d,(M.get(d)||0n)+w)}return M}
let out=[];
for(let p=1;p<=3;p++)for(let q=1;q<=3;q++){let R=pack(cyc(board(7,155778),p,q)),S=pack(cyc(board(7,25602),p,q)),DR=dh(R),DS=dh(S);if(DR.size!==DS.size||[...DR].some(([k,w])=>w!==DS.get(k)))throw Error("D");
if(S.get("4,1")-R.get("4,1")!==4n||S.get("4,2")-R.get("4,2")!==-4n)throw Error("grade");
out.push([p,q,[...DR.values()].reduce((a,b)=>a+b,0n).toString()])}
console.log(out);

```

## Archive bridges

- [Tribonnaci run decomposition](https://github.com/eliottcassidy2000/math/commit/0d9376b78be7b9581444509d0615551f3757a67f): S11's named runs become a full defect state.
- [Strong condensation](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d): the block cycle preserves high actual connectivity.
- [Local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76): first nonzero grade remains visible under a context.

Next: characterize which possible D polynomials admit compositional factorizations yielding prescribed prime Hamilton counts. The infinite generalized congruence is exact, not itself Chan–Pak.