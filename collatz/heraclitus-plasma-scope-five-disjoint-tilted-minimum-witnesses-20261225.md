# Plasma scope: five disjoint tilted-minimum witnesses, exact finite antichain

25 Dec 2026. Actual pinned source reading [scope_and_open_problems.tex L1–300](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p06_certificates/scope_and_open_problems.tex#L1-L300): miss density characterization, component descent distinction, fixed-point modification, density spectrum question, strict versus all first arrivals, anomalous tilted minimum, late-visitor time moment, shrinking target window, prime factors of modulus, individual/four translates, twice input length, rational-word error, reflection bias, sparse-value exponent, beginning of 9/8 question. Next contiguous line301. As the source explicitly says, Collatz remains open.

We extend the strict-arrival example, not the global conjecture. The source uses z=704623, H=316 steps and J=187 odd departures to prove the strict-arrival and all-arrival densities differ. There is an exact larger *disjoint* bank, with simple general combination principle.

## 1. Antichain rule
Use shortcut T and t_1(z)=first visit to1. Let Z be a finite set of integers z>1, all prime to3, which reach1 and satisfy z^16<2^t_1(z). Delete from Z any element whose forward path hits another element of Z before reaching1. The remaining set Z_min is an antichain for forward reachability within the halted basin. Its predecessor sets P(z) are pairwise disjoint: if some start reaches two of the targets, deterministic forward time gives comparability. Every deleted target has its predecessor set contained in one of the retained targets, so the union is unchanged.

Every start in any such P(z) has an earlier tilted value smaller than its first tilted arrival at1, by exactly the inequality used in the source's example. Therefore under the pinned source predecessor-density theorem and its universality of the constant c,
    rho−varpi(1) ≥ sum_(z∈Z_min) d(z) ≥ c Σ_(z∈Z_min) 1/z.
This is the largest disjoint-union assertion supplied by this candidate bank, not a bound on all possible witnesses.

For the source's central normalized first-arrival count, let H_z=t_1(z), J_z its odd count. The strict central arrivals and all the shifted first-arrival banks P^flat_(2n−H_z,n−J_z)(z) are disjoint. The source's fixed-target shifted first-arrival asymptotic (fixed H_z,J_z; z off cycle) gives, by the same factor calculation as its example,
    c_1/4−B_1(R) ≥ Σ_(z∈Z_min) 3^J_z 2^(−H_z) c_z.
The weighted sum is over literal disjoint predecessor banks; no claim of independence, and all source theorem hypotheses retained.

## 2. Exact finite bank through 3,000,000
The first qualifying z in U3>1 is indeed 704623, verified on this finite range by integer powers, not approximate logarithms. The complete qualifying list is
704623,837799,939497,1126015,1256699,1564063,1723519,2298025,2585279.
After eliminating targets that reach another before1:
| z | H_z | J_z | 2J_z−H_z |
|---:|---:|---:|---:|
|704623|316|187|58|
|1126015|331|196|61|
|1256699|328|194|60|
|1564063|333|197|61|
|2585279|348|206|64|
Each trajectory is checked to hit1 and never encounter any of the other retained targets. Thus the density lower bound coefficient Σ1/z is approximately 4.1291876484·10^(−6), over 2.90 times the source's single witness 1/704623. Each term in the shifted central-gap formula is strictly positive under the source's c_z>0. No numerical value for those unknown target constants is inferred.

The search below uses exact-integer guarded shortcut arithmetic, memoized finite stopping times and an exact BigInt inequality. The bitlength filter is provably safe: if t<16 floor(log₂x), then 2^t≤x^16 and no violation is possible. There are no nonterminating or unresolved seeds within this finite replay. It says nothing about later witnesses or infinite trajectories.

```js
let memo=new Map([[1,0]]),hits=[];function T(n){return n%2?(3*n+1)/2:n/2}let X=3000000;
for(let x=2;x<=X;x++){let n=x,path=[];while(!memo.has(n)){path.push(n);if(n%2&&3*n+1>Number.MAX_SAFE_INTEGER)throw Error("range");n=T(n);if(!Number.isSafeInteger(n)||path.length>20000)throw Error("range")}let t=memo.get(n);for(let i=path.length-1;i>=0;i--)memo.set(path[i],++t);if(x%3&&t>=16*(32-Math.clz32(x)-1)&&BigInt(x)**16n<(1n<<BigInt(t)))hits.push([x,t])}
let all=new Set(hits.map(x=>x[0])),root=hits.filter(([x])=>{for(let y=T(x);y!==1;y=T(y))if(all.has(y))return false;return true});
if(hits.map(x=>x[0]).join()!=="704623,837799,939497,1126015,1256699,1564063,1723519,2298025,2585279"||root.map(x=>x[0]).join()!=="704623,1126015,1256699,1564063,2585279")throw Error("bank");
for(let [x,h] of root){let n=BigInt(x),j=0,t=0;while(n!==1n){if(n&1n){j++;n=(3n*n+1n)/2n}else n/=2n;t++}if(t!==h||j!==({704623:187,1126015:196,1256699:194,1564063:197,2585279:206}[x]))throw Error("arrival");}
```

## 3. Transfer
The exact antichain criterion is another version of the [named endpoint versus overlap penalty](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0): additive bounds are justified by disjoint supports, not independence. The [earliest first-termination current](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) keeps a literal chronological mark. The [source-perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md) distinguishes a surviving local condition from its projection. Lagrange's current endpoint/residue and first-hit packet results likewise show why a named event must be retained instead of summing different branches as though independent. Here the finite witness gain is in the count of distinct branches, not a transport proof. 
